// Game state and rules: levels, timer, scoring, hints, combos and win/lose flow.
// Rendering lives in render.js; this module never draws.
import { RULES } from './config.js';
import { LEVELS } from './scenes-data.js';
import { renderPanel } from './paint-scenes.js';
import { playClick, playFanfare, playFind, playHint, playTick, playWrong } from './audio.js';

export const SCREEN = { TITLE: 'title', PLAY: 'play', COMPLETE: 'complete', FAILED: 'failed', CAMPAIGN: 'campaign' };

export class Game {
  constructor() {
    this.screen = SCREEN.TITLE;
    this.levelIndex = 0;
    this.level = LEVELS[0];
    this.panels = [null, null];
    this.thumbnails = LEVELS.map(() => null);
    this.found = new Set();
    this.mistakes = 0;
    this.hintsLeft = RULES.hintsPerLevel;
    this.hintTarget = null;
    this.hintUntil = 0;
    this.timeLeft = this.level.seconds;
    this.elapsed = 0;
    this.score = 0;
    this.campaignScore = 0;
    this.combo = 0;
    this.bestCombo = 0;
    this.stars = LEVELS.map(() => 0);
    this.unlocked = 1;
    this.effects = [];
    this.floaters = [];
    this.crosshair = { side: 0, x: 280, y: 280, visible: false };
    this.magnifier = false;
    this.mouse = { x: -100, y: -100, side: -1, px: 0, py: 0 };
    this.lastTickSecond = -1;
    this.frozen = false;
    this.message = '';
    this.messageUntil = 0;
    this.loadProgress();
  }

  loadProgress() {
    try {
      const raw = window.localStorage.getItem('twinlight-atelier');
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (Array.isArray(saved.stars)) this.stars = LEVELS.map((_, i) => saved.stars[i] || 0);
      this.unlocked = Math.max(1, Math.min(LEVELS.length, saved.unlocked || 1));
      this.campaignScore = saved.campaignScore || 0;
    } catch { /* private mode: progress simply does not persist */ }
  }

  saveProgress() {
    try {
      window.localStorage.setItem('twinlight-atelier', JSON.stringify({
        stars: this.stars, unlocked: this.unlocked, campaignScore: this.campaignScore,
      }));
    } catch { /* ignore */ }
  }

  thumbnail(index) {
    if (!this.thumbnails[index]) this.thumbnails[index] = renderPanel(LEVELS[index], false);
    return this.thumbnails[index];
  }

  startLevel(index) {
    this.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
    this.level = LEVELS[this.levelIndex];
    this.panels = [renderPanel(this.level, false), renderPanel(this.level, true)];
    this.found = new Set();
    this.mistakes = 0;
    this.hintsLeft = RULES.hintsPerLevel;
    this.hintTarget = null;
    this.timeLeft = this.level.seconds;
    this.elapsed = 0;
    this.score = 0;
    this.combo = 0;
    this.bestCombo = 0;
    this.effects = [];
    this.floaters = [];
    this.crosshair = { side: 0, x: 280, y: 280, visible: false };
    this.lastTickSecond = -1;
    this.screen = SCREEN.PLAY;
    this.say(`${this.level.name} — find ${this.level.diffs.length} differences`, 2.6);
  }

  remaining() { return this.level.diffs.length - this.found.size; }

  say(text, seconds = 2) {
    this.message = text;
    this.messageUntil = this.elapsed + seconds;
  }

  // A click (or keyboard mark) at panel-local coordinates on either picture.
  markAt(side, x, y) {
    if (this.screen !== SCREEN.PLAY) return;
    const hit = this.level.diffs.find((diff) => !this.found.has(diff.id)
      && Math.hypot(diff.x - x, diff.y - y) <= diff.r);
    if (hit) {
      this.found.add(hit.id);
      this.combo += 1;
      this.bestCombo = Math.max(this.bestCombo, this.combo);
      const gained = RULES.findBaseScore + (this.combo - 1) * RULES.comboStepScore;
      this.score += gained;
      if (this.hintTarget && this.hintTarget.id === hit.id) this.hintTarget = null;
      this.effects.push({ kind: 'burst', x: hit.x, y: hit.y, born: this.elapsed });
      this.floaters.push({ text: `+${gained}`, x: hit.x, y: hit.y - 34, born: this.elapsed, color: '#ffe9a3' });
      this.say(hit.label, 2.2);
      playFind(this.combo);
      if (this.remaining() === 0) this.completeLevel();
    } else {
      this.mistakes += 1;
      this.combo = 0;
      this.timeLeft = Math.max(0, this.timeLeft - RULES.wrongPenaltySeconds);
      this.effects.push({ kind: 'wrong', side, x, y, born: this.elapsed });
      this.floaters.push({ text: `-${RULES.wrongPenaltySeconds}s`, x, y: y - 26, born: this.elapsed, color: '#ff9a8a' });
      this.say('Nothing different there — the light dims', 1.6);
      playWrong();
      if (this.timeLeft <= 0) this.failLevel();
    }
  }

  useHint() {
    if (this.screen !== SCREEN.PLAY || this.hintsLeft <= 0) return;
    const unfound = this.level.diffs.filter((diff) => !this.found.has(diff.id));
    if (!unfound.length) return;
    this.hintsLeft -= 1;
    this.score = Math.max(0, this.score - RULES.hintScoreCost);
    this.hintTarget = unfound[Math.floor(Math.random() * unfound.length)];
    this.hintUntil = this.elapsed + 2.4;
    this.say('The atelier light gathers somewhere…', 2);
    playHint();
  }

  completeLevel() {
    const timeBonus = Math.round(this.timeLeft) * RULES.timeBonusPerSecond;
    this.score += timeBonus;
    this.timeBonus = timeBonus;
    const flawless = this.mistakes === 0 && this.hintsLeft === RULES.hintsPerLevel;
    const tidy = this.mistakes <= 2 && this.hintsLeft >= 1;
    this.earnedStars = flawless ? 3 : tidy ? 2 : 1;
    this.stars[this.levelIndex] = Math.max(this.stars[this.levelIndex], this.earnedStars);
    this.unlocked = Math.max(this.unlocked, Math.min(LEVELS.length, this.levelIndex + 2));
    this.campaignScore += this.score;
    this.saveProgress();
    this.screen = this.levelIndex === LEVELS.length - 1 ? SCREEN.CAMPAIGN : SCREEN.COMPLETE;
    playFanfare();
  }

  failLevel() {
    this.screen = SCREEN.FAILED;
    playWrong();
  }

  nextLevel() {
    playClick();
    if (this.levelIndex + 1 < LEVELS.length) this.startLevel(this.levelIndex + 1);
    else this.screen = SCREEN.TITLE;
  }

  update(dt) {
    if (this.frozen) return;
    this.elapsed += dt;
    this.effects = this.effects.filter((effect) => this.elapsed - effect.born < 0.9);
    this.floaters = this.floaters.filter((floater) => this.elapsed - floater.born < 1.3);
    if (this.screen !== SCREEN.PLAY) return;
    this.timeLeft -= dt;
    const whole = Math.ceil(this.timeLeft);
    if (whole <= 10 && whole > 0 && whole !== this.lastTickSecond) {
      this.lastTickSecond = whole;
      playTick();
    }
    if (this.timeLeft <= 0) {
      this.timeLeft = 0;
      this.failLevel();
    }
  }
}
