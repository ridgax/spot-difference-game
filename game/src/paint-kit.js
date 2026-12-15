// Procedural painting kit: deterministic scatter plus the small shapes every scene is built from.
// Each scene painter resets the same seed for both panels, so texture lands identically and only
// the deliberate differences change.

export function makeRng(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function ellipse(ctx, x, y, rx, ry, fill, rotation = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function rect(ctx, x, y, w, h, fill) {
  if (fill) ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function line(ctx, x1, y1, x2, y2, stroke, width = 2) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.stroke();
}

export function poly(ctx, points, fill) {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function skyGradient(ctx, stops, height = 560) {
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  for (const [at, color] of stops) grad.addColorStop(at, color);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 560, height);
}

export function cloud(ctx, x, y, scale, fill) {
  ellipse(ctx, x, y, 42 * scale, 17 * scale, fill);
  ellipse(ctx, x - 30 * scale, y + 5 * scale, 28 * scale, 13 * scale, fill);
  ellipse(ctx, x + 32 * scale, y + 5 * scale, 30 * scale, 14 * scale, fill);
  ellipse(ctx, x + 2 * scale, y - 12 * scale, 26 * scale, 15 * scale, fill);
}

export function bird(ctx, x, y, scale, stroke) {
  ctx.beginPath();
  ctx.arc(x - 9 * scale, y, 9 * scale, Math.PI * 1.15, Math.PI * 1.95);
  ctx.arc(x + 9 * scale, y, 9 * scale, Math.PI * 1.05, Math.PI * 1.85);
  ctx.strokeStyle = stroke; ctx.lineWidth = 2.4 * scale; ctx.lineCap = 'round'; ctx.stroke();
}

export function star(ctx, x, y, r, fill) {
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const radius = i % 2 === 0 ? r : r * 0.45;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}

export function sparkle(ctx, x, y, r, fill) {
  poly(ctx, [[x, y - r], [x + r * 0.22, y - r * 0.22], [x + r, y], [x + r * 0.22, y + r * 0.22],
    [x, y + r], [x - r * 0.22, y + r * 0.22], [x - r, y], [x - r * 0.22, y - r * 0.22]], fill);
}

export function tree(ctx, x, y, scale, leaf, leafDark, trunk = '#6b4632') {
  rect(ctx, x - 6 * scale, y - 52 * scale, 12 * scale, 54 * scale, trunk);
  circle(ctx, x, y - 92 * scale, 42 * scale, leafDark);
  circle(ctx, x - 34 * scale, y - 66 * scale, 30 * scale, leaf);
  circle(ctx, x + 34 * scale, y - 66 * scale, 30 * scale, leaf);
  circle(ctx, x, y - 112 * scale, 32 * scale, leaf);
  circle(ctx, x - 14 * scale, y - 96 * scale, 9 * scale, 'rgba(255,255,255,0.18)');
}

export function pine(ctx, x, y, scale, leaf, leafDark) {
  rect(ctx, x - 5 * scale, y - 26 * scale, 10 * scale, 28 * scale, '#5a3d2c');
  for (let i = 0; i < 3; i += 1) {
    const w = (52 - i * 12) * scale;
    const top = y - (58 + i * 34) * scale;
    poly(ctx, [[x - w / 2, top + 44 * scale], [x + w / 2, top + 44 * scale], [x, top]], i % 2 ? leaf : leafDark);
  }
}

export function flower(ctx, x, y, petal, center = '#f6c453', scale = 1) {
  for (let i = 0; i < 5; i += 1) {
    const angle = (i / 5) * Math.PI * 2;
    circle(ctx, x + Math.cos(angle) * 5 * scale, y + Math.sin(angle) * 5 * scale, 4.4 * scale, petal);
  }
  circle(ctx, x, y, 3.2 * scale, center);
}

export function lampPost(ctx, x, y, scale, glow, post = '#33304a') {
  rect(ctx, x - 3 * scale, y - 88 * scale, 6 * scale, 88 * scale, post);
  rect(ctx, x - 14 * scale, y - 4 * scale, 28 * scale, 6 * scale, post);
  circle(ctx, x, y - 98 * scale, 17 * scale, 'rgba(255,214,120,0.28)');
  circle(ctx, x, y - 98 * scale, 10 * scale, glow);
  poly(ctx, [[x - 13 * scale, y - 106 * scale], [x + 13 * scale, y - 106 * scale], [x, y - 122 * scale]], post);
}

export function windowPane(ctx, x, y, w, h, glass, frame) {
  rect(ctx, x - 3, y - 3, w + 6, h + 6, frame);
  rect(ctx, x, y, w, h, glass);
  line(ctx, x + w / 2, y, x + w / 2, y + h, frame, 3);
  line(ctx, x, y + h / 2, x + w, y + h / 2, frame, 3);
  poly(ctx, [[x + 4, y + h - 6], [x + w * 0.45, y + 4], [x + w * 0.62, y + 4], [x + 18, y + h - 6]], 'rgba(255,255,255,0.20)');
}

export function cat(ctx, x, y, scale, fur, stripe) {
  ellipse(ctx, x, y, 24 * scale, 14 * scale, fur);
  circle(ctx, x + 22 * scale, y - 12 * scale, 12 * scale, fur);
  poly(ctx, [[x + 13 * scale, y - 20 * scale], [x + 17 * scale, y - 32 * scale], [x + 22 * scale, y - 21 * scale]], fur);
  poly(ctx, [[x + 24 * scale, y - 22 * scale], [x + 30 * scale, y - 32 * scale], [x + 33 * scale, y - 19 * scale]], fur);
  ctx.beginPath();
  ctx.arc(x - 26 * scale, y - 12 * scale, 15 * scale, Math.PI * 0.4, Math.PI * 1.45);
  ctx.strokeStyle = fur; ctx.lineWidth = 7 * scale; ctx.lineCap = 'round'; ctx.stroke();
  line(ctx, x - 6 * scale, y - 13 * scale, x - 4 * scale, y - 2 * scale, stripe, 3.4 * scale);
  line(ctx, x + 4 * scale, y - 14 * scale, x + 6 * scale, y - 3 * scale, stripe, 3.4 * scale);
  circle(ctx, x + 26 * scale, y - 13 * scale, 1.8 * scale, '#241a33');
  circle(ctx, x + 33 * scale, y - 9 * scale, 1.6 * scale, '#e96a5a');
}

export function butterfly(ctx, x, y, scale, wing) {
  ellipse(ctx, x - 10 * scale, y - 6 * scale, 11 * scale, 7 * scale, wing, -0.6);
  ellipse(ctx, x + 10 * scale, y - 6 * scale, 11 * scale, 7 * scale, wing, 0.6);
  ellipse(ctx, x - 8 * scale, y + 6 * scale, 8 * scale, 5.5 * scale, wing, 0.5);
  ellipse(ctx, x + 8 * scale, y + 6 * scale, 8 * scale, 5.5 * scale, wing, -0.5);
  ellipse(ctx, x, y, 2.6 * scale, 9 * scale, '#3a2c4e');
}

export function scatter(ctx, rng, count, area, draw) {
  for (let i = 0; i < count; i += 1) {
    const x = area.x + rng() * area.w;
    const y = area.y + rng() * area.h;
    draw(x, y, rng(), i);
  }
}

export function bricks(ctx, x, y, w, h, base, mortar, rng) {
  rect(ctx, x, y, w, h, base);
  ctx.strokeStyle = mortar; ctx.lineWidth = 1.4;
  const rowH = 15;
  for (let row = 0; row * rowH < h; row += 1) {
    const yy = y + row * rowH;
    line(ctx, x, yy, x + w, yy, mortar, 1.4);
    const offset = row % 2 ? 22 : 0;
    for (let bx = x + offset; bx < x + w; bx += 44) line(ctx, bx, yy, bx, Math.min(yy + rowH, y + h), mortar, 1.4);
  }
  scatter(ctx, rng, Math.floor(w * h / 2600), { x, y, w, h }, (sx, sy, r) => {
    rect(ctx, sx, sy, 10 + r * 16, 4, 'rgba(255,255,255,0.07)');
  });
}

export function cobbles(ctx, x, y, w, h, base, stone, rng) {
  rect(ctx, x, y, w, h, base);
  const rows = Math.floor(h / 26);
  for (let row = 0; row < rows; row += 1) {
    const yy = y + 14 + row * 26;
    const offset = row % 2 ? 30 : 0;
    for (let cx = x + 26 + offset; cx < x + w; cx += 60) {
      ellipse(ctx, cx + (rng() - 0.5) * 8, yy, 26, 11, stone);
      ellipse(ctx, cx - 6, yy - 3, 12, 4, 'rgba(255,255,255,0.10)');
    }
  }
}

export function grain(ctx, rng, count, alpha = 0.05) {
  scatter(ctx, rng, count, { x: 0, y: 0, w: 560, h: 560 }, (x, y, r) => {
    circle(ctx, x, y, 0.8 + r * 1.6, r > 0.5 ? `rgba(255,250,235,${alpha})` : `rgba(30,20,50,${alpha})`);
  });
}

export function vignette(ctx) {
  const grad = ctx.createRadialGradient(280, 270, 240, 280, 280, 430);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, 'rgba(24,14,40,0.22)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 560, 560);
}
