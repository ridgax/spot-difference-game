// Deterministic screenshot staging behind ?shot=cover|title|harbor|complete.
// Each scene drives the real game into that state — real finds, a real hint ring — then
// freezes the clock so the frame is identical on every load.
import { SCREEN } from './game.js';

function findFirst(game, count) {
  for (const diff of game.level.diffs.slice(0, count)) {
    game.found.add(diff.id);
    game.score += 100;
  }
  game.combo = count;
  game.bestCombo = count;
}

export function stageShot(game, name) {
  if (name === 'title') {
    game.screen = SCREEN.TITLE;
    game.unlocked = 3;
    game.stars = [3, 2, 0, 0, 0, 0];
    game.elapsed = 4;
    game.frozen = true;
    return;
  }
  if (name === 'harbor') {
    game.startLevel(1);
    findFirst(game, 3);
    game.hintsLeft = 2;
    game.hintTarget = game.level.diffs[5];
    game.elapsed = 38;
    game.hintUntil = game.elapsed + 2;
    game.timeLeft = 104;
    game.say('The atelier light gathers somewhere…', 99);
    game.frozen = true;
    return;
  }
  if (name === 'complete') {
    game.startLevel(0);
    findFirst(game, game.level.diffs.length);
    game.mistakes = 0;
    game.hintsLeft = 3;
    game.timeLeft = 74;
    game.elapsed = 76;
    game.earnedStars = 3;
    game.timeBonus = 148;
    game.score += 148;
    game.stars[0] = 3;
    game.unlocked = 2;
    game.screen = SCREEN.COMPLETE;
    game.frozen = true;
    return;
  }
  // Cover: mid-hunt in the conservatory, four found, three still hiding, lens on.
  game.startLevel(0);
  findFirst(game, 4);
  game.elapsed = 52;
  game.timeLeft = 98;
  game.magnifier = true;
  game.mouse = { x: 684 + 448, y: 118 + 470, side: 1, px: 448, py: 470 };
  game.effects = [{ kind: 'burst', x: game.level.diffs[3].x, y: game.level.diffs[3].y, born: 51.72 }];
  game.floaters = [{ text: '+175', x: game.level.diffs[3].x, y: game.level.diffs[3].y - 34, born: 51.72, color: '#ffe9a3' }];
  game.say(game.level.diffs[3].label, 99);
  game.frozen = true;
}
