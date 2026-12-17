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
export const HANDOFFS_DIR = path.join(DATA_DIR, "handoffs");
export const CONFIG_PATH = path.join(DATA_DIR, "config.json");
export const LOG_PATH = path.join(DATA_DIR, "summary-daemon.log");

export const KEY_DIR = path.join(os.homedir(), ".config", "agy-summary-card");
export const KEY_PATH = path.join(KEY_DIR, "gemini_api_key");
const BRAIN_DIR = path.join(os.homedir(), ".gemini", "antigravity", "brain");

function isDaemonNeeded() {
  const cfg = loadConfig();
  return cfg.enabled !== false;
}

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

export function normalizeBaseUrl(val) {
  const s = typeof val === "string" ? val.trim() : "";
  if (!s) return "";
  try {
    const u = new URL(s);
    if (u.protocol !== "http:" && u.protocol !== "https:") return "";
    return s.replace(/\/+$/, "");
  } catch {
    return "";
  }
}

export function isValidBaseUrlInput(val) {
  const s = typeof val === "string" ? val.trim() : "";
  if (!s) return true;
  return Boolean(normalizeBaseUrl(s));
}

export function isLoopbackHost(hostname) {
  const h = String(hostname || "").trim().toLowerCase().replace(/^\[|\]$/g, "");
  return h === "localhost" || h === "127.0.0.1" || h === "::1" || h.endsWith(".localhost");
}

export function isLoopbackBaseUrl(baseUrl) {
  const norm = normalizeBaseUrl(baseUrl);
  if (!norm) return false;
  try {
    return isLoopbackHost(new URL(norm).hostname);
  } catch {
    return false;
  }
}

export function resolveChatCompletionsUrl(baseUrl) {
  const norm = normalizeBaseUrl(baseUrl);
  if (!norm) throw new Error("Base URL 无效，需以 http:// 或 https:// 开头");
  const u = new URL(norm);
  const cleanPath = u.pathname.replace(/\/+$/, "");
  if (cleanPath.endsWith("/chat/completions")) {
    u.pathname = cleanPath;
  } else if (cleanPath && cleanPath !== "/") {
    u.pathname = `${cleanPath}/chat/completions`;
  } else {
    u.pathname = "/v1/chat/completions";
  }
  return u;
}

export const DEFAULT_CONFIG = {
  enabled: true,
  autoUpdate: true,
  model: "deepseek/deepseek-v4.1-flash-1214",
  baseUrl: "",
  palette: "oatCream",
  collapsed: false
};

const KNOWN_MAIN_CONV_IDS = new Set();
const IN_FLIGHT = new Map();
const HANDOFF_IN_FLIGHT = new Map();
const HANDOFF_WATCHERS = new Map();
const CDP_CLIENTS = new Map(); // targetId -> { ws, url, nextId, activeConvId, newDocReqId, newDocScriptId }

let server = null;
let cdpTimer = null;
let shuttingDown = false;
let ownSocketIno = 0;

const HANDOFF_API_MODEL = "gemini-4-hydrogen";
const HANDOFF_OPENROUTER_MODEL = "z-ai/glm-5.3";
const OPENROUTER_KEY_FILE = path.join(KEY_DIR, "openrouter_api_key");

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
    baseUrl: normalizeBaseUrl(cfg.baseUrl),
    palette: normalizePalette(cfg.palette),
    collapsed: cfg.collapsed === true
  };
}

function saveConfig(nextCfg) {
  const normalized = {
    enabled: nextCfg.enabled !== false,
    autoUpdate: nextCfg.autoUpdate !== false,
    model: typeof nextCfg.model === "string" && nextCfg.model.trim() ? nextCfg.model.trim() : DEFAULT_CONFIG.model,
    baseUrl: normalizeBaseUrl(nextCfg.baseUrl),
    palette: normalizePalette(nextCfg.palette),
    collapsed: nextCfg.collapsed === true
  };
  writeJsonAtomic(CONFIG_PATH, normalized);
  return normalized;
}

export function isOpenRouterModel(model) {
  return String(model || "").trim().includes("/");
}

export function hasCustomBaseUrl(baseUrl) {
  return Boolean(normalizeBaseUrl(baseUrl));
}

export function isOpenRouterConfig(model, baseUrl = "") {
  return !hasCustomBaseUrl(baseUrl) && isOpenRouterModel(model);
}

function readApiKey() {
  try {
    if (!fs.existsSync(KEY_PATH)) return "";
    const key = fs.readFileSync(KEY_PATH, "utf8").trim();
    return key.length >= 8 ? key : "";
  } catch {
    return "";
  }
}

export function readOpenRouterApiKey() {
  const envKey = String(process.env.OPENROUTER_API_KEY || "").trim();
  if (envKey.length >= 8) return envKey;
  try {
    if (fs.existsSync(OPENROUTER_KEY_FILE)) {
      const fKey = fs.readFileSync(OPENROUTER_KEY_FILE, "utf8").trim();
      if (fKey.length >= 8) return fKey;
    }
  } catch {}
  return readApiKey();
}

function readApiKeyForModel(model, baseUrl = "") {
  if (hasCustomBaseUrl(baseUrl)) {
    return readApiKey();
  }
  return isOpenRouterModel(model) ? readOpenRouterApiKey() : readApiKey();
}

