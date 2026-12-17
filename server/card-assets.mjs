export const SUMMARY_CARD_CSS = `/* 右上角对话实时摘要浮卡（方案 B · 莫兰迪半透明磨砂玻璃 + 日夜双态 + 6 套色盘） */
#agy-sc-anchor {
  --agy-sc-rail: 16px;
  --agy-sc-ease: cubic-bezier(0.32, 0.72, 0, 1);
  --agy-sc-t-open: 290ms;
  --agy-sc-t-close: 240ms;
  --agy-sc-t-fade-out: 95ms;
  --agy-sc-t-fade-in: 175ms;
  --agy-sc-t-fade-delay: 80ms;
  --agy-sc-t-seg: 230ms;

  --agy-sc-fg: #2E2C29;
  --agy-sc-fg-2: #6A6660;
  --agy-sc-fg-3: rgba(46, 44, 41, 0.42);
  --agy-sc-divider: rgba(46, 44, 41, 0.085);
  --agy-sc-band-bg: rgba(46, 44, 41, 0.036);
  --agy-sc-band-deep: rgba(46, 44, 41, 0.052);
  --agy-sc-band-hover: rgba(46, 44, 41, 0.062);
  --agy-sc-hover-bg: rgba(46, 44, 41, 0.065);
  --agy-sc-seg-bg: rgba(46, 44, 41, 0.065);
  --agy-sc-seg-thumb: rgba(255, 255, 255, 0.88);
  --agy-sc-seg-shadow: 0 1px 3px rgba(38, 34, 28, 0.10), 0 0 0 0.5px rgba(38, 34, 28, 0.05);
  --agy-sc-editor-bg: rgba(255, 255, 255, 0.62);
  --agy-sc-glass-top: rgba(242, 235, 224, 0.74);
  --agy-sc-glass-bot: rgba(238, 229, 215, 0.58);
  --agy-sc-glass-border: rgba(255, 255, 255, 0.74);
  --agy-sc-glass-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.86),
    inset 1px 0 0 rgba(255, 255, 255, 0.42),
    0 14px 36px -10px rgba(38, 34, 28, 0.16),
    0 2px 8px rgba(38, 34, 28, 0.06);

  --agy-sc-accent: #8E795C;
  --agy-sc-accent-fg: #FFFDF9;
  --agy-sc-accent-ring: rgba(142, 121, 92, 0.36);
  --agy-sc-next-bg: rgba(142, 121, 92, 0.105);
  --agy-sc-next-border: rgba(142, 121, 92, 0.24);
  --agy-sc-next-text: #5E4E39;
  --agy-sc-hot-dot: #34965C;
  --agy-sc-hot-fg: #23663E;
  --agy-sc-cold-dot: #D15252;
  --agy-sc-cold-fg: #A13535;
  --agy-sc-danger-fg: #B83A3A;
  --agy-sc-danger-bg: rgba(209, 82, 82, 0.11);
}

#agy-sc-anchor[data-agy-sc-palette="oatCream"] {
  --agy-sc-glass-top: rgba(242, 235, 224, 0.74);
  --agy-sc-glass-bot: rgba(238, 229, 215, 0.58);
  --agy-sc-accent: #8E795C;
  --agy-sc-accent-ring: rgba(142, 121, 92, 0.36);
  --agy-sc-next-bg: rgba(142, 121, 92, 0.105);
  --agy-sc-next-border: rgba(142, 121, 92, 0.24);
  --agy-sc-next-text: #5E4E39;
}
#agy-sc-anchor[data-agy-sc-palette="mistBlue"] {
  --agy-sc-glass-top: rgba(214, 226, 236, 0.74);
  --agy-sc-glass-bot: rgba(206, 220, 231, 0.58);
  --agy-sc-accent: #527796;
  --agy-sc-accent-ring: rgba(82, 119, 150, 0.36);
  --agy-sc-next-bg: rgba(82, 119, 150, 0.105);
  --agy-sc-next-border: rgba(82, 119, 150, 0.25);
  --agy-sc-next-text: #35526B;
}
#agy-sc-anchor[data-agy-sc-palette="dustyRose"] {
  --agy-sc-glass-top: rgba(237, 217, 219, 0.74);
  --agy-sc-glass-bot: rgba(231, 209, 212, 0.58);
  --agy-sc-accent: #A0646C;
  --agy-sc-accent-ring: rgba(160, 100, 108, 0.36);
  --agy-sc-next-bg: rgba(160, 100, 108, 0.105);
  --agy-sc-next-border: rgba(160, 100, 108, 0.25);
  --agy-sc-next-text: #734148;
}
#agy-sc-anchor[data-agy-sc-palette="sageGreen"] {
  --agy-sc-glass-top: rgba(216, 227, 218, 0.74);
  --agy-sc-glass-bot: rgba(208, 221, 210, 0.58);
  --agy-sc-accent: #567C5E;
  --agy-sc-accent-ring: rgba(86, 124, 94, 0.36);
  --agy-sc-next-bg: rgba(86, 124, 94, 0.105);
  --agy-sc-next-border: rgba(86, 124, 94, 0.25);
  --agy-sc-next-text: #38593F;
}
#agy-sc-anchor[data-agy-sc-palette="warmTaupe"] {
  --agy-sc-glass-top: rgba(229, 217, 205, 0.74);
  --agy-sc-glass-bot: rgba(222, 209, 196, 0.58);
  --agy-sc-accent: #886D56;
  --agy-sc-accent-ring: rgba(136, 109, 86, 0.36);
  --agy-sc-next-bg: rgba(136, 109, 86, 0.105);
  --agy-sc-next-border: rgba(136, 109, 86, 0.25);
  --agy-sc-next-text: #624A37;
}
#agy-sc-anchor[data-agy-sc-palette="mutedLavender"] {
  --agy-sc-glass-top: rgba(224, 219, 234, 0.74);
  --agy-sc-glass-bot: rgba(217, 211, 229, 0.58);
  --agy-sc-accent: #766794;
  --agy-sc-accent-ring: rgba(118, 103, 148, 0.36);
  --agy-sc-next-bg: rgba(118, 103, 148, 0.105);
  --agy-sc-next-border: rgba(118, 103, 148, 0.25);
  --agy-sc-next-text: #51446C;
}

#agy-sc-anchor[data-agy-sc-dark="true"] {
  --agy-sc-fg: #EFECE7;
  --agy-sc-fg-2: rgba(235, 231, 224, 0.62);
  --agy-sc-fg-3: rgba(235, 231, 224, 0.36);
  --agy-sc-divider: rgba(255, 255, 255, 0.085);
  --agy-sc-band-bg: rgba(255, 255, 255, 0.036);
  --agy-sc-band-deep: rgba(0, 0, 0, 0.12);
  --agy-sc-band-hover: rgba(255, 255, 255, 0.062);
  --agy-sc-hover-bg: rgba(255, 255, 255, 0.08);
  --agy-sc-seg-bg: rgba(255, 255, 255, 0.075);
  --agy-sc-seg-thumb: rgba(255, 255, 255, 0.16);
  --agy-sc-seg-shadow: 0 1px 3px rgba(0, 0, 0, 0.28), inset 0 0.5px 0 rgba(255, 255, 255, 0.14);
  --agy-sc-editor-bg: rgba(16, 15, 13, 0.44);
  --agy-sc-glass-top: rgba(58, 53, 45, 0.72);
  --agy-sc-glass-bot: rgba(46, 42, 36, 0.62);
  --agy-sc-glass-border: rgba(255, 255, 255, 0.17);
  --agy-sc-glass-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.20),
    inset 1px 0 0 rgba(255, 255, 255, 0.08),
    0 20px 48px -12px rgba(0, 0, 0, 0.56),
    0 2px 10px rgba(0, 0, 0, 0.28);

  --agy-sc-accent: #D9C9AD;
  --agy-sc-accent-fg: #1E1B16;
  --agy-sc-accent-ring: rgba(217, 201, 173, 0.42);
  --agy-sc-next-bg: rgba(217, 201, 173, 0.10);
  --agy-sc-next-border: rgba(217, 201, 173, 0.26);
  --agy-sc-next-text: #E6DAC4;
  --agy-sc-hot-dot: #5ED48D;
  --agy-sc-hot-fg: #8FE0AE;
  --agy-sc-cold-dot: #EC7272;
  --agy-sc-cold-fg: #F2A7A7;
  --agy-sc-danger-fg: #F59A9A;
  --agy-sc-danger-bg: rgba(236, 114, 114, 0.14);
}
#agy-sc-anchor[data-agy-sc-dark="true"][data-agy-sc-palette="oatCream"] {
  --agy-sc-glass-top: rgba(58, 53, 45, 0.72);
  --agy-sc-glass-bot: rgba(46, 42, 36, 0.62);
  --agy-sc-accent: #D9C9AD;
  --agy-sc-accent-ring: rgba(217, 201, 173, 0.42);
  --agy-sc-next-bg: rgba(217, 201, 173, 0.10);
  --agy-sc-next-border: rgba(217, 201, 173, 0.26);
  --agy-sc-next-text: #E6DAC4;
}
#agy-sc-anchor[data-agy-sc-dark="true"][data-agy-sc-palette="mistBlue"] {
  --agy-sc-glass-top: rgba(40, 52, 64, 0.74);
  --agy-sc-glass-bot: rgba(32, 42, 52, 0.64);
  --agy-sc-accent: #9EC2DB;
  --agy-sc-accent-ring: rgba(158, 194, 219, 0.42);
  --agy-sc-next-bg: rgba(158, 194, 219, 0.11);
  --agy-sc-next-border: rgba(158, 194, 219, 0.28);
  --agy-sc-next-text: #C5DEF0;
}
#agy-sc-anchor[data-agy-sc-dark="true"][data-agy-sc-palette="dustyRose"] {
  --agy-sc-glass-top: rgba(64, 44, 49, 0.74);
  --agy-sc-glass-bot: rgba(52, 36, 40, 0.64);
  --agy-sc-accent: #DBA8AD;
  --agy-sc-accent-ring: rgba(219, 168, 173, 0.42);
  --agy-sc-next-bg: rgba(219, 168, 173, 0.11);
  --agy-sc-next-border: rgba(219, 168, 173, 0.28);
  --agy-sc-next-text: #F0CDD0;
}
#agy-sc-anchor[data-agy-sc-dark="true"][data-agy-sc-palette="sageGreen"] {
  --agy-sc-glass-top: rgba(42, 56, 46, 0.74);
  --agy-sc-glass-bot: rgba(33, 45, 37, 0.64);
  --agy-sc-accent: #A8CCB0;
  --agy-sc-accent-ring: rgba(168, 204, 176, 0.42);
  --agy-sc-next-bg: rgba(168, 204, 176, 0.11);
  --agy-sc-next-border: rgba(168, 204, 176, 0.28);
  --agy-sc-next-text: #CDE8D2;
}
#agy-sc-anchor[data-agy-sc-dark="true"][data-agy-sc-palette="warmTaupe"] {
  --agy-sc-glass-top: rgba(59, 49, 41, 0.74);
  --agy-sc-glass-bot: rgba(47, 39, 33, 0.64);
  --agy-sc-accent: #D1B59E;
  --agy-sc-accent-ring: rgba(209, 181, 158, 0.42);
  --agy-sc-next-bg: rgba(209, 181, 158, 0.11);
  --agy-sc-next-border: rgba(209, 181, 158, 0.28);
  --agy-sc-next-text: #E8D2C0;
}
#agy-sc-anchor[data-agy-sc-dark="true"][data-agy-sc-palette="mutedLavender"] {
  --agy-sc-glass-top: rgba(52, 46, 64, 0.74);
  --agy-sc-glass-bot: rgba(42, 37, 52, 0.64);
  --agy-sc-accent: #C2B5DE;
  --agy-sc-accent-ring: rgba(194, 181, 222, 0.42);
  --agy-sc-next-bg: rgba(194, 181, 222, 0.11);
  --agy-sc-next-border: rgba(194, 181, 222, 0.28);
  --agy-sc-next-text: #DDD3F2;
}

#agy-sc-anchor,
#agy-sc-anchor *,
#agy-sc-anchor *::before,
#agy-sc-anchor *::after {
  box-sizing: border-box;
}

.agy-sc-anchor {
  position: fixed;
  z-index: 45;
  width: 0;
  height: 0;
  overflow: visible;
  pointer-events: none;
  font-family: var(--font-sans, -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Hiragino Sans GB", sans-serif);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-feature-settings: "cv02", "cv03", "cv04", "cv11";
}
.agy-sc-anchor[hidden] {
  display: none !important;
}

/* 胶囊与卡片共享玻璃材质（固定宽度 356px，杜绝横向抽搐） */
#agy-sc-anchor .agy-sc-card,
#agy-sc-anchor .agy-sc-pill {
  position: absolute;
  top: 0;
  right: 0;
  transform-origin: top right;
  backdrop-filter: blur(26px) saturate(160%);
  -webkit-backdrop-filter: blur(26px) saturate(160%);
  background: linear-gradient(145deg, var(--agy-sc-glass-top), var(--agy-sc-glass-bot));
  border: 1px solid var(--agy-sc-glass-border);
  box-shadow: var(--agy-sc-glass-shadow);
  color: var(--agy-sc-fg);
  will-change: transform, opacity;
}

#agy-sc-anchor .agy-sc-card {
  width: 356px;
  max-width: calc(100vw - 32px);
  border-radius: 18px;
  overflow: hidden;
  pointer-events: auto;
  opacity: 1;
  transform: translate3d(0, 0, 0) scale(1);
  transition:
    transform var(--agy-sc-t-open) var(--agy-sc-ease),
    opacity var(--agy-sc-t-fade-in) ease var(--agy-sc-t-fade-delay),
    background 220ms ease,
    border-color 220ms ease;
}
#agy-sc-anchor.is-collapsed .agy-sc-card {
  opacity: 0;
  transform: translate3d(0, -4px, 0) scale(0.86);
  pointer-events: none;
  transition:
    transform var(--agy-sc-t-close) var(--agy-sc-ease),
    opacity var(--agy-sc-t-fade-out) ease-out;
}

#agy-sc-anchor .agy-sc-pill {
  appearance: none;
  -webkit-appearance: none;
  height: 34px;
  max-width: 280px;
  padding: 0 13px 0 12px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  pointer-events: none;
  font: inherit;
  outline: none;
  white-space: nowrap;
  opacity: 0;
  transform: translate3d(0, 0, 0) scale(0.88);
  transition:
    transform var(--agy-sc-t-close) var(--agy-sc-ease),
    opacity var(--agy-sc-t-fade-out) ease-out,
    border-color 180ms ease;
}
#agy-sc-anchor.is-collapsed .agy-sc-pill {
  opacity: 1;
  transform: translate3d(0, 0, 0) scale(1);
  pointer-events: auto;
  transition:
    transform var(--agy-sc-t-open) var(--agy-sc-ease),
    opacity var(--agy-sc-t-fade-in) ease var(--agy-sc-t-fade-delay),
    border-color 180ms ease;
}
#agy-sc-anchor .agy-sc-pill:focus-visible {
  box-shadow: var(--agy-sc-glass-shadow), 0 0 0 2px var(--agy-sc-accent-ring);
}
#agy-sc-anchor .agy-sc-pill-text {
  font-size: 12px;
  font-weight: 500;
  line-height: 1.3;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}

/* 通用按钮基类（零默认脏焦点框，严格 >=28px 热区） */
#agy-sc-anchor .agy-sc-btn-reset {
  appearance: none;
  -webkit-appearance: none;
  border: none;
  background: transparent;
  font: inherit;
  color: inherit;
  padding: 0;
  margin: 0;
  outline: none;
  cursor: pointer;
}
#agy-sc-anchor .agy-sc-btn-reset:focus-visible {
  box-shadow: 0 0 0 2px var(--agy-sc-accent-ring);
}

#agy-sc-anchor .agy-sc-icon-btn {
  width: 28px;
  height: 28px;
  border-radius: 7px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--agy-sc-fg-2);
  flex-shrink: 0;
  position: relative;
  transition: background-color 140ms ease, color 140ms ease, opacity 140ms ease;
}
#agy-sc-anchor .agy-sc-icon-btn:hover {
  background: var(--agy-sc-hover-bg);
  color: var(--agy-sc-fg);
}
#agy-sc-anchor .agy-sc-edge-r {
  margin-right: -7px;
}
#agy-sc-anchor .agy-sc-edge-l {
  margin-left: -8px;
  padding-left: 8px;
  padding-right: 8px;
}

/* 复制 / 完成双态图标 */
#agy-sc-anchor .agy-sc-swap-icon {
  position: relative;
  width: 14px;
  height: 14px;
  display: inline-block;
}
#agy-sc-anchor .agy-sc-swap-icon svg {
  position: absolute;
  inset: 0;
  transition: transform 180ms var(--agy-sc-ease), opacity 140ms ease;
}
#agy-sc-anchor .agy-sc-swap-icon .agy-sc-ic-ok {
  opacity: 0;
  transform: scale(0.55);
  color: var(--agy-sc-hot-dot);
}
#agy-sc-anchor .is-copied .agy-sc-swap-icon .agy-sc-ic-copy {
  opacity: 0;
  transform: scale(0.55);
}
#agy-sc-anchor .is-copied .agy-sc-swap-icon .agy-sc-ic-ok {
  opacity: 1;
  transform: scale(1);
}

/* 通用丝滑折叠壳（网格高度 + 错峰防重影淡入淡出，中途随时可打断逆转） */
#agy-sc-anchor .agy-sc-collapse {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition:
    grid-template-rows var(--agy-sc-t-close) var(--agy-sc-ease),
    opacity var(--agy-sc-t-fade-out) ease-out;
}
#agy-sc-anchor .agy-sc-collapse > .agy-sc-collapse-in {
  overflow: hidden;
  min-height: 0;
}
#agy-sc-anchor .agy-sc-collapse.is-open {
  grid-template-rows: 1fr;
  opacity: 1;
  transition:
    grid-template-rows var(--agy-sc-t-open) var(--agy-sc-ease),
    opacity var(--agy-sc-t-fade-in) ease var(--agy-sc-t-fade-delay);
}
#agy-sc-anchor .agy-sc-collapse.is-shift > .agy-sc-collapse-in {
  transform: translate3d(0, -6px, 0);
  transition: transform var(--agy-sc-t-close) var(--agy-sc-ease);
}
#agy-sc-anchor .agy-sc-collapse.is-shift.is-open > .agy-sc-collapse-in {
  transform: translate3d(0, 0, 0);
  transition: transform var(--agy-sc-t-open) var(--agy-sc-ease);
}
#agy-sc-anchor .agy-sc-collapse.is-shift-up > .agy-sc-collapse-in {
  transform: translate3d(0, 8px, 0);
  transition: transform var(--agy-sc-t-close) var(--agy-sc-ease);
}
#agy-sc-anchor .agy-sc-collapse.is-shift-up.is-open > .agy-sc-collapse-in {
  transform: translate3d(0, 0, 0);
  transition: transform var(--agy-sc-t-open) var(--agy-sc-ease);
}

/* 行内淡出收窄工具槽（避免复制图标显隐时右侧按钮跳跃） */
#agy-sc-anchor .agy-sc-slot-h {
  display: inline-flex;
  align-items: center;
  overflow: hidden;
  max-width: 30px;
  opacity: 1;
  transition:
    max-width var(--agy-sc-t-open) var(--agy-sc-ease),
    opacity var(--agy-sc-t-fade-in) ease var(--agy-sc-t-fade-delay);
}
#agy-sc-anchor .agy-sc-slot-h.is-gone {
  max-width: 0;
  opacity: 0;
  pointer-events: none;
  transition:
    max-width var(--agy-sc-t-close) var(--agy-sc-ease),
    opacity var(--agy-sc-t-fade-out) ease-out;
}

/* ================= 1. 顶栏（状态 + 自动开关 + 窗口/摘要纯图标） ================= */
#agy-sc-anchor .agy-sc-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 40px;
  padding: 8px var(--agy-sc-rail) 6px;
}
#agy-sc-anchor .agy-sc-head-left {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex: 1;
  font-size: 12px;
  line-height: 1.25;
}
#agy-sc-anchor .agy-sc-status-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  flex-shrink: 0;
  transition: background-color 180ms ease;
}
#agy-sc-anchor .agy-sc-status-dot[hidden] {
  display: none !important;
}
#agy-sc-anchor .agy-sc-status-dot.is-hot {
  background: var(--agy-sc-hot-dot);
}
#agy-sc-anchor .agy-sc-status-dot.is-cold {
  background: var(--agy-sc-cold-dot);
}
#agy-sc-anchor .agy-sc-head-cache {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
  flex-shrink: 0;
  white-space: nowrap;
  transition: color 180ms ease;
}
#agy-sc-anchor .agy-sc-head-cache[hidden] {
  display: none !important;
}
#agy-sc-anchor .agy-sc-head-cache.is-hot {
  color: var(--agy-sc-hot-fg);
}
#agy-sc-anchor .agy-sc-head-cache.is-cold {
  color: var(--agy-sc-cold-fg);
}
#agy-sc-anchor .agy-sc-star {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  color: var(--agy-sc-accent);
}
#agy-sc-anchor .agy-sc-star[hidden] {
  display: none !important;
}
#agy-sc-anchor .agy-sc-sep {
  color: var(--agy-sc-fg-3);
  user-select: none;
  flex-shrink: 0;
}
#agy-sc-anchor .agy-sc-sep[hidden] {
  display: none !important;
}
#agy-sc-anchor .agy-sc-time {
  color: var(--agy-sc-fg-2);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
#agy-sc-anchor.is-updating .agy-sc-time {
  color: var(--agy-sc-accent);
}
#agy-sc-anchor .agy-sc-inline-auto {
  display: inline-flex;
  align-items: center;
  padding: 3px 6px;
  margin-left: -2px;
  border-radius: 6px;
  font-size: 12px;
  line-height: 1.25;
  color: var(--agy-sc-fg-2);
  white-space: nowrap;
  flex-shrink: 0;
  transition: background-color 140ms ease, color 140ms ease;
}
#agy-sc-anchor .agy-sc-inline-auto:hover {
  background: var(--agy-sc-hover-bg);
  color: var(--agy-sc-fg);
}
#agy-sc-anchor .agy-sc-inline-auto.is-off {
  color: var(--agy-sc-fg-3);
}
#agy-sc-anchor .agy-sc-inline-auto[hidden] {
  display: none !important;
}

#agy-sc-anchor .agy-sc-actions {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
}
#agy-sc-anchor.is-updating .agy-sc-refresh-svg {
  animation: agy-sc-spin 950ms linear infinite;
}
@keyframes agy-sc-spin {
  to { transform: rotate(360deg); }
}

/* ================= 2. 摘要区（常态直接正文 ↔ 交接时全幅浅底参照带） ================= */
#agy-sc-anchor .agy-sc-summary-band {
  background: transparent;
  border-top: 1px solid transparent;
  border-bottom: 1px solid transparent;
  transition:
    background-color var(--agy-sc-t-open) var(--agy-sc-ease),
    border-color var(--agy-sc-t-open) var(--agy-sc-ease);
}
#agy-sc-anchor.is-handoff .agy-sc-summary-band {
  background: var(--agy-sc-band-bg);
  border-top-color: var(--agy-sc-divider);
  border-bottom-color: var(--agy-sc-divider);
}

#agy-sc-anchor .agy-sc-sum-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 38px;
  padding: 4px var(--agy-sc-rail);
  width: 100%;
  text-align: left;
  cursor: pointer;
  transition: background-color 140ms ease;
}
#agy-sc-anchor .agy-sc-sum-head:hover {
  background: var(--agy-sc-band-hover);
}
#agy-sc-anchor .agy-sc-sum-head-l {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  flex: 1;
}
#agy-sc-anchor .agy-sc-sum-title {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: var(--agy-sc-fg);
  white-space: nowrap;
  flex-shrink: 0;
}
#agy-sc-anchor .agy-sc-sum-snippet {
  font-size: 12px;
  color: var(--agy-sc-fg-2);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
  opacity: 0;
  transform: translate3d(-4px, 0, 0);
  transition:
    opacity var(--agy-sc-t-fade-out) ease-out,
    transform var(--agy-sc-t-close) var(--agy-sc-ease);
}
#agy-sc-anchor .agy-sc-sum-snippet.is-show {
  opacity: 1;
  transform: translate3d(0, 0, 0);
  transition:
    opacity var(--agy-sc-t-fade-in) ease var(--agy-sc-t-fade-delay),
    transform var(--agy-sc-t-open) var(--agy-sc-ease);
}
#agy-sc-anchor .agy-sc-chev-wrap {
  width: 28px;
  height: 28px;
  margin-right: -7px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--agy-sc-fg-2);
  flex-shrink: 0;
}
#agy-sc-anchor .agy-sc-chev-wrap svg {
  transform: rotate(-90deg);
  transition: transform var(--agy-sc-t-open) var(--agy-sc-ease);
}
#agy-sc-anchor .agy-sc-chev-wrap.is-open svg {
  transform: rotate(0deg);
}

#agy-sc-anchor .agy-sc-body {
  padding: 4px var(--agy-sc-rail) 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
#agy-sc-anchor.is-handoff .agy-sc-body {
  padding-top: 2px;
  padding-bottom: 14px;
}
#agy-sc-anchor .agy-sc-now {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  letter-spacing: 0.01em;
  color: var(--agy-sc-fg);
  word-break: break-word;
  text-wrap: pretty;
  transition: opacity 180ms ease;
}
#agy-sc-anchor.is-handoff .agy-sc-now {
  opacity: 0.88;
}
#agy-sc-anchor .agy-sc-next {
  position: relative;
  padding: 10px 12px 10px 14px;
  border-radius: 10px;
  background: var(--agy-sc-next-bg);
  display: flex;
  flex-direction: column;
  gap: 3px;
  word-break: break-word;
}
#agy-sc-anchor .agy-sc-next::before {
  content: "";
  position: absolute;
  left: 0;
  top: 10px;
  bottom: 10px;
  width: 2.5px;
  border-radius: 0 2px 2px 0;
  background: var(--agy-sc-accent);
  opacity: 0.85;
}
#agy-sc-anchor .agy-sc-next-tag {
  font-size: 12px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: 0.02em;
  color: var(--agy-sc-accent);
}
#agy-sc-anchor .agy-sc-next-body {
  font-size: 12.5px;
  line-height: 1.54;
  letter-spacing: 0.008em;
  color: var(--agy-sc-next-text);
  text-wrap: pretty;
}

#agy-sc-anchor .agy-sc-empty {
  font-size: 12.5px;
  line-height: 1.6;
  color: var(--agy-sc-fg-2);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
#agy-sc-anchor .agy-sc-gen-btn {
  align-self: flex-start;
  height: 30px;
  padding: 0 10px 0 6px;
  margin-left: -6px;
  border-radius: 8px;
  background: transparent;
  border: 1px solid transparent;
  color: var(--agy-sc-next-text);
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.01em;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
  transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease, transform 120ms ease;
}
#agy-sc-anchor .agy-sc-gen-btn .agy-sc-return-ic {
  color: var(--agy-sc-accent);
  opacity: 0.9;
  flex-shrink: 0;
  transition: transform 160ms var(--agy-sc-ease), opacity 140ms ease;
}
#agy-sc-anchor .agy-sc-gen-btn:hover {
  background: var(--agy-sc-next-bg);
  border-color: var(--agy-sc-next-border);
}
#agy-sc-anchor .agy-sc-gen-btn:hover .agy-sc-return-ic {
  opacity: 1;
  transform: translateX(1.5px);
}
#agy-sc-anchor .agy-sc-gen-btn:active {
  transform: scale(0.98);
}

#agy-sc-anchor .agy-sc-err {
  font-size: 12px;
  line-height: 1.48;
  padding: 7px 10px;
  border-radius: 8px;
  background: var(--agy-sc-danger-bg);
  color: var(--agy-sc-danger-fg);
  word-break: break-word;
}

/* ================= 3. 常态底栏（严格只放交接） ================= */
#agy-sc-anchor .agy-sc-foot-in {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px var(--agy-sc-rail) 12px;
  border-top: 1px solid var(--agy-sc-divider);
  background: var(--agy-sc-band-bg);
}
#agy-sc-anchor .agy-sc-history-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 8px;
  margin-left: -8px;
  border-radius: 7px;
  font-size: 12.5px;
  font-weight: 500;
  color: var(--agy-sc-fg-2);
  white-space: nowrap;
  transition: background-color 140ms ease, color 140ms ease;
}
#agy-sc-anchor .agy-sc-history-btn:not(.is-empty):hover,
#agy-sc-anchor .agy-sc-history-btn.is-open {
  background: var(--agy-sc-hover-bg);
  color: var(--agy-sc-fg);
}
#agy-sc-anchor .agy-sc-history-btn.is-empty {
  color: var(--agy-sc-fg-3);
  cursor: default;
}
#agy-sc-anchor .agy-sc-history-btn.is-empty .agy-sc-history-count,
#agy-sc-anchor .agy-sc-history-btn.is-empty .agy-sc-history-chev {
  display: none !important;
}
#agy-sc-anchor .agy-sc-history-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 999px;
  background: var(--agy-sc-hover-bg);
  color: var(--agy-sc-fg);
  font-size: 11px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
#agy-sc-anchor .agy-sc-history-chev {
  width: 12px;
  height: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  opacity: 0.72;
  transition: transform var(--agy-sc-t-open) var(--agy-sc-ease);
}
#agy-sc-anchor .agy-sc-history-btn.is-open .agy-sc-history-chev {
  transform: rotate(180deg);
}

/* ================= 4. 底栏下方原位展开的交接清单 ================= */
#agy-sc-anchor .agy-sc-hist-drop-in {
  border-top: 1px solid var(--agy-sc-divider);
  background: var(--agy-sc-band-deep);
  padding: 6px var(--agy-sc-rail) 10px;
}
#agy-sc-anchor .agy-sc-hist-list {
  max-height: 196px;
  overflow-y: auto;
  margin: 0 -8px;
  padding: 0;
  display: flex;
  flex-direction: column;
}
#agy-sc-anchor .agy-sc-hist-shell {
  display: grid;
  grid-template-rows: 1fr;
  opacity: 1;
  transition:
    grid-template-rows 230ms var(--agy-sc-ease),
    opacity 140ms ease-out;
}
#agy-sc-anchor .agy-sc-hist-shell.is-removing {
  grid-template-rows: 0fr;
  opacity: 0;
  pointer-events: none;
}
#agy-sc-anchor .agy-sc-hist-shell > div {
  overflow: hidden;
  min-height: 0;
}
#agy-sc-anchor .agy-sc-hist-shell + .agy-sc-hist-shell .agy-sc-hist-divider {
  height: 1px;
  background: var(--agy-sc-divider);
  margin: 1px 8px;
}
#agy-sc-anchor .agy-sc-hist-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin: 0;
  padding: 8px 1px 8px 8px;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 140ms ease;
}
#agy-sc-anchor .agy-sc-hist-row:hover {
  background: var(--agy-sc-hover-bg);
}
#agy-sc-anchor .agy-sc-hist-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
#agy-sc-anchor .agy-sc-hist-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  line-height: 1.3;
  color: var(--agy-sc-fg-2);
  font-variant-numeric: tabular-nums;
}
#agy-sc-anchor .agy-sc-hist-scope {
  color: var(--agy-sc-accent);
  font-weight: 600;
}
#agy-sc-anchor .agy-sc-hist-preview {
  font-size: 12.5px;
  line-height: 1.45;
  color: var(--agy-sc-fg);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ================= 主 / 次按钮 ================= */
#agy-sc-anchor .agy-sc-primary-btn {
  height: 30px;
  padding: 0 13px;
  border-radius: 8px;
  background: var(--agy-sc-next-bg);
  border: 1px solid var(--agy-sc-next-border);
  color: var(--agy-sc-next-text);
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.01em;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  white-space: nowrap;
  margin-left: auto;
  transition: background-color 140ms ease, border-color 140ms ease, transform 120ms ease;
}
#agy-sc-anchor .agy-sc-primary-btn:hover {
  background: color-mix(in srgb, var(--agy-sc-accent) 18%, transparent);
  border-color: var(--agy-sc-accent);
}
#agy-sc-anchor .agy-sc-primary-btn:active {
  transform: scale(0.98);
}

#agy-sc-anchor .agy-sc-ghost-btn {
  height: 30px;
  padding: 0 8px;
  border-radius: 7px;
  font-size: 12.5px;
  font-weight: 500;
  color: var(--agy-sc-fg-2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  white-space: nowrap;
  transition: background-color 140ms ease, color 140ms ease;
}
#agy-sc-anchor .agy-sc-ghost-btn:hover {
  background: var(--agy-sc-hover-bg);
  color: var(--agy-sc-fg);
}
#agy-sc-anchor .agy-sc-ghost-btn.agy-sc-edge-l {
  margin-left: -8px;
}
#agy-sc-anchor .agy-sc-ghost-btn.agy-sc-edge-r {
  margin-right: -8px;
}

/* ================= 5. 交接工作区（新建 / 生成中 / 预览） ================= */
#agy-sc-anchor .agy-sc-stage {
  position: relative;
  overflow: hidden;
  transition: height var(--agy-sc-t-open) var(--agy-sc-ease);
}
#agy-sc-anchor .agy-sc-view {
  padding: 12px var(--agy-sc-rail) 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
#agy-sc-anchor .agy-sc-view.is-enter {
  opacity: 0;
  transform: translate3d(var(--agy-sc-dx, 10px), 0, 0);
}
#agy-sc-anchor .agy-sc-view.is-enter-active {
  opacity: 1;
  transform: translate3d(0, 0, 0);
  transition:
    opacity var(--agy-sc-t-fade-in) ease var(--agy-sc-t-fade-delay),
    transform var(--agy-sc-t-open) var(--agy-sc-ease);
}
#agy-sc-anchor .agy-sc-view.is-leave {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  pointer-events: none;
  opacity: 0;
  transform: translate3d(var(--agy-sc-dx-out, -8px), 0, 0);
  transition:
    opacity var(--agy-sc-t-fade-out) ease-out,
    transform var(--agy-sc-t-close) var(--agy-sc-ease);
}

#agy-sc-anchor .agy-sc-subhead {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 28px;
}
#agy-sc-anchor .agy-sc-subhead-l {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}
#agy-sc-anchor .agy-sc-subhead-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--agy-sc-fg);
}
#agy-sc-anchor .agy-sc-subhead-r {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}
#agy-sc-anchor .agy-sc-subhead-meta {
  font-size: 12px;
  color: var(--agy-sc-fg-2);
  margin-right: 4px;
  white-space: nowrap;
}
#agy-sc-anchor .agy-sc-link-btn {
  height: 26px;
  padding: 0 7px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  color: var(--agy-sc-accent);
  white-space: nowrap;
  margin-right: 2px;
  transition: background-color 140ms ease;
}
#agy-sc-anchor .agy-sc-link-btn:hover {
  background: var(--agy-sc-next-bg);
}

/* 滑动胶囊分段器 */
#agy-sc-anchor .agy-sc-seg {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  padding: 3px;
  border-radius: 10px;
  background: var(--agy-sc-seg-bg);
}
#agy-sc-anchor .agy-sc-seg-thumb {
  position: absolute;
  top: 3px;
  left: 3px;
  width: calc(50% - 3px);
  height: calc(100% - 6px);
  border-radius: 7px;
  background: var(--agy-sc-seg-thumb);
  box-shadow: var(--agy-sc-seg-shadow);
  transform: translate3d(0, 0, 0);
  transition: transform var(--agy-sc-t-seg) var(--agy-sc-ease);
  pointer-events: none;
}
#agy-sc-anchor .agy-sc-seg[data-idx="1"] .agy-sc-seg-thumb {
  transform: translate3d(100%, 0, 0);
}
#agy-sc-anchor .agy-sc-seg-btn {
  position: relative;
  z-index: 1;
  height: 28px;
  font-size: 12.5px;
  font-weight: 500;
  color: var(--agy-sc-fg-2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  border-radius: 7px;
  transition: color 180ms ease;
}
#agy-sc-anchor .agy-sc-seg-btn.is-selected {
  color: var(--agy-sc-fg);
  font-weight: 600;
}

#agy-sc-anchor .agy-sc-choose-flow {
  display: flex;
  flex-direction: column;
  gap: 0;
  margin-top: -12px;
}
#agy-sc-anchor .agy-sc-choose-pad {
  padding-top: 12px;
}

/* 次级生成方式行（轻量行内切换） */
#agy-sc-anchor .agy-sc-route-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 2px 0;
}
#agy-sc-anchor .agy-sc-route-label {
  font-size: 12px;
  color: var(--agy-sc-fg-2);
}
#agy-sc-anchor .agy-sc-route-opts {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-right: -8px;
}
#agy-sc-anchor .agy-sc-route-opt {
  height: 26px;
  padding: 0 8px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  color: var(--agy-sc-fg-2);
  transition: background-color 140ms ease, color 140ms ease;
}
#agy-sc-anchor .agy-sc-route-opt:hover {
  color: var(--agy-sc-fg);
  background: var(--agy-sc-hover-bg);
}
#agy-sc-anchor .agy-sc-route-opt.is-selected {
  color: var(--agy-sc-accent);
  background: var(--agy-sc-next-bg);
  font-weight: 600;
}

/* 挑轮次列表 */
#agy-sc-anchor .agy-sc-turn-wrap {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
#agy-sc-anchor .agy-sc-turn-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  color: var(--agy-sc-fg-2);
  font-variant-numeric: tabular-nums;
  min-height: 24px;
}
#agy-sc-anchor .agy-sc-turn-clear {
  font-size: 12px;
  color: var(--agy-sc-fg-2);
  padding: 2px 6px;
  margin-right: -6px;
  border-radius: 5px;
  transition: background-color 140ms ease, color 140ms ease;
}
#agy-sc-anchor .agy-sc-turn-clear:hover {
  background: var(--agy-sc-hover-bg);
  color: var(--agy-sc-fg);
}
#agy-sc-anchor .agy-sc-turn-list {
  max-height: 218px;
  overflow-y: auto;
  margin: 0 -8px;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
#agy-sc-anchor .agy-sc-turn-list::-webkit-scrollbar,
#agy-sc-anchor .agy-sc-hist-list::-webkit-scrollbar,
#agy-sc-anchor .agy-sc-editor::-webkit-scrollbar {
  width: 4px;
}
#agy-sc-anchor .agy-sc-turn-list::-webkit-scrollbar-thumb,
#agy-sc-anchor .agy-sc-hist-list::-webkit-scrollbar-thumb,
#agy-sc-anchor .agy-sc-editor::-webkit-scrollbar-thumb {
  background: var(--agy-sc-divider);
  border-radius: 999px;
}
#agy-sc-anchor .agy-sc-turn-row {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  margin: 0;
  padding: 0 1px 0 8px;
  border-radius: 8px;
  cursor: pointer;
  user-select: none;
  transition: background-color 140ms ease;
}
#agy-sc-anchor .agy-sc-turn-row:hover {
  background: var(--agy-sc-hover-bg);
}
#agy-sc-anchor .agy-sc-turn-row.is-checked {
  background: var(--agy-sc-next-bg);
}
#agy-sc-anchor .agy-sc-turn-check {
  width: 15px;
  height: 15px;
  border-radius: 999px;
  border: 1.4px solid var(--agy-sc-fg-3);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: transparent;
  transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease;
}
#agy-sc-anchor .agy-sc-turn-row.is-checked .agy-sc-turn-check {
  background: var(--agy-sc-accent);
  border-color: var(--agy-sc-accent);
  color: var(--agy-sc-accent-fg);
}
#agy-sc-anchor .agy-sc-turn-num {
  width: 26px;
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
  color: var(--agy-sc-fg-2);
  flex-shrink: 0;
}
#agy-sc-anchor .agy-sc-turn-text {
  font-size: 12.5px;
  color: var(--agy-sc-fg);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
  min-width: 0;
}
#agy-sc-anchor .agy-sc-row-icon {
  width: 28px;
  height: 28px;
  border-radius: 7px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--agy-sc-fg-2);
  opacity: 0.56;
  flex-shrink: 0;
  transition: opacity 140ms ease, background-color 140ms ease, color 140ms ease;
}
#agy-sc-anchor .agy-sc-turn-row:hover .agy-sc-row-icon,
#agy-sc-anchor .agy-sc-hist-row:hover .agy-sc-row-icon {
  opacity: 0.88;
}
#agy-sc-anchor .agy-sc-row-icon:hover {
  opacity: 1 !important;
  background: var(--agy-sc-hover-bg);
  color: var(--agy-sc-fg);
}
#agy-sc-anchor .agy-sc-row-icon.is-danger:hover {
  background: var(--agy-sc-danger-bg);
  color: var(--agy-sc-danger-fg);
}
#agy-sc-anchor .agy-sc-turn-empty {
  padding: 14px 8px;
  text-align: center;
  font-size: 12px;
  color: var(--agy-sc-fg-2);
}

/* 预览编辑 */
#agy-sc-anchor .agy-sc-editor-wrap {
  position: relative;
}
#agy-sc-anchor .agy-sc-editor {
  width: 100%;
  height: 224px;
  display: block;
  border-radius: 10px;
  border: 1px solid var(--agy-sc-divider);
  background: var(--agy-sc-editor-bg);
  color: var(--agy-sc-fg);
  padding: 10px 12px;
  font-family: inherit;
  font-size: 12.5px;
  line-height: 1.6;
  letter-spacing: 0.008em;
  resize: vertical;
  outline: none;
  transition: border-color 160ms ease;
}
#agy-sc-anchor .agy-sc-editor:focus {
  border-color: var(--agy-sc-accent);
}
#agy-sc-anchor .agy-sc-saved-hint {
  position: absolute;
  right: 10px;
  bottom: 8px;
  font-size: 11px;
  color: var(--agy-sc-fg-2);
  pointer-events: none;
  opacity: 0;
  transition: opacity 220ms ease;
}
#agy-sc-anchor .agy-sc-saved-hint.is-show {
  opacity: 0.85;
}

#agy-sc-anchor .agy-sc-drawer-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 2px;
}
#agy-sc-anchor .agy-sc-drawer-actions.is-split {
  justify-content: space-between;
}
#agy-sc-anchor .agy-sc-actions-r {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

/* 生成中 */
#agy-sc-anchor .agy-sc-loading-text {
  font-size: 12.5px;
  color: var(--agy-sc-fg-2);
}
#agy-sc-anchor .agy-sc-loading-bar {
  height: 3px;
  border-radius: 999px;
  background: var(--agy-sc-seg-bg);
  overflow: hidden;
}
#agy-sc-anchor .agy-sc-loading-bar::after {
  content: "";
  display: block;
  width: 38%;
  height: 100%;
  border-radius: 999px;
  background: var(--agy-sc-accent);
  animation: agy-sc-slide 1.05s var(--agy-sc-ease) infinite;
}
@keyframes agy-sc-slide {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(280%); }
}

.agy-sc-turn-flash {
  outline: 2px solid rgba(148, 128, 99, 0.62) !important;
  outline-offset: 4px !important;
  border-radius: 12px !important;
  transition: outline-color 400ms ease !important;
}

.agy-sc-toast {
  position: fixed;
  bottom: 92px;
  left: 50%;
  transform: translate3d(-50%, 8px, 0);
  padding: 7px 14px;
  border-radius: 999px;
  background: rgba(30, 28, 25, 0.92);
  color: #FFFDF9;
  font-family: var(--font-sans, -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif);
  font-size: 12px;
  font-weight: 500;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.24);
  z-index: 9999;
  pointer-events: none;
  opacity: 0;
  transition: opacity 180ms ease, transform 220ms cubic-bezier(0.32, 0.72, 0, 1);
}
.agy-sc-toast.is-show {
  opacity: 1;
  transform: translate3d(-50%, 0, 0);
}

@media (prefers-reduced-motion: reduce) {
  #agy-sc-anchor *,
  #agy-sc-anchor *::before,
  #agy-sc-anchor *::after {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    transition-delay: 0ms !important;
  }
  #agy-sc-anchor .agy-sc-collapse,
  #agy-sc-anchor .agy-sc-card,
  #agy-sc-anchor .agy-sc-pill,
  #agy-sc-anchor .agy-sc-view {
    transition: opacity 150ms ease !important;
    transform: none !important;
  }
}`;

