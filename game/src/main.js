// Boot, canvas scaling, mouse/keyboard input and the animation loop.
import { PANEL, VIEW, clamp, panelX } from './config.js';
import { Game, SCREEN } from './game.js';
import { buttonsFor, draw, levelCards } from './render.js';
import { stageShot } from './shots.js';
import { playClick, toggleMute, unlockAudio } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');
const game = new Game();

const params = new URLSearchParams(window.location.search);
if (params.has('shot')) stageShot(game, params.get('shot'));

function resize() {
  const scale = Math.min(window.innerWidth / VIEW.width, window.innerHeight / VIEW.height);
  canvas.width = Math.round(VIEW.width * scale * (window.devicePixelRatio || 1));
  canvas.height = Math.round(VIEW.height * scale * (window.devicePixelRatio || 1));
}
window.addEventListener('resize', resize);
resize();

function toView(event) {
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min(rect.width / VIEW.width, rect.height / VIEW.height);
  const offsetX = (rect.width - VIEW.width * scale) / 2;
  const offsetY = (rect.height - VIEW.height * scale) / 2;
  return {
    x: (event.clientX - rect.left - offsetX) / scale,
    y: (event.clientY - rect.top - offsetY) / scale,
  };
}

function panelAt(point) {
  for (let side = 0; side < 2; side += 1) {
    const px = point.x - panelX(side);
    const py = point.y - PANEL.top;
    if (px >= 0 && px < PANEL.size && py >= 0 && py < PANEL.size) return { side, px, py };
  }
  return null;
}

function pressButton(id) {
  unlockAudio();
  if (id === 'hint') game.useHint();
  else if (id === 'zoom') { game.magnifier = !game.magnifier; playClick(); }
  else if (id === 'restart') { playClick(); game.startLevel(game.levelIndex); }
  else if (id === 'levels') { playClick(); game.screen = SCREEN.TITLE; }
  else if (id === 'sound') { toggleMute(); playClick(); }
  else if (id === 'play') {
    playClick();
    const firstOpen = game.stars.findIndex((stars, i) => stars === 0 && i < game.unlocked);
    game.startLevel(firstOpen === -1 ? 0 : firstOpen);
  } else if (id === 'next') game.nextLevel();
}

canvas.addEventListener('pointermove', (event) => {
  const point = toView(event);
  const panel = panelAt(point);
  game.mouse = {
    x: point.x, y: point.y,
    side: panel ? panel.side : -1,
    px: panel ? panel.px : 0,
    py: panel ? panel.py : 0,
  };
});

canvas.addEventListener('pointerdown', (event) => {
  unlockAudio();
  const point = toView(event);
  const buttons = (game.screen === SCREEN.COMPLETE || game.screen === SCREEN.FAILED || game.screen === SCREEN.CAMPAIGN)
    ? (game.overlayButtons || buttonsFor(game))
    : buttonsFor(game);
  const button = buttons.find((candidate) => candidate.enabled
    && point.x >= candidate.x && point.x <= candidate.x + candidate.w
    && point.y >= candidate.y && point.y <= candidate.y + candidate.h);
  if (button) { pressButton(button.id); return; }
  if (game.screen === SCREEN.TITLE) {
    const card = levelCards().find((candidate) => point.x >= candidate.x && point.x <= candidate.x + candidate.w
      && point.y >= candidate.y && point.y <= candidate.y + candidate.h);
    if (card && card.index < game.unlocked) { playClick(); game.startLevel(card.index); }
    return;
  }
  if (game.screen !== SCREEN.PLAY) return;
  const panel = panelAt(point);
  if (panel) {
    game.crosshair.visible = false;
    game.markAt(panel.side, panel.px, panel.py);
    status.textContent = `${game.found.size} found, ${game.remaining()} remain`;
  }
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  unlockAudio();
  if (key === 'm') { toggleMute(); return; }
  if (game.screen === SCREEN.TITLE) {
    const digit = Number.parseInt(key, 10);
    if (digit >= 1 && digit <= 6 && digit <= game.unlocked) game.startLevel(digit - 1);
    if (key === 'enter' || key === ' ') pressButton('play');
    return;
  }
  if (game.screen !== SCREEN.PLAY) {
    if (key === 'enter' || key === ' ') {
      if (game.screen === SCREEN.COMPLETE) game.nextLevel();
      else if (game.screen === SCREEN.FAILED) game.startLevel(game.levelIndex);
      else game.screen = SCREEN.TITLE;
    }
    if (key === 'escape') game.screen = SCREEN.TITLE;
    return;
  }
  const step = event.shiftKey ? 6 : 22;
  if (key === 'h') game.useHint();
  else if (key === 'z') game.magnifier = !game.magnifier;
  else if (key === 'r') game.startLevel(game.levelIndex);
  else if (key === 'escape') game.screen = SCREEN.TITLE;
  else if (key === 'tab') {
    event.preventDefault();
    game.crosshair.side = 1 - game.crosshair.side;
    game.crosshair.visible = true;
  } else if (key.startsWith('arrow') || ['w', 'a', 's', 'd'].includes(key)) {
    event.preventDefault();
    game.crosshair.visible = true;
    if (key === 'arrowleft' || key === 'a') game.crosshair.x -= step;
    if (key === 'arrowright' || key === 'd') game.crosshair.x += step;
    if (key === 'arrowup' || key === 'w') game.crosshair.y -= step;
    if (key === 'arrowdown' || key === 's') game.crosshair.y += step;
    game.crosshair.x = clamp(game.crosshair.x, 0, PANEL.size);
    game.crosshair.y = clamp(game.crosshair.y, 0, PANEL.size);
  } else if (key === 'enter' || key === ' ') {
    event.preventDefault();
    game.crosshair.visible = true;
    game.markAt(game.crosshair.side, game.crosshair.x, game.crosshair.y);
  }
});

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  game.update(dt);
  const scaleX = canvas.width / VIEW.width;
  const scaleY = canvas.height / VIEW.height;
  ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);
  draw(ctx, game);
  window.requestAnimationFrame(frame);
}
window.requestAnimationFrame(frame);
