// Scene dispatcher: renders one 560x560 picture of a level to an offscreen canvas.
// The left picture is painted with no differences active; the right with every difference
// active. Both runs reset the same seed, so scatter texture is identical panel to panel.
import { PANEL } from './config.js';
import { makeRng } from './paint-kit.js';
import { paintBakery, paintConservatory, paintHarbor } from './paint-scenes-a.js';
import { paintBookshop, paintFair, paintObservatory } from './paint-scenes-b.js';

const PAINTERS = {
  conservatory: paintConservatory,
  harbor: paintHarbor,
  bakery: paintBakery,
  observatory: paintObservatory,
  bookshop: paintBookshop,
  fair: paintFair,
};

export function renderPanel(level, altered) {
  const canvas = document.createElement('canvas');
  canvas.width = PANEL.size;
  canvas.height = PANEL.size;
  const ctx = canvas.getContext('2d');
  const active = altered ? new Set(level.diffs.map((diff) => diff.id)) : new Set();
  PAINTERS[level.id](ctx, active, makeRng(level.seed));
  return canvas;
}

export function renderThumbnail(level) {
  return renderPanel(level, false);
}
