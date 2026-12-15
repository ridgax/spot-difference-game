// Rendering: the atelier frame, HUD counter, markers, hint ring, magnifier and screens.
// All layout constants for clickable buttons live here so input handling shares them.
import { FONT, PALETTE, PANEL, RULES, VIEW, clamp, panelX } from './config.js';
import { LEVELS } from './scenes-data.js';
import { SCREEN } from './game.js';
import { renderPanel } from './paint-scenes.js';
import { isMuted } from './audio.js';

let titlePanels = null;

export function buttonsFor(game) {
  if (game.screen === SCREEN.PLAY || game.screen === SCREEN.FAILED) {
    return [
      { id: 'hint', label: `Hint (${game.hintsLeft})`, x: 36, y: 712, w: 132, h: 52, enabled: game.screen === SCREEN.PLAY && game.hintsLeft > 0 },
      { id: 'zoom', label: game.magnifier ? 'Lens: on' : 'Lens: off', x: 180, y: 712, w: 132, h: 52, enabled: true },
      { id: 'restart', label: 'Restart', x: 824, y: 712, w: 132, h: 52, enabled: true },
      { id: 'levels', label: 'Paintings', x: 968, y: 712, w: 132, h: 52, enabled: true },
      { id: 'sound', label: isMuted() ? 'Sound: off' : 'Sound: on', x: 1112, y: 712, w: 132, h: 52, enabled: true },
    ];
  }
  if (game.screen === SCREEN.TITLE) {
    return [{ id: 'play', label: 'Begin the hunt', x: 500, y: 452, w: 280, h: 62, enabled: true, primary: true }];
  }
  if (game.screen === SCREEN.COMPLETE) {
    return [
      { id: 'next', label: 'Next painting', x: 452, y: 548, w: 220, h: 58, enabled: true, primary: true },
      { id: 'restart', label: 'Replay', x: 688, y: 548, w: 140, h: 58, enabled: true },
      { id: 'levels', label: 'Paintings', x: 452, y: 622, w: 376, h: 50, enabled: true },
    ];
  }
  if (game.screen === SCREEN.CAMPAIGN) {
    return [
      { id: 'levels', label: 'All paintings', x: 452, y: 548, w: 220, h: 58, enabled: true, primary: true },
      { id: 'restart', label: 'Replay fair', x: 688, y: 548, w: 140, h: 58, enabled: true },
    ];
  }
  return [];
}

export function levelCards() {
  return LEVELS.map((level, i) => ({ index: i, x: 36 + i * 206, y: 548, w: 190, h: 216 }));
}

