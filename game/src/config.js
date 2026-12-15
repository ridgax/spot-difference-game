// Twinlight Atelier — layout, palette and tuning shared by every module.
export const VIEW = { width: 1280, height: 800 };
export const PANEL = { size: 560, top: 118, leftX: 36, rightX: 684 };
export const PALETTE = {
  ink: '#241a33', paper: '#f7ecd7', gold: '#e8b64c', goldSoft: '#f3d38a',
  plum: '#2a1e40', plumDeep: '#171221', teal: '#2e8f86', coral: '#e96a5a',
  cream: '#fff6e3', muted: '#b9a8cf', good: '#57c785', bad: '#e96a5a',
};
export const FONT = {
  display: '"Georgia", "Palatino Linotype", serif',
  ui: '"Trebuchet MS", "Segoe UI", sans-serif',
};
export const RULES = {
  wrongPenaltySeconds: 6,
  hintScoreCost: 40,
  hintRingRadius: 74,
  findBaseScore: 100,
  comboStepScore: 25,
  timeBonusPerSecond: 2,
  hintsPerLevel: 3,
};
export function panelX(side) { return side === 0 ? PANEL.leftX : PANEL.rightX; }
export function clamp(value, low, high) { return Math.max(low, Math.min(high, value)); }
export function lerp(a, b, t) { return a + (b - a) * t; }
