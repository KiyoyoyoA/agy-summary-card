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
  --agy-sc-hot-dot: #34965C;
  --agy-sc-hot-ring: rgba(52, 150, 92, 0.22);
  --agy-sc-hot-fg: #256B41;
  --agy-sc-cold-dot: #D95353;
  --agy-sc-cold-ring: rgba(217, 83, 83, 0.20);
  --agy-sc-cold-fg: #A83636;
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
  --agy-sc-hot-dot: #5ED48D;
  --agy-sc-hot-ring: rgba(94, 212, 141, 0.24);
  --agy-sc-hot-fg: #9BE6B8;
  --agy-sc-cold-dot: #F07373;
  --agy-sc-cold-ring: rgba(240, 115, 115, 0.24);
  --agy-sc-cold-fg: #F7B0B0;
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
.agy-sc-card.is-handoff-preview {
  width: 356px;
}
.agy-sc-anchor.is-collapsed .agy-sc-card {
  opacity: 0;
  transform: scale(0.84);
  pointer-events: none;
}

.agy-sc-pill {
  height: 32px;
  max-width: 276px;
  padding: 0 12px 0 11px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  gap: 7.5px;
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
  min-width: 0;
}
.agy-sc-status-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  flex-shrink: 0;
  transition: background-color 180ms ease, box-shadow 180ms ease;
}
.agy-sc-status-dot[hidden] {
  display: none !important;
}
.agy-sc-status-dot.is-hot {
  background: var(--agy-sc-hot-dot, #34965C);
  box-shadow: 0 0 0 3px var(--agy-sc-hot-ring, rgba(52, 150, 92, 0.22));
}
.agy-sc-status-dot.is-cold {
  background: var(--agy-sc-cold-dot, #D95353);
  box-shadow: 0 0 0 3px var(--agy-sc-cold-ring, rgba(217, 83, 83, 0.20));
}
.agy-sc-head-cache {
  display: inline-flex;
  align-items: center;
  gap: 6.5px;
  font-size: 11.5px;
  font-weight: 600;
  line-height: 1.3;
  flex-shrink: 0;
  white-space: nowrap;
  transition: color 180ms ease;
}
.agy-sc-head-cache[hidden] {
  display: none !important;
}
.agy-sc-head-cache.is-hot {
  color: var(--agy-sc-hot-fg, #256B41);
}
.agy-sc-head-cache.is-cold {
  color: var(--agy-sc-cold-fg, #A83636);
}
.agy-sc-head-sep {
  font-size: 11.5px;
  line-height: 1.3;
  color: var(--agy-sc-fg-2, #6B6B73);
  opacity: 0.6;
  flex-shrink: 0;
}
.agy-sc-head-sep[hidden] {
  display: none !important;
}
.agy-sc-star[hidden] {
  display: none !important;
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
  gap: 6px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid var(--agy-sc-divider, rgba(51, 51, 56, 0.09));
}
.agy-sc-foot-right {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.agy-sc-auto-btn,
.agy-sc-copy-btn,
.agy-sc-ghost-btn {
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
.agy-sc-copy-btn:hover,
.agy-sc-ghost-btn:hover {
  background: var(--agy-sc-hover-bg, rgba(51, 51, 56, 0.06));
  color: var(--agy-sc-fg, #333338);
}

.agy-sc-handoff-btn {
  appearance: none;
  -webkit-appearance: none;
  border: 1px solid var(--agy-sc-next-border, rgba(148, 128, 99, 0.24));
  background: var(--agy-sc-next-bg, rgba(148, 128, 99, 0.13));
  color: var(--agy-sc-next-text, #6E5C44);
  padding: 3.5px 8px;
  border-radius: 7px;
  font-size: 11.5px;
  font-weight: 600;
  line-height: 1.3;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  cursor: pointer;
  transition: border-color 140ms ease, background-color 140ms ease, color 140ms ease;
}
.agy-sc-handoff-btn:hover {
  border-color: var(--agy-sc-accent, #948063);
}
.agy-sc-handoff-btn.is-open {
  background: var(--agy-sc-accent, #948063);
  border-color: var(--agy-sc-accent, #948063);
  color: #FFFDF9;
}
#agy-sc-anchor[data-agy-sc-dark="true"] .agy-sc-handoff-btn.is-open {
  color: #1F1C18;
}

.agy-sc-drawer {
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--agy-sc-divider, rgba(51, 51, 56, 0.09));
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.agy-sc-drawer[hidden] {
  display: none !important;
}
.agy-sc-route-seg {
  display: grid;
  grid-template-columns: 1fr 1fr;
  padding: 3px;
  border-radius: 9px;
  background: rgba(51, 51, 56, 0.07);
  gap: 3px;
}
#agy-sc-anchor[data-agy-sc-dark="true"] .agy-sc-route-seg {
  background: rgba(255, 255, 255, 0.08);
}
.agy-sc-route-btn {
  appearance: none;
  -webkit-appearance: none;
  border: none;
  background: transparent;
  padding: 5.5px 7px;
  border-radius: 7px;
  font-size: 11.8px;
  font-weight: 500;
  color: var(--agy-sc-fg-2, #6B6B73);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  transition: background-color 140ms ease, color 140ms ease, box-shadow 140ms ease;
}
.agy-sc-route-btn.is-selected {
  background: rgba(255, 255, 255, 0.86);
  color: var(--agy-sc-fg, #333338);
  font-weight: 600;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}
#agy-sc-anchor[data-agy-sc-dark="true"] .agy-sc-route-btn.is-selected {
  background: rgba(255, 255, 255, 0.16);
  color: #FFFFFF;
}
.agy-sc-rec-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: #4E8B63;
  flex-shrink: 0;
}
.agy-sc-rec-dot.is-api {
  background: #C97A42;
}
.agy-sc-route-reason {
  font-size: 11.6px;
  line-height: 1.5;
  color: var(--agy-sc-fg-2, #6B6B73);
  padding: 6px 9px;
  border-radius: 8px;
  background: rgba(51, 51, 56, 0.045);
  word-break: break-word;
}
#agy-sc-anchor[data-agy-sc-dark="true"] .agy-sc-route-reason {
  background: rgba(255, 255, 255, 0.05);
}
.agy-sc-drawer-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
}
.agy-sc-drawer-actions.is-split {
  justify-content: space-between;
}
.agy-sc-primary-btn {
  appearance: none;
  -webkit-appearance: none;
  border: none;
  border-radius: 8px;
  padding: 6px 11px;
  font-size: 12px;
  font-weight: 600;
  background: var(--agy-sc-accent, #948063);
  color: #FFFDF9;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  transition: opacity 140ms ease;
}
#agy-sc-anchor[data-agy-sc-dark="true"] .agy-sc-primary-btn {
  color: #1F1C18;
}
.agy-sc-primary-btn:hover {
  opacity: 0.9;
}
.agy-sc-editor {
  width: 100%;
  height: 196px;
  border-radius: 9px;
  border: 1px solid var(--agy-sc-next-border, rgba(148, 128, 99, 0.24));
  background: rgba(255, 255, 255, 0.66);
  color: var(--agy-sc-fg, #333338);
  padding: 8px 9px;
  font-family: inherit;
  font-size: 11.8px;
  line-height: 1.55;
  resize: vertical;
  outline: none;
  box-sizing: border-box;
}
#agy-sc-anchor[data-agy-sc-dark="true"] .agy-sc-editor {
  background: rgba(20, 19, 17, 0.56);
  color: #EDEAE6;
}
.agy-sc-editor:focus {
  border-color: var(--agy-sc-accent, #948063);
}
.agy-sc-preview-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11.4px;
  color: var(--agy-sc-fg-2, #6B6B73);
}
.agy-sc-preview-tag {
  color: var(--agy-sc-accent, #948063);
  font-weight: 600;
}
.agy-sc-loading-text {
  font-size: 11.8px;
  color: var(--agy-sc-fg-2, #6B6B73);
}
.agy-sc-loading-bar {
  height: 3px;
  border-radius: 999px;
  background: rgba(148, 128, 99, 0.22);
  overflow: hidden;
}
.agy-sc-loading-bar::after {
  content: "";
  display: block;
  width: 42%;
  height: 100%;
  border-radius: 999px;
  background: var(--agy-sc-accent, #948063);
  animation: agy-sc-slide 1.05s ease-in-out infinite;
}
@keyframes agy-sc-slide {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(260%); }
}
.agy-sc-toast {
  position: fixed;
  bottom: 92px;
  left: 50%;
  transform: translateX(-50%);
  padding: 7px 14px;
  border-radius: 999px;
  background: rgba(36, 34, 31, 0.90);
  color: #FFFDF9;
  font-family: var(--font-sans, -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif);
  font-size: 12px;
  font-weight: 500;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.22);
  z-index: 9999;
  pointer-events: none;
  opacity: 0;
  transition: opacity 180ms ease;
}
.agy-sc-toast.is-show {
  opacity: 1;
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
  const TOAST_ID = 'agy-sc-toast';
  const PENDING_KEY = '__agy_sc_pending_handoff_v1';
  const INCHAT_HANDOFF_PROMPT = '请基于本对话完整上下文，直接输出一份结构化【接续交接单】供新窗口无缝接班（不要调用任何工具，直接用纯文本 Markdown 输出）：包含「一、当前目标」「二、已拍板结论」「三、踩过的坑与红线」「四、涉及文件」「五、下一步」，精炼准确、保留关键数字与约束。';
  const VALID_PALETTES = new Set(['oatCream', 'mistBlue', 'dustyRose', 'sageGreen', 'warmTaupe', 'mutedLavender']);
  const STAR_SVG = '<svg class="agy-sc-star" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.3L19.2 10.2l-5.3 1.9L12 17.4l-1.9-5.3-5.3-1.9 5.3-1.9L12 3z"/></svg>';
  const REFRESH_SVG = '<svg class="agy-sc-refresh-svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>';
  const COLLAPSE_SVG = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><line x1="6" y1="12" x2="18" y2="12"/></svg>';
  const ARROW_UP_RIGHT_SVG = '<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M9 7h8v8"/></svg>';

  let disposed = false;
  let currentConvId = '';
  let latestPayload = null;
  let copiedUntil = 0;
  let copyTimer = 0;
  let toastTimer = 0;
  let pendingDeliverTimer = 0;
  let rafId = 0;
  let syncTimer = 0;
  let cacheTickTimer = 0;
  let lastFocusSyncAt = 0;
  let lastBodySig = '';
  let lastDrawerSig = '';
  let observedContainer = null;
  let resizeObserver = null;
  let mutationObserver = null;
  let themeObserver = null;
  let darkMedia = null;
  let syncedBridgeForConv = '';
  let mounted = false;

  let handoffStep = 'closed'; // 'closed' | 'choose' | 'loading' | 'preview'
  let handoffRoute = 'inchat';
  let handoffRouteManual = false;
  let handoffDraft = '';
  let handoffError = '';
  let lastHandoffGeneratedAt = 0;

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
    '  <div class="agy-sc-head">',
    '    <div class="agy-sc-head-left">',
    '      <span class="agy-sc-head-cache" hidden><span class="agy-sc-status-dot agy-sc-head-dot"></span><span class="agy-sc-cache-label"></span></span>',
    '      <span class="agy-sc-head-sep" hidden>·</span>',
    STAR_SVG,
    '      <span class="agy-sc-time">实时摘要</span>',
    '    </div>',
    '    <div class="agy-sc-actions">',
    '      <button type="button" class="agy-sc-icon-btn" data-agy-sc-action="refresh" title="立即重新整理摘要">' + REFRESH_SVG + '</button>',
    '      <button type="button" class="agy-sc-icon-btn" data-agy-sc-action="collapse" title="收起为胶囊">' + COLLAPSE_SVG + '</button>',
    '    </div>',
    '  </div>',
    '  <div class="agy-sc-body"></div>',
    '  <div class="agy-sc-drawer" hidden></div>',
    '  <div class="agy-sc-foot">',
    '    <button type="button" class="agy-sc-auto-btn" data-agy-sc-action="toggle-auto">',
    '      <span class="agy-sc-dot is-on"></span>',
    '      <span class="agy-sc-auto-label">自动更新</span>',
    '    </button>',
    '    <div class="agy-sc-foot-right">',
    '      <button type="button" class="agy-sc-copy-btn" data-agy-sc-action="copy">复制</button>',
    '      <button type="button" class="agy-sc-handoff-btn" data-agy-sc-action="toggle-handoff">交接新窗 ' + ARROW_UP_RIGHT_SVG + '</button>',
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
  const bodyEl = anchor.querySelector('.agy-sc-body');
  const drawerEl = anchor.querySelector('.agy-sc-drawer');
  const footEl = anchor.querySelector('.agy-sc-foot');
  const autoBtnEl = anchor.querySelector('.agy-sc-auto-btn');
  const autoDotEl = anchor.querySelector('.agy-sc-dot');
  const autoLabelEl = anchor.querySelector('.agy-sc-auto-label');
  const copyBtnEl = anchor.querySelector('.agy-sc-copy-btn');
  const handoffBtnEl = anchor.querySelector('.agy-sc-handoff-btn');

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
    }, 2600);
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

  function formatModelShort(model) {
    const s = String(model || '').toLowerCase();
    if (s.includes('hydrogen')) return 'Hydrogen';
    if (s.includes('3.8')) return '3.8 Flash';
    if (s.includes('3.6')) return '3.6 Flash';
    if (s.includes('3.5')) return '3.5 Lite';
    return 'Gemini';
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

    if (autoDotEl && autoLabelEl) {
      const autoOn = config.autoUpdate !== false;
      autoDotEl.classList.toggle('is-on', autoOn);
      autoLabelEl.textContent = autoOn ? '自动更新' : '仅手动刷新';
      if (autoBtnEl) autoBtnEl.style.display = keyConfigured ? '' : 'none';
    }

    if (copyBtnEl) {
      const showCopied = Date.now() < copiedUntil;
      copyBtnEl.textContent = showCopied ? '已复制' : '复制';
      copyBtnEl.style.display = summary ? '' : 'none';
    }

    if (handoffBtnEl) {
      handoffBtnEl.classList.toggle('is-open', handoffStep !== 'closed');
    }
    if (cardEl) {
      cardEl.classList.toggle('is-handoff-preview', handoffStep === 'preview');
    }

    if (meta && !handoffRouteManual && handoffStep === 'choose') {
      handoffRoute = meta.recommended === 'api' ? 'api' : 'inchat';
    }

    const errHtml = errorMsg ? '<div class="agy-sc-err">' + escapeHtml(errorMsg) + '</div>' : '';
    const hideSummaryBody = handoffStep === 'preview';
    bodyEl.style.display = hideSummaryBody ? 'none' : '';
    footEl.style.display = '';

    renderHandoffDrawer(meta, keyConfigured);

    const bodySig = [
      convId,
      keyConfigured ? '1' : '0',
      summary ? (summary.updatedAt || '') + '|' + (summary.now || '') + '|' + (summary.next || '') : 'none',
      errHtml
    ].join('\\u0001');

    if (bodySig === lastBodySig) return;
    lastBodySig = bodySig;

    if (!keyConfigured) {
      bodyEl.innerHTML = errHtml + '<div class="agy-sc-empty">打开左侧「对话摘要浮卡」设置面板粘贴保存 Gemini API Key 即可开启自动摘要，或直接点右下角「交接新窗」使用本窗交接</div>';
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

  function renderHandoffDrawer(meta, keyConfigured) {
    if (!drawerEl) return;
    if (handoffStep === 'closed') {
      drawerEl.hidden = true;
      lastDrawerSig = 'closed';
      return;
    }
    drawerEl.hidden = false;

    const rec = meta?.recommended || (keyConfigured ? 'inchat' : 'inchat');
    const reasonText = (meta?.reasons && meta.reasons[handoffRoute])
      || (handoffRoute === 'inchat'
        ? '由当前窗口直接整理交接单，保留完整代码与报错现场。'
        : '由外挂 API 读取本地日志提炼交接单，不动主窗 5h 额度。');

    const sig = [
      handoffStep,
      handoffRoute,
      rec,
      reasonText,
      handoffError,
      handoffStep === 'preview' ? String(lastHandoffGeneratedAt) : ''
    ].join('\\u0001');

    if (sig === lastDrawerSig) return;
    lastDrawerSig = sig;

    const errBlock = handoffError ? '<div class="agy-sc-err">' + escapeHtml(handoffError) + '</div>' : '';

    if (handoffStep === 'choose') {
      drawerEl.innerHTML = [
        errBlock,
        '<div class="agy-sc-route-seg">',
        '  <button type="button" class="agy-sc-route-btn' + (handoffRoute === 'inchat' ? ' is-selected' : '') + '" data-agy-sc-route="inchat">' + (rec === 'inchat' ? '<span class="agy-sc-rec-dot"></span>' : '') + '本窗趁热写</button>',
        '  <button type="button" class="agy-sc-route-btn' + (handoffRoute === 'api' ? ' is-selected' : '') + '" data-agy-sc-route="api">' + (rec === 'api' ? '<span class="agy-sc-rec-dot is-api"></span>' : '') + '外挂 API 现烤</button>',
        '</div>',
        '<div class="agy-sc-route-reason">' + escapeHtml(reasonText) + '</div>',
        '<div class="agy-sc-drawer-actions">',
        '  <button type="button" class="agy-sc-ghost-btn" data-agy-sc-action="handoff-cancel">取消</button>',
        '  <button type="button" class="agy-sc-primary-btn" data-agy-sc-action="handoff-generate">生成交接单</button>',
        '</div>'
      ].join('');
    } else if (handoffStep === 'loading') {
      const tip = handoffRoute === 'inchat' ? '正在让本窗趁热整理现场…' : '正在读取完整日志并提炼…';
      drawerEl.innerHTML = [
        '<div class="agy-sc-loading-text">' + tip + '</div>',
        '<div class="agy-sc-loading-bar"></div>',
        '<div class="agy-sc-drawer-actions">',
        '  <button type="button" class="agy-sc-ghost-btn" data-agy-sc-action="handoff-cancel">取消</button>',
        '</div>'
      ].join('');
    } else if (handoffStep === 'preview') {
      const tag = handoffRoute === 'inchat' ? '本窗趁热生成' : '外挂 API 生成';
      drawerEl.innerHTML = [
        '<div class="agy-sc-preview-head">',
        '  <span>交接单可直接修改</span>',
        '  <span class="agy-sc-preview-tag">' + tag + '</span>',
        '</div>',
        '<textarea class="agy-sc-editor" id="agy-sc-handoff-editor"></textarea>',
        '<div class="agy-sc-drawer-actions is-split">',
        '  <button type="button" class="agy-sc-ghost-btn" data-agy-sc-action="handoff-back">换路线重烤</button>',
        '  <div class="agy-sc-foot-right">',
        '    <button type="button" class="agy-sc-ghost-btn" data-agy-sc-action="handoff-copy">仅复制</button>',
        '    <button type="button" class="agy-sc-primary-btn" data-agy-sc-action="handoff-open-new">带进同项目新窗 →</button>',
        '  </div>',
        '</div>'
      ].join('');
      const ed = drawerEl.querySelector('#agy-sc-handoff-editor');
      if (ed) {
        ed.value = handoffDraft;
        ed.addEventListener('input', () => {
          handoffDraft = ed.value;
        });
      }
    }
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
      handoffRouteManual = false;
      handoffDraft = '';
      handoffError = '';
      lastDrawerSig = '';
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
    } else if (action === 'toggle-handoff') {
      if (handoffStep === 'closed') {
        handoffStep = 'choose';
        handoffRouteManual = false;
        handoffError = '';
        if (latestPayload?.handoffMeta?.recommended) {
          handoffRoute = latestPayload.handoffMeta.recommended;
        }
        renderCard();
        if (convId) sendBridge({ action: 'handoffPrepare', convId });
      } else {
        handoffStep = 'closed';
        handoffError = '';
        renderCard();
        if (convId) sendBridge({ action: 'handoffCancel', convId });
      }
    } else if (action === 'handoff-cancel') {
      handoffStep = 'closed';
      handoffError = '';
      renderCard();
      if (convId) sendBridge({ action: 'handoffCancel', convId });
    } else if (action === 'handoff-back') {
      handoffStep = 'choose';
      handoffError = '';
      renderCard();
    } else if (action === 'handoff-generate') {
      if (!convId) return;
      handoffError = '';
      if (handoffRoute === 'api') {
        handoffStep = 'loading';
        renderCard();
        sendBridge({ action: 'handoffApi', convId });
      } else {
        const sent = submitComposerPrompt(INCHAT_HANDOFF_PROMPT);
        if (!sent) {
          handoffError = '未找到当前输入框，请改用「外挂 API 现烤」。';
          renderCard();
          return;
        }
        handoffStep = 'loading';
        renderCard();
        const baseStepIndex = Number(latestPayload?.handoffMeta?.latestStepIndex) || 0;
        sendBridge({ action: 'handoffWatchInChat', convId, baseStepIndex });
      }
    } else if (action === 'handoff-copy') {
      if (!handoffDraft.trim()) return;
      navigator.clipboard?.writeText?.(handoffDraft).catch(() => {});
      showToast('已复制交接单');
    } else if (action === 'handoff-open-new') {
      const finalText = handoffDraft.trim();
      if (!finalText) return;
      navigator.clipboard?.writeText?.(finalText).catch(() => {});
      try {
        sessionStorage.setItem(PENDING_KEY, JSON.stringify({
          text: finalText,
          fromConvId: convId,
          createdAt: Date.now()
        }));
      } catch {}
      handoffStep = 'closed';
      handoffError = '';
      renderCard();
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
    if (hf && typeof hf === 'object') {
      if (hf.status === 'loading') {
        handoffStep = 'loading';
        if (hf.route === 'inchat' || hf.route === 'api') handoffRoute = hf.route;
        handoffError = '';
      } else if (hf.status === 'ready' && typeof hf.text === 'string' && hf.text.trim()) {
        handoffDraft = hf.text;
        if (hf.route === 'inchat' || hf.route === 'api') handoffRoute = hf.route;
        lastHandoffGeneratedAt = Number(hf.generatedAt) || Date.now();
        handoffError = '';
        handoffStep = 'preview';
      } else if (hf.status === 'error') {
        handoffError = String(hf.error || '交接单生成失败，请重试');
        handoffStep = 'choose';
      } else if (hf.status === 'idle') {
        handoffStep = 'closed';
        handoffError = '';
      }
    }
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
    if (toastTimer) clearTimeout(toastTimer);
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
