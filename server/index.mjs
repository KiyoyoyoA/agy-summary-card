#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import net from "node:net";
import readline from "node:readline";
import { spawn, execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import {
  VALID_PALETTES,
  normalizePalette,
  normalizeBaseUrl,
  isValidBaseUrlInput,
  hasCustomBaseUrl,
  isLoopbackBaseUrl,
  isOpenRouterConfig,
  readOpenRouterApiKey,
  postGeminiJson,
  testGeminiConnection,
  testOpenRouterConnection,
  testOpenAICompatConnection,
  supportsThinkingLevel
} from "./summary-daemon.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PLUGIN_ROOT = path.resolve(__dirname, "..");

function parseArgs(argv) {
  let dataDir =
    process.env.PLUGIN_DATA?.trim() ||
    path.join(os.homedir(), ".gemini", "antigravity", "plugin_data", "summary-card");
  for (const arg of argv.slice(2)) {
    if (arg.startsWith("--data-dir=")) {
      const val = arg.slice("--data-dir=".length).trim();
      if (val) dataDir = val;
    }
  }
  return { dataDir };
}

const { dataDir: DATA_DIR } = parseArgs(process.argv);
const CONFIG_PATH = path.join(DATA_DIR, "config.json");
const SUMMARIES_DIR = path.join(DATA_DIR, "summaries");
const DAEMON_PATH = path.join(__dirname, "summary-daemon.mjs");
const SOCK_PATH = path.join(DATA_DIR, "summary.sock");
const PID_PATH = path.join(DATA_DIR, "summary-daemon.pid");
const LOG_PATH = path.join(DATA_DIR, "summary-daemon.log");

const KEY_DIR = path.join(os.homedir(), ".config", "agy-summary-card");
const KEY_PATH = path.join(KEY_DIR, "gemini_api_key");

const APP_URI = "ui://summary-card/app.html";
const APP_HTML_PATH = path.join(PLUGIN_ROOT, "ui", "app.html");

const LAUNCH_LABEL = "com.antigravity.summary-card";
const LAUNCH_PLIST_PATH = path.join(
  os.homedir(),
  "Library",
  "LaunchAgents",
  `${LAUNCH_LABEL}.plist`
);

const DEFAULT_CONFIG = {
  enabled: true,
  autoUpdate: true,
  model: "deepseek/deepseek-v4.1-flash-1214",
  baseUrl: "",
  palette: "oatCream",
  collapsed: false
};

function ensureDir(dir, mode = 0o755) {
  fs.mkdirSync(dir, { recursive: true, mode });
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

function writeTextAtomic(filePath, text, mode = 0o644) {
  ensureDir(path.dirname(filePath));
  const tmpPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpPath, text, { encoding: "utf8", mode });
  fs.renameSync(tmpPath, filePath);
}

function writeJsonAtomic(filePath, data) {
  writeTextAtomic(filePath, JSON.stringify(data, null, 2) + "\n", 0o644);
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

function readKeyRaw() {
  try {
    if (!fs.existsSync(KEY_PATH)) return "";
    const raw = fs.readFileSync(KEY_PATH, "utf8").trim();
    return raw.length >= 8 ? raw : "";
  } catch {
    return "";
  }
}

function readKeyMeta() {
  const raw = readKeyRaw();
  if (!raw) {
    return { keyConfigured: false, keyMasked: "" };
  }
  const tail = raw.slice(-4);
  return {
    keyConfigured: true,
    keyMasked: `••••${tail}`
  };
}

function writeApiKeyAtomic(apiKey) {
  fs.mkdirSync(KEY_DIR, { recursive: true, mode: 0o700 });
  try { fs.chmodSync(KEY_DIR, 0o700); } catch {}
  const tmpPath = `${KEY_PATH}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpPath, apiKey.trim() + "\n", { encoding: "utf8", mode: 0o600 });
  fs.renameSync(tmpPath, KEY_PATH);
  try { fs.chmodSync(KEY_PATH, 0o600); } catch {}
}

function countSummaries() {
  try {
    if (!fs.existsSync(SUMMARIES_DIR)) return 0;
    return fs.readdirSync(SUMMARIES_DIR).filter((f) => f.endsWith(".json")).length;
  } catch {
    return 0;
  }
}

function sendSocketCmd(payload, timeoutMs = 1000) {
  return new Promise((resolve) => {
    if (!fs.existsSync(SOCK_PATH)) {
      resolve(null);
      return;
    }
    const client = net.createConnection(SOCK_PATH);
    let buf = "";
    const timer = setTimeout(() => {
      try { client.destroy(); } catch {}
      resolve(null);
    }, timeoutMs);

    client.on("connect", () => {
      try {
        client.write(JSON.stringify(payload) + "\n");
      } catch {
        clearTimeout(timer);
        try { client.destroy(); } catch {}
        resolve(null);
      }
    });
    client.on("data", (chunk) => {
      buf += chunk.toString("utf8");
      if (buf.includes("\n")) {
        clearTimeout(timer);
        try { client.end(); } catch {}
        try {
          resolve(JSON.parse(buf.split("\n")[0]));
        } catch {
          resolve(null);
        }
      }
    });
    client.on("error", () => {
      clearTimeout(timer);
      resolve(null);
    });
  });
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildLaunchAgentPlist() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>${escapeXml(LAUNCH_LABEL)}</string>
  <key>ProgramArguments</key>
  <array>
    <string>${escapeXml(process.execPath)}</string>
    <string>${escapeXml(DAEMON_PATH)}</string>
    <string>${escapeXml(`--data-dir=${DATA_DIR}`)}</string>
  </array>
  <key>RunAtLoad</key>
  <true/>
  <key>KeepAlive</key>
  <true/>
  <key>StandardOutPath</key>
  <string>${escapeXml(LOG_PATH)}</string>
  <key>StandardErrorPath</key>
  <string>${escapeXml(LOG_PATH)}</string>
</dict>
</plist>
`;
}

async function ensureDaemon(enabled) {
  const uid = typeof process.getuid === "function" ? process.getuid() : 501;

  if (!enabled) {
    await sendSocketCmd({ cmd: "disable" }, 600);
    if (process.platform === "darwin") {
      try {
        execFileSync("launchctl", ["bootout", `gui/${uid}/${LAUNCH_LABEL}`], {
          stdio: "ignore",
          timeout: 3000
        });
      } catch {}
    }
    try {
      if (fs.existsSync(PID_PATH)) {
        const pid = Number(fs.readFileSync(PID_PATH, "utf8").trim());
        if (Number.isInteger(pid) && pid > 1) {
          process.kill(pid, "SIGTERM");
        }
      }
    } catch {}
    return false;
  }

  const ping1 = await sendSocketCmd({ cmd: "ping" }, 400);
  if (ping1 && ping1.ok) {
    return true;
  }

  ensureDir(DATA_DIR);
  if (process.platform === "darwin") {
    try {
      ensureDir(path.dirname(LAUNCH_PLIST_PATH));
      writeTextAtomic(LAUNCH_PLIST_PATH, buildLaunchAgentPlist());
      try {
        execFileSync("launchctl", ["bootout", `gui/${uid}/${LAUNCH_LABEL}`], {
          stdio: "ignore",
          timeout: 2500
        });
      } catch {}
      try {
        execFileSync("launchctl", ["bootstrap", `gui/${uid}`, LAUNCH_PLIST_PATH], {
          stdio: "ignore",
          timeout: 3000
        });
      } catch {
        try {
          execFileSync("launchctl", ["load", "-w", LAUNCH_PLIST_PATH], {
            stdio: "ignore",
            timeout: 3000
          });
        } catch {}
      }
    } catch {}
  }

  for (let i = 0; i < 4; i++) {
    await new Promise((r) => setTimeout(r, 150));
    const ping2 = await sendSocketCmd({ cmd: "ping" }, 350);
    if (ping2 && ping2.ok) return true;
  }

  try {
    const child = spawn(process.execPath, [DAEMON_PATH, `--data-dir=${DATA_DIR}`], {
      detached: true,
      stdio: "ignore"
    });
    child.unref();
  } catch {}

  for (let i = 0; i < 4; i++) {
    await new Promise((r) => setTimeout(r, 150));
    const ping3 = await sendSocketCmd({ cmd: "ping" }, 350);
    if (ping3 && ping3.ok) return true;
  }
  return false;
}

async function testGeminiDirectly(model, rawBaseUrl = "") {
  if (typeof rawBaseUrl === "string" && rawBaseUrl.trim() && !isValidBaseUrlInput(rawBaseUrl)) {
    return { ok: false, message: "Base URL 需以 http:// 或 https:// 开头", model };
  }
  const baseUrl = normalizeBaseUrl(rawBaseUrl);
  const useCustom = hasCustomBaseUrl(baseUrl);
  const useOpenRouter = isOpenRouterConfig(model, baseUrl);
  const apiKey = useOpenRouter ? readOpenRouterApiKey() : readKeyRaw();
  const isLocal = useCustom && isLoopbackBaseUrl(baseUrl);
  if (!apiKey && !isLocal) {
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

async function buildUiConfig() {
  const cfg = loadConfig();
  const keyMeta = readKeyMeta();
  const pingRes = await sendSocketCmd({ cmd: "ping" }, 450);
  return {
    ...cfg,
    ...keyMeta,
    daemonRunning: Boolean(pingRes && pingRes.ok),
    summaryCount: countSummaries(),
    dataDir: DATA_DIR
  };
}

const TOOLS = [
  {
    name: "open_summary_card",
    title: "对话摘要浮卡",
    description: "打开「对话摘要浮卡」设置面板，配置 API Key、自定义 Base URL 与模型、开关浮卡、切换 6 套莫兰迪色系与更新节奏。",
    inputSchema: {
      type: "object",
      properties: {}
    },
    _meta: {
      ui: { resourceUri: APP_URI },
      "com.google.antigravity/ui": {
        entrypoints: [
          { type: "aux_pane", title: "对话摘要浮卡" },
          { type: "global", title: "对话摘要浮卡" }
        ]
      }
    }
  },
  {
    name: "update_summary_card_settings",
    title: "调整对话摘要浮卡设置",
    description: "开启或关闭对话摘要浮卡，切换莫兰迪色系、总结模型或自动更新节奏。",
    inputSchema: {
      type: "object",
      properties: {
        enabled: { type: "boolean", description: "是否启用对话摘要浮卡" },
        autoUpdate: { type: "boolean", description: "每轮结束有新进展时是否自动静默更新" },
        model: {
          type: "string",
          description: "摘要总结模型 ID（如 deepseek/deepseek-v4.1-flash-1214、gemini-3.8-flash 或任意自定义模型）"
        },
        baseUrl: {
          type: "string",
          description: "可选 OpenAI 兼容接口 Base URL（留空走内置 OpenRouter / Gemini 通道）"
        },
        palette: {
          type: "string",
          enum: ["oatCream", "mistBlue", "dustyRose", "sageGreen", "warmTaupe", "mutedLavender"],
          description: "莫兰迪色系：oatCream / mistBlue / dustyRose / sageGreen / warmTaupe / mutedLavender"
        }
      }
    },
    _meta: {
      ui: { resourceUri: APP_URI }
    }
  },
  {
    name: "app_get_config",
    title: "读取对话摘要浮卡配置",
    description: "仅供设置面板调用：读取当前开关、色系、模型、脱敏 Key 状态与守护进程状态",
    inputSchema: { type: "object", properties: {} },
    _meta: { ui: { visibility: ["app"] } }
  },
  {
    name: "app_save_config",
    title: "保存对话摘要浮卡配置",
    description: "仅供设置面板调用：隔离保存或清除 API Key（0600 权限）、切换开关/色系/模型/Base URL/节奏并可选测试连通性",
    inputSchema: {
      type: "object",
      properties: {
        enabled: { type: "boolean" },
        autoUpdate: { type: "boolean" },
        model: { type: "string" },
        baseUrl: { type: "string" },
        palette: { type: "string" },
        apiKey: { type: "string" },
        clearApiKey: { type: "boolean" },
        testConnection: { type: "boolean" },
        testModel: { type: "string" },
        testBaseUrl: { type: "string" }
      }
    },
    _meta: { ui: { visibility: ["app"] } }
  }
];

async function applySettingsPatch(args = {}) {
  if (args.clearApiKey === true) {
    try {
      if (fs.existsSync(KEY_PATH)) fs.unlinkSync(KEY_PATH);
    } catch {}
  } else if (typeof args.apiKey === "string" && args.apiKey.trim()) {
    const trimmed = args.apiKey.trim();
    if (trimmed.length < 8) {
      return {
        error: "API Key 长度不足（至少 8 个字符），请检查是否粘贴完整"
      };
    }
    writeApiKeyAtomic(trimmed);
  }

  if (typeof args.baseUrl === "string" && args.baseUrl.trim() && !isValidBaseUrlInput(args.baseUrl)) {
    return {
      error: "Base URL 格式无效，需以 http:// 或 https:// 开头"
    };
  }

  const cur = loadConfig();
  const nextBaseUrl = typeof args.baseUrl === "string" ? normalizeBaseUrl(args.baseUrl) : cur.baseUrl;
  const nextCfg = saveConfig({
    enabled: typeof args.enabled === "boolean" ? args.enabled : cur.enabled,
    autoUpdate: typeof args.autoUpdate === "boolean" ? args.autoUpdate : cur.autoUpdate,
    model: typeof args.model === "string" && args.model.trim() ? args.model.trim() : cur.model,
    baseUrl: nextBaseUrl,
    palette:
      typeof args.palette === "string" && VALID_PALETTES.has(args.palette.trim())
        ? args.palette.trim()
        : cur.palette,
    collapsed: cur.collapsed
  });

  if (!nextCfg.enabled) {
    await ensureDaemon(false);
  } else {
    await ensureDaemon(true);
    await sendSocketCmd({ cmd: "reload_config" }, 800);
  }

  let testResult = null;
  if (args.testConnection === true) {
    const testModel =
      typeof args.testModel === "string" && args.testModel.trim()
        ? args.testModel.trim()
        : nextCfg.model;
    const testBaseUrl =
      typeof args.testBaseUrl === "string"
        ? args.testBaseUrl.trim()
        : nextCfg.baseUrl;
    if (nextCfg.enabled) {
      testResult =
        (await sendSocketCmd({ cmd: "test_key", model: testModel, baseUrl: testBaseUrl }, 27000)) ||
        (await testGeminiDirectly(testModel, testBaseUrl));
    } else {
      testResult = await testGeminiDirectly(testModel, testBaseUrl);
    }
  }

  const uiConfig = await buildUiConfig();
  return { uiConfig, testResult };
}

async function handleToolCall(name, args = {}) {
  if (name === "open_summary_card" || name === "app_get_config") {
    const cur = loadConfig();
    if (cur.enabled) {
      await ensureDaemon(true);
    }
    const uiConfig = await buildUiConfig();
    return {
      content: [
        {
          type: "text",
          text: `对话摘要浮卡${uiConfig.enabled ? "已开启" : "已暂停"}（后台服务${uiConfig.daemonRunning ? "在线" : "未运行"}，配色：${uiConfig.palette}）`
        }
      ],
      structuredContent: uiConfig
    };
  }

  if (name === "update_summary_card_settings" || name === "app_save_config") {
    const res = await applySettingsPatch(args);
    if (res.error) {
      return {
        isError: true,
        content: [{ type: "text", text: res.error }]
      };
    }

    const { uiConfig, testResult } = res;
    const notice = testResult
      ? testResult.ok
        ? `连通成功（${testResult.model} · ${testResult.latencyMs}ms）`
        : `连通失败：${testResult.message}`
      : args.clearApiKey === true
        ? "已清除本地保存的 API Key"
        : typeof args.apiKey === "string" && args.apiKey.trim()
          ? `API Key 已安全隔离保存（${uiConfig.keyMasked}）`
          : typeof args.enabled === "boolean"
            ? args.enabled
              ? "已开启对话摘要浮卡"
              : "已关闭对话摘要浮卡"
            : "已更新对话摘要浮卡设置";

    return {
      content: [{ type: "text", text: notice }],
      structuredContent: {
        ...uiConfig,
        testResult,
        lastNotice: notice
      }
    };
  }

  return {
    isError: true,
    content: [{ type: "text", text: `未知工具：${name}` }]
  };
}

function sendJson(obj) {
  process.stdout.write(`${JSON.stringify(obj)}\n`);
}

async function handleRequest(msg) {
  if (!msg || typeof msg !== "object") return;
  const { id, method, params } = msg;
  if (id === undefined || id === null) return;

  try {
    if (method === "initialize") {
      sendJson({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: params?.protocolVersion || "2025-03-26",
          capabilities: {
            tools: {},
            resources: {}
          },
          serverInfo: {
            name: "summary-card",
            version: "1.2.0"
          }
        }
      });
      return;
    }

    if (method === "ping") {
      sendJson({ jsonrpc: "2.0", id, result: {} });
      return;
    }

    if (method === "resources/list") {
      sendJson({
        jsonrpc: "2.0",
        id,
        result: {
          resources: [
            {
              uri: APP_URI,
              name: "对话摘要浮卡",
              description: "莫兰迪磨砂玻璃实时对话摘要浮卡设置面板",
              mimeType: "text/html;profile=mcp-app",
              _meta: { ui: { prefersBorder: false } }
            }
          ]
        }
      });
      return;
    }

    if (method === "resources/read") {
      const uri = params?.uri;
      if (uri !== APP_URI) {
        sendJson({
          jsonrpc: "2.0",
          id,
          error: { code: -32002, message: `Resource not found: ${uri}` }
        });
        return;
      }
      const html = fs.readFileSync(APP_HTML_PATH, "utf8");
      sendJson({
        jsonrpc: "2.0",
        id,
        result: {
          contents: [
            {
              uri: APP_URI,
              mimeType: "text/html;profile=mcp-app",
              text: html,
              _meta: { ui: { prefersBorder: false } }
            }
          ]
        }
      });
      return;
    }

    if (method === "tools/list") {
      sendJson({
        jsonrpc: "2.0",
        id,
        result: { tools: TOOLS }
      });
      return;
    }

    if (method === "tools/call") {
      const result = await handleToolCall(params?.name, params?.arguments || {});
      sendJson({ jsonrpc: "2.0", id, result });
      return;
    }

    sendJson({
      jsonrpc: "2.0",
      id,
      error: { code: -32601, message: `Method not found: ${method}` }
    });
  } catch (err) {
    sendJson({
      jsonrpc: "2.0",
      id,
      error: { code: -32603, message: err?.message || String(err) }
    });
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    void handleRequest(JSON.parse(trimmed));
  } catch (err) {
    process.stderr.write(`[summary-card] parse error: ${err.message}\n`);
  }
});
