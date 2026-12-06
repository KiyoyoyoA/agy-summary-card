export const SUMMARY_CARD_CSS = `/* 右上角对话实时摘要浮卡（莫兰迪半透明磨砂玻璃 + 日夜双态 + 6 套色盘） */
#agy-sc-anchor {
  --agy-sc-fg: #333338;
  --agy-sc-fg-2: #6B6B73;
  --agy-sc-divider: rgba(51, 51, 56, 0.09);
  --agy-sc-hover-bg: rgba(51, 51, 56, 0.06);
  --agy-sc-dot-off: rgba(51, 51, 56, 0.22);
  --agy-sc-glass-top: rgba(240, 232, 219, 0.64);
  --agy-sc-glass-bot: rgba(240, 232, 219, 0.48);
  --agy-sc-accent: #948063;
  --agy-sc-next-bg: rgba(148, 128, 99, 0.13);
  --agy-sc-next-border: rgba(148, 128, 99, 0.24);
  --agy-sc-next-text: #6E5C44;
}

#agy-sc-anchor[data-agy-sc-palette="oatCream"] {
  --agy-sc-glass-top: rgba(240, 232, 219, 0.64);
  --agy-sc-glass-bot: rgba(240, 232, 219, 0.48);
  --agy-sc-accent: #948063;
  --agy-sc-next-bg: rgba(148, 128, 99, 0.13);
  --agy-sc-next-border: rgba(148, 128, 99, 0.24);
  --agy-sc-next-text: #6E5C44;
}
#agy-sc-anchor[data-agy-sc-palette="mistBlue"] {
  --agy-sc-glass-top: rgba(209, 222, 232, 0.64);
  --agy-sc-glass-bot: rgba(209, 222, 232, 0.48);
  --agy-sc-accent: #577D9C;
  --agy-sc-next-bg: rgba(87, 125, 156, 0.13);
  --agy-sc-next-border: rgba(87, 125, 156, 0.25);
  --agy-sc-next-text: #3B5B75;
}
#agy-sc-anchor[data-agy-sc-palette="dustyRose"] {
  --agy-sc-glass-top: rgba(235, 212, 214, 0.64);
  --agy-sc-glass-bot: rgba(235, 212, 214, 0.48);
  --agy-sc-accent: #A86B73;
  --agy-sc-next-bg: rgba(168, 107, 115, 0.13);
  --agy-sc-next-border: rgba(168, 107, 115, 0.25);
  --agy-sc-next-text: #7F4951;
}
#agy-sc-anchor[data-agy-sc-palette="sageGreen"] {
  --agy-sc-glass-top: rgba(212, 224, 214, 0.64);
  --agy-sc-glass-bot: rgba(212, 224, 214, 0.48);
  --agy-sc-accent: #5E8566;
  --agy-sc-next-bg: rgba(94, 133, 102, 0.13);
  --agy-sc-next-border: rgba(94, 133, 102, 0.25);
  --agy-sc-next-text: #3F6347;
}
#agy-sc-anchor[data-agy-sc-palette="warmTaupe"] {
  --agy-sc-glass-top: rgba(227, 214, 201, 0.64);
  --agy-sc-glass-bot: rgba(227, 214, 201, 0.48);
  --agy-sc-accent: #8F735C;
  --agy-sc-next-bg: rgba(143, 115, 92, 0.13);
  --agy-sc-next-border: rgba(143, 115, 92, 0.25);
  --agy-sc-next-text: #6B523F;
}
#agy-sc-anchor[data-agy-sc-palette="mutedLavender"] {
  --agy-sc-glass-top: rgba(222, 217, 232, 0.64);
  --agy-sc-glass-bot: rgba(222, 217, 232, 0.48);
  --agy-sc-accent: #7D6E9C;
  --agy-sc-next-bg: rgba(125, 110, 156, 0.13);
  --agy-sc-next-border: rgba(125, 110, 156, 0.25);
  --agy-sc-next-text: #594C75;
}

#agy-sc-anchor[data-agy-sc-dark="true"] {
  --agy-sc-fg: #EDEAE6;
  --agy-sc-fg-2: #B3B3B8;
  --agy-sc-divider: rgba(255, 255, 255, 0.11);
  --agy-sc-hover-bg: rgba(255, 255, 255, 0.09);
  --agy-sc-dot-off: rgba(255, 255, 255, 0.26);
  --agy-sc-glass-top: rgba(61, 56, 48, 0.58);
  --agy-sc-glass-bot: rgba(61, 56, 48, 0.44);
  --agy-sc-accent: #D9C9AD;
  --agy-sc-next-bg: rgba(217, 201, 173, 0.14);
  --agy-sc-next-border: rgba(217, 201, 173, 0.26);
  --agy-sc-next-text: #E8DCC7;
}

#agy-sc-anchor[data-agy-sc-dark="true"][data-agy-sc-palette="oatCream"] {
  --agy-sc-glass-top: rgba(61, 56, 48, 0.58);
  --agy-sc-glass-bot: rgba(61, 56, 48, 0.44);
  --agy-sc-accent: #D9C9AD;
  --agy-sc-next-bg: rgba(217, 201, 173, 0.14);
  --agy-sc-next-border: rgba(217, 201, 173, 0.26);
  --agy-sc-next-text: #E8DCC7;
}
#agy-sc-anchor[data-agy-sc-dark="true"][data-agy-sc-palette="mistBlue"] {
  --agy-sc-glass-top: rgba(41, 54, 66, 0.60);
  --agy-sc-glass-bot: rgba(41, 54, 66, 0.46);
  --agy-sc-accent: #9EC2DB;
  --agy-sc-next-bg: rgba(158, 194, 219, 0.15);
  --agy-sc-next-border: rgba(158, 194, 219, 0.28);
  --agy-sc-next-text: #C5DEF0;
}
#agy-sc-anchor[data-agy-sc-dark="true"][data-agy-sc-palette="dustyRose"] {
  --agy-sc-glass-top: rgba(66, 46, 51, 0.60);
  --agy-sc-glass-bot: rgba(66, 46, 51, 0.46);
  --agy-sc-accent: #DBA8AD;
  --agy-sc-next-bg: rgba(219, 168, 173, 0.15);
  --agy-sc-next-border: rgba(219, 168, 173, 0.28);
  --agy-sc-next-text: #F0CDD0;
}
#agy-sc-anchor[data-agy-sc-dark="true"][data-agy-sc-palette="sageGreen"] {
  --agy-sc-glass-top: rgba(43, 59, 48, 0.60);
  --agy-sc-glass-bot: rgba(43, 59, 48, 0.46);
  --agy-sc-accent: #A8CCB0;
  --agy-sc-next-bg: rgba(168, 204, 176, 0.15);
  --agy-sc-next-border: rgba(168, 204, 176, 0.28);
  --agy-sc-next-text: #CDE8D2;
}
#agy-sc-anchor[data-agy-sc-dark="true"][data-agy-sc-palette="warmTaupe"] {
  --agy-sc-glass-top: rgba(61, 51, 43, 0.60);
  --agy-sc-glass-bot: rgba(61, 51, 43, 0.46);
  --agy-sc-accent: #D1B59E;
  --agy-sc-next-bg: rgba(209, 181, 158, 0.15);
  --agy-sc-next-border: rgba(209, 181, 158, 0.28);
  --agy-sc-next-text: #E8D2C0;
}
#agy-sc-anchor[data-agy-sc-dark="true"][data-agy-sc-palette="mutedLavender"] {
  --agy-sc-glass-top: rgba(54, 48, 66, 0.60);
  --agy-sc-glass-bot: rgba(54, 48, 66, 0.46);
  --agy-sc-accent: #C2B5DE;
  --agy-sc-next-bg: rgba(194, 181, 222, 0.15);
  --agy-sc-next-border: rgba(194, 181, 222, 0.28);
  --agy-sc-next-text: #DDD3F2;
}

.agy-sc-anchor {
  position: fixed;
  z-index: 45;
  width: 0;
  height: 0;
  overflow: visible;
  pointer-events: none;
  font-family: var(--font-sans, -apple-system, BlinkMacSystemFont, "PingFang SC", "SF Pro Text", sans-serif);
}
.agy-sc-anchor[hidden] {
  display: none !important;
}

#agy-sc-anchor .agy-sc-card,
#agy-sc-anchor .agy-sc-pill {
  position: absolute;
  top: 0;
  right: 0;
  transform-origin: top right;
  backdrop-filter: blur(26px) saturate(165%);
  -webkit-backdrop-filter: blur(26px) saturate(165%);
  background: linear-gradient(135deg, var(--agy-sc-glass-top, rgba(240, 232, 219, 0.64)), var(--agy-sc-glass-bot, rgba(240, 232, 219, 0.48)));
  border: 1px solid rgba(255, 255, 255, 0.68);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.78), inset 1px 0 0 rgba(255, 255, 255, 0.42), 0 12px 32px -8px rgba(38, 34, 28, 0.14), 0 2px 6px rgba(38, 34, 28, 0.05);
  color: #333338;
  box-sizing: border-box;
  transition: transform 280ms cubic-bezier(0.32, 0.72, 0, 1), opacity 220ms cubic-bezier(0.32, 0.72, 0, 1), background 220ms ease, border-color 220ms ease, box-shadow 220ms ease, color 220ms ease;
  will-change: transform, opacity;
}

#agy-sc-anchor[data-agy-sc-dark="true"] .agy-sc-card,
#agy-sc-anchor[data-agy-sc-dark="true"] .agy-sc-pill {
  background: linear-gradient(135deg, var(--agy-sc-glass-top, rgba(61, 56, 48, 0.58)), var(--agy-sc-glass-bot, rgba(61, 56, 48, 0.44)));
  border: 1px solid rgba(255, 255, 255, 0.22);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.26), inset 1px 0 0 rgba(255, 255, 255, 0.11), 0 16px 38px -8px rgba(0, 0, 0, 0.50), 0 2px 8px rgba(0, 0, 0, 0.24);
  color: #EDEAE6;
}

.agy-sc-card {
  width: 296px;
  max-width: calc(100vw - 32px);
  border-radius: 18px;
  padding: 13px 14px 12px;
  pointer-events: auto;
  opacity: 1;
  transform: scale(1);
}
.agy-sc-anchor.is-collapsed .agy-sc-card {
  opacity: 0;
  transform: scale(0.84);
  pointer-events: none;
}

.agy-sc-pill {
  height: 32px;
  max-width: 276px;
  padding: 0 12px 0 10px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  cursor: pointer;
  pointer-events: none;
  opacity: 0;
  transform: scale(0.88);
  white-space: nowrap;
  appearance: none;
  -webkit-appearance: none;
}
.agy-sc-anchor.is-collapsed .agy-sc-pill {
  opacity: 1;
  transform: scale(1);
  pointer-events: auto;
}
#agy-sc-anchor .agy-sc-pill:hover {
  border-color: rgba(255, 255, 255, 0.88);
}
#agy-sc-anchor[data-agy-sc-dark="true"] .agy-sc-pill:hover {
  border-color: rgba(255, 255, 255, 0.34);
}
.agy-sc-pill-text {
  font-size: 12px;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.agy-sc-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 9px;
}
.agy-sc-head-left {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex: 1;
}
.agy-sc-star {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
  color: var(--agy-sc-accent, #948063);
}
.agy-sc-time {
  font-size: 11.5px;
  line-height: 1.3;
  color: var(--agy-sc-fg-2, #6B6B73);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.agy-sc-anchor.is-updating .agy-sc-time,
.agy-sc-anchor.is-updating .agy-sc-star {
  color: var(--agy-sc-accent, #948063);
}

.agy-sc-actions {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
}
.agy-sc-icon-btn {
  appearance: none;
  -webkit-appearance: none;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--agy-sc-fg-2, #6B6B73);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease;
}
.agy-sc-icon-btn:hover {
  background: var(--agy-sc-hover-bg, rgba(51, 51, 56, 0.06));
  color: var(--agy-sc-fg, #333338);
}
.agy-sc-anchor.is-updating .agy-sc-refresh-svg {
  animation: agy-sc-spin 1.1s linear infinite;
}
@keyframes agy-sc-spin {
  to { transform: rotate(360deg); }
}

.agy-sc-body {
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.agy-sc-now {
  margin: 0;
  font-size: 12.8px;
  line-height: 1.66;
  color: var(--agy-sc-fg, #333338);
  word-break: break-word;
}
.agy-sc-next {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 9px 11px;
  border-radius: 11px;
  background: var(--agy-sc-next-bg, rgba(148, 128, 99, 0.13));
  border: 1px solid var(--agy-sc-next-border, rgba(148, 128, 99, 0.24));
  color: var(--agy-sc-next-text, #6E5C44);
  word-break: break-word;
}
.agy-sc-next-tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: 0.04em;
  color: var(--agy-sc-accent, #948063);
}
.agy-sc-next-tag::before {
  content: "";
  width: 4.5px;
  height: 4.5px;
  border-radius: 999px;
  background: currentColor;
  opacity: 0.85;
  flex-shrink: 0;
}
.agy-sc-next-body {
  font-size: 12.2px;
  line-height: 1.58;
  color: var(--agy-sc-next-text, #6E5C44);
}

.agy-sc-empty {
  font-size: 12.4px;
  line-height: 1.62;
  color: var(--agy-sc-fg-2, #6B6B73);
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.agy-sc-gen-btn {
  appearance: none;
  -webkit-appearance: none;
  align-self: flex-start;
  border: 1px solid var(--agy-sc-next-border, rgba(148, 128, 99, 0.24));
  background: var(--agy-sc-next-bg, rgba(148, 128, 99, 0.13));
  color: var(--agy-sc-next-text, #6E5C44);
  border-radius: 8px;
  padding: 5px 11px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 140ms ease, filter 140ms ease;
}
.agy-sc-gen-btn:hover {
  border-color: var(--agy-sc-accent, #948063);
}

.agy-sc-err {
  font-size: 11.5px;
  line-height: 1.45;
  padding: 6px 9px;
  border-radius: 8px;
  background: rgba(220, 38, 38, 0.08);
  color: #B91C1C;
  word-break: break-word;
}
#agy-sc-anchor[data-agy-sc-dark="true"] .agy-sc-err {
  background: rgba(248, 113, 113, 0.12);
  color: #FCA5A5;
}

.agy-sc-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid var(--agy-sc-divider, rgba(51, 51, 56, 0.09));
}

.agy-sc-auto-btn,
.agy-sc-copy-btn {
  appearance: none;
  -webkit-appearance: none;
  border: none;
  background: transparent;
  padding: 3px 6px;
  border-radius: 6px;
  font-size: 11.5px;
  line-height: 1.3;
  cursor: pointer;
  color: var(--agy-sc-fg-2, #6B6B73);
  display: inline-flex;
  align-items: center;
  gap: 5px;
  transition: background-color 140ms ease, color 140ms ease;
}
.agy-sc-auto-btn:hover,
.agy-sc-copy-btn:hover {
  background: var(--agy-sc-hover-bg, rgba(51, 51, 56, 0.06));
  color: var(--agy-sc-fg, #333338);
}

.agy-sc-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--agy-sc-dot-off, rgba(51, 51, 56, 0.22));
  flex-shrink: 0;
}
.agy-sc-dot.is-on {
  background: var(--agy-sc-accent, #948063);
}

@media (prefers-reduced-motion: reduce) {
  #agy-sc-anchor .agy-sc-card,
  #agy-sc-anchor .agy-sc-pill,
  .agy-sc-anchor.is-updating .agy-sc-refresh-svg {
    transition: none !important;
    animation: none !important;
  }
}`;

