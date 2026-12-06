#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import net from "node:net";
import http from "node:http";
import https from "node:https";
import tls from "node:tls";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { SUMMARY_CARD_CSS, SUMMARY_CARD_JS } from "./card-assets.mjs";

function parseDataDirArg(argv) {
  for (const arg of argv.slice(2)) {
    if (arg.startsWith("--data-dir=")) {
      const val = arg.slice("--data-dir=".length).trim();
      if (val) return val;
    }
  }
  return (
    process.env.PLUGIN_DATA?.trim() ||
    path.join(os.homedir(), ".gemini", "antigravity", "plugin_data", "summary-card")
  );
}

export const DATA_DIR = parseDataDirArg(process.argv);
export const PID_PATH = path.join(DATA_DIR, "summary-daemon.pid");
export const SOCK_PATH = path.join(DATA_DIR, "summary.sock");
export const SUMMARIES_DIR = path.join(DATA_DIR, "summaries");
export const CONFIG_PATH = path.join(DATA_DIR, "config.json");
export const LOG_PATH = path.join(DATA_DIR, "summary-daemon.log");

export const KEY_DIR = path.join(os.homedir(), ".config", "agy-summary-card");
export const KEY_PATH = path.join(KEY_DIR, "gemini_api_key");
const BRAIN_DIR = path.join(os.homedir(), ".gemini", "antigravity", "brain");

export function getDevToolsPortPath() {
  if (process.platform === "darwin") {
    return path.join(os.homedir(), "Library", "Application Support", "Antigravity", "DevToolsActivePort");
  }
  if (process.platform === "win32") {
    const appData = process.env.APPDATA || path.join(os.homedir(), "AppData", "Roaming");
    return path.join(appData, "Antigravity", "DevToolsActivePort");
  }
  return path.join(os.homedir(), ".config", "Antigravity", "DevToolsActivePort");
}

export const VALID_PALETTES = new Set([
  "oatCream",
  "mistBlue",
  "dustyRose",
  "sageGreen",
  "warmTaupe",
  "mutedLavender"
]);

export function normalizePalette(val) {
  const s = typeof val === "string" ? val.trim() : "";
  return VALID_PALETTES.has(s) ? s : "oatCream";
}

export const DEFAULT_CONFIG = {
  enabled: true,
  autoUpdate: true,
  model: "gemini-3.8-flash",
  palette: "oatCream",
  collapsed: false
};

const KNOWN_MAIN_CONV_IDS = new Set();
const IN_FLIGHT = new Map();
const CDP_CLIENTS = new Map(); // targetId -> { ws, url, nextId, activeConvId, newDocReqId, newDocScriptId }

let server = null;
let cdpTimer = null;
let shuttingDown = false;

function ensureDir(dir, mode = 0o755) {
  fs.mkdirSync(dir, { recursive: true, mode });
}

function logLine(msg) {
  try {
    ensureDir(DATA_DIR);
    fs.appendFileSync(LOG_PATH, `[${new Date().toISOString()}] ${msg}\n`, "utf8");
  } catch {}
}

function readJsonSafe(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const raw = fs.readFileSync(filePath, "utf8");
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function writeJsonAtomic(filePath, data) {
  ensureDir(path.dirname(filePath));
  const tmp = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2) + "\n", { encoding: "utf8", mode: 0o644 });
  fs.renameSync(tmp, filePath);
}

function loadConfig() {
  const cfg = readJsonSafe(CONFIG_PATH, {});
  return {
    enabled: cfg.enabled !== false,
    autoUpdate: cfg.autoUpdate !== false,
    model: typeof cfg.model === "string" && cfg.model.trim() ? cfg.model.trim() : DEFAULT_CONFIG.model,
    palette: normalizePalette(cfg.palette),
    collapsed: cfg.collapsed === true
  };
}

function saveConfig(nextCfg) {
  const normalized = {
    enabled: nextCfg.enabled !== false,
    autoUpdate: nextCfg.autoUpdate !== false,
    model: typeof nextCfg.model === "string" && nextCfg.model.trim() ? nextCfg.model.trim() : DEFAULT_CONFIG.model,
    palette: normalizePalette(nextCfg.palette),
    collapsed: nextCfg.collapsed === true
  };
  writeJsonAtomic(CONFIG_PATH, normalized);
  return normalized;
}

function readApiKey() {
  try {
    if (!fs.existsSync(KEY_PATH)) return "";
    const key = fs.readFileSync(KEY_PATH, "utf8").trim();
    return key.length >= 20 ? key : "";
  } catch {
    return "";
  }
}

function sanitizeConvId(convId) {
  const s = String(convId || "").trim();
  return /^[a-zA-Z0-9_-]{6,128}$/.test(s) ? s : "";
}

