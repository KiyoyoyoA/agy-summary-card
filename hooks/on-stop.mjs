#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import net from "node:net";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DAEMON_PATH = path.resolve(__dirname, "..", "server", "summary-daemon.mjs");
const DATA_DIR =
  process.env.PLUGIN_DATA?.trim() ||
  path.join(os.homedir(), ".gemini", "antigravity", "plugin_data", "summary-card");
const CONFIG_PATH = path.join(DATA_DIR, "config.json");
const SOCK_PATH = path.join(DATA_DIR, "summary.sock");

function finish() {
  process.stdout.write("{}\n");
  process.exit(0);
}

function readJsonSafe(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const parsed = JSON.parse(fs.readFileSync(filePath, "utf8"));
    return parsed && typeof parsed === "object" ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function spawnDaemonDetached() {
  try {
    const child = spawn(process.execPath, [DAEMON_PATH, `--data-dir=${DATA_DIR}`], {
      detached: true,
      stdio: "ignore"
    });
    child.unref();
  } catch {}
}

let raw = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => {
  raw += chunk;
});
process.stdin.on("end", () => {
  try {
    const payload = JSON.parse(raw || "{}");
    const cfg = readJsonSafe(CONFIG_PATH, {});
    const enabled = cfg.enabled !== false;
    const terminationReason = String(payload.terminationReason || payload.termination_reason || "");
    const convId = String(payload.conversationId || payload.conversation_id || "").trim();
    const transcriptPath = String(payload.transcriptPath || payload.transcript_path || "").trim();

    if (!enabled || terminationReason !== "NO_TOOL_CALL" || !convId) {
      finish();
      return;
    }

    if (!fs.existsSync(SOCK_PATH)) {
      spawnDaemonDetached();
      finish();
      return;
    }

    const client = net.createConnection(SOCK_PATH);
    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      try { client.destroy(); } catch {}
      finish();
    }, 300);

    client.on("connect", () => {
      try {
        client.write(JSON.stringify({ cmd: "stop", convId, transcriptPath }) + "\n");
      } catch {}
      setTimeout(() => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        try { client.end(); } catch {}
        finish();
      }, 40);
    });

    client.on("error", () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      spawnDaemonDetached();
      finish();
    });
  } catch {
    finish();
  }
});
