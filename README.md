# 对话摘要浮卡（Summary Card for Antigravity）

在 Antigravity 聊天窗口右上角悬浮一块 **莫兰迪半透明磨砂玻璃实时对话摘要浮卡**。每一轮对话结束时，由后台守护进程静默调用 Gemini Flash 进行增量提炼，始终为你把长对话浓缩成一眼看懂的 **「现状 + 下一步」**。

![对话摘要浮卡预览](docs/preview.png)

## 核心亮点

- **零 npm 依赖 · 纯原生 Node.js**：无需 `npm install`，不依赖第三方前端构建链，单个零构建 HTML 设置面板 + 原生 Node.js MCP 服务与后台引擎即可直接运行。
- **独立运行 · 不改客户端核心**：通过 Antigravity `Stop` 钩子与本地 CDP 调试端口自主注入与热更新，不依赖第三方皮肤补丁插槽，卸载即彻底恢复原状。
- **静默增量提炼 · 双轨智能省流**：
  - 日常摘要支持 **Gemini 4 Hydrogen** / **Gemini 3.8 Flash**（低思考档 `thinkingLevel: "LOW"`）/ `Gemini 3.6 Flash` / `Gemini 3.5 Flash-Lite`；
  - 仅在主对话产生实质新进展时触发增量更新，自动过滤短寒暄、45 秒高频冷却及子代理（Subagent）后台会话；
  - 读取 `transcript.jsonl` 并在截断时自动补全 `transcript_full.jsonl` 完整正文。
- **一键「交接新窗」· 冷热智能分流**：
  - 按当前窗口模型与停顿间隔智能推荐路线（Neon ≤ 20 分钟、Hydrogen ≤ 5 分钟、Carbon/Claude ≤ 3 分钟走本窗趁热写；超时自动建议外挂 API 现烤，避开重读主窗额度）；
  - 外挂 API 现烤自动调用 **Gemini 4 Hydrogen（`MEDIUM` 中思考档）** 重新清洗完整日志并抽取文件路径与报错现场，末尾附原对话回查索引，生成后可编辑并自动带入同项目新空白窗输入框（同时写入剪贴板兜底）。
- **缓存状态红绿圆点 · 零跳变原位锚点**：
  - 收起为 `32px` 胶囊时，最左侧以低饱和小绿点（尚在缓存）/ 小红点（已过期）极简提醒，悬停显示模型与剩余安全区；展开为卡片时圆点稳稳锚定顶栏最左侧原位展开成 `● 尚在缓存 · X 分钟前`，本地每 10 秒实时更新。
- **MorandiNotes 同款磨砂玻璃 · 6 款日夜双态色盘**：
  - 燕麦奶霜 `oatCream` · 雾霭灰蓝 `mistBlue` · 干枯玫瑰 `dustyRose` · 鼠尾草绿 `sageGreen` · 焦糖奶咖 `warmTaupe` · 烟雨暮紫 `mutedLavender`；
  - 实时检测窗口底色亮度，在浅色 / 深色主题下自动切换玻璃透光度与文字对比度；
  - 展开态清晰区分现状正文与 `• 下一步` 独立区块，支持一键复制或收起为 `32px` 极简一句话胶囊，并在打开右侧辅助面板时自动左移避让。
- **稳健网络与单实例自愈**：自动识别 macOS 系统代理（`scutil --proxy`）与环境变量代理（`HTTPS_PROXY` / `HTTP_PROXY`），通过原生 `HTTP CONNECT` + `tls.connect` 隧道直连 Gemini API；请求结束立即释放隧道连接防泄露、遇 TLS 握手闪断自动重试 1 次、连通测试走轻量模型元数据接口，并内置 Unix Socket 易主自检防止多进程抢占窗口。

## 目录结构

```text
summary-card/
├── plugin.json               # Antigravity 插件元信息
├── mcp_config.json           # MCP Server 启动配置
├── hooks.json                # Stop 钩子声明
├── hooks/
│   └── on-stop.mjs           # 每轮结束静默唤醒守护进程
├── server/
│   ├── index.mjs             # 原生 stdio MCP Server 与配置管理
│   ├── summary-daemon.mjs    # 后台守护进程：CDP 注入 + 增量摘要引擎
│   └── card-assets.mjs       # 浮卡磨砂玻璃 CSS 与前端交互脚本
├── skills/
│   └── summary-card/SKILL.md # 对话指令引导
├── ui/
│   └── app.html              # 零构建独立设置面板（MCP App）
└── assets/
    └── logo.svg
```

## 快速安装

### 1. 克隆并挂载到 Antigravity 插件目录

```bash
git clone https://github.com/KiyoyoyoA/agy-summary-card.git
ln -sfn "$(pwd)/agy-summary-card" ~/.gemini/config/plugins/summary-card
```

> 请确保 Antigravity 已开启本地远程调试端口（生成 `DevToolsActivePort`），以便浮卡自主挂载到聊天窗口右上角。

### 2. 打开设置面板配置 Gemini API Key

在 Antigravity 中点击左侧 **插件 → 对话摘要浮卡**，或直接在对话里对 AI 说：

> 「打开对话摘要浮卡设置面板」

在设置面板中粘贴你的 Gemini API Key 并点击 **保存** / **测试连通**，即可在任意主对话窗口右上角看到实时摘要浮卡。

## API Key 与数据安全说明

- **工作区外物理隔离保存**：Gemini API Key 绝不会写入插件目录或日志，仅以权限 `0600` 保存在 `~/.config/agy-summary-card/gemini_api_key`（所在目录权限 `0700`）。
- **脱敏回显**：设置面板与 MCP 接口仅返回 `••••xxxx` 尾号脱敏状态，永不向前端或对话上下文下发明文 Key。
- **数据目录**：插件配置与各会话缓存摘要保存在 `~/.gemini/antigravity/plugin_data/summary-card/`（可通过 `--data-dir` 指定）。

## 开源许可

[MIT License](LICENSE) © 2026 KiyoyoyoA