function summaryPathFor(convId) {
  const cid = sanitizeConvId(convId);
  if (!cid) return "";
  return path.join(SUMMARIES_DIR, `${cid}.json`);
}

function loadSummary(convId) {
  const p = summaryPathFor(convId);
  if (!p) return null;
  return readJsonSafe(p, null);
}

function saveSummary(convId, summaryObj) {
  const p = summaryPathFor(convId);
  if (!p) return;
  writeJsonAtomic(p, summaryObj);
}

function pingExistingSocket() {
  return new Promise((resolve) => {
    if (!fs.existsSync(SOCK_PATH)) {
      resolve(false);
      return;
    }
    const client = net.createConnection(SOCK_PATH);
    let buf = "";
    const timer = setTimeout(() => {
      try { client.destroy(); } catch {}
      resolve(false);
    }, 350);
    client.on("connect", () => {
      try { client.write('{"cmd":"ping"}\n'); } catch {}
    });
    client.on("data", (chunk) => {
      buf += chunk.toString("utf8");
      if (buf.includes("\n")) {
        clearTimeout(timer);
        try { client.end(); } catch {}
        try {
          const obj = JSON.parse(buf.split("\n")[0]);
          resolve(Boolean(obj && obj.ok));
        } catch {
          resolve(false);
        }
      }
    });
    client.on("error", () => {
      clearTimeout(timer);
      resolve(false);
    });
  });
}

export function detectProxyConfig() {
  if (process.platform === "darwin") {
    try {
      const out = execFileSync("scutil", ["--proxy"], { encoding: "utf8", timeout: 2000 });
      const httpEnabled = /HTTPEnable\s*:\s*1\b/.test(out);
      const httpHost = out.match(/HTTPProxy\s*:\s*([^\s\r\n]+)/)?.[1] || "";
      const httpPort = Number(out.match(/HTTPPort\s*:\s*(\d+)/)?.[1] || 0);
      if (httpEnabled && httpHost && httpPort > 0) {
        return { host: httpHost, port: httpPort };
      }
      const httpsEnabled = /HTTPSEnable\s*:\s*1\b/.test(out);
      const httpsHost = out.match(/HTTPSProxy\s*:\s*([^\s\r\n]+)/)?.[1] || "";
      const httpsPort = Number(out.match(/HTTPSPort\s*:\s*(\d+)/)?.[1] || 0);
      if (httpsEnabled && httpsHost && httpsPort > 0) {
        return { host: httpsHost, port: httpsPort };
      }
    } catch {}
  }

  const envProxy =
    process.env.HTTPS_PROXY ||
    process.env.https_proxy ||
    process.env.HTTP_PROXY ||
    process.env.http_proxy ||
    "";
  if (envProxy) {
    try {
      const url = new URL(envProxy.includes("://") ? envProxy : `http://${envProxy}`);
      if (url.hostname) {
        return { host: url.hostname, port: Number(url.port) || 80 };
      }
    } catch {}
  }
  return null;
}

function connectTlsThroughHttpProxy(proxy, targetHost, targetPort, timeoutMs) {
  return new Promise((resolve, reject) => {
    let settled = false;
    const fail = (err) => {
      if (settled) return;
      settled = true;
      reject(err);
    };

    const connectReq = http.request({
      host: proxy.host,
      port: proxy.port,
      method: "CONNECT",
      path: `${targetHost}:${targetPort}`,
      headers: {
        Host: `${targetHost}:${targetPort}`
      }
    });

    const timer = setTimeout(() => {
      try { connectReq.destroy(); } catch {}
      fail(new Error("代理隧道连接超时"));
    }, timeoutMs);

    connectReq.on("connect", (res, socket) => {
      if (res.statusCode !== 200) {
        clearTimeout(timer);
        try { socket.destroy(); } catch {}
        fail(new Error(`代理 CONNECT 失败：HTTP ${res.statusCode}`));
        return;
      }
      const tlsSocket = tls.connect({
        socket,
        servername: targetHost
      });
      tlsSocket.once("secureConnect", () => {
        clearTimeout(timer);
        if (!settled) {
          settled = true;
          resolve(tlsSocket);
        }
      });
      tlsSocket.once("error", (err) => {
        clearTimeout(timer);
        try { tlsSocket.destroy(); } catch {}
        fail(err);
      });
    });

    connectReq.on("error", (err) => {
      clearTimeout(timer);
      fail(err);
    });

    connectReq.end();
  });
}