function isKeyReadyForConfig(model, baseUrl = "") {
  if (hasCustomBaseUrl(baseUrl) && isLoopbackBaseUrl(baseUrl)) return true;
  return Boolean(readApiKeyForModel(model, baseUrl));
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

function handoffsPathFor(convId) {
  const cid = sanitizeConvId(convId);
  if (!cid) return "";
  return path.join(HANDOFFS_DIR, `${cid}.json`);
}

function extractHandoffPreview(text) {
  const lines = String(text || "")
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  for (const line of lines) {
    if (/^#+\s*/.test(line)) continue;
    if (/^[-=*_]{3,}$/.test(line)) continue;
    if (line.startsWith("【原对话回查索引】")) continue;
    const cleaned = line.replace(/^[-*•]\s*/, "").replace(/\*\*/g, "").trim();
    if (cleaned) return truncateText(cleaned, 42);
  }
  return "交接单草稿";
}

function loadHandoffHistory(convId) {
  const p = handoffsPathFor(convId);
  if (!p) return [];
  const raw = readJsonSafe(p, []);
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((item) => item && typeof item.id === "string" && typeof item.text === "string" && item.text.trim())
    .slice(0, 20);
}

function saveHandoffHistory(convId, list) {
  const p = handoffsPathFor(convId);
  if (!p) return [];
  const clean = Array.isArray(list) ? list.slice(0, 20) : [];
  writeJsonAtomic(p, clean);
  return clean;
}

function appendHandoffHistory(convId, { route, scopeLabel, selectedCount, text }) {
  const list = loadHandoffHistory(convId);
  const item = {
    id: `hf_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    createdAt: Date.now(),
    route: route === "inchat" ? "inchat" : "api",
    scopeLabel: String(scopeLabel || (selectedCount > 0 ? `精选 ${selectedCount} 轮` : "全窗口对话")),
    selectedCount: Number(selectedCount) || 0,
    preview: extractHandoffPreview(text),
    text: String(text || "").trim()
  };
  const next = saveHandoffHistory(convId, [item, ...list]);
  return { item, history: next };
}

function updateHandoffHistoryItem(convId, id, text) {
  const targetId = String(id || "").trim();
  const cleanText = String(text || "").trim();
  if (!targetId || !cleanText) return loadHandoffHistory(convId);
  const list = loadHandoffHistory(convId);
  let changed = false;
  const next = list.map((item) => {
    if (item.id === targetId) {
      changed = true;
      return {
        ...item,
        text: cleanText,
        preview: extractHandoffPreview(cleanText)
      };
    }
    return item;
  });
  return changed ? saveHandoffHistory(convId, next) : list;
}

function deleteHandoffHistoryItem(convId, id) {
  const targetId = String(id || "").trim();
  if (!targetId) return loadHandoffHistory(convId);
  const list = loadHandoffHistory(convId);
  const next = list.filter((item) => item.id !== targetId);
  return saveHandoffHistory(convId, next);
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
    let rawSocket = null;
    let tlsSocket = null;
    const fail = (err) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      try { connectReq.destroy(); } catch {}
      if (tlsSocket && !tlsSocket.destroyed) {
        try { tlsSocket.destroy(); } catch {}
      }
      if (rawSocket && !rawSocket.destroyed) {
        try { rawSocket.destroy(); } catch {}
      }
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
      fail(new Error("代理隧道连接超时"));
    }, timeoutMs);

    connectReq.on("connect", (res, socket) => {
      rawSocket = socket;
      if (res.statusCode !== 200) {
        fail(new Error(`代理 CONNECT 失败：HTTP ${res.statusCode}`));
        return;
      }
      tlsSocket = tls.connect({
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
        fail(err);
      });
    });

    connectReq.on("error", (err) => {
      fail(err);
    });

    connectReq.end();
  });
}

function isRetryableNetworkError(err) {
  const msg = String(err?.message || "");
  const code = String(err?.code || "");
  return (
    /disconnected before secure TLS|socket hang up|ECONNRESET|ETIMEDOUT|EPIPE|EAI_AGAIN|代理隧道连接超时/i.test(msg) ||
    /^(ECONNRESET|ETIMEDOUT|EPIPE|EAI_AGAIN|ERR_SSL_)/i.test(code)
  );
}

async function requestHttpsJsonOnce({
  protocol = "https:",
  targetHost,
  targetPort = 0,
  method = "POST",
  reqPath,
  extraHeaders = {},
  payload = null,
  timeoutMs = 25000,
  apiLabel = "API",
  bypassProxy = false
}) {
  const isHttp = protocol === "http:";
  const port = Number(targetPort) > 0 ? Number(targetPort) : (isHttp ? 80 : 443);
  const bodyStr = payload !== null && payload !== undefined ? JSON.stringify(payload) : "";
  const proxy = bypassProxy || isLoopbackHost(targetHost) ? null : detectProxyConfig();

  let tlsSocket = null;
  if (proxy && !isHttp) {
    tlsSocket = await connectTlsThroughHttpProxy(proxy, targetHost, port, Math.min(timeoutMs, 12000));
  }

  return new Promise((resolve, reject) => {
    let settled = false;
    const closeTunnel = () => {
      if (tlsSocket && !tlsSocket.destroyed) {
        try { tlsSocket.destroy(); } catch {}
      }
    };
    const done = (fn, arg) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      closeTunnel();
      fn(arg);
    };

    const headers = {
      "Accept-Encoding": "identity",
      Connection: "close",
      ...extraHeaders
    };
    if (bodyStr) {
      headers["Content-Type"] = "application/json";
      headers["Content-Length"] = Buffer.byteLength(bodyStr, "utf8");
    }

    const useHttpProxy = Boolean(proxy && isHttp);
    const options = useHttpProxy
      ? {
          hostname: proxy.host,
          port: proxy.port,
          path: `http://${targetHost}${port === 80 ? "" : `:${port}`}${reqPath}`,
          method,
          headers: { Host: port === 80 ? targetHost : `${targetHost}:${port}`, ...headers }
        }
      : {
          hostname: targetHost,
          port,
          path: reqPath,
          method,
          headers
        };
    if (tlsSocket) {
      options.agent = false;
      options.createConnection = () => tlsSocket;
    }

    const transport = isHttp ? http : https;
    const req = transport.request(options, (res) => {
      const chunks = [];
      res.on("data", (c) => chunks.push(c));
      res.on("end", () => {
        const text = Buffer.concat(chunks).toString("utf8");
        let json = null;
        try { json = JSON.parse(text); } catch {}
        if (res.statusCode < 200 || res.statusCode >= 300) {
          const msg = json?.error?.message || json?.message || `HTTP ${res.statusCode}`;
          done(reject, new Error(msg));
          return;
        }
        if (!json) {
          done(reject, new Error(`${apiLabel} 返回内容非合法 JSON`));
          return;
        }
        done(resolve, json);
      });
      res.on("error", (err) => done(reject, err));
    });

    const timer = setTimeout(() => {
      try { req.destroy(); } catch {}
      done(reject, new Error(`请求 ${apiLabel} 超时（${Math.round(timeoutMs / 1000)} 秒）`));
    }, timeoutMs);

    req.on("error", (err) => {
      done(reject, err);
    });

    if (bodyStr) {
      req.write(bodyStr);
    }
    req.end();
  });
}

async function requestHttpsJson({
  protocol = "https:",
  targetHost,
  targetPort = 0,
  method = "POST",
  reqPath,
  extraHeaders = {},
  payload = null,
  timeoutMs = 25000,
  retries = 1,
  apiLabel = "API",
  bypassProxy = false
}) {
  let lastErr = null;
  const maxAttempts = Math.max(1, 1 + Number(retries || 0));
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await requestHttpsJsonOnce({ protocol, targetHost, targetPort, method, reqPath, extraHeaders, payload, timeoutMs, apiLabel, bypassProxy });
    } catch (err) {
      lastErr = err;
      if (attempt < maxAttempts && isRetryableNetworkError(err)) {
        logLine(`${apiLabel.toLowerCase()} network retry (${attempt}/${maxAttempts - 1}): ${err?.message || err}`);
        await new Promise((r) => setTimeout(r, 350));
        continue;
      }
      throw err;
    }
  }
  throw lastErr;
}