function rounded(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function text(ctx, value, x, y, font, color, align = 'left') {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
}

function backdrop(ctx, elapsed) {
  const grad = ctx.createLinearGradient(0, 0, 0, VIEW.height);
  grad.addColorStop(0, '#2a1e40');
  grad.addColorStop(0.6, '#1d1531');
  grad.addColorStop(1, '#140f22');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  for (let i = 0; i < 70; i += 1) {
    const x = (i * 173) % VIEW.width;
    const y = (i * 97) % VIEW.height;
    const twinkle = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(elapsed * 1.4 + i * 1.7));
    ctx.beginPath();
    ctx.arc(x, y, i % 7 === 0 ? 2 : 1.1, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(243,211,138,${twinkle})`;
    ctx.fill();
  }
}

function drawButton(ctx, button, mouse) {
  const hover = button.enabled && mouse.x >= button.x && mouse.x <= button.x + button.w
    && mouse.y >= button.y && mouse.y <= button.y + button.h;
  rounded(ctx, button.x, button.y, button.w, button.h, 14);
  ctx.fillStyle = !button.enabled ? 'rgba(90,76,120,0.45)'
    : button.primary ? (hover ? '#f3c95e' : PALETTE.gold)
      : hover ? 'rgba(243,211,138,0.30)' : 'rgba(58,44,88,0.92)';
  ctx.fill();
  ctx.strokeStyle = button.primary ? '#ffe9a3' : 'rgba(243,211,138,0.65)';
  ctx.lineWidth = 2;
  ctx.stroke();
  text(ctx, button.label, button.x + button.w / 2, button.y + button.h / 2 + 1,
    `700 ${button.primary ? 24 : 20}px ${FONT.ui}`,
    !button.enabled ? '#8d7fae' : button.primary ? '#33200a' : PALETTE.cream, 'center');
}

function drawMarker(ctx, x, y, radius, elapsed, color = PALETTE.gold) {
  const pulse = 1 + 0.05 * Math.sin(elapsed * 4);
  ctx.beginPath();
  ctx.arc(x, y, radius * pulse, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(36,26,51,0.75)';
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, radius * pulse, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y - radius * pulse, 7, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y - radius * pulse, 3, 0, Math.PI * 2);
  ctx.fillStyle = '#fff6e3';
  ctx.fill();
}

function drawPanels(ctx, game) {
  for (let side = 0; side < 2; side += 1) {
    const x = panelX(side);
    const y = PANEL.top;
    rounded(ctx, x - 8, y - 8, PANEL.size + 16, PANEL.size + 16, 18);
    ctx.fillStyle = '#3a2c58';
    ctx.fill();
    ctx.strokeStyle = 'rgba(243,211,138,0.8)';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.save();
    rounded(ctx, x, y, PANEL.size, PANEL.size, 12);
    ctx.clip();
    if (game.panels[side]) ctx.drawImage(game.panels[side], x, y);
    // Found markers ring the same spot in both pictures.
    for (const diff of game.level.diffs) {
      if (game.found.has(diff.id)) drawMarker(ctx, x + diff.x, y + diff.y, Math.min(34, diff.r - 2), game.elapsed);
      else if (game.screen === SCREEN.FAILED) {
        ctx.beginPath();
        ctx.arc(x + diff.x, y + diff.y, Math.min(34, diff.r - 2), 0, Math.PI * 2);
        ctx.setLineDash([7, 6]);
        ctx.strokeStyle = '#ff9a8a';
        ctx.lineWidth = 3.4;
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
    if (game.hintTarget && game.elapsed < game.hintUntil && game.screen === SCREEN.PLAY) {
      const remain = game.hintUntil - game.elapsed;
      const radius = RULES.hintRingRadius * (0.92 + 0.08 * Math.sin(game.elapsed * 7));
      ctx.beginPath();
      ctx.arc(x + game.hintTarget.x, y + game.hintTarget.y, radius, 0, Math.PI * 2);
      ctx.setLineDash([12, 9]);
      ctx.strokeStyle = `rgba(122,232,216,${clamp(remain, 0, 1)})`;
      ctx.lineWidth = 4.5;
      ctx.stroke();
      ctx.setLineDash([]);
    }
    for (const effect of game.effects) {
      const age = game.elapsed - effect.born;
      if (effect.kind === 'burst') {
        for (let i = 0; i < 12; i += 1) {
          const angle = (i / 12) * Math.PI * 2;
          const dist = 16 + age * 74;
          ctx.beginPath();
          ctx.arc(x + effect.x + Math.cos(angle) * dist, y + effect.y + Math.sin(angle) * dist,
            Math.max(0.5, 4.4 - age * 4), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,233,163,${1 - age})`;
          ctx.fill();
        }
      } else if (effect.kind === 'wrong' && effect.side === side) {
        const r = 15;
        ctx.strokeStyle = `rgba(233,106,90,${1 - age})`;
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x + effect.x - r, y + effect.y - r);
        ctx.lineTo(x + effect.x + r, y + effect.y + r);
        ctx.moveTo(x + effect.x + r, y + effect.y - r);
        ctx.lineTo(x + effect.x - r, y + effect.y + r);
        ctx.stroke();
      }
    }
    for (const floater of game.floaters) {
      const age = game.elapsed - floater.born;
      text(ctx, floater.text, x + floater.x, y + floater.y - age * 42,
        `800 26px ${FONT.ui}`, floater.color, 'center');
    }
    ctx.restore();
    text(ctx, side === 0 ? 'ORIGINAL' : 'TWIN', x + 16, y + 22, `700 15px ${FONT.ui}`,
      'rgba(255,246,227,0.92)', 'left');
  }
  // Centre divider medallion.
  ctx.beginPath();
  ctx.arc(640, PANEL.top + PANEL.size / 2, 27, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.plum;
  ctx.fill();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 3;
  ctx.stroke();
  text(ctx, '≠', 640, PANEL.top + PANEL.size / 2 + 1, `700 30px ${FONT.display}`, PALETTE.goldSoft, 'center');
}