export const SUMMARY_CARD_JS = `(function initAgySummaryFloatingCard() {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  if (typeof window.__agySummaryDispose === 'function') {
    try { window.__agySummaryDispose(); } catch {}
  }

  const ANCHOR_ID = 'agy-sc-anchor';
  const STYLE_ID = 'agy-sc-style';
  const VALID_PALETTES = new Set(['oatCream', 'mistBlue', 'dustyRose', 'sageGreen', 'warmTaupe', 'mutedLavender']);
  const STAR_SVG = '<svg class="agy-sc-star" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.3L19.2 10.2l-5.3 1.9L12 17.4l-1.9-5.3-5.3-1.9 5.3-1.9L12 3z"/></svg>';
  const REFRESH_SVG = '<svg class="agy-sc-refresh-svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>';
  const COLLAPSE_SVG = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><line x1="6" y1="12" x2="18" y2="12"/></svg>';

  let disposed = false;
  let currentConvId = '';
  let latestPayload = null;
  let copiedUntil = 0;
  let copyTimer = 0;
  let rafId = 0;
  let syncTimer = 0;
  let lastBodySig = '';
  let observedContainer = null;
  let resizeObserver = null;
  let mutationObserver = null;
  let themeObserver = null;
  let darkMedia = null;
  let syncedBridgeForConv = '';
  let mounted = false;

  const anchor = document.createElement('div');
  anchor.id = ANCHOR_ID;
  anchor.className = 'agy-sc-anchor';
  anchor.hidden = true;
  anchor.innerHTML = [
    '<button type="button" class="agy-sc-pill" title="展开对话实时摘要">',
    STAR_SVG,
    '<span class="agy-sc-pill-text">实时摘要</span>',
    '</button>',
    '<section class="agy-sc-card" aria-label="对话实时摘要">',
    '  <div class="agy-sc-head">',
    '    <div class="agy-sc-head-left">',
    STAR_SVG,
    '      <span class="agy-sc-time">实时摘要</span>',
    '    </div>',
    '    <div class="agy-sc-actions">',
    '      <button type="button" class="agy-sc-icon-btn" data-agy-sc-action="refresh" title="立即重新整理摘要">' + REFRESH_SVG + '</button>',
    '      <button type="button" class="agy-sc-icon-btn" data-agy-sc-action="collapse" title="收起为胶囊">' + COLLAPSE_SVG + '</button>',
    '    </div>',
    '  </div>',
    '  <div class="agy-sc-body"></div>',
    '  <div class="agy-sc-foot">',
    '    <button type="button" class="agy-sc-auto-btn" data-agy-sc-action="toggle-auto">',
    '      <span class="agy-sc-dot is-on"></span>',
    '      <span class="agy-sc-auto-label">有进展时自动更新</span>',
    '    </button>',
    '    <button type="button" class="agy-sc-copy-btn" data-agy-sc-action="copy">复制</button>',
    '  </div>',
    '</section>'
  ].join('');

  const pillEl = anchor.querySelector('.agy-sc-pill');
  const pillTextEl = anchor.querySelector('.agy-sc-pill-text');
  const timeEl = anchor.querySelector('.agy-sc-time');
  const bodyEl = anchor.querySelector('.agy-sc-body');
  const footEl = anchor.querySelector('.agy-sc-foot');
  const autoDotEl = anchor.querySelector('.agy-sc-dot');
  const autoLabelEl = anchor.querySelector('.agy-sc-auto-label');
  const copyBtnEl = anchor.querySelector('.agy-sc-copy-btn');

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

  function formatRelativeTime(iso) {
    if (!iso) return '等待首次生成';
    const ms = Date.parse(iso);
    if (!Number.isFinite(ms)) return '刚刚更新';
    const diffSec = Math.max(0, Math.floor((Date.now() - ms) / 1000));
    if (diffSec < 45) return '更新于 刚刚';
    if (diffSec < 3600) return '更新于 ' + Math.floor(diffSec / 60) + ' 分钟前';
    if (diffSec < 86400) return '更新于 ' + Math.floor(diffSec / 3600) + ' 小时前';
    const d = new Date(ms);
    return '更新于 ' + (d.getMonth() + 1) + '/' + d.getDate();
  }

  function formatModelShort(model) {
    const s = String(model || '');
    if (s.includes('3.8')) return '3.8 Flash';
    if (s.includes('3.6')) return '3.6 Flash';
    if (s.includes('3.5')) return '3.5 Lite';
    return 'Gemini';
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

  function renderCard() {
    if (disposed) return;
    syncThemeAttrs();
    const convId = getActiveConvId();
    if (!convId) {
      anchor.hidden = true;
      return;
    }

    const data = latestPayload && latestPayload.convId === convId ? latestPayload : null;
    const config = data?.config || { enabled: true, autoUpdate: true, model: 'gemini-3.8-flash', collapsed: false, palette: 'oatCream' };
    if (config.enabled === false) {
      anchor.hidden = true;
      return;
    }
    const summary = data?.summary || null;
    const keyConfigured = data ? data.keyConfigured !== false : true;
    const updating = Boolean(data?.updating);
    const errorMsg = data?.error ? String(data.error) : '';

    anchor.hidden = false;
    anchor.classList.toggle('is-collapsed', Boolean(config.collapsed));
    anchor.classList.toggle('is-updating', updating);

    if (updating) {
      const mLabel = formatModelShort(config.model);
      timeEl.textContent = mLabel + ' 静默总结中…';
      pillTextEl.textContent = mLabel + ' 总结中…';
    } else if (summary?.updatedAt) {
      timeEl.textContent = formatRelativeTime(summary.updatedAt);
      pillTextEl.textContent = summary.pill || '实时摘要';
    } else if (!keyConfigured) {
      timeEl.textContent = '未配置 API Key';
      pillTextEl.textContent = '未配置 Key';
    } else {
      timeEl.textContent = '本对话待整理';
      pillTextEl.textContent = '实时摘要';
    }

    if (autoDotEl && autoLabelEl) {
      const autoOn = config.autoUpdate !== false;
      autoDotEl.classList.toggle('is-on', autoOn);
      autoLabelEl.textContent = autoOn ? '有进展时自动更新' : '仅手动点击刷新';
    }

    if (copyBtnEl) {
      const showCopied = Date.now() < copiedUntil;
      copyBtnEl.textContent = showCopied ? '已复制' : '复制';
      copyBtnEl.style.display = summary ? '' : 'none';
    }

    const errHtml = errorMsg ? '<div class="agy-sc-err">' + escapeHtml(errorMsg) + '</div>' : '';

    const bodySig = [
      convId,
      keyConfigured ? '1' : '0',
      summary ? (summary.updatedAt || '') + '|' + (summary.now || '') + '|' + (summary.next || '') : 'none',
      errHtml
    ].join('\\u0001');

    footEl.style.display = keyConfigured ? '' : 'none';
    if (bodySig === lastBodySig) return;
    lastBodySig = bodySig;

    if (!keyConfigured) {
      bodyEl.innerHTML = errHtml + '<div class="agy-sc-empty">打开左侧「对话摘要浮卡」设置面板粘贴保存 Gemini API Key 即可开启（本地 0600 隔离保存）</div>';
      return;
    }

    if (!summary) {
      bodyEl.innerHTML =
        errHtml +
        '<div class="agy-sc-empty">' +
        '  <span>聊出实质进展后自动生成，或点下方立刻整理</span>' +
        '  <button type="button" class="agy-sc-gen-btn" data-agy-sc-action="refresh">立刻生成本对话摘要</button>' +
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
      renderCard();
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
    } else if (action === 'copy') {
      const s = latestPayload?.summary;
      if (!s) return;
      const text = '【现状】' + s.now + '\\n【下一步】' + s.next;
      navigator.clipboard?.writeText?.(text).catch(() => {});
      copiedUntil = Date.now() + 1400;
      renderCard();
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyTimer = 0;
        renderCard();
      }, 1450);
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

    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('popstate', scheduleUpdate);
    window.addEventListener('focus', scheduleUpdate);

    syncTimer = setInterval(() => {
      if (disposed) return;
      const cid = getActiveConvId();
      if (cid && syncedBridgeForConv !== cid) {
        syncConvIfNeeded(true);
      }
    }, 1500);

    syncThemeAttrs();
    syncConvIfNeeded(true);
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
    if (mounted) {
      renderCard();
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
    if (syncTimer) clearInterval(syncTimer);
    if (resizeObserver) resizeObserver.disconnect();
    if (mutationObserver) mutationObserver.disconnect();
    if (themeObserver) themeObserver.disconnect();
    darkMedia?.removeEventListener?.('change', syncThemeAttrs);
    window.removeEventListener('resize', scheduleUpdate);
    window.removeEventListener('popstate', scheduleUpdate);
    window.removeEventListener('focus', scheduleUpdate);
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