export async function postGeminiJson({ model, apiKey, payload, timeoutMs = 25000, retries = 1 }) {
  const reqPath = `/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  return requestHttpsJson({
    targetHost: "generativelanguage.googleapis.com",
    method: "POST",
    reqPath,
    extraHeaders: { "x-goog-api-key": apiKey },
    payload,
    timeoutMs,
    retries,
    apiLabel: "Gemini API"
  });
}

export async function testGeminiConnection({ model, apiKey, timeoutMs = 15000 }) {
  const reqPath = `/v1beta/models/${encodeURIComponent(model)}`;
  return requestHttpsJson({
    targetHost: "generativelanguage.googleapis.com",
    method: "GET",
    reqPath,
    extraHeaders: { "x-goog-api-key": apiKey },
    payload: null,
    timeoutMs,
    retries: 1,
    apiLabel: "Gemini API"
  });
}

export async function postOpenRouterJson({ apiKey, payload, timeoutMs = 35000, retries = 1 }) {
  return requestHttpsJson({
    targetHost: "openrouter.ai",
    method: "POST",
    reqPath: "/api/v1/chat/completions",
    extraHeaders: {
      Authorization: `Bearer ${apiKey}`,
      "HTTP-Referer": "https://github.com/KiyoyoyoA/agy-summary-card",
      "X-Title": "Antigravity Summary Card"
    },
    payload,
    timeoutMs,
    retries,
    apiLabel: "OpenRouter API"
  });
}

export async function testOpenRouterConnection({ model, apiKey, timeoutMs = 15000 }) {
  const res = await requestHttpsJson({
    targetHost: "openrouter.ai",
    method: "GET",
    reqPath: "/api/v1/key",
    extraHeaders: {
      Authorization: `Bearer ${apiKey}`,
      "HTTP-Referer": "https://github.com/KiyoyoyoA/agy-summary-card",
      "X-Title": "Antigravity Summary Card"
    },
    payload: null,
    timeoutMs,
    retries: 1,
    apiLabel: "OpenRouter API"
  });
  return { ok: true, model, keyInfo: Boolean(res?.data) };
}

export async function postOpenAICompatJson({ baseUrl, apiKey, payload, timeoutMs = 35000, retries = 1 }) {
  const url = resolveChatCompletionsUrl(baseUrl);
  const extraHeaders = {};
  const trimmedKey = String(apiKey || "").trim();
  if (trimmedKey) {
    extraHeaders.Authorization = `Bearer ${trimmedKey}`;
  }
  return requestHttpsJson({
    protocol: url.protocol,
    targetHost: url.hostname,
    targetPort: Number(url.port) || 0,
    method: "POST",
    reqPath: `${url.pathname}${url.search}`,
    extraHeaders,
    payload,
    timeoutMs,
    retries,
    apiLabel: "自定义接口",
    bypassProxy: isLoopbackHost(url.hostname)
  });
}

export async function testOpenAICompatConnection({ baseUrl, model, apiKey, timeoutMs = 18000 }) {
  const targetModel = String(model || "").trim();
  if (!targetModel) {
    throw new Error("请先填写自定义模型 ID");
  }
  const res = await postOpenAICompatJson({
    baseUrl,
    apiKey,
    payload: {
      model: targetModel,
      messages: [{ role: "user", content: "ok" }],
      max_tokens: 8,
      temperature: 0
    },
    timeoutMs,
    retries: 0
  });
  return { ok: true, model: res?.model || targetModel };
}

export function supportsThinkingLevel(model) {
  return /^gemini-(?:4-(?:hydrogen|neon|carbon|argon)|(?:3\.8|3\.6|2\.5)-(?:flash|pro))$/i.test(String(model || "").trim());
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

function extractOpenRouterText(respJson) {
  const content = respJson?.choices?.[0]?.message?.content;
  if (typeof content === "string") return content.trim();
  if (Array.isArray(content)) {
    return content
      .filter((p) => p && typeof p.text === "string")
      .map((p) => p.text)
      .join("\n")
      .trim();
  }
  return "";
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

async function runGeminiSummary({ model, baseUrl = "", apiKey, existingSummary, turns, incremental }) {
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

  let rawText = "";
  if (hasCustomBaseUrl(baseUrl)) {
    const basePayload = {
      model,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      temperature: 0.2,
      max_tokens: 600
    };
    let respJson;
    try {
      respJson = await postOpenAICompatJson({
        baseUrl,
        apiKey,
        payload: { ...basePayload, response_format: { type: "json_object" } },
        timeoutMs: 30000,
        retries: 1
      });
    } catch (err) {
      if (/response_format|json_object|unsupported|invalid/i.test(String(err?.message || ""))) {
        respJson = await postOpenAICompatJson({
          baseUrl,
          apiKey,
          payload: basePayload,
          timeoutMs: 30000,
          retries: 0
        });
      } else {
        throw err;
      }
    }
    rawText = extractOpenRouterText(respJson);
  } else if (isOpenRouterModel(model)) {
    const respJson = await postOpenRouterJson({
      apiKey,
      payload: {
        model,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.2,
        max_tokens: 600,
        response_format: { type: "json_object" },
        reasoning: { effort: "none", exclude: true }
      },
      timeoutMs: 30000,
      retries: 1
    });
    rawText = extractOpenRouterText(respJson);
  } else {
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
    rawText = extractCandidateText(respJson);
  }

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

function formatModelBadge(modelName) {
  const s = String(modelName || "").toLowerCase();
  if (!s) return "当前模型";
  if (s.includes("carbon")) return "Carbon";
  if (s.includes("neon")) return "Neon";
  if (s.includes("hydrogen")) return "Hydrogen";
  if (s.includes("opus")) return "Claude Opus";
  if (s.includes("sonnet")) return "Claude Sonnet";
  if (s.includes("claude")) return "Claude";
  if (s.includes("gpt")) return "GPT";
  if (s.includes("flash")) return "Gemini Flash";
  return "当前模型";
}

function formatElapsedZh(elapsedSec) {
  if (!Number.isFinite(elapsedSec) || elapsedSec < 0) return "刚刚";
  if (elapsedSec < 45) return `${Math.max(1, Math.round(elapsedSec))} 秒前`;
  if (elapsedSec < 3600) return `${Math.floor(elapsedSec / 60)} 分钟前`;
  if (elapsedSec < 86400) return `${Math.floor(elapsedSec / 3600)} 小时前`;
  return `${Math.floor(elapsedSec / 86400)} 天前`;
}

function inspectConversationMeta(convId) {
  const tPath = resolveTranscriptPath(convId);
  if (!tPath) {
    return {
      hasTranscript: false,
      hasModelReply: false,
      lastModelAt: 0,
      elapsedSec: -1,
      elapsedZh: "未知",
      inputTokens: 0,
      cacheReadTokens: 0,
      modelName: "",
      modelBadge: "当前模型",
      isHeavyModel: false,
      latestStepIndex: 0
    };
  }

  let statMtime = Date.now();
  try {
    statMtime = fs.statSync(tPath).mtimeMs || Date.now();
  } catch {}

  let lastModelAt = 0;
  let inputTokens = 0;
  let cacheReadTokens = 0;
  let modelName = "";
  let latestStepIndex = 0;

  try {
    const raw = fs.readFileSync(tPath, "utf8");
    const lines = raw.split("\n");
    for (let i = lines.length - 1; i >= 0; i--) {
      const trimmed = lines[i].trim();
      if (!trimmed) continue;
      let obj = null;
      try {
        obj = JSON.parse(trimmed);
      } catch {
        continue;
      }
      if (!latestStepIndex && Number.isFinite(Number(obj.step_index))) {
        latestStepIndex = Number(obj.step_index);
      }
      if (obj.source === "MODEL") {
        if (!lastModelAt) {
          const ts = Date.parse(obj.created_at || obj.timestamp || "");
          if (Number.isFinite(ts) && ts > 0) lastModelAt = ts;
        }
        if (!modelName && typeof obj.model === "string" && obj.model.trim()) {
          modelName = obj.model.trim();
        }
        const uncachedIn = Number(obj.input_tokens) || 0;
        const cachedIn = Number(obj.cache_read_tokens) || 0;
        const totalIn = uncachedIn + cachedIn;
        if (!inputTokens && totalIn > 0) {
          inputTokens = totalIn;
          cacheReadTokens = cachedIn;
        }
        if (lastModelAt && modelName && inputTokens > 0) break;
      }
    }
  } catch {}

  const hasModelReply = lastModelAt > 0;
  const refMs = hasModelReply ? lastModelAt : statMtime;
  const elapsedSec = Math.max(0, Math.round((Date.now() - refMs) / 1000));
  const modelBadge = formatModelBadge(modelName);
  const isHeavyModel = /carbon|claude|opus/i.test(modelName);

  return {
    hasTranscript: true,
    hasModelReply,
    lastModelAt: hasModelReply ? lastModelAt : 0,
    elapsedSec,
    elapsedZh: formatElapsedZh(elapsedSec),
    inputTokens,
    cacheReadTokens,
    modelName,
    modelBadge,
    isHeavyModel,
    latestStepIndex
  };
}

function resolveHotCacheLimitSec(modelName) {
  const s = String(modelName || "").toLowerCase();
  if (s.includes("neon")) return 20 * 60;
  if (s.includes("hydrogen")) return 5 * 60;
  if (s.includes("carbon") || s.includes("claude") || s.includes("opus")) return 3 * 60;
  return 5 * 60;
}

function computeHandoffAdvice(meta, keyConfigured, summaryModel = "", summaryBaseUrl = "") {
  const useCustom = hasCustomBaseUrl(summaryBaseUrl);
  const useOpenRouter = isOpenRouterConfig(summaryModel, summaryBaseUrl);
  const elapsedSec = Number(meta?.elapsedSec ?? -1);
  const elapsedZh = meta?.elapsedZh || "刚刚";
  const inputTokens = Number(meta?.inputTokens) || 0;
  const modelName = String(meta?.modelName || "");
  const modelBadge = meta?.modelBadge || "当前模型";
  const isHeavyModel = Boolean(meta?.isHeavyModel);
  const hotLimitSec = resolveHotCacheLimitSec(modelName);
  const hotLimitMin = Math.round(hotLimitSec / 60);
  const tokensWan = inputTokens >= 10000 ? `${(inputTokens / 10000).toFixed(1)} 万` : inputTokens >= 1000 ? `${Math.round(inputTokens / 1000)}K` : "";

  let recommended = "inchat";
  let primaryReason = "";

  if (!keyConfigured) {
    recommended = "inchat";
    primaryReason = "尚未配置外挂 API Key，直接由本窗生成交接单。";
  } else if (!meta?.hasTranscript) {
    recommended = "inchat";
    primaryReason = "未检测到本地记录，直接由本窗整理交接单。";
  } else if (useCustom) {
    recommended = "api";
    primaryReason = "由自定义外挂接口现烤，不占主池额度、不污染原窗。";
  } else if (useOpenRouter) {
    recommended = "api";
    primaryReason = "由外挂 API（GLM-5.3）现烤，不占主池额度、不污染原窗。";
  } else if (elapsedSec >= 0 && elapsedSec <= hotLimitSec) {
    recommended = "inchat";
    primaryReason = `${modelBadge} ${hotLimitMin} 分钟内缓存稳（当前隔 ${elapsedZh}），走本窗零现金，保留完整代码与报错现场。`;
  } else if (inputTokens > 0 && inputTokens < 30000 && !isHeavyModel) {
    recommended = "inchat";
    primaryReason = `当前上下文仅约 ${tokensWan || "30K 内"}，很轻。走本窗零现金且细节最全。`;
  } else if (isHeavyModel) {
    recommended = "api";
    primaryReason = `${modelBadge} 重池已隔 ${elapsedZh}（超 ${hotLimitMin} 分钟安全线${tokensWan ? `，约 ${tokensWan}` : ""}），走外挂 API 现烤，避开重池加速扣额。`;
  } else {
    recommended = "api";
    primaryReason = `${modelBadge} 已隔 ${elapsedZh}（超 ${hotLimitMin} 分钟热区${tokensWan ? `，约 ${tokensWan}` : ""}），缓存大概率已凉。走外挂 API 现烤，不动主窗 5h 额度。`;
  }

  const inchatReason =
    recommended === "inchat"
      ? primaryReason
      : isHeavyModel
        ? `手动改走本窗：${modelBadge} 冷读${tokensWan ? `约 ${tokensWan}` : ""}可能消耗较多 5h 额度。`
        : `手动改走本窗：将按原价重读${tokensWan ? `约 ${tokensWan} 上下文` : "当前上下文"}，可能多耗 5h 额度。`;

  const apiReason =
    recommended === "api"
      ? primaryReason
      : keyConfigured
        ? useCustom
          ? `手动改走外挂 API：由自定义接口（${summaryModel || "当前模型"}）读取本地日志现烤交接单，不动主窗 5h 额度。`
          : useOpenRouter
            ? "手动改走外挂 API：由 GLM 5.3（OpenRouter）读取本地日志现烤交接单，不动主窗 5h 额度。"
            : "手动改走外挂 API：由 Hydrogen（MEDIUM 档）读取本地日志现烤交接单，不动主窗 5h 额度。"
        : "尚未配置外挂 API Key，请先在设置面板配置后再切换。";

  const hasModelReply = Boolean(meta?.hasModelReply);
  const lastModelAt = Number(meta?.lastModelAt) || 0;
  const isCacheHot = Boolean(hasModelReply && elapsedSec >= 0 && elapsedSec <= hotLimitSec);

  return {
    recommended,
    hasModelReply,
    lastModelAt,
    isCacheHot,
    elapsedSec,
    elapsedZh,
    hotLimitSec,
    hotLimitMin,
    inputTokens,
    tokensWan,
    modelBadge,
    isHeavyModel,
    latestStepIndex: Number(meta?.latestStepIndex) || 0,
    keyConfigured: Boolean(keyConfigured),
    reasons: {
      inchat: inchatReason,
      api: apiReason
    }
  };
}

function appendOriginIndexFooter(text, convId) {
  const clean = String(text || "").trim();
  const cid = sanitizeConvId(convId);
  if (!cid) return clean;
  if (clean.includes("【原对话回查索引】") || clean.includes(cid)) {
    return clean;
  }
  const logPath = `~/.gemini/antigravity/brain/${cid}/.system_generated/logs/transcript.jsonl`;
  return [
    clean,
    "",
    "---",
    `【原对话回查索引】原对话 ID：${cid}（本地日志：${logPath}）。仅当用户追问交接单未覆盖的细节时，先用关键词精准检索定位相关行再局部读取，严禁整份读取原日志。`
  ].join("\n");
}

function extractFilePathsFromToolCalls(toolCalls, set) {
  if (!Array.isArray(toolCalls)) return;
  const pathKeys = ["Path", "path", "TargetFile", "file_path", "AbsolutePath", "FilePath", "DirectoryPath"];
  for (const tc of toolCalls) {
    const args = tc?.args || tc?.arguments || tc?.input;
    if (!args || typeof args !== "object") continue;
    for (const k of pathKeys) {
      const v = args[k];
      if (typeof v === "string" && v.trim() && v.length <= 260 && (v.includes("/") || v.includes("."))) {
        set.add(v.trim());
      }
    }
  }
}

function parseTranscriptForHandoff(transcriptPath) {
  const raw = fs.readFileSync(transcriptPath, "utf8");
  const entries = [];
  let needsFull = false;

  for (const line of raw.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    try {
      const obj = JSON.parse(trimmed);
      if (Array.isArray(obj.truncated_fields) && obj.truncated_fields.includes("content")) {
        if (obj.source === "USER_EXPLICIT" || obj.source === "MODEL") {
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

  const touchedFiles = new Set();
  const errorSnippets = [];
  const userIndices = [];

  for (let i = 0; i < entries.length; i++) {
    const e = entries[i];
    if (e.source === "USER_EXPLICIT" && e.type === "USER_INPUT") {
      userIndices.push(i);
    }
  }

  const turns = [];
  for (let u = 0; u < userIndices.length; u++) {
    const startIdx = userIndices[u];
    const endIdx = u + 1 < userIndices.length ? userIndices[u + 1] : entries.length;
    const userEntry = entries[startIdx];
    const userText = getContent(userEntry).trim();
    const turnFiles = new Set();
    const turnErrors = [];
    let aiText = "";
    for (let j = startIdx + 1; j < endIdx; j++) {
      const e = entries[j];
      if (Array.isArray(e.tool_calls)) {
        extractFilePathsFromToolCalls(e.tool_calls, turnFiles);
        extractFilePathsFromToolCalls(e.tool_calls, touchedFiles);
      }
      if (e.error && typeof e.error === "string" && e.error.trim()) {
        const snippet = truncateText(e.error.trim(), 180);
        turnErrors.push(snippet);
        errorSnippets.push(snippet);
      }
      if (e.source === "MODEL") {
        const c = getContent(e).trim();
        if (c) aiText = c;
      }
    }
    if (userText || aiText) {
      turns.push({
        turnIndex: turns.length + 1,
        stepIndex: Number(userEntry.step_index ?? 0),
        userText,
        aiText,
        touchedFiles: Array.from(turnFiles),
        errorSnippets: Array.from(new Set(turnErrors))
      });
    }
  }

  return {
    turns,
    touchedFiles: Array.from(touchedFiles).slice(-24),
    errorSnippets: Array.from(new Set(errorSnippets)).slice(-6)
  };
}

function cleanTurnPreview(userText) {
  let s = String(userText || "").replace(/\r\n/g, "\n").trim();
  if (!s) return "（无文本）";
  const reqMatch = s.match(/<USER_REQUEST>\s*([\s\S]*?)\s*<\/USER_REQUEST>/i);
  if (reqMatch && reqMatch[1]) {
    s = reqMatch[1].trim();
  } else {
    s = s.replace(/<\/?USER_REQUEST>/gi, "").replace(/<ADDITIONAL_METADATA>[\s\S]*?<\/ADDITIONAL_METADATA>/gi, "").trim();
  }
  const footerIdx = s.indexOf("【原对话回查索引】");
  if (footerIdx >= 0) {
    const afterLine = s.slice(footerIdx).split("\n").slice(1).join(" ").trim();
    if (afterLine) {
      s = afterLine;
    } else {
      const goalMatch = s.match(/##?\s*一、当前目标\s*\n+([^\n]+)/);
      if (goalMatch && goalMatch[1]) s = goalMatch[1].trim();
    }
  }
  s = s.replace(/^#+\s*/, "").replace(/\s+/g, " ").trim();
  return truncateText(s || "（无文本）", 38);
}

function listHandoffTurns(convId) {
  const tPath = resolveTranscriptPath(convId);
  if (!tPath) return [];
  try {
    const data = parseTranscriptForHandoff(tPath);
    return data.turns.map((t) => ({
      index: t.turnIndex,
      stepIndex: t.stepIndex,
      preview: cleanTurnPreview(t.userText)
    }));
  } catch {
    return [];
  }
}

function buildHandoffTurnsText(turns, isPartial = false) {
  if (!turns.length) return "";
  let picked = turns;
  if (!isPartial && turns.length > 18) {
    picked = [...turns.slice(0, 3), ...turns.slice(-15)];
  }
  const blocks = [];
  let used = 0;
  const totalBudget = 26000;
  for (let i = 0; i < picked.length; i++) {
    const t = picked[i];
    const isRecent = i >= picked.length - 6;
    const perLimit = isPartial ? 4000 : (isRecent ? 1800 : 900);
    const uPart = t.userText ? `用户：${truncateText(t.userText, perLimit)}` : "";
    const aPart = t.aiText ? `助手：${truncateText(t.aiText, perLimit)}` : "";
    const chunk = [uPart, aPart].filter(Boolean).join("\n");
    if (!chunk) continue;
    if (used + chunk.length > totalBudget && blocks.length > 0) break;
    blocks.push(chunk);
    used += chunk.length;
  }
  return blocks.join("\n\n---\n\n");
}

async function runGeminiHandoff({ model, baseUrl = "", apiKey, transcriptData, selectedTurnsLabel = "" }) {
  const isPartial = Boolean(selectedTurnsLabel);
  const systemPrompt = [
    "你是一位严谨、懂人话的中文 AI 交接单整理助手。",
    isPartial
      ? `你的任务是仅基于用户从长对话中精选出的特定几轮对话（${selectedTurnsLabel}），提炼一份可直接贴进新窗口无缝接班的【接续交接单】。严格只总结以下精选内容，不要臆测未提供的前后文。`
      : "你的任务是把一段历史对话提炼成可直接贴进新窗口无缝接班的【接续交接单】。",
    "严格使用纯中文 Markdown 分五节输出（总字数约 500~1000 字，拒绝空话客套）：",
    "一、当前目标",
    "二、已拍板结论（保留关键数字、技术选型与用户明确偏好）",
    "三、踩过的坑与红线（明确写出踩实的坑、避坑约束、严禁触碰的边界）",
    "四、涉及文件（列出真实出现过的文件路径，没有则写“无”）",
    "五、下一步（清晰列出接班后最先要做的 1~2 件事）",
    "不要输出寒暄、不要伪造未出现的路径或结论，直接输出交接单正文。"
  ].join("\n");

  const parts = [
    isPartial ? `【精选对话记录（${selectedTurnsLabel}）】` : "【对话记录】",
    buildHandoffTurnsText(transcriptData.turns, isPartial)
  ];
  if (transcriptData.touchedFiles.length) {
    parts.push("", "【对话中接触过的文件路径】", transcriptData.touchedFiles.map((f) => `- ${f}`).join("\n"));
  }
  if (transcriptData.errorSnippets.length) {
    parts.push("", "【过程中出现过的报错片段】", transcriptData.errorSnippets.map((e) => `- ${e}`).join("\n"));
  }
  parts.push("", "请提炼并直接输出【接续交接单】正文。");

  const userPrompt = parts.join("\n");

  if (hasCustomBaseUrl(baseUrl)) {
    const respJson = await postOpenAICompatJson({
      baseUrl,
      apiKey,
      payload: {
        model,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.2,
        max_tokens: 2600
      },
      timeoutMs: 75000,
      retries: 1
    });
    const text = extractOpenRouterText(respJson).trim();
    if (!text) throw new Error("模型返回空交接单");
    return text;
  }

  if (isOpenRouterModel(model)) {
    const callOpenRouterHandoff = async (targetModel, effort = "low") => {
      const respJson = await postOpenRouterJson({
        apiKey,
        payload: {
          model: targetModel,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt }
          ],
          temperature: 0.2,
          max_tokens: 2600,
          reasoning: { effort, exclude: true }
        },
        timeoutMs: 75000,
        retries: 1
      });
      const text = extractOpenRouterText(respJson).trim();
      if (!text) throw new Error("模型返回空交接单");
      return text;
    };

    try {
      return await callOpenRouterHandoff(HANDOFF_OPENROUTER_MODEL, "low");
    } catch (err) {
      const msg = String(err?.message || "");
      const fallbackModel = model && model !== HANDOFF_OPENROUTER_MODEL ? model : DEFAULT_CONFIG.model;
      logLine(`openrouter handoff fallback from ${HANDOFF_OPENROUTER_MODEL} to ${fallbackModel}: ${msg}`);
      return await callOpenRouterHandoff(fallbackModel, "none");
    }
  }

  const callModel = async (targetModel, thinkingLevel = "MEDIUM") => {
    const generationConfig = { temperature: 0.2 };
    if (supportsThinkingLevel(targetModel)) {
      generationConfig.thinkingConfig = { thinkingLevel };
    }
    const respJson = await postGeminiJson({
      model: targetModel,
      apiKey,
      payload: {
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: "user", parts: [{ text: userPrompt }] }],
        generationConfig
      },
      timeoutMs: 65000,
      retries: 1
    });
    const text = extractCandidateText(respJson).trim();
    if (!text) throw new Error("模型返回空交接单");
    return text;
  };

  try {
    return await callModel(HANDOFF_API_MODEL, "MEDIUM");
  } catch (err) {
    const msg = String(err?.message || "");
    const fallbackModel = model && model !== HANDOFF_API_MODEL ? model : "gemini-3.8-flash";
    if (/404|not found|deprecated|unsupported|permission|quota/i.test(msg)) {
      logLine(`handoff fallback from ${HANDOFF_API_MODEL} to ${fallbackModel}: ${msg}`);
      return await callModel(fallbackModel, "LOW");
    }
    throw err;
  }
}

function cancelHandoffWatch(convId) {
  const cid = sanitizeConvId(convId);
  const watcher = HANDOFF_WATCHERS.get(cid);
  if (watcher) {
    clearInterval(watcher.timer);
    HANDOFF_WATCHERS.delete(cid);
  }
}

async function generateHandoffViaApi(client, convId, selectedTurnIndices = null) {
  const cid = sanitizeConvId(convId);
  if (!cid) return;
  cancelHandoffWatch(cid);

  if (HANDOFF_IN_FLIGHT.has(cid)) return;

  const pickedNums = Array.isArray(selectedTurnIndices)
    ? Array.from(new Set(selectedTurnIndices.map((n) => Number(n)).filter((n) => Number.isInteger(n) && n >= 1))).sort((a, b) => a - b)
    : [];

  const job = (async () => {
    const config = loadConfig();
    const apiKey = readApiKeyForModel(config.model, config.baseUrl);
    if (!isKeyReadyForConfig(config.model, config.baseUrl)) {
      const missingMsg = "未配置 API Key，请先在设置面板保存 Key 或切回「本窗趁热写」。";
      pushConvStateToClient(client, cid, {
        handoff: { status: "error", route: "api", error: missingMsg }
      });
      return;
    }

    const tPath = resolveTranscriptPath(cid);
    if (!tPath) {
      pushConvStateToClient(client, cid, {
        handoff: { status: "error", route: "api", error: "暂未找到本对话本地记录，请改用「本窗趁热写」。" }
      });
      return;
    }

    pushConvStateToClient(client, cid, {
      handoff: { status: "loading", route: "api", selectedCount: pickedNums.length }
    });

    try {
      const fullData = parseTranscriptForHandoff(tPath);
      if (!fullData.turns.length) {
        pushConvStateToClient(client, cid, {
          handoff: { status: "error", route: "api", error: "对话尚未产生有效问答，无需交接。" }
        });
        return;
      }

      let targetData = fullData;
      let selectedTurnsLabel = "";
      if (pickedNums.length > 0) {
        const pickedSet = new Set(pickedNums);
        const slicedTurns = fullData.turns.filter((t) => pickedSet.has(t.turnIndex));
        if (!slicedTurns.length) {
          pushConvStateToClient(client, cid, {
            handoff: { status: "error", route: "api", error: "所选轮次已失效，请重新勾选。" }
          });
          return;
        }
        const slicedFiles = Array.from(new Set(slicedTurns.flatMap((t) => t.touchedFiles || []))).slice(-24);
        const slicedErrors = Array.from(new Set(slicedTurns.flatMap((t) => t.errorSnippets || []))).slice(-6);
        targetData = {
          turns: slicedTurns,
          touchedFiles: slicedFiles,
          errorSnippets: slicedErrors
        };
        selectedTurnsLabel = slicedTurns.map((t) => `#${t.turnIndex}`).join("、");
      }

      const rawText = await runGeminiHandoff({
        model: config.model,
        baseUrl: config.baseUrl,
        apiKey,
        transcriptData: targetData,
        selectedTurnsLabel
      });
      const finalText = appendOriginIndexFooter(rawText, cid);
      const selectedCount = pickedNums.length > 0 ? targetData.turns.length : 0;
      const scopeLabel = selectedCount > 0 ? `精选 ${selectedCount} 轮` : "全窗口对话";
      const saved = appendHandoffHistory(cid, {
        route: "api",
        scopeLabel,
        selectedCount,
        text: finalText
      });
      broadcastPayload(
        buildPayloadForConv(cid, {
          handoffHistory: saved.history,
          handoff: {
            status: "ready",
            id: saved.item.id,
            route: "api",
            scopeLabel,
            text: finalText,
            generatedAt: saved.item.createdAt,
            selectedCount
          }
        })
      );
    } catch (err) {
      logLine(`handoff api error (${cid}): ${err?.message || err}`);
      pushConvStateToClient(client, cid, {
        handoff: { status: "error", route: "api", error: `外挂 API 生成失败：${err?.message || "请重试或改走本窗"}` }
      });
    }
  })();

  HANDOFF_IN_FLIGHT.set(cid, job);
  try {
    await job;
  } finally {
    if (HANDOFF_IN_FLIGHT.get(cid) === job) {
      HANDOFF_IN_FLIGHT.delete(cid);
    }
  }
}