function drawHud(ctx, game) {
  text(ctx, 'Twinlight Atelier', 36, 38, `700 34px ${FONT.display}`, PALETTE.cream);
  text(ctx, `${game.levelIndex + 1} · ${game.level.name}`, 38, 74,
    `600 19px ${FONT.ui}`, PALETTE.muted);
  // The counter: one pip per difference plus how many remain, readable at a glance.
  const total = game.level.diffs.length;
  const found = game.found.size;
  rounded(ctx, 452, 18, 376, 72, 20);
  ctx.fillStyle = 'rgba(23,18,33,0.78)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(243,211,138,0.75)';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  const pipGap = 30;
  const pipStart = 640 - ((total - 1) * pipGap) / 2;
  for (let i = 0; i < total; i += 1) {
    ctx.beginPath();
    ctx.arc(pipStart + i * pipGap, 42, 10, 0, Math.PI * 2);
    ctx.fillStyle = i < found ? PALETTE.gold : 'rgba(185,168,207,0.35)';
    ctx.fill();
    ctx.strokeStyle = i < found ? '#ffe9a3' : 'rgba(185,168,207,0.7)';
    ctx.lineWidth = 2;
    ctx.stroke();
    if (i < found) text(ctx, '✓', pipStart + i * pipGap, 43, `800 13px ${FONT.ui}`, '#33200a', 'center');
  }
  const remain = game.remaining();
  text(ctx, remain === 0 ? 'Every difference found!' : `${found} found · ${remain} remain`,
    640, 72, `800 21px ${FONT.ui}`, remain <= 2 && remain > 0 ? '#ffd968' : PALETTE.cream, 'center');
  const seconds = Math.max(0, Math.ceil(game.timeLeft));
  const clock = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  text(ctx, clock, 1244, 38, `800 36px ${FONT.ui}`, seconds <= 20 ? '#ff9a8a' : PALETTE.cream, 'right');
  text(ctx, `Score ${game.score}${game.combo > 1 ? ` · combo ×${game.combo}` : ''}`, 1244, 74,
    `700 19px ${FONT.ui}`, PALETTE.goldSoft, 'right');
  // Fading-light timer bar.
  const fraction = clamp(game.timeLeft / game.level.seconds, 0, 1);
  rounded(ctx, 36, 100, 1208, 9, 5);
  ctx.fillStyle = 'rgba(185,168,207,0.25)';
  ctx.fill();
  if (fraction > 0) {
    rounded(ctx, 36, 100, Math.max(9, 1208 * fraction), 9, 5);
    ctx.fillStyle = seconds <= 20 ? PALETTE.coral : PALETTE.gold;
    ctx.fill();
  }
}

function drawFooter(ctx, game) {
  for (const button of buttonsFor(game)) drawButton(ctx, button, game.mouse);
  const showing = game.elapsed < game.messageUntil && game.message;
  text(ctx, showing ? game.message : 'Click either picture where they differ',
    568, 728, `600 20px ${FONT.ui}`, showing ? PALETTE.cream : PALETTE.muted, 'center');
  text(ctx, 'H hint · Z lens · Tab + arrows + Enter mark · M sound',
    568, 756, `500 15px ${FONT.ui}`, 'rgba(185,168,207,0.8)', 'center');
}