export async function postGeminiJson({ model, apiKey, payload, timeoutMs = 25000 }) {
  const targetHost = "generativelanguage.googleapis.com";
  const reqPath = `/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const bodyStr = JSON.stringify(payload);
  const proxy = detectProxyConfig();

  let tlsSocket = null;
  if (proxy) {
    tlsSocket = await connectTlsThroughHttpProxy(proxy, targetHost, 443, timeoutMs);
  }

  return new Promise((resolve, reject) => {
    let settled = false;
    const done = (fn, arg) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      fn(arg);
    };

    const options = {
      hostname: targetHost,
      port: 443,
      path: reqPath,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept-Encoding": "identity",
        "Content-Length": Buffer.byteLength(bodyStr, "utf8"),
        "x-goog-api-key": apiKey
      }
    };
    if (tlsSocket) {
      options.agent = false;
      options.createConnection = () => tlsSocket;
    }

    const req = https.request(options, (res) => {
      const chunks = [];
      res.on("data", (c) => chunks.push(c));
      res.on("end", () => {
        const text = Buffer.concat(chunks).toString("utf8");
        let json = null;
        try { json = JSON.parse(text); } catch {}
        if (res.statusCode < 200 || res.statusCode >= 300) {
          const msg = json?.error?.message || `HTTP ${res.statusCode}`;
          done(reject, new Error(msg));
          return;
        }
        if (!json) {
          done(reject, new Error("Gemini 返回内容非合法 JSON"));
          return;
        }
        done(resolve, json);
      });
    });

    const timer = setTimeout(() => {
      try { req.destroy(); } catch {}
      if (tlsSocket) {
        try { tlsSocket.destroy(); } catch {}
      }
      done(reject, new Error("请求 Gemini API 超时（25 秒）"));
    }, timeoutMs);

    req.on("error", (err) => {
      if (tlsSocket) {
        try { tlsSocket.destroy(); } catch {}
      }
      done(reject, err);
    });

    req.write(bodyStr);
    req.end();
  });
}

export function supportsThinkingLevel(model) {
  return /^gemini-(?:3\.8|3\.6|2\.5)-(?:flash|pro)$/i.test(String(model || "").trim());
}

function parseJsonWithFallback(rawText) {
  const s = String(rawText || "").trim();
  try {
    return JSON.parse(s);
  } catch {
    const match = s.match(/\{[\s\S]*\}/);
    if (match) {
      return JSON.parse(match[0]);
    }
    throw new Error("模型未返回有效 JSON 摘要");
  }
}

function extractCandidateText(respJson) {
  const parts = respJson?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts)) return "";
  const nonThought = parts.filter((p) => p && typeof p.text === "string" && !p.thought).map((p) => p.text);
  if (nonThought.length) return nonThought.join("\n").trim();
  return parts.filter((p) => p && typeof p.text === "string").map((p) => p.text).join("\n").trim();
}

function truncateText(str, maxLen) {
  const s = String(str || "").replace(/\r\n/g, "\n").trim();
  if (s.length <= maxLen) return s;
  return s.slice(0, maxLen) + "…";
}

function loadFullContentMap(transcriptPath) {
  const fullPath = path.join(path.dirname(transcriptPath), "transcript_full.jsonl");
  const map = new Map();
  if (!fs.existsSync(fullPath)) return map;
  try {
    const raw = fs.readFileSync(fullPath, "utf8");
    for (const line of raw.split("\n")) {
      if (!line.trim()) continue;
      try {
        const obj = JSON.parse(line);
        if (typeof obj.step_index === "number" && typeof obj.content === "string") {
          map.set(obj.step_index, obj.content);
        }
      } catch {}
    }
  } catch {}
  return map;
}

function resolveTranscriptPath(convId, hintPath) {
  if (hintPath && typeof hintPath === "string") {
    const normalized = path.resolve(hintPath);
    if (path.basename(normalized) === "transcript.jsonl" && fs.existsSync(normalized)) {
      return normalized;
    }
  }
  const cid = sanitizeConvId(convId);
  if (!cid) return "";
  const candidate = path.join(BRAIN_DIR, cid, ".system_generated", "logs", "transcript.jsonl");
  return fs.existsSync(candidate) ? candidate : "";
}

function parseTranscript(transcriptPath) {
  const raw = fs.readFileSync(transcriptPath, "utf8");
  const entries = [];
  let needsFull = false;

  for (const line of raw.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    try {
      const obj = JSON.parse(trimmed);
      if (Array.isArray(obj.truncated_fields) && obj.truncated_fields.includes("content")) {
        if (obj.source === "USER_EXPLICIT" || obj.source === "MODEL" || obj.source === "SYSTEM_SDK" || obj.source === "SYSTEM") {
          needsFull = true;
        }
      }
      entries.push(obj);
    } catch {}
  }

  const fullMap = needsFull ? loadFullContentMap(transcriptPath) : null;
  const getContent = (entry) => {
    if (
      fullMap &&
      Array.isArray(entry.truncated_fields) &&
      entry.truncated_fields.includes("content") &&
      fullMap.has(entry.step_index)
    ) {
      return fullMap.get(entry.step_index);
    }
    return typeof entry.content === "string" ? entry.content : "";
  };

  let isSubagentTranscript = false;
  for (const entry of entries.slice(0, 6)) {
    if (entry.type === "SYSTEM_MESSAGE") {
      const txt = getContent(entry);
      if (txt.includes("<subagent_reminder>") || txt.includes("You are running as a subagent")) {
        isSubagentTranscript = true;
        break;
      }
    }
  }

  const userIndices = [];
  for (let i = 0; i < entries.length; i++) {
    const e = entries[i];
    if (e.source === "USER_EXPLICIT" && e.type === "USER_INPUT") {
      const txt = getContent(e).trim();
      if (i === 0 || userIndices.length === 0) {
        if (txt.includes("<subagent_reminder>") || txt.includes("You are running as a subagent")) {
          isSubagentTranscript = true;
        }
      }
      userIndices.push(i);
    }
  }

  const turns = [];
  for (let u = 0; u < userIndices.length; u++) {
    const startIdx = userIndices[u];
    const endIdx = u + 1 < userIndices.length ? userIndices[u + 1] : entries.length;
    const userEntry = entries[startIdx];
    const userText = getContent(userEntry).trim();

    let aiPlannerEntry = null;
    let aiFallbackEntry = null;
    for (let j = startIdx + 1; j < endIdx; j++) {
      const e = entries[j];
      if (e.source === "MODEL") {
        const c = getContent(e).trim();
        if (c) {
          if (e.type !== "GENERIC") {
            aiPlannerEntry = { entry: e, content: c };
          }
          aiFallbackEntry = { entry: e, content: c };
        }
      }
    }
    const pickedAi = aiPlannerEntry || aiFallbackEntry;
    const stepIndex = pickedAi
      ? Number(pickedAi.entry.step_index ?? userEntry.step_index ?? 0)
      : Number(userEntry.step_index ?? 0);

    turns.push({
      stepIndex,
      userText,
      aiText: pickedAi ? pickedAi.content : ""
    });
  }

  return { isSubagentTranscript, turns };
}

function buildTurnsPromptText(turns, perMsgMax, totalMax) {
  const blocks = [];
  let used = 0;
  for (const t of turns) {
    const uPart = t.userText ? `用户：${truncateText(t.userText, perMsgMax)}` : "";
    const aPart = t.aiText ? `助手：${truncateText(t.aiText, perMsgMax)}` : "";
    const chunk = [uPart, aPart].filter(Boolean).join("\n");
    if (!chunk) continue;
    if (used + chunk.length > totalMax && blocks.length > 0) {
      break;
    }
    blocks.push(chunk);
    used += chunk.length;
  }
  return blocks.join("\n\n---\n\n");
}

function selectFullTurns(turns) {
  if (turns.length <= 10) return turns;
  const head = turns.slice(0, 2);
  const tail = turns.slice(-8);
  const seen = new Set(head);
  const merged = [...head];
  for (const t of tail) {
    if (!seen.has(t)) {
      seen.add(t);
      merged.push(t);
    }
  }
  return merged;
}

function totalTurnsChars(turns) {
  return turns.reduce((acc, t) => acc + (t.userText?.length || 0) + (t.aiText?.length || 0), 0);
}

async function runGeminiSummary({ model, apiKey, existingSummary, turns, incremental }) {
  const systemPrompt = [
    "你是桌面端侧边/角落悬浮「对话实时摘要浮卡」的后台提炼助手。",
    "请严格用简洁、自然、人话的中文输出一个 JSON 对象，包含三个字段：",
    '1. "pill": 12~20个汉字的极简胶囊短句，概括当前对话所在阶段或核心成果（不要用 emoji、不要标点堆砌）。',
    '2. "now": 55~110字现状白话，说清目前已经完成了什么、正在处理或卡在哪里，保留关键文件路径、核心数字与已拍板结论，严禁客套废话。',
    '3. "next": 25~55字明确下一步动作；如果对话已经收尾且无后续动作，请明确写「当前事项已收尾，无需后续操作」。',
    "仅输出合法 JSON，不要 Markdown 代码块包裹。"
  ].join("\n");

  let userPrompt = "";
  if (incremental && existingSummary) {
    const newText = buildTurnsPromptText(turns, 1200, 5000);
    userPrompt = [
      "【此前摘要】",
      `现状：${existingSummary.now || ""}`,
      `下一步：${existingSummary.next || ""}`,
      "",
      "【新增对话进展】",
      newText,
      "",
      "请结合此前摘要与新增对话进展，更新并输出最新 JSON 摘要。"
    ].join("\n");
  } else {
    const picked = selectFullTurns(turns);
    const fullText = buildTurnsPromptText(picked, 1200, 8000);
    userPrompt = [
      "【对话记录】",
      fullText,
      "",
      "请提炼并输出最新 JSON 摘要。"
    ].join("\n");
  }

  const generationConfig = {
    temperature: 0.2,
    responseMimeType: "application/json"
  };
  if (supportsThinkingLevel(model)) {
    generationConfig.thinkingConfig = { thinkingLevel: "LOW" };
  }

  const respJson = await postGeminiJson({
    model,
    apiKey,
    payload: {
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: [{ role: "user", parts: [{ text: userPrompt }] }],
      generationConfig
    }
  });

  const rawText = extractCandidateText(respJson);
  const parsed = parseJsonWithFallback(rawText);
  const pill = String(parsed?.pill || "").trim();
  const now = String(parsed?.now || "").trim();
  const next = String(parsed?.next || "").trim();
  if (!now) {
    throw new Error("模型返回的摘要缺少现状内容");
  }
  return {
    pill: pill || truncateText(now, 18),
    now,
    next: next || "继续推进当前对话中的下一步事项"
  };
}

function buildPayloadForConv(convId, extra = {}) {
  const cid = sanitizeConvId(convId);
  const config = loadConfig();
  const keyConfigured = Boolean(readApiKey());
  const summary = cid ? loadSummary(cid) : null;
  return {
    convId: cid,
    summary,
    config,
    keyConfigured,
    updating: IN_FLIGHT.has(cid),
    error: null,
    ...extra
  };
}

function sendCdpMethod(client, method, params) {
  if (!client || !client.ws || client.ws.readyState !== 1) return null;
  const id = client.nextId++;
  try {
    client.ws.send(JSON.stringify(params !== undefined ? { id, method, params } : { id, method }));
    return id;
  } catch {
    return null;
  }
}

function sendCdpEvaluate(client, expression) {
  return sendCdpMethod(client, "Runtime.evaluate", { expression, returnByValue: false });
}

function buildInjectionCode() {
  return `(() => {
    try { window.__agySummaryDispose && window.__agySummaryDispose(); } catch {}
    function mountAgyScStyle() {
      try {
        var styleId = "agy-sc-style";
        var oldStyle = document.getElementById(styleId);
        if (oldStyle) oldStyle.remove();
        var host = document.head || document.documentElement;
        if (!host) return false;
        var style = document.createElement("style");
        style.id = styleId;
        style.textContent = ${JSON.stringify(SUMMARY_CARD_CSS)};
        host.appendChild(style);
        return true;
      } catch {
        return false;
      }
    }
    if (!mountAgyScStyle() && typeof document !== "undefined") {
      document.addEventListener("DOMContentLoaded", mountAgyScStyle, { once: true });
    }
    ${SUMMARY_CARD_JS}
  })();`;
}

function disposeOnClient(client) {
  if (!client || !client.ws || client.ws.readyState !== 1) return;
  if (client.newDocScriptId) {
    sendCdpMethod(client, "Page.removeScriptToEvaluateOnNewDocument", {
      identifier: client.newDocScriptId
    });
    client.newDocScriptId = null;
  }
  sendCdpEvaluate(client, "try { window.__agySummaryDispose && window.__agySummaryDispose(); } catch {}");
}

function disposeAllClientsAndExit() {
  if (shuttingDown) return;
  for (const client of CDP_CLIENTS.values()) {
    disposeOnClient(client);
  }
  setTimeout(() => {
    shutdown();
  }, 180);
}

function broadcastPayload(payload) {
  const expr = `try { window.__agySummaryReceive && window.__agySummaryReceive(${JSON.stringify(payload)}); } catch {}`;
  for (const client of CDP_CLIENTS.values()) {
    sendCdpEvaluate(client, expr);
  }
}

function pushConvStateToClient(client, convId, extra = {}) {
  const payload = buildPayloadForConv(convId, extra);
  const expr = `try { window.__agySummaryReceive && window.__agySummaryReceive(${JSON.stringify(payload)}); } catch {}`;
  sendCdpEvaluate(client, expr);
}

function broadcastConfigUpdate() {
  const config = loadConfig();
  if (config.enabled === false) {
    disposeAllClientsAndExit();
    return;
  }
  const keyConfigured = Boolean(readApiKey());
  for (const client of CDP_CLIENTS.values()) {
    const cid = client.activeConvId || "";
    const payload = {
      convId: cid,
      summary: cid ? loadSummary(cid) : null,
      config,
      keyConfigured,
      updating: cid ? IN_FLIGHT.has(cid) : false,
      error: null
    };
    const expr = `try { window.__agySummaryReceive && window.__agySummaryReceive(${JSON.stringify(payload)}); } catch {}`;
    sendCdpEvaluate(client, expr);
  }
}

async function summarize(convId, mode = "auto", transcriptHint = "") {
  const cid = sanitizeConvId(convId);
  if (!cid) return { skipped: true, reason: "invalid_conv" };

  if (IN_FLIGHT.has(cid)) {
    if (mode === "manual") {
      return IN_FLIGHT.get(cid);
    }
    return { skipped: true, reason: "in_flight" };
  }

  const job = (async () => {
    const config = loadConfig();
    if (config.enabled === false) {
      return { skipped: true, reason: "widget_disabled" };
    }
    if (mode === "auto" && !config.autoUpdate) {
      return { skipped: true, reason: "auto_disabled" };
    }

    const apiKey = readApiKey();
    if (!apiKey) {
      if (mode === "manual") {
        broadcastPayload(buildPayloadForConv(cid, { updating: false, error: "未配置 Gemini API Key" }));
      }
      return { skipped: true, reason: "no_key" };
    }

    const tPath = resolveTranscriptPath(cid, transcriptHint);
    if (!tPath) {
      if (mode === "manual") {
        broadcastPayload(buildPayloadForConv(cid, { updating: false, error: "暂未找到本对话记录文件" }));
      }
      return { skipped: true, reason: "no_transcript" };
    }

    const { isSubagentTranscript, turns } = parseTranscript(tPath);
    if (mode === "auto") {
      if (isSubagentTranscript) {
        return { skipped: true, reason: "subagent" };
      }
      if (KNOWN_MAIN_CONV_IDS.size > 0 && !KNOWN_MAIN_CONV_IDS.has(cid)) {
        return { skipped: true, reason: "not_main_window" };
      }
    }

    if (!turns.length) {
      if (mode === "manual") {
        broadcastPayload(buildPayloadForConv(cid, { updating: false, error: "对话尚未产生有效问答轮次" }));
      }
      return { skipped: true, reason: "no_turns" };
    }

    const existing = loadSummary(cid);
    const hasIncremental =
      mode === "auto" && existing && typeof existing.lastStep === "number";
    const newTurns = hasIncremental
      ? turns.filter((t) => t.stepIndex > existing.lastStep)
      : turns;

    if (mode === "auto") {
      if (hasIncremental) {
        const newChars = totalTurnsChars(newTurns);
        if (newChars < 80) {
          return { skipped: true, reason: "delta_too_small" };
        }
        const lastAutoMs = Number(existing.lastAutoAt || Date.parse(existing.updatedAt || "") || 0);
        if (lastAutoMs > 0 && Date.now() - lastAutoMs < 45000 && newChars < 200) {
          return { skipped: true, reason: "cooldown" };
        }
      } else {
        const allChars = totalTurnsChars(turns);
        if (allChars < 80 || (turns.length === 1 && allChars < 120)) {
          return { skipped: true, reason: "first_too_short" };
        }
      }
    }

    const useIncremental = Boolean(hasIncremental && newTurns.length > 0);
    const feedTurns = useIncremental ? newTurns : turns;
    const latestStep = turns[turns.length - 1].stepIndex;

    broadcastPayload(buildPayloadForConv(cid, { updating: true, error: null }));

    try {
      const result = await runGeminiSummary({
        model: config.model,
        apiKey,
        existingSummary: existing,
        turns: feedTurns,
        incremental: useIncremental
      });

      const nextSummary = {
        convId: cid,
        pill: result.pill,
        now: result.now,
        next: result.next,
        lastStep: latestStep,
        turnCount: turns.length,
        model: config.model,
        updatedAt: new Date().toISOString(),
        lastAutoAt: mode === "auto" ? Date.now() : (existing?.lastAutoAt || 0)
      };

      saveSummary(cid, nextSummary);
      IN_FLIGHT.delete(cid);
      broadcastPayload(buildPayloadForConv(cid, { summary: nextSummary, updating: false, error: null }));
      return { ok: true, summary: nextSummary };
    } catch (err) {
      logLine(`summarize error (${cid}, ${mode}): ${err.message}`);
      IN_FLIGHT.delete(cid);
      if (mode === "manual") {
        broadcastPayload(buildPayloadForConv(cid, { updating: false, error: err.message || "总结生成失败" }));
      } else {
        broadcastPayload(buildPayloadForConv(cid, { updating: false, error: null }));
      }
      return { ok: false, error: err.message };
    }
  })();

  IN_FLIGHT.set(cid, job);
  try {
    return await job;
  } finally {
    if (IN_FLIGHT.get(cid) === job) {
      IN_FLIGHT.delete(cid);
    }
  }
}

async function handleSocketCommand(msg) {
  const cmd = String(msg?.cmd || "").trim();
  if (cmd === "ping") {
    return { ok: true, pid: process.pid };
  }
  if (cmd === "disable") {
    disposeAllClientsAndExit();
    return { ok: true, disabling: true };
  }
  if (cmd === "reload_config") {
    const cfg = loadConfig();
    broadcastConfigUpdate();
    return { ok: true, config: cfg, keyConfigured: Boolean(readApiKey()) };
  }
  if (cmd === "stop") {
    const cid = sanitizeConvId(msg.convId);
    if (cid) {
      void summarize(cid, "auto", msg.transcriptPath || "");
    }
    return { ok: true, accepted: Boolean(cid) };
  }
  if (cmd === "test_key") {
    const apiKey = readApiKey();
    if (!apiKey) {
      return { ok: false, message: "尚未保存 Gemini API Key" };
    }
    const cfg = loadConfig();
    const model = typeof msg.model === "string" && msg.model.trim() ? msg.model.trim() : cfg.model;
    const t0 = Date.now();
    try {
      const generationConfig = {
        temperature: 0,
        maxOutputTokens: 32,
        responseMimeType: "application/json"
      };
      if (supportsThinkingLevel(model)) {
        generationConfig.thinkingConfig = { thinkingLevel: "LOW" };
      }
      await postGeminiJson({
        model,
        apiKey,
        payload: {
          contents: [{ role: "user", parts: [{ text: '请仅返回 {"ok":true}' }] }],
          generationConfig
        },
        timeoutMs: 25000
      });
      return {
        ok: true,
        message: "连通成功",
        model,
        latencyMs: Date.now() - t0
      };
    } catch (err) {
      return {
        ok: false,
        message: err?.message || "连接 Gemini 失败",
        model,
        latencyMs: Date.now() - t0
      };
    }
  }
  return { ok: false, message: `未知指令: ${cmd}` };
}

function startUnixServer() {
  ensureDir(DATA_DIR);
  try {
    if (fs.existsSync(SOCK_PATH)) fs.unlinkSync(SOCK_PATH);
  } catch {}

  server = net.createServer((socket) => {
    let buffer = "";
    socket.on("data", (chunk) => {
      buffer += chunk.toString("utf8");
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        let parsed = null;
        try {
          parsed = JSON.parse(trimmed);
        } catch {
          try { socket.write(JSON.stringify({ ok: false, message: "invalid json" }) + "\n"); } catch {}
          continue;
        }
        Promise.resolve(handleSocketCommand(parsed))
          .then((res) => {
            try {
              socket.write(JSON.stringify(res) + "\n");
              if (parsed?.cmd === "test_key" || parsed?.cmd === "ping" || parsed?.cmd === "disable") {
                socket.end();
              }
            } catch {}
          })
          .catch((err) => {
            try {
              socket.write(JSON.stringify({ ok: false, message: err?.message || "internal error" }) + "\n");
            } catch {}
          });
      }
    });
    socket.on("error", () => {});
  });

  server.listen(SOCK_PATH, () => {
    try { fs.chmodSync(SOCK_PATH, 0o600); } catch {}
  });
}

function handleBridgeMessage(client, payloadStr) {
  let req = null;
  try {
    req = JSON.parse(payloadStr || "{}");
  } catch {
    return;
  }
  if (!req || typeof req !== "object") return;

  if (Array.isArray(req.mainConvIds)) {
    for (const id of req.mainConvIds) {
      const clean = sanitizeConvId(id);
      if (clean) KNOWN_MAIN_CONV_IDS.add(clean);
    }
  }

  const cid = sanitizeConvId(req.convId);
  if (cid) {
    KNOWN_MAIN_CONV_IDS.add(cid);
    client.activeConvId = cid;
  }

  const action = String(req.action || "");
  if (action === "sync") {
    pushConvStateToClient(client, cid || client.activeConvId || "");
  } else if (action === "refresh") {
    if (!cid) return;
    pushConvStateToClient(client, cid, { updating: true, error: null });
    void summarize(cid, "manual");
  } else if (action === "setAuto") {
    const cfg = loadConfig();
    cfg.autoUpdate = Boolean(req.value);
    saveConfig(cfg);
    broadcastConfigUpdate();
  } else if (action === "setCollapsed") {
    const cfg = loadConfig();
    cfg.collapsed = Boolean(req.value);
    saveConfig(cfg);
    broadcastConfigUpdate();
  }
}

function attachCdpTarget(target) {
  const targetId = String(target.id || target.webSocketDebuggerUrl);
  if (CDP_CLIENTS.has(targetId) || typeof WebSocket !== "function") return;

  let ws = null;
  try {
    ws = new WebSocket(target.webSocketDebuggerUrl);
  } catch {
    return;
  }

  const client = {
    ws,
    url: target.url || "",
    nextId: 1,
    activeConvId: "",
    newDocReqId: null,
    newDocScriptId: null
  };
  CDP_CLIENTS.set(targetId, client);

  const cleanup = () => {
    if (CDP_CLIENTS.get(targetId) === client) {
      CDP_CLIENTS.delete(targetId);
    }
  };

  ws.addEventListener("open", () => {
    try {
      sendCdpMethod(client, "Runtime.enable");
      sendCdpMethod(client, "Page.enable");
      sendCdpMethod(client, "Runtime.addBinding", { name: "__agySummaryBridge" });

      const cfg = loadConfig();
      if (cfg.enabled !== false) {
        const injection = buildInjectionCode();
        sendCdpEvaluate(client, injection);
        client.newDocReqId = sendCdpMethod(client, "Page.addScriptToEvaluateOnNewDocument", {
          source: injection
        });
      } else {
        disposeOnClient(client);
      }
    } catch {}
  });

  ws.addEventListener("message", (event) => {
    let msg = null;
    try {
      msg = JSON.parse(typeof event.data === "string" ? event.data : String(event.data));
    } catch {
      return;
    }
    if (msg?.id && msg.id === client.newDocReqId && msg.result?.identifier) {
      client.newDocScriptId = msg.result.identifier;
    }
    if (msg?.method === "Runtime.bindingCalled" && msg.params?.name === "__agySummaryBridge") {
      handleBridgeMessage(client, msg.params.payload);
    }
  });

  ws.addEventListener("close", cleanup);
  ws.addEventListener("error", cleanup);
}

async function pollCdpTargets() {
  if (shuttingDown) return;
  try {
    const devToolsPortPath = getDevToolsPortPath();
    if (!fs.existsSync(devToolsPortPath)) return;
    const port = Number(fs.readFileSync(devToolsPortPath, "utf8").split(/\r?\n/)[0]);
    if (!Number.isInteger(port) || port < 1 || port > 65535) return;

    const res = await fetch(`http://127.0.0.1:${port}/json/list`, {
      signal: AbortSignal.timeout(1200)
    });
    if (!res.ok) return;
    const targets = await res.json();
    if (!Array.isArray(targets)) return;

    const validTargets = targets.filter((t) => {
      if (t?.type !== "page" || !t?.webSocketDebuggerUrl) return false;
      const url = String(t.url || "");
      if (
        url.startsWith("devtools://") ||
        url.startsWith("agy-mcp-app://") ||
        url.startsWith("chrome-extension://") ||
        url.startsWith("data:")
      ) {
        return false;
      }
      return /^https?:\/\//i.test(url);
    });

    const validIds = new Set(validTargets.map((t) => String(t.id || t.webSocketDebuggerUrl)));
    for (const [id, client] of CDP_CLIENTS.entries()) {
      if (!validIds.has(id) || client.ws.readyState > 1) {
        try { client.ws.close(); } catch {}
        CDP_CLIENTS.delete(id);
      }
    }

    for (const target of validTargets) {
      attachCdpTarget(target);
    }
  } catch {}
}