export const SUMMARY_CARD_JS = `(function initAgySummaryFloatingCard() {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  if (typeof window.__agySummaryDispose === 'function') {
    try { window.__agySummaryDispose(); } catch {}
  }

  const ANCHOR_ID = 'agy-sc-anchor';
  const STYLE_ID = 'agy-sc-style';
  const TOAST_ID = 'agy-sc-toast';
  const PENDING_KEY = '__agy_sc_pending_handoff_v1';
  const INCHAT_HANDOFF_PROMPT = '请基于本对话完整上下文，直接输出一份结构化【接续交接单】供新窗口无缝接班（不要调用任何工具，直接用纯文本 Markdown 输出）：包含「一、当前目标」「二、已拍板结论」「三、踩过的坑与红线」「四、涉及文件」「五、下一步」，精炼准确、保留关键数字与约束。';
  const VALID_PALETTES = new Set(['oatCream', 'mistBlue', 'dustyRose', 'sageGreen', 'warmTaupe', 'mutedLavender']);

  const STAR_SVG = '<svg class="agy-sc-star" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.3L19.2 10.2l-5.3 1.9L12 17.4l-1.9-5.3-5.3-1.9 5.3-1.9L12 3z"/></svg>';
  const REFRESH_SVG = '<svg class="agy-sc-refresh-svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>';
  const COLLAPSE_SVG = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>';
  const COPY_SWAP_SVG = '<span class="agy-sc-swap-icon" aria-hidden="true"><svg class="agy-sc-ic-copy" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg><svg class="agy-sc-ic-ok" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>';
  const CLOSE_SVG = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
  const TRASH_SVG = '<svg viewBox="0 0 24 24" width="13.5" height="13.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>';
  const LOCATE_SVG = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>';
  const CHECK_SVG = '<svg viewBox="0 0 24 24" width="9.5" height="9.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
  const CHEV_DOWN_SVG = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';
  const CHEV_SM_SVG = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';
  const BACK_SVG = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>';
  const ARROW_SVG = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>';
  const RETURN_SVG = '<svg class="agy-sc-return-ic" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 10 20 15 15 20"/><path d="M4 4v7a4 4 0 0 0 4 4h12"/></svg>';

  let disposed = false;
  let currentConvId = '';
  let latestPayload = null;
  let copyTimer = 0;
  let previewCopyTimer = 0;
  let toastTimer = 0;
  let pendingDeliverTimer = 0;
  let rafId = 0;
  let syncTimer = 0;
  let cacheTickTimer = 0;
  let lastFocusSyncAt = 0;
  let lastBodySig = '';
  let lastHistSig = '';
  let lastTurnsSig = '';
  let lastPreviewSig = '';
  let observedContainer = null;
  let resizeObserver = null;
  let mutationObserver = null;
  let themeObserver = null;
  let darkMedia = null;
  let syncedBridgeForConv = '';
  let mounted = false;

  let handoffStep = 'closed'; // 'closed' | 'choose' | 'loading' | 'preview'
  let renderedStep = 'closed';
  let stageToken = 0;
  let historyOpen = false;
  let removingHistIds = new Set();
  let handoffScope = 'all'; // 'all' | 'pick'
  let handoffRoute = 'api';
  let handoffRouteManual = false;
  let handoffSelectedTurns = new Set();
  let handoffResultSelectedCount = 0;
  let handoffActiveId = '';
  let handoffActiveScopeLabel = '全窗口对话';
  let handoffDraft = '';
  let handoffError = '';
  let lastHandoffGeneratedAt = 0;
  let summaryExpandedInHandoff = false;
  let draftSaveTimer = 0;
  let savedHintTimer = 0;

  const anchor = document.createElement('div');
  anchor.id = ANCHOR_ID;
  anchor.className = 'agy-sc-anchor';
  anchor.hidden = true;
  anchor.innerHTML = [
    '<button type="button" class="agy-sc-pill" title="展开对话实时摘要">',
    '  <span class="agy-sc-status-dot agy-sc-pill-dot" hidden></span>',
    STAR_SVG,
    '  <span class="agy-sc-pill-text">实时摘要</span>',
    '</button>',
    '<section class="agy-sc-card" aria-label="对话实时摘要">',
    '  <header class="agy-sc-head">',
    '    <div class="agy-sc-head-left">',
    '      <span class="agy-sc-head-cache" hidden><span class="agy-sc-status-dot agy-sc-head-dot"></span><span class="agy-sc-cache-label"></span></span>',
    '      <span class="agy-sc-sep agy-sc-head-sep" hidden>·</span>',
    STAR_SVG,
    '      <span class="agy-sc-time">实时摘要</span>',
    '      <button type="button" class="agy-sc-btn-reset agy-sc-inline-auto" data-agy-sc-action="toggle-auto" title="切换新回复后自动更新">· 自动</button>',
    '    </div>',
    '    <div class="agy-sc-actions">',
    '      <span class="agy-sc-slot-h agy-sc-head-copy-slot is-gone">',
    '        <button type="button" class="agy-sc-btn-reset agy-sc-icon-btn agy-sc-copy-btn" data-agy-sc-action="copy" title="复制实时摘要">' + COPY_SWAP_SVG + '</button>',
    '      </span>',
    '      <button type="button" class="agy-sc-btn-reset agy-sc-icon-btn" data-agy-sc-action="refresh" title="立即重新整理摘要">' + REFRESH_SVG + '</button>',
    '      <button type="button" class="agy-sc-btn-reset agy-sc-icon-btn agy-sc-edge-r" data-agy-sc-action="collapse" title="收起为胶囊">' + COLLAPSE_SVG + '</button>',
    '    </div>',
    '  </header>',
    '  <div class="agy-sc-summary-band">',
    '    <div class="agy-sc-collapse agy-sc-sum-head-collapse">',
    '      <div class="agy-sc-collapse-in">',
    '        <button type="button" class="agy-sc-btn-reset agy-sc-sum-head" data-agy-sc-action="toggle-summary-fold" aria-expanded="false">',
    '          <span class="agy-sc-sum-head-l">',
    '            <span class="agy-sc-sum-title">实时摘要</span>',
    '            <span class="agy-sc-sum-snippet"></span>',
    '          </span>',
    '          <span class="agy-sc-chev-wrap">' + CHEV_DOWN_SVG + '</span>',
    '        </button>',
    '      </div>',
    '    </div>',
    '    <div class="agy-sc-collapse is-open is-shift agy-sc-body-collapse">',
    '      <div class="agy-sc-collapse-in">',
    '        <div class="agy-sc-body"></div>',
    '      </div>',
    '    </div>',
    '  </div>',
    '  <div class="agy-sc-collapse is-shift-up agy-sc-drawer-collapse">',
    '    <div class="agy-sc-collapse-in">',
    '      <div class="agy-sc-stage"></div>',
    '    </div>',
    '  </div>',
    '  <div class="agy-sc-collapse is-open agy-sc-foot-collapse">',
    '    <div class="agy-sc-collapse-in">',
    '      <footer class="agy-sc-foot-in">',
    '        <button type="button" class="agy-sc-btn-reset agy-sc-history-btn is-empty" data-agy-sc-action="toggle-history" disabled title="本窗口暂无交接单">',
    '          <span>交接清单</span>',
    '          <span class="agy-sc-history-count">0</span>',
    '          <span class="agy-sc-history-chev">' + CHEV_SM_SVG + '</span>',
    '        </button>',
    '        <button type="button" class="agy-sc-btn-reset agy-sc-primary-btn" data-agy-sc-action="open-handoff">交接新窗</button>',
    '      </footer>',
    '    </div>',
    '  </div>',
    '  <div class="agy-sc-collapse is-shift agy-sc-hist-drop-collapse">',
    '    <div class="agy-sc-collapse-in">',
    '      <div class="agy-sc-hist-drop-in">',
    '        <div class="agy-sc-hist-list"></div>',
    '      </div>',
    '    </div>',
    '  </div>',
    '</section>'
  ].join('');

  const cardEl = anchor.querySelector('.agy-sc-card');
  const pillEl = anchor.querySelector('.agy-sc-pill');
  const pillDotEl = anchor.querySelector('.agy-sc-pill-dot');
  const pillStarEl = pillEl?.querySelector('.agy-sc-star');
  const headCacheEl = anchor.querySelector('.agy-sc-head-cache');
  const headDotEl = headCacheEl?.querySelector('.agy-sc-head-dot');
  const headCacheLabelEl = headCacheEl?.querySelector('.agy-sc-cache-label');
  const headSepEl = anchor.querySelector('.agy-sc-head-sep');
  const headStarEl = cardEl?.querySelector('.agy-sc-head-left .agy-sc-star');
  const pillTextEl = anchor.querySelector('.agy-sc-pill-text');
  const timeEl = anchor.querySelector('.agy-sc-time');
  const autoBtnEl = anchor.querySelector('.agy-sc-inline-auto');
  const headCopySlotEl = anchor.querySelector('.agy-sc-head-copy-slot');
  const copyBtnEl = anchor.querySelector('.agy-sc-copy-btn');
  const sumHeadCollapseEl = anchor.querySelector('.agy-sc-sum-head-collapse');
  const sumHeadBtnEl = anchor.querySelector('.agy-sc-sum-head');
  const sumSnippetEl = anchor.querySelector('.agy-sc-sum-snippet');
  const sumChevEl = anchor.querySelector('.agy-sc-chev-wrap');
  const bodyCollapseEl = anchor.querySelector('.agy-sc-body-collapse');
  const bodyEl = anchor.querySelector('.agy-sc-body');
  const drawerCollapseEl = anchor.querySelector('.agy-sc-drawer-collapse');
  const stageEl = anchor.querySelector('.agy-sc-stage');
  const footCollapseEl = anchor.querySelector('.agy-sc-foot-collapse');
  const historyBtnEl = anchor.querySelector('.agy-sc-history-btn');
  const historyCountEl = anchor.querySelector('.agy-sc-history-count');
  const histDropCollapseEl = anchor.querySelector('.agy-sc-hist-drop-collapse');
  const histDropListEl = anchor.querySelector('.agy-sc-hist-list');

  function showToast(msg) {
    if (disposed || !document.body) return;
    let el = document.getElementById(TOAST_ID);
    if (!el) {
      el = document.createElement('div');
      el.id = TOAST_ID;
      el.className = 'agy-sc-toast';
      document.body.appendChild(el);
    }
    el.textContent = String(msg || '');
    el.classList.add('is-show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastTimer = 0;
      el.classList.remove('is-show');
    }, 2400);
  }

  function findComposerEditor() {
    const selectors = [
      '#antigravity\\\\.agentSidePanelInputBox [data-lexical-editor="true"]',
      '.surface-composer-card [data-lexical-editor="true"]',
      '[data-testid="agent-input-box"] [data-lexical-editor="true"]',
      '[aria-label="Message input"][contenteditable="true"]',
      '[data-agy-original-aria-label="Message input"][contenteditable="true"]',
      '.surface-composer-card [contenteditable="true"]'
    ];
    for (const sel of selectors) {
      const el = document.querySelector(sel);
      if (el && el.offsetParent !== null) return el;
    }
    for (const sel of selectors) {
      const el = document.querySelector(sel);
      if (el) return el;
    }
    return null;
  }

  function setComposerText(editor, rawText) {
    if (!editor) return false;
    const text = String(rawText || '');
    const lines = text.split(/\\r?\\n/);
    try { editor.focus(); } catch {}

    const le = editor.__lexicalEditor;
    if (le && typeof le.update === 'function') {
      try {
        le.update(() => {
          const root = le.getEditorState?.()?._nodeMap?.get?.('root');
          if (!root) return;
          if (typeof root.clear === 'function') root.clear();
          const sel = root.selectEnd?.();
          if (!sel) return;
          for (let i = 0; i < lines.length; i++) {
            if (i > 0) {
              let broke = false;
              try {
                if (typeof sel.insertLineBreak === 'function') {
                  sel.insertLineBreak();
                  broke = true;
                }
              } catch {}
              if (!broke) {
                try {
                  if (typeof sel.insertParagraph === 'function') {
                    sel.insertParagraph();
                    broke = true;
                  }
                } catch {}
              }
              if (!broke && typeof sel.insertText === 'function') {
                sel.insertText('\\n');
              }
            }
            if (lines[i] && typeof sel.insertText === 'function') {
              sel.insertText(lines[i]);
            }
          }
        }, { discrete: true });
        try { editor.focus(); } catch {}
        if ((editor.innerText || editor.textContent || '').trim().length > 0) return true;
      } catch {}
    }

    try {
      const range = document.createRange();
      range.selectNodeContents(editor);
      const sel = window.getSelection();
      if (sel) {
        sel.removeAllRanges();
        sel.addRange(range);
      }
      if (typeof document.execCommand === 'function') {
        document.execCommand('delete', false);
        for (let i = 0; i < lines.length; i++) {
          if (i > 0) {
            const brOk = document.execCommand('insertLineBreak', false);
            if (!brOk) document.execCommand('insertText', false, '\\n');
          }
          if (lines[i]) document.execCommand('insertText', false, lines[i]);
        }
        try { editor.focus(); } catch {}
        if ((editor.innerText || editor.textContent || '').trim().length > 0) return true;
      }
    } catch {}

    try {
      const evt = new InputEvent('beforeinput', {
        inputType: 'insertText',
        data: text,
        bubbles: true,
        cancelable: true
      });
      editor.dispatchEvent(evt);
      return (editor.innerText || editor.textContent || '').trim().length > 0;
    } catch {}
    return false;
  }

  function submitComposerPrompt(promptText) {
    const editor = findComposerEditor();
    if (!editor) return false;
    const ok = setComposerText(editor, promptText);
    if (!ok) return false;

    setTimeout(() => {
      const composer = editor.closest('.surface-composer-card, [data-testid="agent-input-box"]') || document;
      const sendSelectors = [
        'button[data-testid="send-button"]',
        'button[data-testid="submit-button"]',
        'button[aria-label="Send"]',
        'button[aria-label="Send message"]',
        'button[data-agy-original-aria-label="Send"]',
        'button[data-agy-original-aria-label="Send message"]',
        'button[aria-label*="发送"]'
      ];
      for (const sel of sendSelectors) {
        const btn = composer.querySelector(sel);
        if (btn && !btn.disabled) {
          btn.click();
          return;
        }
      }
      try {
        editor.focus();
        editor.dispatchEvent(new KeyboardEvent('keydown', {
          key: 'Enter',
          code: 'Enter',
          keyCode: 13,
          which: 13,
          bubbles: true,
          cancelable: true
        }));
      } catch {}
    }, 90);
    return true;
  }

  function findOwningProjectNewChatLink(convId) {
    const nodes = Array.from(document.querySelectorAll('a[href^="/?project="], a[href^="/c/"]'));
    let lastProj = null;
    let matchedProj = null;
    for (const node of nodes) {
      const href = node.getAttribute('href') || '';
      if (href.startsWith('/?project=')) {
        lastProj = node;
      } else if (convId && (href === '/c/' + convId || href.startsWith('/c/' + convId + '?'))) {
        if (lastProj) matchedProj = lastProj;
      }
    }
    if (matchedProj) return matchedProj;
    return document.querySelector('a[href^="/?project="], a[aria-label="New Conversation in Project"], a[href="/"]') || null;
  }

  function readPendingHandoff() {
    try {
      const raw = sessionStorage.getItem(PENDING_KEY);
      if (!raw) return null;
      const obj = JSON.parse(raw);
      if (!obj || typeof obj.text !== 'string' || !obj.text.trim()) return null;
      if (Date.now() - Number(obj.createdAt || 0) > 20000) {
        sessionStorage.removeItem(PENDING_KEY);
        return null;
      }
      return obj;
    } catch {
      return null;
    }
  }

  function clearPendingHandoff() {
    try { sessionStorage.removeItem(PENDING_KEY); } catch {}
    if (pendingDeliverTimer) {
      clearInterval(pendingDeliverTimer);
      pendingDeliverTimer = 0;
    }
  }

  function startPendingHandoffDelivery() {
    if (pendingDeliverTimer) clearInterval(pendingDeliverTimer);
    let attempts = 0;
    pendingDeliverTimer = setInterval(() => {
      if (disposed) {
        clearPendingHandoff();
        return;
      }
      attempts += 1;
      const pending = readPendingHandoff();
      if (!pending || attempts > 55) {
        clearPendingHandoff();
        return;
      }
      const activeCid = getActiveConvId();
      if (activeCid && activeCid === pending.fromConvId) {
        return;
      }
      const editor = findComposerEditor();
      if (!editor) return;
      const ok = setComposerText(editor, pending.text);
      if (ok) {
        clearPendingHandoff();
        showToast('交接单已填入新窗，确认后按回车发送');
      }
    }, 160);
  }

  function getActiveConvId() {
    const m = String(location?.pathname || '').match(/^\\/c\\/([a-zA-Z0-9_-]+)/);
    return m ? m[1] : '';
  }

  function collectMainConvIds() {
    const set = new Set();
    const cur = getActiveConvId();
    if (cur) set.add(cur);
    const links = document.querySelectorAll('a[href^="/c/"]');
    for (const a of links) {
      const href = a.getAttribute('href') || '';
      const m = href.match(/^\\/c\\/([a-zA-Z0-9_-]+)/);
      if (m && m[1]) set.add(m[1]);
    }
    return Array.from(set);
  }

  function sendBridge(msg) {
    if (disposed || typeof window.__agySummaryBridge !== 'function') return false;
    try {
      window.__agySummaryBridge(JSON.stringify({
        ...msg,
        mainConvIds: collectMainConvIds()
      }));
      return true;
    } catch {
      return false;
    }
  }

  function formatRelativeTime(iso, compact = false) {
    if (!iso) return compact ? '待整理' : '等待首次生成';
    const ms = Date.parse(iso);
    if (!Number.isFinite(ms)) return compact ? '刚刚' : '刚刚更新';
    const diffSec = Math.max(0, Math.floor((Date.now() - ms) / 1000));
    const prefix = compact ? '' : '更新于 ';
    if (diffSec < 45) return prefix + '刚刚';
    if (diffSec < 3600) return prefix + Math.floor(diffSec / 60) + ' 分钟前';
    if (diffSec < 86400) return prefix + Math.floor(diffSec / 3600) + ' 小时前';
    const d = new Date(ms);
    return prefix + (d.getMonth() + 1) + '/' + d.getDate();
  }

  function formatHistoryTime(ms) {
    const n = Number(ms);
    if (!Number.isFinite(n) || n <= 0) return '';
    const diffSec = Math.max(0, Math.floor((Date.now() - n) / 1000));
    if (diffSec < 60) return '刚刚';
    if (diffSec < 3600) return Math.floor(diffSec / 60) + ' 分钟前';
    const d = new Date(n);
    const now = new Date();
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    if (d.toDateString() === now.toDateString()) return hh + ':' + mm;
    return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + hh + ':' + mm;
  }

  function formatModelShort(model) {
    const raw = String(model || '').trim();
    const s = raw.toLowerCase();
    if (s.includes('deepseek-v4.1')) return 'DS4.1 Flash';
    if (s.includes('glm-5.3')) return 'GLM 5.3';
    if (s.includes('hydrogen')) return 'Hydrogen';
    if (s.includes('3.8-flash')) return '3.8 Flash';
    if (s.includes('3.6-flash')) return '3.6 Flash';
    if (s.includes('3.5-flash')) return '3.5 Lite';
    if (raw) {
      const tail = raw.split('/').pop().trim();
      if (tail) return tail.length > 14 ? tail.slice(0, 14) : tail;
    }
    return '摘要模型';
  }

  function flashDomNode(el) {
    if (!el || !el.classList) return;
    el.classList.add('agy-sc-turn-flash');
    setTimeout(() => {
      try { el.classList.remove('agy-sc-turn-flash'); } catch {}
    }, 1250);
  }

  function jumpToTurnInDom(turnIndex, stepIndex, previewText) {
    const num = Number(turnIndex);
    const step = Number(stepIndex);
    const navSelectors = [
      'button[data-turn-number="' + num + '"]',
      '[role="button"][data-turn-number="' + num + '"]',
      'button[data-turn-index="' + (num - 1) + '"]',
      '[role="button"][data-turn-index="' + (num - 1) + '"]'
    ];
    if (Number.isFinite(step) && step > 0) {
      navSelectors.push('button[data-step-index="' + step + '"]', 'button[data-step="' + step + '"]');
    }
    for (const sel of navSelectors) {
      const navBtn = document.querySelector(sel);
      if (navBtn && !anchor.contains(navBtn)) {
        try {
          navBtn.click();
          return true;
        } catch {}
      }
    }

    const needle = String(previewText || '').replace(/…$/, '').trim().slice(0, 18);
    if (needle.length >= 2) {
      const container = findChatContainer() || document.body;
      const candidates = container ? container.querySelectorAll('article, [data-testid*="user"], [data-testid*="turn"], [data-testid*="message"], p, div') : [];
      let bestEl = null;
      let bestLen = Infinity;
      for (const el of candidates) {
        if (anchor.contains(el)) continue;
        const txt = (el.innerText || '').trim();
        if (!txt || txt.length > 6000) continue;
        if (txt.includes(needle) && txt.length < bestLen) {
          bestEl = el;
          bestLen = txt.length;
        }
      }
      if (bestEl) {
        try {
          bestEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          flashDomNode(bestEl);
          return true;
        } catch {}
      }
    }
    showToast('该轮暂未加载到当前视口');
    return false;
  }

  function formatElapsedShort(elapsedSec) {
    if (!Number.isFinite(elapsedSec) || elapsedSec < 0) return '刚刚';
    if (elapsedSec < 60) return Math.max(1, Math.round(elapsedSec)) + ' 秒';
    if (elapsedSec < 3600) return Math.floor(elapsedSec / 60) + ' 分钟';
    if (elapsedSec < 86400) return Math.floor(elapsedSec / 3600) + ' 小时';
    return Math.floor(elapsedSec / 86400) + ' 天';
  }

  function computeLiveCacheStatus(meta) {
    if (!meta || !meta.hasModelReply || !Number(meta.lastModelAt)) {
      return { visible: false, isHot: false, label: '', title: '展开对话实时摘要' };
    }
    const lastAt = Number(meta.lastModelAt);
    const elapsedSec = Math.max(0, Math.floor((Date.now() - lastAt) / 1000));
    const hotLimitSec = Number(meta.hotLimitSec) > 0 ? Number(meta.hotLimitSec) : 300;
    const hotLimitMin = Math.max(1, Math.round(hotLimitSec / 60));
    const isHot = elapsedSec <= hotLimitSec;
    const modelBadge = String(meta.modelBadge || '当前模型');
    const elapsedLabel = formatElapsedShort(elapsedSec);
    if (isHot) {
      const remainMin = Math.max(1, Math.ceil((hotLimitSec - elapsedSec) / 60));
      return {
        visible: true,
        isHot: true,
        label: '尚在缓存',
        title: modelBadge + ' · 尚在缓存（距上轮 ' + elapsedLabel + '，约剩 ' + remainMin + ' 分钟安全区）'
      };
    }
    return {
      visible: true,
      isHot: false,
      label: '已过期',
      title: modelBadge + ' · 缓存已过期（已隔 ' + elapsedLabel + '，超 ' + hotLimitMin + ' 分钟线）'
    };
  }

  function applyCacheStatusUi(status) {
    const show = Boolean(status && status.visible);
    if (pillDotEl) {
      pillDotEl.hidden = !show;
      pillDotEl.classList.toggle('is-hot', show && status.isHot);
      pillDotEl.classList.toggle('is-cold', show && !status.isHot);
    }
    if (pillStarEl) pillStarEl.style.display = show ? 'none' : '';
    if (pillEl) pillEl.title = status.title || '展开对话实时摘要';

    if (headCacheEl && headDotEl && headCacheLabelEl) {
      headCacheEl.hidden = !show;
      headCacheEl.classList.toggle('is-hot', show && status.isHot);
      headCacheEl.classList.toggle('is-cold', show && !status.isHot);
      headDotEl.classList.toggle('is-hot', show && status.isHot);
      headDotEl.classList.toggle('is-cold', show && !status.isHot);
      headCacheLabelEl.textContent = show ? status.label : '';
      headCacheEl.title = status.title || '';
    }
    if (headSepEl) headSepEl.hidden = !show;
    if (headStarEl) headStarEl.style.display = show ? 'none' : '';
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function isBgColorDark(el) {
    if (!el || typeof getComputedStyle !== 'function') return false;
    try {
      const bg = getComputedStyle(el).backgroundColor || '';
      const m = bg.match(/rgba?\\(\\s*(\\d+(?:\\.\\d+)?)\\s*,\\s*(\\d+(?:\\.\\d+)?)\\s*,\\s*(\\d+(?:\\.\\d+)?)(?:\\s*,\\s*(\\d+(?:\\.\\d+)?))?\\s*\\)/i);
      if (!m) return false;
      const a = m[4] !== undefined ? Number(m[4]) : 1;
      if (a <= 0.05) return false;
      const r = Number(m[1]);
      const g = Number(m[2]);
      const b = Number(m[3]);
      return (0.299 * r + 0.587 * g + 0.114 * b) < 128;
    } catch {
      return false;
    }
  }

  function detectDarkTheme() {
    const html = document.documentElement;
    const body = document.body;
    if (
      html?.getAttribute('data-ag-theme-mode') === 'dark' ||
      html?.classList?.contains('dark') ||
      body?.classList?.contains('dark')
    ) {
      return true;
    }
    if (isBgColorDark(body) || isBgColorDark(html)) {
      return true;
    }
    return false;
  }

  function syncThemeAttrs() {
    if (disposed) return;
    anchor.dataset.agyScDark = detectDarkTheme() ? 'true' : 'false';
    const rawPalette = latestPayload?.config?.palette;
    anchor.dataset.agyScPalette = VALID_PALETTES.has(rawPalette) ? rawPalette : 'oatCream';
  }

  function getVisibleHistoryList() {
    const raw = Array.isArray(latestPayload?.handoffHistory) ? latestPayload.handoffHistory : [];
    if (!removingHistIds.size) return raw;
    return raw.filter((h) => !removingHistIds.has(String(h?.id || '')));
  }

  function renderHistoryDropdown(historyList) {
    if (!histDropListEl) return;
    const sig = historyList.map((h) => h.id + ':' + (h.createdAt || '') + ':' + (h.scopeLabel || '') + ':' + (h.route || '') + ':' + (h.preview || '')).join('\\u0001');
    if (sig === lastHistSig) return;
    lastHistSig = sig;
    if (!historyList.length) {
      histDropListEl.innerHTML = '';
      return;
    }
    histDropListEl.innerHTML = historyList.map((item) => {
      const routeTag = item.route === 'inchat' ? '本窗' : '外挂 API';
      const timeStr = formatHistoryTime(item.createdAt);
      return [
        '<div class="agy-sc-hist-shell" data-agy-sc-hist-shell="' + escapeHtml(item.id) + '"><div>',
        '  <div class="agy-sc-hist-divider"></div>',
        '  <div class="agy-sc-hist-row" data-agy-sc-history-open="' + escapeHtml(item.id) + '">',
        '    <div class="agy-sc-hist-main">',
        '      <div class="agy-sc-hist-meta">',
        '        <span class="agy-sc-hist-scope">' + escapeHtml(item.scopeLabel || '全窗口对话') + '</span>',
        '        <span class="agy-sc-sep">·</span>',
        '        <span>' + routeTag + '</span>',
        timeStr ? '        <span class="agy-sc-sep">·</span><span>' + escapeHtml(timeStr) + '</span>' : '',
        '      </div>',
        '      <div class="agy-sc-hist-preview">' + escapeHtml(item.preview || '交接单') + '</div>',
        '    </div>',
        '    <button type="button" class="agy-sc-btn-reset agy-sc-row-icon is-danger" data-agy-sc-history-del="' + escapeHtml(item.id) + '" title="删除">' + TRASH_SVG + '</button>',
        '  </div>',
        '</div></div>'
      ].join('');
    }).join('');
  }

  function buildTurnRowsHtml(turns) {
    if (!turns.length) return '<div class="agy-sc-turn-empty">暂无可选轮次</div>';
    return turns.map((t) => {
      const checked = handoffSelectedTurns.has(Number(t.index));
      return [
        '<div class="agy-sc-turn-row' + (checked ? ' is-checked' : '') + '" data-agy-sc-turn="' + t.index + '">',
        '  <span class="agy-sc-turn-check">' + CHECK_SVG + '</span>',
        '  <span class="agy-sc-turn-num">#' + t.index + '</span>',
        '  <span class="agy-sc-turn-text" title="' + escapeHtml(t.preview) + '">' + escapeHtml(t.preview) + '</span>',
        '  <button type="button" class="agy-sc-btn-reset agy-sc-row-icon" data-agy-sc-jump="' + t.index + '" title="定位到此轮">' + LOCATE_SVG + '</button>',
        '</div>'
      ].join('');
    }).join('');
  }

  function buildStageView(step, historyList) {
    const el = document.createElement('div');
    el.className = 'agy-sc-view';
    el.dataset.step = step;

    if (step === 'choose') {
      const turns = Array.isArray(latestPayload?.handoffTurns) ? latestPayload.handoffTurns : [];
      const picked = handoffSelectedTurns.size;
      const isPick = handoffScope === 'pick';
      const cnt = historyList.length;
      lastTurnsSig = turns.map((t) => t.index + ':' + t.preview).join('|');
      el.innerHTML = [
        '<div class="agy-sc-subhead">',
        '  <div class="agy-sc-subhead-l"><span class="agy-sc-subhead-title">新建交接单</span></div>',
        '  <div class="agy-sc-subhead-r">',
        '    <button type="button" class="agy-sc-btn-reset agy-sc-link-btn agy-sc-choose-hist-link" data-agy-sc-action="open-history-inline"' + (cnt > 0 ? '' : ' hidden') + '>清单 · ' + cnt + '</button>',
        '    <button type="button" class="agy-sc-btn-reset agy-sc-icon-btn agy-sc-edge-r" data-agy-sc-action="handoff-close" title="关闭">' + CLOSE_SVG + '</button>',
        '  </div>',
        '</div>',
        '<div class="agy-sc-seg" data-idx="' + (isPick ? '1' : '0') + '">',
        '  <span class="agy-sc-seg-thumb" aria-hidden="true"></span>',
        '  <button type="button" class="agy-sc-btn-reset agy-sc-seg-btn' + (!isPick ? ' is-selected' : '') + '" data-agy-sc-scope="all">全窗口对话</button>',
        '  <button type="button" class="agy-sc-btn-reset agy-sc-seg-btn' + (isPick ? ' is-selected' : '') + '" data-agy-sc-scope="pick">挑几轮' + (picked > 0 ? ' · ' + picked : '') + '</button>',
        '</div>',
        '<div class="agy-sc-choose-flow">',
        '  <div class="agy-sc-collapse agy-sc-err-collapse' + (handoffError ? ' is-open' : '') + '"><div class="agy-sc-collapse-in"><div class="agy-sc-choose-pad"><div class="agy-sc-err agy-sc-drawer-err">' + escapeHtml(handoffError) + '</div></div></div></div>',
        '  <div class="agy-sc-collapse agy-sc-route-collapse' + (!isPick ? ' is-open' : '') + '">',
        '    <div class="agy-sc-collapse-in"><div class="agy-sc-choose-pad">',
        '      <div class="agy-sc-route-row">',
        '        <span class="agy-sc-route-label">生成方式</span>',
        '        <div class="agy-sc-route-opts">',
        '          <button type="button" class="agy-sc-btn-reset agy-sc-route-opt' + (handoffRoute === 'api' ? ' is-selected' : '') + '" data-agy-sc-route="api">外挂 API</button>',
        '          <button type="button" class="agy-sc-btn-reset agy-sc-route-opt' + (handoffRoute === 'inchat' ? ' is-selected' : '') + '" data-agy-sc-route="inchat">本窗趁热写</button>',
        '        </div>',
        '      </div>',
        '    </div></div>',
        '  </div>',
        '  <div class="agy-sc-collapse is-shift-up agy-sc-pick-collapse' + (isPick ? ' is-open' : '') + '">',
        '    <div class="agy-sc-collapse-in"><div class="agy-sc-choose-pad">',
        '      <div class="agy-sc-turn-wrap">',
        '        <div class="agy-sc-turn-bar">',
        '          <span class="agy-sc-picked-label">已选 ' + picked + ' / ' + turns.length + ' 轮</span>',
        '          <button type="button" class="agy-sc-btn-reset agy-sc-turn-clear" data-agy-sc-action="turn-clear"' + (picked > 0 ? '' : ' hidden') + '>清空</button>',
        '        </div>',
        '        <div class="agy-sc-turn-list">' + buildTurnRowsHtml(turns) + '</div>',
        '      </div>',
        '    </div></div>',
        '  </div>',
        '</div>',
        '<div class="agy-sc-drawer-actions">',
        '  <button type="button" class="agy-sc-btn-reset agy-sc-primary-btn agy-sc-handoff-gen" data-agy-sc-action="handoff-generate">' + (isPick && picked > 0 ? '生成 ' + picked + ' 轮交接单' : '生成交接单') + '</button>',
        '</div>'
      ].join('');
    } else if (step === 'loading') {
      const tip = handoffResultSelectedCount > 0
        ? '正在提炼所选 ' + handoffResultSelectedCount + ' 轮…'
        : (handoffRoute === 'inchat' ? '正在整理本窗交接单…' : '正在提炼交接单…');
      el.innerHTML = [
        '<div class="agy-sc-subhead">',
        '  <div class="agy-sc-subhead-l"><span class="agy-sc-subhead-title">生成中</span></div>',
        '</div>',
        '<div class="agy-sc-loading-text">' + tip + '</div>',
        '<div class="agy-sc-loading-bar"></div>',
        '<div class="agy-sc-drawer-actions">',
        '  <button type="button" class="agy-sc-btn-reset agy-sc-ghost-btn agy-sc-edge-r" data-agy-sc-action="handoff-cancel">取消</button>',
        '</div>'
      ].join('');
    } else if (step === 'preview') {
      const scopeShort = String(handoffActiveScopeLabel || '全窗口对话').replace('对话', '');
      const routeTag = handoffRoute === 'inchat' ? '本窗' : '外挂 API';
      const hasHist = historyList.length > 0;
      lastPreviewSig = String(handoffActiveId) + ':' + String(lastHandoffGeneratedAt) + ':' + String(handoffActiveScopeLabel) + ':' + routeTag;
      el.innerHTML = [
        '<div class="agy-sc-subhead">',
        '  <button type="button" class="agy-sc-btn-reset agy-sc-ghost-btn agy-sc-edge-l agy-sc-preview-back" data-agy-sc-action="' + (hasHist ? 'open-history-inline' : 'handoff-close') + '">' + BACK_SVG + '<span>' + (hasHist ? '交接清单' : '返回') + '</span></button>',
        '  <div class="agy-sc-subhead-r">',
        '    <span class="agy-sc-subhead-meta">' + escapeHtml(scopeShort + ' · ' + routeTag) + '</span>',
        '    <button type="button" class="agy-sc-btn-reset agy-sc-icon-btn agy-sc-edge-r" data-agy-sc-action="handoff-close" title="关闭">' + CLOSE_SVG + '</button>',
        '  </div>',
        '</div>',
        '<div class="agy-sc-editor-wrap">',
        '  <textarea class="agy-sc-editor" id="agy-sc-handoff-editor"></textarea>',
        '  <span class="agy-sc-saved-hint">已自动保存</span>',
        '</div>',
        '<div class="agy-sc-drawer-actions is-split">',
        '  <button type="button" class="agy-sc-btn-reset agy-sc-ghost-btn agy-sc-edge-l" data-agy-sc-action="open-handoff">新建一份</button>',
        '  <div class="agy-sc-actions-r">',
        '    <button type="button" class="agy-sc-btn-reset agy-sc-icon-btn agy-sc-preview-copy" data-agy-sc-action="handoff-copy" title="复制交接单" style="width:30px;height:30px">' + COPY_SWAP_SVG + '</button>',
        '    <button type="button" class="agy-sc-btn-reset agy-sc-primary-btn" data-agy-sc-action="handoff-open-new">带进同项目新窗 ' + ARROW_SVG + '</button>',
        '  </div>',
        '</div>'
      ].join('');
      const ed = el.querySelector('#agy-sc-handoff-editor');
      const hint = el.querySelector('.agy-sc-saved-hint');
      if (ed) {
        ed.value = handoffDraft;
        ed.addEventListener('input', () => {
          handoffDraft = ed.value;
          const activeCid = getActiveConvId();
          const activeId = handoffActiveId;
          if (activeCid && activeId) {
            if (draftSaveTimer) clearTimeout(draftSaveTimer);
            if (savedHintTimer) clearTimeout(savedHintTimer);
            draftSaveTimer = setTimeout(() => {
              draftSaveTimer = 0;
              sendBridge({ action: 'handoffSaveEdit', convId: activeCid, id: activeId, text: handoffDraft });
              if (hint) {
                hint.classList.add('is-show');
                savedHintTimer = setTimeout(() => {
                  savedHintTimer = 0;
                  hint.classList.remove('is-show');
                }, 1400);
              }
            }, 450);
          }
        });
      }
    }
    return el;
  }

  function updateChooseInPlace(historyList) {
    const view = stageEl?.querySelector('.agy-sc-view[data-step="choose"]:not(.is-leave)');
    if (!view) return;
    if (stageEl) stageEl.style.height = '';
    const turns = Array.isArray(latestPayload?.handoffTurns) ? latestPayload.handoffTurns : [];
    const picked = handoffSelectedTurns.size;
    const isPick = handoffScope === 'pick';
    const cnt = historyList.length;

    const histLink = view.querySelector('.agy-sc-choose-hist-link');
    if (histLink) {
      histLink.hidden = cnt <= 0;
      histLink.textContent = '清单 · ' + cnt;
    }
    const seg = view.querySelector('.agy-sc-seg');
    if (seg) seg.dataset.idx = isPick ? '1' : '0';
    view.querySelectorAll('.agy-sc-seg-btn').forEach((b) => {
      const s = b.getAttribute('data-agy-sc-scope');
      b.classList.toggle('is-selected', s === handoffScope);
      if (s === 'pick') b.textContent = picked > 0 ? '挑几轮 · ' + picked : '挑几轮';
    });
    view.querySelectorAll('.agy-sc-route-opt').forEach((b) => {
      b.classList.toggle('is-selected', b.getAttribute('data-agy-sc-route') === handoffRoute);
    });
    const errCollapse = view.querySelector('.agy-sc-err-collapse');
    const errNode = view.querySelector('.agy-sc-drawer-err');
    if (errNode && handoffError) errNode.textContent = handoffError;
    if (errCollapse) errCollapse.classList.toggle('is-open', Boolean(handoffError));

    view.querySelector('.agy-sc-route-collapse')?.classList.toggle('is-open', !isPick);
    view.querySelector('.agy-sc-pick-collapse')?.classList.toggle('is-open', isPick);

    const lbl = view.querySelector('.agy-sc-picked-label');
    if (lbl) lbl.textContent = '已选 ' + picked + ' / ' + turns.length + ' 轮';
    const clr = view.querySelector('.agy-sc-turn-clear');
    if (clr) clr.hidden = picked <= 0;
    const gen = view.querySelector('.agy-sc-handoff-gen');
    if (gen) gen.textContent = isPick && picked > 0 ? '生成 ' + picked + ' 轮交接单' : '生成交接单';

    const turnsSig = turns.map((t) => t.index + ':' + t.preview).join('|');
    const listEl = view.querySelector('.agy-sc-turn-list');
    if (listEl) {
      if (turnsSig !== lastTurnsSig) {
        lastTurnsSig = turnsSig;
        listEl.innerHTML = buildTurnRowsHtml(turns);
      } else {
        listEl.querySelectorAll('.agy-sc-turn-row').forEach((r) => {
          r.classList.toggle('is-checked', handoffSelectedTurns.has(Number(r.getAttribute('data-agy-sc-turn'))));
        });
      }
    }
  }

  function syncStageStep(nextStep, historyList, dir = 1) {
    if (!stageEl) return;
    if (renderedStep === nextStep) {
      if (nextStep === 'choose') {
        updateChooseInPlace(historyList);
      } else if (nextStep === 'preview') {
        const routeTag = handoffRoute === 'inchat' ? '本窗' : '外挂 API';
        const sig = String(handoffActiveId) + ':' + String(lastHandoffGeneratedAt) + ':' + String(handoffActiveScopeLabel) + ':' + routeTag;
        if (sig !== lastPreviewSig) {
          const incoming = buildStageView('preview', historyList);
          stageEl.style.height = '';
          stageEl.innerHTML = '';
          stageEl.appendChild(incoming);
        } else {
          const backBtn = stageEl.querySelector('.agy-sc-preview-back');
          if (backBtn) {
            const hasHist = historyList.length > 0;
            backBtn.setAttribute('data-agy-sc-action', hasHist ? 'open-history-inline' : 'handoff-close');
            const sp = backBtn.querySelector('span');
            if (sp) sp.textContent = hasHist ? '交接清单' : '返回';
          }
        }
      }
      return;
    }

    const prevStep = renderedStep;
    renderedStep = nextStep;
    const token = ++stageToken;

    if (nextStep === 'closed') {
      stageEl.style.height = '';
      setTimeout(() => {
        if (token === stageToken && renderedStep === 'closed' && stageEl) {
          stageEl.innerHTML = '';
          lastTurnsSig = '';
          lastPreviewSig = '';
        }
      }, 300);
      return;
    }

    const incoming = buildStageView(nextStep, historyList);
    if (prevStep === 'closed') {
      stageEl.style.height = '';
      stageEl.innerHTML = '';
      stageEl.appendChild(incoming);
      return;
    }

    const prevH = stageEl.getBoundingClientRect().height;
    const oldViews = Array.from(stageEl.querySelectorAll('.agy-sc-view:not(.is-leave)'));
    oldViews.forEach((v) => {
      v.style.setProperty('--agy-sc-dx-out', (dir >= 0 ? -8 : 8) + 'px');
      v.classList.add('is-leave');
      setTimeout(() => { try { v.remove(); } catch {} }, 270);
    });

    incoming.style.setProperty('--agy-sc-dx', (dir >= 0 ? 10 : -10) + 'px');
    incoming.classList.add('is-enter');
    stageEl.appendChild(incoming);

    const nextH = incoming.offsetHeight;
    stageEl.style.height = prevH + 'px';
    void stageEl.offsetHeight;

    requestAnimationFrame(() => {
      if (token !== stageToken || disposed) return;
      stageEl.style.height = nextH + 'px';
      incoming.classList.add('is-enter-active');
    });

    const finish = () => {
      if (token === stageToken && stageEl) {
        stageEl.style.height = '';
        incoming.classList.remove('is-enter', 'is-enter-active');
      }
    };
    const onEnd = (e) => {
      if (e.target !== stageEl || e.propertyName !== 'height') return;
      stageEl.removeEventListener('transitionend', onEnd);
      finish();
    };
    stageEl.addEventListener('transitionend', onEnd);
    setTimeout(finish, 360);
  }

  function renderCard(stepDir = 1) {
    if (disposed) return;
    syncThemeAttrs();
    const convId = getActiveConvId();
    if (!convId) {
      anchor.hidden = true;
      return;
    }

    const data = latestPayload && latestPayload.convId === convId ? latestPayload : null;
    const config = data?.config || { enabled: true, autoUpdate: true, model: 'deepseek/deepseek-v4.1-flash-1214', collapsed: false, palette: 'oatCream' };
    if (config.enabled === false) {
      anchor.hidden = true;
      return;
    }
    const summary = data?.summary || null;
    const keyConfigured = data ? data.keyConfigured !== false : true;
    const updating = Boolean(data?.updating);
    const errorMsg = data?.error ? String(data.error) : '';
    const historyList = getVisibleHistoryList();
    if (historyList.length === 0 && historyOpen) {
      historyOpen = false;
    }

    const turns = Array.isArray(data?.handoffTurns) ? data.handoffTurns : [];
    if (turns.length && handoffSelectedTurns.size) {
      const validSet = new Set(turns.map((t) => Number(t.index)));
      for (const idx of Array.from(handoffSelectedTurns)) {
        if (!validSet.has(idx)) handoffSelectedTurns.delete(idx);
      }
    }

    if (handoffStep === 'choose') {
      if (handoffScope === 'pick') {
        handoffRoute = 'api';
      } else if (!handoffRouteManual) {
        handoffRoute = keyConfigured ? 'api' : 'inchat';
      }
    }

    const inHandoff = handoffStep !== 'closed';
    anchor.hidden = false;
    anchor.classList.toggle('is-collapsed', Boolean(config.collapsed));
    anchor.classList.toggle('is-updating', updating);
    anchor.classList.toggle('is-handoff', inHandoff);

    const meta = data?.handoffMeta || null;
    const cacheStatus = computeLiveCacheStatus(meta);
    applyCacheStatusUi(cacheStatus);

    if (updating) {
      const mLabel = formatModelShort(config.model);
      timeEl.textContent = mLabel + ' 总结中…';
      pillTextEl.textContent = mLabel + ' 总结中…';
    } else if (summary?.updatedAt) {
      timeEl.textContent = formatRelativeTime(summary.updatedAt, cacheStatus.visible);
      pillTextEl.textContent = summary.pill || '实时摘要';
    } else if (!keyConfigured) {
      timeEl.textContent = '未配置 API Key';
      pillTextEl.textContent = '未配置 Key';
    } else {
      timeEl.textContent = cacheStatus.visible ? '待整理' : '本对话待整理';
      pillTextEl.textContent = '实时摘要';
    }

    if (autoBtnEl) {
      const autoOn = config.autoUpdate !== false;
      autoBtnEl.hidden = !keyConfigured;
      autoBtnEl.textContent = autoOn ? '· 自动' : '· 手动';
      autoBtnEl.classList.toggle('is-off', !autoOn);
      autoBtnEl.title = autoOn ? '当前自动更新，点击切为仅手动刷新' : '当前仅手动刷新，点击开启自动更新';
    }

    if (headCopySlotEl) {
      headCopySlotEl.classList.toggle('is-gone', !summary || inHandoff);
    }

    if (sumHeadCollapseEl) {
      sumHeadCollapseEl.classList.toggle('is-open', inHandoff);
    }
    if (sumHeadBtnEl) {
      sumHeadBtnEl.setAttribute('aria-expanded', String(!inHandoff || summaryExpandedInHandoff));
    }
    if (sumChevEl) {
      sumChevEl.classList.toggle('is-open', summaryExpandedInHandoff);
    }
    if (sumSnippetEl) {
      sumSnippetEl.textContent = summary?.pill || (summary?.now ? summary.now.slice(0, 22) : '待整理');
      sumSnippetEl.classList.toggle('is-show', inHandoff && !summaryExpandedInHandoff);
    }

    if (bodyCollapseEl) {
      bodyCollapseEl.classList.toggle('is-open', !inHandoff || summaryExpandedInHandoff);
    }
    if (footCollapseEl) {
      footCollapseEl.classList.toggle('is-open', !inHandoff);
    }
    if (drawerCollapseEl) {
      drawerCollapseEl.classList.toggle('is-open', inHandoff);
    }

    if (historyBtnEl && historyCountEl) {
      const isEmpty = historyList.length === 0;
      historyBtnEl.disabled = isEmpty;
      historyBtnEl.classList.toggle('is-empty', isEmpty);
      historyBtnEl.title = isEmpty ? '本窗口暂无交接单' : '展开或收起已保存的交接单';
      historyCountEl.textContent = String(historyList.length);
      historyBtnEl.classList.toggle('is-open', historyOpen && !inHandoff && !isEmpty);
      historyBtnEl.setAttribute('aria-expanded', String(historyOpen && !inHandoff && !isEmpty));
    }
    if (histDropCollapseEl) {
      histDropCollapseEl.classList.toggle('is-open', historyOpen && !inHandoff && historyList.length > 0);
    }
    renderHistoryDropdown(historyList);
    syncStageStep(handoffStep, historyList, stepDir);

    const errHtml = errorMsg ? '<div class="agy-sc-err">' + escapeHtml(errorMsg) + '</div>' : '';
    const bodySig = [
      convId,
      keyConfigured ? '1' : '0',
      summary ? (summary.updatedAt || '') + '|' + (summary.now || '') + '|' + (summary.next || '') : 'none',
      errHtml
    ].join('\\u0001');

    if (bodySig === lastBodySig) return;
    lastBodySig = bodySig;

    if (!keyConfigured) {
      bodyEl.innerHTML = errHtml + '<div class="agy-sc-empty">打开「对话摘要浮卡」设置面板配置 API Key 即可开启自动摘要，或直接点右下角「交接新窗」使用本窗交接</div>';
      return;
    }

    if (!summary) {
      bodyEl.innerHTML =
        errHtml +
        '<div class="agy-sc-empty">' +
        '  <span>聊出实质进展后自动生成，或点下方立刻整理</span>' +
        '  <button type="button" class="agy-sc-btn-reset agy-sc-gen-btn" data-agy-sc-action="refresh">' + RETURN_SVG + '<span>立刻生成本对话摘要</span></button>' +
        '</div>';
      return;
    }

    bodyEl.innerHTML =
      errHtml +
      '<p class="agy-sc-now">' + escapeHtml(summary.now) + '</p>' +
      '<div class="agy-sc-next"><div class="agy-sc-next-tag">下一步</div><div class="agy-sc-next-body">' + escapeHtml(summary.next) + '</div></div>';
  }

  function findChatContainer() {
    const selectors = [
      '[data-testid="conversation-view"]',
      '[data-testid="autoscroll-viewport"]',
      '[data-testid="overview-panel-host"]'
    ];
    for (const sel of selectors) {
      const el = document.querySelector(sel);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (r.width > 160 && r.height > 120) return el;
    }
    return null;
  }

  function updateAnchorPosition() {
    if (disposed) return;
    const convId = getActiveConvId();
    if (!convId || latestPayload?.config?.enabled === false) {
      anchor.hidden = true;
      return;
    }

    const container = findChatContainer();
    if (!container) {
      anchor.hidden = true;
      return;
    }

    if (container !== observedContainer) {
      if (resizeObserver && observedContainer) {
        try { resizeObserver.unobserve(observedContainer); } catch {}
      }
      observedContainer = container;
      if (resizeObserver) {
        try { resizeObserver.observe(container); } catch {}
      }
    }

    const rect = container.getBoundingClientRect();
    if (rect.width < 160 || rect.height < 120) {
      anchor.hidden = true;
      return;
    }

    const topPx = Math.max(8, Math.round(rect.top + 12));
    const rightPx = Math.max(16, Math.round(window.innerWidth - rect.right + 16));
    anchor.style.top = topPx + 'px';
    anchor.style.right = rightPx + 'px';
    anchor.hidden = false;
  }

  function syncConvIfNeeded(force = false) {
    if (disposed || !mounted) return;
    const convId = getActiveConvId();
    if (!convId) {
      currentConvId = '';
      renderCard();
      return;
    }
    const changed = convId !== currentConvId;
    currentConvId = convId;
    if (changed) {
      handoffStep = 'closed';
      renderedStep = 'closed';
      stageToken += 1;
      historyOpen = false;
      removingHistIds.clear();
      if (stageEl) {
        stageEl.style.height = '';
        stageEl.innerHTML = '';
      }
      handoffScope = 'all';
      handoffRouteManual = false;
      handoffSelectedTurns = new Set();
      handoffResultSelectedCount = 0;
      handoffActiveId = '';
      handoffActiveScopeLabel = '全窗口对话';
      handoffDraft = '';
      handoffError = '';
      summaryExpandedInHandoff = false;
      lastHistSig = '';
      lastTurnsSig = '';
      lastPreviewSig = '';
    }
    if (changed || force || syncedBridgeForConv !== convId) {
      if (sendBridge({ action: 'sync', convId })) {
        syncedBridgeForConv = convId;
      }
    }
    renderCard();
    updateAnchorPosition();
  }

  function scheduleUpdate() {
    if (disposed || !mounted || rafId) return;
    rafId = requestAnimationFrame(() => {
      rafId = 0;
      syncConvIfNeeded(false);
    });
  }

  anchor.addEventListener('click', (e) => {
    const delBtn = e.target?.closest?.('[data-agy-sc-history-del]');
    if (delBtn) {
      e.preventDefault();
      e.stopPropagation();
      const targetId = delBtn.getAttribute('data-agy-sc-history-del');
      const cid = getActiveConvId();
      if (cid && targetId) {
        const shell = histDropListEl?.querySelector('[data-agy-sc-hist-shell="' + CSS.escape(targetId) + '"]');
        removingHistIds.add(targetId);
        if (latestPayload && Array.isArray(latestPayload.handoffHistory)) {
          latestPayload = {
            ...latestPayload,
            handoffHistory: latestPayload.handoffHistory.filter((h) => h.id !== targetId)
          };
        }
        if (handoffActiveId === targetId) {
          handoffActiveId = '';
          handoffDraft = '';
        }
        const remaining = getVisibleHistoryList().length;
        if (historyCountEl) historyCountEl.textContent = String(remaining);
        if (remaining === 0) {
          historyOpen = false;
          if (histDropCollapseEl) histDropCollapseEl.classList.remove('is-open');
          if (historyBtnEl) {
            historyBtnEl.classList.remove('is-open');
            historyBtnEl.classList.add('is-empty');
            historyBtnEl.disabled = true;
            historyBtnEl.title = '本窗口暂无交接单';
            historyBtnEl.setAttribute('aria-expanded', 'false');
          }
        }
        if (shell) {
          shell.classList.add('is-removing');
          setTimeout(() => {
            removingHistIds.delete(targetId);
            lastHistSig = '';
            renderCard();
          }, 240);
        } else {
          removingHistIds.delete(targetId);
          renderCard();
        }
        sendBridge({ action: 'handoffDelete', convId: cid, id: targetId });
        showToast('已删除该条交接单');
      }
      return;
    }

    const openHistoryRow = e.target?.closest?.('[data-agy-sc-history-open]');
    if (openHistoryRow) {
      e.preventDefault();
      e.stopPropagation();
      const targetId = openHistoryRow.getAttribute('data-agy-sc-history-open');
      const list = getVisibleHistoryList();
      const found = list.find((h) => h.id === targetId);
      if (found) {
        handoffActiveId = found.id;
        handoffDraft = found.text;
        handoffRoute = found.route === 'inchat' ? 'inchat' : 'api';
        handoffResultSelectedCount = Number(found.selectedCount) || 0;
        handoffActiveScopeLabel = found.scopeLabel || (handoffResultSelectedCount > 0 ? '精选 ' + handoffResultSelectedCount + ' 轮' : '全窗口对话');
        lastHandoffGeneratedAt = Number(found.createdAt) || Date.now();
        handoffError = '';
        summaryExpandedInHandoff = false;
        historyOpen = false;
        handoffStep = 'preview';
        renderCard(1);
      }
      return;
    }

    const jumpBtn = e.target?.closest?.('[data-agy-sc-jump]');
    if (jumpBtn) {
      e.preventDefault();
      e.stopPropagation();
      const idx = Number(jumpBtn.getAttribute('data-agy-sc-jump'));
      const turns = Array.isArray(latestPayload?.handoffTurns) ? latestPayload.handoffTurns : [];
      const item = turns.find((t) => Number(t.index) === idx);
      if (item) {
        jumpToTurnInDom(item.index, item.stepIndex, item.preview);
      }
      return;
    }

    const turnRow = e.target?.closest?.('[data-agy-sc-turn]');
    if (turnRow) {
      e.preventDefault();
      e.stopPropagation();
      const idx = Number(turnRow.getAttribute('data-agy-sc-turn'));
      if (Number.isInteger(idx) && idx >= 1) {
        if (handoffSelectedTurns.has(idx)) {
          handoffSelectedTurns.delete(idx);
        } else {
          handoffSelectedTurns.add(idx);
        }
        handoffError = '';
        renderCard();
      }
      return;
    }

    const scopeBtn = e.target?.closest?.('[data-agy-sc-scope]');
    if (scopeBtn) {
      e.preventDefault();
      e.stopPropagation();
      const nextScope = scopeBtn.getAttribute('data-agy-sc-scope');
      if (nextScope === 'all' || nextScope === 'pick') {
        handoffScope = nextScope;
        handoffError = '';
        if (nextScope === 'pick' && !handoffRouteManual && latestPayload?.keyConfigured !== false) {
          handoffRoute = 'api';
        }
        renderCard();
      }
      return;
    }

    const routeBtn = e.target?.closest?.('[data-agy-sc-route]');
    if (routeBtn) {
      e.preventDefault();
      e.stopPropagation();
      const nextRoute = routeBtn.getAttribute('data-agy-sc-route');
      if (nextRoute === 'inchat' || nextRoute === 'api') {
        handoffRoute = nextRoute;
        handoffRouteManual = true;
        handoffError = '';
        renderCard();
      }
      return;
    }

    const btn = e.target?.closest?.('[data-agy-sc-action], .agy-sc-pill');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();

    if (btn === pillEl) {
      const nextConfig = { ...(latestPayload?.config || {}), collapsed: false };
      if (latestPayload) latestPayload = { ...latestPayload, config: nextConfig };
      renderCard();
      sendBridge({ action: 'setCollapsed', convId: getActiveConvId(), value: false });
      return;
    }

    const action = btn.getAttribute('data-agy-sc-action');
    const convId = getActiveConvId();
    if (action === 'collapse') {
      const nextConfig = { ...(latestPayload?.config || {}), collapsed: true };
      if (latestPayload) latestPayload = { ...latestPayload, config: nextConfig };
      handoffStep = 'closed';
      historyOpen = false;
      summaryExpandedInHandoff = false;
      renderCard(-1);
      sendBridge({ action: 'setCollapsed', convId, value: true });
    } else if (action === 'refresh') {
      if (!convId) return;
      if (latestPayload) latestPayload = { ...latestPayload, updating: true, error: null };
      renderCard();
      sendBridge({ action: 'refresh', convId });
    } else if (action === 'toggle-auto') {
      const curAuto = latestPayload?.config?.autoUpdate !== false;
      const nextAuto = !curAuto;
      if (latestPayload) {
        latestPayload = {
          ...latestPayload,
          config: { ...(latestPayload.config || {}), autoUpdate: nextAuto }
        };
      }
      renderCard();
      sendBridge({ action: 'setAuto', convId, value: nextAuto });
      showToast(nextAuto ? '已开启自动更新摘要' : '已切换为仅手动刷新');
    } else if (action === 'copy') {
      const s = latestPayload?.summary;
      if (!s) return;
      const text = '【现状】' + s.now + '\\n【下一步】' + s.next;
      navigator.clipboard?.writeText?.(text).catch(() => {});
      if (copyBtnEl) copyBtnEl.classList.add('is-copied');
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyTimer = 0;
        if (copyBtnEl) copyBtnEl.classList.remove('is-copied');
      }, 1400);
      showToast('已复制实时摘要');
    } else if (action === 'toggle-summary-fold') {
      if (handoffStep === 'closed') return;
      summaryExpandedInHandoff = !summaryExpandedInHandoff;
      renderCard();
    } else if (action === 'toggle-history') {
      if (getVisibleHistoryList().length === 0) return;
      historyOpen = !historyOpen;
      renderCard();
      if (historyOpen && convId) sendBridge({ action: 'sync', convId });
    } else if (action === 'open-history-inline') {
      handoffStep = 'closed';
      handoffError = '';
      summaryExpandedInHandoff = false;
      historyOpen = getVisibleHistoryList().length > 0;
      renderCard(-1);
      if (convId) sendBridge({ action: 'sync', convId });
    } else if (action === 'open-handoff') {
      const wasPreview = handoffStep === 'preview';
      handoffStep = 'choose';
      historyOpen = false;
      handoffRouteManual = false;
      handoffError = '';
      summaryExpandedInHandoff = false;
      handoffRoute = latestPayload?.keyConfigured !== false ? 'api' : 'inchat';
      renderCard(wasPreview ? -1 : 1);
      if (convId) sendBridge({ action: 'handoffPrepare', convId });
    } else if (action === 'handoff-close') {
      handoffStep = 'closed';
      historyOpen = false;
      handoffError = '';
      summaryExpandedInHandoff = false;
      renderCard(-1);
    } else if (action === 'handoff-cancel') {
      handoffStep = 'choose';
      handoffError = '';
      renderCard(-1);
      if (convId) sendBridge({ action: 'handoffCancel', convId });
    } else if (action === 'turn-clear') {
      handoffSelectedTurns = new Set();
      handoffError = '';
      renderCard();
    } else if (action === 'handoff-generate') {
      if (!convId) return;
      handoffError = '';
      const selectedIndices = handoffScope === 'pick'
        ? Array.from(handoffSelectedTurns).sort((a, b) => a - b)
        : [];
      if (handoffScope === 'pick' && selectedIndices.length === 0) {
        handoffError = '请先勾选至少 1 轮对话';
        renderCard();
        return;
      }
      const effectiveRoute = handoffScope === 'pick' ? 'api' : handoffRoute;
      handoffRoute = effectiveRoute;
      handoffResultSelectedCount = selectedIndices.length;
      if (effectiveRoute === 'api') {
        handoffStep = 'loading';
        renderCard(1);
        sendBridge({
          action: 'handoffApi',
          convId,
          selectedTurnIndices: selectedIndices.length ? selectedIndices : null
        });
      } else {
        const sent = submitComposerPrompt(INCHAT_HANDOFF_PROMPT);
        if (!sent) {
          handoffError = '未找到当前输入框，请改用「外挂 API」。';
          renderCard();
          return;
        }
        handoffStep = 'loading';
        renderCard(1);
        const baseStepIndex = Number(latestPayload?.handoffMeta?.latestStepIndex) || 0;
        sendBridge({
          action: 'handoffWatchInChat',
          convId,
          baseStepIndex,
          selectedCount: 0
        });
      }
    } else if (action === 'handoff-copy') {
      if (!handoffDraft.trim()) return;
      navigator.clipboard?.writeText?.(handoffDraft).catch(() => {});
      const pCopyBtn = stageEl?.querySelector('.agy-sc-preview-copy');
      if (pCopyBtn) pCopyBtn.classList.add('is-copied');
      if (previewCopyTimer) clearTimeout(previewCopyTimer);
      previewCopyTimer = setTimeout(() => {
        previewCopyTimer = 0;
        if (pCopyBtn) pCopyBtn.classList.remove('is-copied');
      }, 1400);
      showToast('已复制交接单');
    } else if (action === 'handoff-open-new') {
      const finalText = handoffDraft.trim();
      if (!finalText) return;
      navigator.clipboard?.writeText?.(finalText).catch(() => {});
      if (convId && handoffActiveId) {
        if (draftSaveTimer) {
          clearTimeout(draftSaveTimer);
          draftSaveTimer = 0;
        }
        sendBridge({ action: 'handoffSaveEdit', convId, id: handoffActiveId, text: finalText });
      }
      try {
        sessionStorage.setItem(PENDING_KEY, JSON.stringify({
          text: finalText,
          fromConvId: convId,
          createdAt: Date.now()
        }));
      } catch {}
      handoffStep = 'closed';
      historyOpen = false;
      handoffError = '';
      summaryExpandedInHandoff = false;
      renderCard(-1);
      const targetLink = findOwningProjectNewChatLink(convId);
      if (targetLink) {
        startPendingHandoffDelivery();
        targetLink.click();
      } else {
        clearPendingHandoff();
        showToast('已复制交接单，点左侧新建对话粘贴即可');
      }
    }
  });

  function mountDom() {
    if (disposed || mounted) return;
    const host = document.body || document.documentElement;
    if (!host) return;
    mounted = true;
    const existing = document.getElementById(ANCHOR_ID);
    if (existing && existing !== anchor) existing.remove();
    host.appendChild(anchor);

    if (typeof ResizeObserver === 'function') {
      resizeObserver = new ResizeObserver(scheduleUpdate);
    }
    mutationObserver = new MutationObserver(scheduleUpdate);
    if (document.body) {
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    }
    themeObserver = new MutationObserver(() => syncThemeAttrs());
    if (document.documentElement) {
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['class', 'style', 'data-ag-theme-mode', 'data-agy-theme']
      });
    }
    if (document.body) {
      themeObserver.observe(document.body, {
        attributes: true,
        attributeFilter: ['class', 'style', 'data-ag-theme-mode', 'data-agy-theme']
      });
    }
    if (typeof window.matchMedia === 'function') {
      darkMedia = window.matchMedia('(prefers-color-scheme: dark)');
      darkMedia.addEventListener?.('change', syncThemeAttrs);
    }

    const onWindowFocus = () => {
      scheduleUpdate();
      const cid = getActiveConvId();
      if (cid && Date.now() - lastFocusSyncAt > 4000) {
        lastFocusSyncAt = Date.now();
        sendBridge({ action: 'sync', convId: cid });
      }
    };
    window.__agySummaryFocusHandler = onWindowFocus;
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('popstate', scheduleUpdate);
    window.addEventListener('focus', onWindowFocus);

    syncTimer = setInterval(() => {
      if (disposed) return;
      const cid = getActiveConvId();
      if (cid && syncedBridgeForConv !== cid) {
        syncConvIfNeeded(true);
      }
    }, 1500);

    cacheTickTimer = setInterval(() => {
      if (disposed || !mounted) return;
      if (latestPayload?.handoffMeta?.hasModelReply || latestPayload?.summary?.updatedAt) {
        renderCard();
      }
    }, 10000);

    syncThemeAttrs();
    syncConvIfNeeded(true);
    if (readPendingHandoff()) {
      startPendingHandoffDelivery();
    }
  }

  function onDomReady() {
    document.removeEventListener('DOMContentLoaded', onDomReady);
    mountDom();
  }

  window.__agySummaryReceive = (payload) => {
    if (disposed || !payload || typeof payload !== 'object') return;
    const activeId = getActiveConvId();
    if (payload.convId && activeId && payload.convId !== activeId) return;
    latestPayload = {
      ...(latestPayload && latestPayload.convId === (payload.convId || activeId) ? latestPayload : {}),
      ...payload,
      convId: payload.convId || activeId
    };
    const hf = payload.handoff;
    let stepDir = 1;
    if (hf && typeof hf === 'object') {
      if (typeof hf.selectedCount === 'number') {
        handoffResultSelectedCount = hf.selectedCount;
      }
      if (hf.status === 'loading') {
        handoffStep = 'loading';
        historyOpen = false;
        if (hf.route === 'inchat' || hf.route === 'api') handoffRoute = hf.route;
        handoffError = '';
      } else if (hf.status === 'ready' && typeof hf.text === 'string' && hf.text.trim()) {
        handoffActiveId = typeof hf.id === 'string' ? hf.id : handoffActiveId;
        handoffDraft = hf.text;
        if (hf.route === 'inchat' || hf.route === 'api') handoffRoute = hf.route;
        handoffActiveScopeLabel = typeof hf.scopeLabel === 'string' && hf.scopeLabel
          ? hf.scopeLabel
          : (handoffResultSelectedCount > 0 ? '精选 ' + handoffResultSelectedCount + ' 轮' : '全窗口对话');
        lastHandoffGeneratedAt = Number(hf.generatedAt) || Date.now();
        handoffError = '';
        historyOpen = false;
        handoffStep = 'preview';
      } else if (hf.status === 'error') {
        handoffError = String(hf.error || '交接单生成失败，请重试');
        handoffStep = 'choose';
        stepDir = -1;
      } else if (hf.status === 'idle') {
        if (handoffStep === 'loading') {
          handoffStep = 'choose';
          stepDir = -1;
        }
        handoffError = '';
      }
    }
    if (mounted) {
      renderCard(stepDir);
      updateAnchorPosition();
    }
  };

  window.__agySummaryOnBridgeReady = () => {
    syncedBridgeForConv = '';
    if (mounted) {
      syncConvIfNeeded(true);
    } else {
      mountDom();
    }
  };

  window.__agySummaryDispose = () => {
    if (disposed) return;
    disposed = true;
    mounted = false;
    document.removeEventListener('DOMContentLoaded', onDomReady);
    if (rafId) cancelAnimationFrame(rafId);
    if (copyTimer) clearTimeout(copyTimer);
    if (previewCopyTimer) clearTimeout(previewCopyTimer);
    if (toastTimer) clearTimeout(toastTimer);
    if (draftSaveTimer) clearTimeout(draftSaveTimer);
    if (savedHintTimer) clearTimeout(savedHintTimer);
    if (pendingDeliverTimer) clearInterval(pendingDeliverTimer);
    if (syncTimer) clearInterval(syncTimer);
    if (cacheTickTimer) clearInterval(cacheTickTimer);
    if (resizeObserver) resizeObserver.disconnect();
    if (mutationObserver) mutationObserver.disconnect();
    if (themeObserver) themeObserver.disconnect();
    darkMedia?.removeEventListener?.('change', syncThemeAttrs);
    window.removeEventListener('resize', scheduleUpdate);
    window.removeEventListener('popstate', scheduleUpdate);
    if (window.__agySummaryFocusHandler) {
      window.removeEventListener('focus', window.__agySummaryFocusHandler);
      try { delete window.__agySummaryFocusHandler; } catch {}
    } else {
      window.removeEventListener('focus', scheduleUpdate);
    }
    try { delete window.__agySummaryReceive; } catch {}
    try { delete window.__agySummaryOnBridgeReady; } catch {}
    try { delete window.__agySummaryDispose; } catch {}
    anchor.remove();
    const styleEl = document.getElementById(STYLE_ID);
    if (styleEl) styleEl.remove();
  };

  if (document.body) {
    mountDom();
  } else {
    document.addEventListener('DOMContentLoaded', onDomReady);
  }
})();`;