function drawMagnifier(ctx, game) {
  if (!game.magnifier || game.screen !== SCREEN.PLAY || game.mouse.side < 0) return;
  const { side, px, py, x, y } = game.mouse;
  const radius = 88;
  const zoom = 2;
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.clip();
  ctx.drawImage(game.panels[side],
    px - radius / zoom, py - radius / zoom, (radius * 2) / zoom, (radius * 2) / zoom,
    x - radius, y - radius, radius * 2, radius * 2);
  ctx.restore();
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 14, y); ctx.lineTo(x + 14, y);
  ctx.moveTo(x, y - 14); ctx.lineTo(x, y + 14);
  ctx.strokeStyle = 'rgba(255,246,227,0.85)';
  ctx.lineWidth = 2;
  ctx.stroke();
  text(ctx, '2×', x + radius - 22, y + radius - 18, `800 19px ${FONT.ui}`, PALETTE.goldSoft, 'center');
}

function drawCrosshair(ctx, game) {
  if (!game.crosshair.visible || game.screen !== SCREEN.PLAY) return;
  const x = panelX(game.crosshair.side) + game.crosshair.x;
  const y = PANEL.top + game.crosshair.y;
  ctx.beginPath();
  ctx.arc(x, y, 24, 0, Math.PI * 2);
  ctx.strokeStyle = '#7ae8d8';
  ctx.lineWidth = 3.4;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 34, y); ctx.lineTo(x - 12, y);
  ctx.moveTo(x + 12, y); ctx.lineTo(x + 34, y);
  ctx.moveTo(x, y - 34); ctx.lineTo(x, y - 12);
  ctx.moveTo(x, y + 12); ctx.lineTo(x, y + 34);
  ctx.stroke();
}

function drawTitle(ctx, game) {
  if (!titlePanels) titlePanels = [renderPanel(LEVELS[0], false), renderPanel(LEVELS[0], true)];
  text(ctx, 'Twinlight Atelier', 640, 74, `700 68px ${FONT.display}`, PALETTE.cream, 'center');
  text(ctx, 'Six paintings, each with a twin. Find every difference before the light fades.',
    640, 122, `600 22px ${FONT.ui}`, PALETTE.muted, 'center');
  for (let side = 0; side < 2; side += 1) {
    const x = side === 0 ? 330 : 662;
    rounded(ctx, x - 6, 146, 300, 300, 16);
    ctx.fillStyle = '#3a2c58';
    ctx.fill();
    ctx.strokeStyle = 'rgba(243,211,138,0.8)';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.save();
    rounded(ctx, x, 152, 288, 288, 12);
    ctx.clip();
    ctx.drawImage(titlePanels[side], x, 152, 288, 288);
    ctx.restore();
  }
  drawMarker(ctx, 330 + 118 * (288 / 560), 152 + 452 * (288 / 560), 20, game.elapsed);
  drawMarker(ctx, 662 + 118 * (288 / 560), 152 + 452 * (288 / 560), 20, game.elapsed);
  text(ctx, '≠', 640, 296, `700 44px ${FONT.display}`, PALETTE.goldSoft, 'center');
  text(ctx, 'Click either picture · wrong clicks dim the light by 6s · hints ring the neighbourhood',
    640, 530, `600 17px ${FONT.ui}`, PALETTE.muted, 'center');
  for (const button of buttonsFor(game)) drawButton(ctx, button, game.mouse);
  for (const card of levelCards()) {
    const level = LEVELS[card.index];
    const locked = card.index >= game.unlocked;
    rounded(ctx, card.x, card.y, card.w, card.h, 16);
    ctx.fillStyle = 'rgba(42,30,64,0.95)';
    ctx.fill();
    ctx.strokeStyle = locked ? 'rgba(185,168,207,0.35)' : level.accent;
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.save();
    rounded(ctx, card.x + 10, card.y + 10, card.w - 20, 104, 10);
    ctx.clip();
    ctx.drawImage(game.thumbnail(card.index), card.x + 10, card.y - 28, card.w - 20, card.w - 20);
    if (locked) { ctx.fillStyle = 'rgba(20,15,34,0.72)'; ctx.fillRect(card.x, card.y, card.w, card.h); }
    ctx.restore();
    text(ctx, `${card.index + 1}. ${level.name}`, card.x + card.w / 2, card.y + 136,
      `700 16px ${FONT.ui}`, locked ? PALETTE.muted : PALETTE.cream, 'center');
    text(ctx, locked ? 'Locked' : `${level.diffs.length} differences · ${Math.floor(level.seconds / 60)}:${String(level.seconds % 60).padStart(2, '0')}`,
      card.x + card.w / 2, card.y + 162, `600 14px ${FONT.ui}`, PALETTE.muted, 'center');
    const stars = game.stars[card.index];
    text(ctx, locked ? '🔒' : `${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}`,
      card.x + card.w / 2, card.y + 192, `700 22px ${FONT.ui}`, PALETTE.gold, 'center');
  }
}

