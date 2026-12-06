---
name: summary-card
description: 打开并配置「对话摘要浮卡」设置面板，开启或关闭聊天窗口右上角悬浮摘要卡片，切换 Gemini 模型、更新节奏或 6 套莫兰迪磨砂配色。
---

# 对话摘要浮卡使用规范

当用户希望调整聊天窗口右上角的实时对话摘要浮卡时：

1. **打开设置面板**：当用户说「打开对话摘要浮卡设置」「配置摘要浮卡 API Key」或「测试摘要连通性」时，调用 `open_summary_card`，引导用户在独立面板中完成操作。
2. **直接对话修改设置**：当用户明确要求开关浮卡、切换莫兰迪色系（`oatCream` 燕麦奶霜、`mistBlue` 雾霭灰蓝、`dustyRose` 干枯玫瑰、`sageGreen` 鼠尾草绿、`warmTaupe` 焦糖奶咖、`mutedLavender` 烟雨暮紫）、切换 Gemini 模型（`gemini-3.8-flash` / `gemini-3.6-flash` / `gemini-3.5-flash-lite`）或更改自动更新节奏时，直接调用 `update_summary_card_settings`。
3. **安全原则**：严禁在对话中索要、回显或打印用户的 Gemini API Key 原文；Key 仅由用户自己在设置面板中粘贴保存至本地 `~/.config/agy-summary-card/gemini_api_key`（`0600` 权限）。