function shutdown() {
  if (shuttingDown) return;
  shuttingDown = true;
  if (cdpTimer) clearInterval(cdpTimer);
  for (const client of CDP_CLIENTS.values()) {
    try { client.ws.close(); } catch {}
  }
  CDP_CLIENTS.clear();
  try { server?.close(); } catch {}
  try {
    if (fs.existsSync(SOCK_PATH)) fs.unlinkSync(SOCK_PATH);
  } catch {}
  try {
    if (fs.existsSync(PID_PATH) && Number(fs.readFileSync(PID_PATH, "utf8").trim()) === process.pid) {
      fs.unlinkSync(PID_PATH);
    }
  } catch {}
  process.exit(0);
}

async function main() {
  ensureDir(DATA_DIR);
  ensureDir(SUMMARIES_DIR);

  const alreadyRunning = await pingExistingSocket();
  if (alreadyRunning) {
    process.exit(0);
  }

  if (!fs.existsSync(CONFIG_PATH)) {
    saveConfig(DEFAULT_CONFIG);
  }
  const cfg = loadConfig();
  if (cfg.enabled === false) {
    process.exit(0);
  }

  fs.writeFileSync(PID_PATH, `${process.pid}\n`, { encoding: "utf8", mode: 0o644 });

  startUnixServer();
  void pollCdpTargets();
  cdpTimer = setInterval(() => {
    void pollCdpTargets();
  }, 3000);

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  main().catch((err) => {
    logLine(`fatal: ${err?.stack || err}`);
    process.exit(1);
  });
}