function drawOverlay(ctx, game) {
  ctx.fillStyle = 'rgba(16,11,28,0.66)';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  rounded(ctx, 392, 188, 496, 500, 24);
  ctx.fillStyle = '#2a1e40';
  ctx.fill();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 3;
  ctx.stroke();
  if (game.screen === SCREEN.FAILED) {
    text(ctx, 'The light faded', 640, 252, `700 46px ${FONT.display}`, PALETTE.cream, 'center');
    text(ctx, `${game.remaining()} difference${game.remaining() === 1 ? '' : 's'} still hide in ${game.level.name}.`,
      640, 304, `600 21px ${FONT.ui}`, PALETTE.muted, 'center');
    text(ctx, 'The dashed rings show where they were.', 640, 340, `600 19px ${FONT.ui}`, PALETTE.muted, 'center');
    text(ctx, `Found ${game.found.size} of ${game.level.diffs.length} · Score ${game.score}`,
      640, 408, `800 24px ${FONT.ui}`, PALETTE.goldSoft, 'center');
    const retry = { id: 'restart', label: 'Try again', x: 500, y: 470, w: 280, h: 62, enabled: true, primary: true };
    const levels = { id: 'levels', label: 'Paintings', x: 500, y: 552, w: 280, h: 54, enabled: true };
    drawButton(ctx, retry, game.mouse);
    drawButton(ctx, levels, game.mouse);
    game.overlayButtons = [retry, levels];
    return;
  }
  const campaign = game.screen === SCREEN.CAMPAIGN;
  text(ctx, campaign ? 'The whole atelier, solved!' : `${game.level.name} complete`,
    640, 246, `700 35px ${FONT.display}`, PALETTE.cream, 'center');
  const stars = game.earnedStars || 0;
  for (let i = 0; i < 3; i += 1) {
    text(ctx, i < stars ? '★' : '☆', 640 + (i - 1) * 76, 322, `700 64px ${FONT.ui}`,
      i < stars ? PALETTE.gold : 'rgba(185,168,207,0.4)', 'center');
  }
  const lines = [
    `Differences found   ${game.found.size} / ${game.level.diffs.length}`,
    `Mistakes   ${game.mistakes}      Hints used   ${RULES.hintsPerLevel - game.hintsLeft}`,
    `Best combo   ×${game.bestCombo}      Time bonus   +${game.timeBonus || 0}`,
    `Painting score   ${game.score}`,
  ];
  lines.forEach((lineValue, i) => {
    text(ctx, lineValue, 640, 392 + i * 38, `700 22px ${FONT.ui}`,
      i === lines.length - 1 ? PALETTE.goldSoft : PALETTE.cream, 'center');
  });
  if (campaign) {
    text(ctx, `Campaign score ${game.campaignScore} · ${game.stars.reduce((a, b) => a + b, 0)} of 18 stars`,
      640, 392 + lines.length * 38, `800 22px ${FONT.ui}`, PALETTE.goldSoft, 'center');
  }
  for (const button of buttonsFor(game)) drawButton(ctx, button, game.mouse);
  game.overlayButtons = buttonsFor(game);
}

export function draw(ctx, game) {
  backdrop(ctx, game.elapsed);
  if (game.screen === SCREEN.TITLE) {
    drawTitle(ctx, game);
    return;
  }
  drawHud(ctx, game);
  drawPanels(ctx, game);
  drawFooter(ctx, game);
  drawCrosshair(ctx, game);
  drawMagnifier(ctx, game);
  if (game.screen === SCREEN.COMPLETE || game.screen === SCREEN.FAILED || game.screen === SCREEN.CAMPAIGN) {
    drawOverlay(ctx, game);
  }
}