function findInChatHandoffReply(transcriptPath, baseStepIndex) {
  if (!transcriptPath || !fs.existsSync(transcriptPath)) return null;
  let raw = "";
  try {
    raw = fs.readFileSync(transcriptPath, "utf8");
  } catch {
    return null;
  }
  const entries = [];
  let needsFull = false;
  for (const line of raw.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    try {
      const obj = JSON.parse(trimmed);
      if (Number(obj.step_index) > baseStepIndex) {
        if (Array.isArray(obj.truncated_fields) && obj.truncated_fields.includes("content") && obj.source === "MODEL") {
          needsFull = true;
        }
        entries.push(obj);
      }
    } catch {}
  }
  if (!entries.length) return null;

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

  let promptIdx = -1;
  for (let i = entries.length - 1; i >= 0; i--) {
    const e = entries[i];
    if (e.source === "USER_EXPLICIT" && e.type === "USER_INPUT") {
      const txt = getContent(e);
      if (txt.includes("【接续交接单】") || promptIdx === -1) {
        promptIdx = i;
        if (txt.includes("【接续交接单】")) break;
      }
    }
  }
  if (promptIdx === -1) return null;

  let latestModel = null;
  for (let j = promptIdx + 1; j < entries.length; j++) {
    const e = entries[j];
    if (e.source === "MODEL") {
      const c = getContent(e).trim();
      if (c) {
        latestModel = {
          text: c,
          done: String(e.status || "").toUpperCase() === "DONE" || e.type === "PLANNER_RESPONSE",
          stepIndex: Number(e.step_index) || 0
        };
      }
    }
  }
  return latestModel;
}

function watchInChatHandoff(client, convId, baseStepIndex, selectedCount = 0) {
  const cid = sanitizeConvId(convId);
  if (!cid) return;
  cancelHandoffWatch(cid);

  const tPath = resolveTranscriptPath(cid);
  const startStep = Number.isFinite(Number(baseStepIndex)) && Number(baseStepIndex) > 0
    ? Number(baseStepIndex)
    : inspectConversationMeta(cid).latestStepIndex;

  const startedAt = Date.now();
  let lastSeenText = "";
  let lastChangedAt = 0;

  pushConvStateToClient(client, cid, {
    handoff: { status: "loading", route: "inchat", selectedCount }
  });

  const timer = setInterval(() => {
    const elapsed = Date.now() - startedAt;
    if (elapsed > 95000) {
      cancelHandoffWatch(cid);
      pushConvStateToClient(client, cid, {
        handoff: { status: "error", route: "inchat", error: "等待本窗回复超时，可直接复制本窗刚生成的交接单，或改走外挂 API。" }
      });
      return;
    }

    const activePath = tPath || resolveTranscriptPath(cid);
    const reply = findInChatHandoffReply(activePath, startStep);
    if (!reply || !reply.text) return;

    if (reply.text !== lastSeenText) {
      lastSeenText = reply.text;
      lastChangedAt = Date.now();
    }

    const stableEnough = lastChangedAt > 0 && Date.now() - lastChangedAt >= 1600;
    if ((reply.done && reply.text.length >= 30) || (stableEnough && reply.text.length >= 60)) {
      cancelHandoffWatch(cid);
      const finalText = appendOriginIndexFooter(reply.text, cid);
      const scopeLabel = selectedCount > 0 ? `精选 ${selectedCount} 轮` : "全窗口对话";
      const saved = appendHandoffHistory(cid, {
        route: "inchat",
        scopeLabel,
        selectedCount,
        text: finalText
      });
      broadcastPayload(
        buildPayloadForConv(cid, {
          handoffHistory: saved.history,
          handoff: {
            status: "ready",
            id: saved.item.id,
            route: "inchat",
            scopeLabel,
            text: finalText,
            generatedAt: saved.item.createdAt,
            selectedCount
          }
        })
      );
    }
  }, 700);

  HANDOFF_WATCHERS.set(cid, { timer, startedAt });
}

function buildPayloadForConv(convId, extra = {}) {
  const cid = sanitizeConvId(convId);
  const config = loadConfig();
  const keyConfigured = isKeyReadyForConfig(config.model, config.baseUrl);
  const summary = cid ? loadSummary(cid) : null;
  const handoffHistory = cid ? loadHandoffHistory(cid) : [];
  const handoffMeta = cid ? computeHandoffAdvice(inspectConversationMeta(cid), keyConfigured, config.model, config.baseUrl) : null;
  return {
    convId: cid,
    summary,
    handoffHistory,
    config,
    keyConfigured,
    handoffMeta,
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
  client.summaryInjected = false;
  sendCdpEvaluate(client, "try { window.__agySummaryDispose && window.__agySummaryDispose(); } catch {}");
}

function syncSummaryOnClient(client, enabled) {
  if (!client || !client.ws || client.ws.readyState !== 1) return;
  if (enabled) {
    if (!client.summaryInjected) {
      const injection = buildInjectionCode();
      sendCdpEvaluate(client, injection);
      client.newDocReqId = sendCdpMethod(client, "Page.addScriptToEvaluateOnNewDocument", {
        source: injection
      });
      client.summaryInjected = true;
    }
  } else {
    disposeOnClient(client);
  }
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
  const keyConfigured = isKeyReadyForConfig(config.model, config.baseUrl);
  for (const client of CDP_CLIENTS.values()) {
    syncSummaryOnClient(client, true);
    const cid = client.activeConvId || "";
    const payload = {
      convId: cid,
      summary: cid ? loadSummary(cid) : null,
      handoffHistory: cid ? loadHandoffHistory(cid) : [],
      config,
      keyConfigured,
      handoffMeta: cid ? computeHandoffAdvice(inspectConversationMeta(cid), keyConfigured, config.model, config.baseUrl) : null,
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

    const apiKey = readApiKeyForModel(config.model, config.baseUrl);
    if (!isKeyReadyForConfig(config.model, config.baseUrl)) {
      if (mode === "manual") {
        const missingMsg = "未配置 API Key";
        broadcastPayload(buildPayloadForConv(cid, { updating: false, error: missingMsg }));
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
        baseUrl: config.baseUrl,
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
    return { ok: true, pid: process.pid, clients: CDP_CLIENTS.size };
  }
  if (cmd === "disable") {
    disposeAllClientsAndExit();
    return { ok: true, disabling: true };
  }
  if (cmd === "reload_config") {
    const cfg = loadConfig();
    broadcastConfigUpdate();
    return { ok: true, config: cfg, keyConfigured: isKeyReadyForConfig(cfg.model, cfg.baseUrl) };
  }
  if (cmd === "stop") {
    const cid = sanitizeConvId(msg.convId);
    if (cid) {
      broadcastPayload(buildPayloadForConv(cid));
      void summarize(cid, "auto", msg.transcriptPath || "");
    }
    return { ok: true, accepted: Boolean(cid) };
  }
  if (cmd === "test_key") {
    const cfg = loadConfig();
    const model = typeof msg.model === "string" && msg.model.trim() ? msg.model.trim() : cfg.model;
    const rawBaseUrl = typeof msg.baseUrl === "string" ? msg.baseUrl.trim() : cfg.baseUrl;
    if (rawBaseUrl && !isValidBaseUrlInput(rawBaseUrl)) {
      return { ok: false, message: "Base URL 需以 http:// 或 https:// 开头", model };
    }
    const baseUrl = normalizeBaseUrl(rawBaseUrl);
    const useCustom = hasCustomBaseUrl(baseUrl);
    const useOpenRouter = isOpenRouterConfig(model, baseUrl);
    const apiKey = readApiKeyForModel(model, baseUrl);
    if (!isKeyReadyForConfig(model, baseUrl)) {
      return { ok: false, message: "尚未保存 API Key", model };
    }
    const t0 = Date.now();
    try {
      if (useCustom) {
        const r = await testOpenAICompatConnection({
          baseUrl,
          model,
          apiKey,
          timeoutMs: 18000
        });
        return {
          ok: true,
          message: "连通成功",
          model: r?.model || model,
          latencyMs: Date.now() - t0
        };
      }
      if (useOpenRouter) {
        await testOpenRouterConnection({
          model,
          apiKey,
          timeoutMs: 15000
        });
      } else {
        await testGeminiConnection({
          model,
          apiKey,
          timeoutMs: 15000
        });
      }
      return {
        ok: true,
        message: "连通成功",
        model,
        latencyMs: Date.now() - t0
      };
    } catch (err) {
      return {
        ok: false,
        message: err?.message || (useOpenRouter ? "连接 OpenRouter 失败" : "连接模型接口失败"),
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
    if (fs.existsSync(SOCK_PATH)) {
      const st = fs.statSync(SOCK_PATH);
      if (!ownSocketIno || st.ino === ownSocketIno) {
        fs.unlinkSync(SOCK_PATH);
      }
    }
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
    try { ownSocketIno = fs.statSync(SOCK_PATH).ino || 0; } catch {}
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
  } else if (action === "handoffPrepare") {
    if (!cid) return;
    pushConvStateToClient(client, cid, { handoffTurns: listHandoffTurns(cid) });
  } else if (action === "handoffApi") {
    if (!cid) return;
    const selectedTurnIndices = Array.isArray(req.selectedTurnIndices) ? req.selectedTurnIndices : null;
    void generateHandoffViaApi(client, cid, selectedTurnIndices);
  } else if (action === "handoffWatchInChat") {
    if (!cid) return;
    watchInChatHandoff(client, cid, req.baseStepIndex, Number(req.selectedCount) || 0);
  } else if (action === "handoffCancel") {
    if (!cid) return;
    cancelHandoffWatch(cid);
    pushConvStateToClient(client, cid, { handoff: { status: "idle" } });
  } else if (action === "handoffSaveEdit") {
    if (!cid) return;
    updateHandoffHistoryItem(cid, req.id, req.text);
  } else if (action === "handoffDelete") {
    if (!cid) return;
    const nextHistory = deleteHandoffHistoryItem(cid, req.id);
    broadcastPayload(buildPayloadForConv(cid, { handoffHistory: nextHistory }));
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
    summaryInjected: false,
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
      syncSummaryOnClient(client, cfg.enabled !== false);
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

function isSupersededByNewerDaemon() {
  try {
    if (ownSocketIno > 0) {
      if (!fs.existsSync(SOCK_PATH)) return true;
      const st = fs.statSync(SOCK_PATH);
      if (st.ino && st.ino !== ownSocketIno) return true;
    }
    if (fs.existsSync(PID_PATH)) {
      const pidInFile = Number(fs.readFileSync(PID_PATH, "utf8").trim());
      if (Number.isInteger(pidInFile) && pidInFile > 1 && pidInFile !== process.pid) {
        try {
          process.kill(pidInFile, 0);
          return true;
        } catch {}
      }
    }
  } catch {}
  return false;
}

async function pollCdpTargets() {
  if (shuttingDown) return;
  if (isSupersededByNewerDaemon()) {
    logLine(`daemon ${process.pid} superseded by newer instance, exiting`);
    shutdown();
    return;
  }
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
  for (const w of HANDOFF_WATCHERS.values()) {
    try { clearInterval(w.timer); } catch {}
  }
  HANDOFF_WATCHERS.clear();
  for (const client of CDP_CLIENTS.values()) {
    try { client.ws.close(); } catch {}
  }
  CDP_CLIENTS.clear();
  try { server?.close(); } catch {}
  try {
    if (fs.existsSync(SOCK_PATH)) {
      const st = fs.statSync(SOCK_PATH);
      if (!ownSocketIno || st.ino === ownSocketIno) {
        fs.unlinkSync(SOCK_PATH);
      }
    }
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
  ensureDir(HANDOFFS_DIR);

  const alreadyRunning = await pingExistingSocket();
  if (alreadyRunning) {
    process.exit(0);
  }

  if (!fs.existsSync(CONFIG_PATH)) {
    saveConfig(DEFAULT_CONFIG);
  }
  if (!isDaemonNeeded()) {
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
