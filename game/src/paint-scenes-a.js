// Painters for the first three paintings: conservatory, harbor and bakery.
// `alt` is the set of difference ids active in the right-hand picture; empty for the left.
import {
  bird, bricks, butterfly, cat, circle, cloud, ellipse, flower, grain, lampPost, line, poly,
  rect, roundRect, scatter, skyGradient, sparkle, star, tree, vignette, windowPane,
} from './paint-kit.js';

export function paintConservatory(ctx, alt, rng) {
  skyGradient(ctx, [[0, '#8fd0e8'], [0.55, '#cdeeda'], [1, '#f7ecd7']]);
  circle(ctx, 478, 74, 34, '#ffd968');
  circle(ctx, 478, 74, 46, 'rgba(255,217,104,0.30)');
  cloud(ctx, 110, 66, 1, 'rgba(255,255,255,0.92)');
  cloud(ctx, 330, 48, 0.8, 'rgba(255,255,255,0.85)');
  cloud(ctx, 470, 138, 0.7, 'rgba(255,255,255,0.75)');
  bird(ctx, 96, 118, 1, '#3d5a73');
  bird(ctx, 196, 82, 0.85, '#3d5a73');
  if (alt.has('extra-bird')) bird(ctx, 150, 92, 1.05, '#2c4a63');
  // Distant hills and lawn.
  ellipse(ctx, 60, 372, 260, 92, '#9ed08a');
  ellipse(ctx, 520, 380, 280, 100, '#8ac476');
  rect(ctx, 0, 392, 560, 168, '#79b765');
  scatter(ctx, rng, 130, { x: 0, y: 400, w: 560, h: 150 }, (x, y, r) => {
    line(ctx, x, y, x + (r - 0.5) * 6, y - 7 - r * 6, r > 0.5 ? '#8fca7c' : '#67a856', 1.6);
  });
  tree(ctx, 58, 398, 1.05, '#4e9a5f', '#3c7f4c');
  tree(ctx, 506, 402, 1.15, '#57a86a', '#418552');
  tree(ctx, 452, 386, 0.8, '#6cb877', '#4e9a5f');
  // The glasshouse: arched roof, ribs and panes.
  poly(ctx, [[150, 392], [150, 252], [280, 158], [410, 252], [410, 392]], 'rgba(190,232,238,0.82)');
  poly(ctx, [[150, 252], [280, 158], [410, 252], [386, 252], [280, 180], [174, 252]], '#3f7d6b');
  rect(ctx, 142, 384, 276, 12, '#3f7d6b');
  for (let i = 0; i <= 4; i += 1) {
    const x = 174 + i * 53;
    line(ctx, x, 392, x, 252 - Math.abs(i - 2) * -18, '#3f7d6b', 5);
  }
  line(ctx, 150, 318, 410, 318, '#3f7d6b', 5);
  line(ctx, 196, 214, 364, 214, '#3f7d6b', 4);
  circle(ctx, 280, 150, 12, '#e8b64c');
  line(ctx, 280, 162, 280, 182, '#3f7d6b', 5);
  // Plants silhouetted inside the glass.
  scatter(ctx, rng, 26, { x: 168, y: 300, w: 224, h: 78 }, (x, y, r) => {
    ellipse(ctx, x, y, 9 + r * 12, 16 + r * 18, r > 0.5 ? 'rgba(46,125,84,0.55)' : 'rgba(84,168,106,0.55)');
  });
  if (alt.has('pane-lit')) {
    rect(ctx, 214, 220, 48, 94, 'rgba(255,196,84,0.85)');
    sparkle(ctx, 238, 244, 13, '#fff3c4');
  }
  roundRect(ctx, 254, 318, 52, 74, 22, '#2f6b58');
  circle(ctx, 296, 358, 4, '#e8b64c');
  // Path, fountain and flower beds.
  poly(ctx, [[252, 560], [272, 430], [292, 430], [322, 560]], '#e8d5ae');
  scatter(ctx, rng, 18, { x: 258, y: 440, w: 52, h: 112 }, (x, y, r) => ellipse(ctx, x, y, 7 + r * 7, 4, '#d9c08d'));
  ellipse(ctx, 280, 432, 62, 17, '#b9cdd6');
  ellipse(ctx, 280, 426, 56, 14, '#8fd0e8');
  rect(ctx, 272, 392, 16, 34, '#9fb6c4');
  ellipse(ctx, 280, 392, 24, 8, '#b9cdd6');
  if (!alt.has('fountain-arc')) {
    ctx.beginPath(); ctx.arc(280, 392, 34, Math.PI * 1.08, Math.PI * 1.92);
    ctx.strokeStyle = 'rgba(140,210,240,0.9)'; ctx.lineWidth = 4; ctx.stroke();
    ctx.beginPath(); ctx.arc(280, 392, 20, Math.PI * 1.05, Math.PI * 1.95);
    ctx.strokeStyle = 'rgba(190,235,250,0.9)'; ctx.lineWidth = 3; ctx.stroke();
    scatter(ctx, rng, 12, { x: 238, y: 356, w: 84, h: 34 }, (x, y) => circle(ctx, x, y, 2, 'rgba(220,245,255,0.9)'));
  }
  const rose = alt.has('rose-color') ? '#f2c14e' : '#e2546a';
  ellipse(ctx, 118, 470, 88, 34, '#4e9a5f');
  scatter(ctx, rng, 34, { x: 44, y: 442, w: 150, h: 52 }, (x, y, r) => flower(ctx, x, y, r > 0.35 ? rose : '#f7f0f5', '#f6c453', 1.05));
  ellipse(ctx, 448, 468, 82, 32, '#4e9a5f');
  scatter(ctx, rng, 30, { x: 380, y: 440, w: 138, h: 50 }, (x, y, r) => flower(ctx, x, y, ['#9a7ee8', '#f2a7c3', '#ffffff'][Math.floor(r * 3)], '#f6c453', 1));
  // Fence, watering can, cat and butterfly.
  for (let x = 12; x < 548; x += 34) {
    if (x > 220 && x < 340) continue;
    poly(ctx, [[x, 402], [x + 7, 390], [x + 14, 402], [x + 14, 430], [x, 430]], '#f3e6c8');
  }
  line(ctx, 8, 410, 552, 410, '#e0cda2', 5);
  const can = alt.has('can-color') ? '#57a86a' : '#4a86c8';
  roundRect(ctx, 58, 488, 48, 34, 7, can);
  poly(ctx, [[106, 496], [132, 482], [136, 492], [108, 508]], can);
  ctx.beginPath(); ctx.arc(82, 488, 17, Math.PI, Math.PI * 2);
  ctx.strokeStyle = can; ctx.lineWidth = 6; ctx.stroke();
  circle(ctx, 134, 486, 6, can);
  cat(ctx, 448, 492, 1, alt.has('cat-fur') ? '#8a8f9e' : '#e8913f', alt.has('cat-fur') ? '#5d6270' : '#c46a24');
  if (!alt.has('butterfly')) butterfly(ctx, 430, 208, 1.15, '#9a7ee8');
  butterfly(ctx, 128, 300, 0.9, '#f2a7c3');
  grain(ctx, rng, 260);
  vignette(ctx);
}

export function paintHarbor(ctx, alt, rng) {
  skyGradient(ctx, [[0, '#3b3a6e'], [0.42, '#b65c7a'], [0.62, '#f2a65a'], [0.72, '#f7c873']]);
  if (!alt.has('bright-star')) { star(ctx, 84, 66, 9, '#fff3c4'); sparkle(ctx, 84, 66, 17, 'rgba(255,243,196,0.7)'); }
  scatter(ctx, rng, 46, { x: 0, y: 8, w: 560, h: 190 }, (x, y, r) => circle(ctx, x, y, 0.8 + r * 1.5, `rgba(255,244,214,${0.35 + r * 0.55})`));
  circle(ctx, 280, 356, 44, '#ffd968');
  cloud(ctx, 120, 150, 1.05, 'rgba(120,74,110,0.75)');
  cloud(ctx, 420, 108, 0.9, 'rgba(150,84,110,0.7)');
  cloud(ctx, 262, 206, 0.8, 'rgba(240,150,110,0.65)');
  bird(ctx, 150, 128, 1, '#33284e');
  bird(ctx, 196, 104, 0.85, '#33284e');
  if (alt.has('gull-extra')) bird(ctx, 112, 108, 1.1, '#241a3e');
  // Sea with a sun path.
  rect(ctx, 0, 362, 560, 198, '#2e5f7a');
  const seaGrad = ctx.createLinearGradient(0, 362, 0, 560);
  seaGrad.addColorStop(0, 'rgba(242,166,90,0.55)');
  seaGrad.addColorStop(0.35, 'rgba(242,166,90,0.10)');
  seaGrad.addColorStop(1, 'rgba(10,30,60,0.35)');
  ctx.fillStyle = seaGrad; ctx.fillRect(0, 362, 560, 198);
  scatter(ctx, rng, 90, { x: 0, y: 372, w: 560, h: 178 }, (x, y, r) => {
    const nearSun = Math.abs(x - 280) < 70;
    line(ctx, x, y, x + 12 + r * 26, y, nearSun ? 'rgba(255,205,120,0.75)' : 'rgba(190,225,245,0.4)', 2.4);
  });
  // Headland, lighthouse and beam.
  poly(ctx, [[392, 372], [560, 372], [560, 300], [486, 316], [430, 344]], '#4a3a5e');
  poly(ctx, [[452, 330], [466, 330], [462, 216], [456, 216]], '#f3e6c8');
  poly(ctx, [[454, 292], [464, 292], [463, 262], [455, 262]], '#e2546a');
  poly(ctx, [[455, 240], [463, 240], [462, 222], [456, 222]], '#e2546a');
  rect(ctx, 448, 198, 22, 20, '#33284e');
  circle(ctx, 459, 208, 7, '#ffe9a3');
  poly(ctx, [[444, 198], [474, 198], [459, 180]], '#33284e');
  if (alt.has('lighthouse-beam')) {
    poly(ctx, [[452, 208], [300, 148], [300, 196]], 'rgba(255,233,163,0.38)');
    poly(ctx, [[452, 208], [330, 168], [330, 192]], 'rgba(255,243,196,0.45)');
  }
  // Harbor houses on the quay.
  rect(ctx, 0, 470, 560, 90, '#5e4a63');
  scatter(ctx, rng, 40, { x: 0, y: 478, w: 560, h: 74 }, (x, y, r) => ellipse(ctx, x, y, 14 + r * 14, 5, 'rgba(255,255,255,0.08)'));
  const houses = [[330, '#7a4a5e'], [392, '#5e5a8a'], [452, '#8a5a4a']];
  for (const [hx, color] of houses) {
    rect(ctx, hx, 392, 54, 82, color);
    poly(ctx, [[hx - 5, 394], [hx + 59, 394], [hx + 27, 366]], '#33284e');
  }
  windowPane(ctx, 342, 408, 16, 20, '#ffd968', '#33284e');
  windowPane(ctx, 464, 408, 16, 20, '#ffd968', '#33284e');
  windowPane(ctx, 384, 322 + 86, 16, 20, alt.has('window-lit') ? '#2c3550' : '#ffd968', '#33284e');
  // Fishing boat with striped sail.
  line(ctx, 196, 386, 196, 196, '#4a3226', 6);
  poly(ctx, [[202, 206], [202, 366], [272, 366]], '#f7ecd7');
  if (!alt.has('sail-stripe')) poly(ctx, [[202, 262], [202, 300], [238, 300], [224, 262]], '#e2546a');
  poly(ctx, [[190, 220], [190, 366], [140, 366]], '#e8d5ae');
  poly(ctx, [[118, 372], [286, 372], [258, 412], [146, 412]], '#8a4a3a');
  rect(ctx, 118, 366, 168, 10, '#6e382c');
  scatter(ctx, rng, 8, { x: 140, y: 382, w: 120, h: 20 }, (x, y) => circle(ctx, x, y, 4, '#f2c14e'));
  const flag = alt.has('flag-color') ? '#2e8f86' : '#e2546a';
  poly(ctx, [[196, 196], [196, 178], [228, 187]], flag);
  line(ctx, 196, 196, 140, 366, 'rgba(40,30,60,0.6)', 1.6);
  line(ctx, 196, 196, 272, 366, 'rgba(40,30,60,0.6)', 1.6);
  ellipse(ctx, 202, 424, 86, 9, 'rgba(20,40,70,0.35)');
  // Second small boat, buoy, crates and lamps.
  poly(ctx, [[300, 430], [372, 430], [356, 452], [314, 452]], '#3f6b8a');
  line(ctx, 336, 430, 336, 384, '#4a3226', 4);
  poly(ctx, [[340, 390], [340, 426], [366, 426]], '#f3e6c8');
  const buoy = alt.has('buoy-color') ? '#2e8f86' : '#e2546a';
  poly(ctx, [[318, 462], [342, 462], [336, 434], [324, 434]], buoy);
  rect(ctx, 320, 446, 20, 6, '#f7ecd7');
  circle(ctx, 330, 430, 5, '#ffd968');
  ellipse(ctx, 330, 466, 26, 6, 'rgba(20,40,70,0.4)');
  roundRect(ctx, 58, 452, 80, 44, 5, '#a9744a');
  line(ctx, 58, 466, 138, 466, '#7d5433', 4);
  line(ctx, 58, 482, 138, 482, '#7d5433', 4);
  if (!alt.has('crate-fish')) {
    for (const fx of [78, 102, 122]) {
      ellipse(ctx, fx, 452, 15, 6, '#b9d6e2', -0.25);
      poly(ctx, [[fx - 14, 452], [fx - 24, 444], [fx - 24, 460]], '#8fb8cc');
      circle(ctx, fx + 9, 450, 2, '#241a33');
    }
  }
  roundRect(ctx, 150, 470, 58, 34, 5, '#8a5f3a');
  lampPost(ctx, 238, 512, 0.9, '#ffd968');
  lampPost(ctx, 522, 512, 0.9, '#ffd968');
  grain(ctx, rng, 240);
  vignette(ctx);
}

export function paintBakery(ctx, alt, rng) {
  skyGradient(ctx, [[0, '#f2d8b8'], [0.5, '#f7e3c2'], [1, '#efd3ac']]);
  bricks(ctx, 0, 0, 560, 560, '#d99a76', 'rgba(140,84,58,0.35)', rng);
  // Shopfront frame and big window.
  rect(ctx, 36, 150, 488, 330, '#5e3d2c');
  rect(ctx, 52, 166, 456, 298, '#fdeed3');
  const glassGrad = ctx.createLinearGradient(0, 166, 0, 464);
  glassGrad.addColorStop(0, 'rgba(255,240,210,0.9)');
  glassGrad.addColorStop(1, 'rgba(242,190,130,0.55)');
  ctx.fillStyle = glassGrad; ctx.fillRect(52, 166, 456, 298);
  line(ctx, 280, 166, 280, 464, '#5e3d2c', 10);
  line(ctx, 52, 316, 508, 316, '#5e3d2c', 8);
  // Awning with scalloped edge; one stripe is a difference.
  for (let i = 0; i < 8; i += 1) {
    const x = 24 + i * 64;
    const stripe = i === 3 && alt.has('awning-stripe') ? '#2e8f86' : (i % 2 ? '#f7ecd7' : '#c8544a');
    poly(ctx, [[x, 128], [x + 64, 128], [x + 58, 186], [x + 6, 186]], stripe);
    ellipse(ctx, x + 32, 188, 27, 11, stripe);
  }
  rect(ctx, 24, 116, 512, 16, '#5e3d2c');
  // Clock above the awning.
  circle(ctx, 280, 108, 40, '#5e3d2c');
  circle(ctx, 280, 108, 33, '#fff6e3');
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, 280 + Math.cos(a) * 27, 108 + Math.sin(a) * 27, i % 3 ? 1.8 : 3, '#5e3d2c');
  }
  const hourAngle = alt.has('clock-time') ? -Math.PI / 3 : -Math.PI / 2 + 0.5;
  line(ctx, 280, 108, 280 + Math.cos(hourAngle) * 17, 108 + Math.sin(hourAngle) * 17, '#33284e', 5);
  line(ctx, 280, 108, 280 + 22, 108 - 12, '#33284e', 3.4);
  circle(ctx, 280, 108, 4, '#c8544a');
  // Pretzel sign.
  line(ctx, 466, 40, 466, 74, '#5e3d2c', 5);
  circle(ctx, 466, 104, 30, '#7a4a2c');
  circle(ctx, 466, 104, 24, '#b9743f');
  ctx.beginPath(); ctx.arc(466, 104, 15, 0, Math.PI * 2);
  ctx.strokeStyle = '#8a5427'; ctx.lineWidth = 7; ctx.stroke();
  line(ctx, 454, 92, 478, 118, '#8a5427', 7);
  line(ctx, 478, 92, 454, 118, '#8a5427', 7);
  if (!alt.has('pretzel-sign')) {
    scatter(ctx, rng, 14, { x: 446, y: 84, w: 40, h: 40 }, (x, y) => circle(ctx, x, y, 1.9, '#fff6e3'));
  }
  // Shelves of bread inside.
  for (const shelfY of [300, 420]) {
    rect(ctx, 62, shelfY + 34, 436, 10, '#8a5f3a');
  }
  const loaf = (x, y, s, crust) => {
    ellipse(ctx, x, y, 30 * s, 17 * s, crust);
    for (let i = -1; i <= 1; i += 1) line(ctx, x + i * 14 * s - 5, y - 12 * s, x + i * 14 * s + 4, y - 4 * s, 'rgba(255,240,210,0.8)', 3);
  };
  loaf(120, 420, 1, '#c98a4a'); loaf(196, 424, 0.85, '#b9743f'); loaf(452, 422, 0.95, '#d99a58');
  loaf(330, 300, 0.8, '#c98a4a'); loaf(452, 300, 0.75, '#b9743f');
  // Layer cake with cherries.
  ellipse(ctx, 150, 372, 58, 12, '#d9c8e8');
  rect(ctx, 104, 330, 92, 40, '#f2a7c3');
  rect(ctx, 112, 302, 76, 30, '#fff0f5');
  for (let x = 112; x <= 188; x += 12) circle(ctx, x, 332, 6, '#fff0f5');
  const cherry = alt.has('cake-cherries') ? '#4a6ac8' : '#c82e4a';
  for (const cx of [124, 150, 176]) {
    circle(ctx, cx, 326, 8, cherry);
    circle(ctx, cx - 3, 323, 2.4, 'rgba(255,255,255,0.75)');
    line(ctx, cx, 320, cx + 5, 308, '#3c7f4c', 2.4);
  }
  // Candy jar.
  roundRect(ctx, 66, 222, 52, 66, 12, 'rgba(220,240,248,0.75)');
  const candy = alt.has('jar-color') ? '#57b8a2' : '#e96a9a';
  scatter(ctx, rng, 22, { x: 72, y: 238, w: 40, h: 42 }, (x, y, r) => circle(ctx, x, y, 6, r > 0.5 ? candy : '#f2c14e'));
  rect(ctx, 62, 210, 60, 14, '#c8544a');
  // Croissant basket.
  poly(ctx, [[352, 386], [452, 386], [438, 430], [366, 430]], '#a9744a');
  for (let x = 362; x < 448; x += 16) line(ctx, x, 388, x - 4, 428, '#7d5433', 3.4);
  const croissant = (x, y, s) => {
    ellipse(ctx, x, y, 24 * s, 12 * s, '#d99a58', -0.3);
    ellipse(ctx, x - 16 * s, y + 5 * s, 12 * s, 8 * s, '#c98a4a', 0.7);
    ellipse(ctx, x + 16 * s, y - 5 * s, 12 * s, 8 * s, '#e8b06a', -0.9);
    line(ctx, x - 8 * s, y - 9 * s, x - 4 * s, y + 7 * s, '#a9743a', 3);
    line(ctx, x + 6 * s, y - 10 * s, x + 9 * s, y + 6 * s, '#a9743a', 3);
  };
  croissant(378, 382, 0.95);
  if (!alt.has('croissant')) croissant(416, 368, 1.05);
  croissant(402, 396, 0.85);
  // Cat asleep in the window corner.
  if (!alt.has('cat-window')) cat(ctx, 458, 272, 0.95, '#5d6270', '#3e4250');
  ellipse(ctx, 458, 292, 44, 10, '#c8544a');
  // Cocoa cup on the sill, steam optional.
  rect(ctx, 36, 480, 488, 16, '#5e3d2c');
  roundRect(ctx, 304, 448, 52, 36, 8, '#2e8f86');
  ctx.beginPath(); ctx.arc(362, 466, 13, -Math.PI / 2, Math.PI / 2);
  ctx.strokeStyle = '#2e8f86'; ctx.lineWidth = 7; ctx.stroke();
  ellipse(ctx, 330, 450, 24, 6, '#6b4632');
  if (!alt.has('cup-steam')) {
    for (const sx of [318, 334, 348]) {
      ctx.beginPath();
      ctx.moveTo(sx, 438);
      ctx.bezierCurveTo(sx - 7, 424, sx + 7, 414, sx, 400);
      ctx.strokeStyle = 'rgba(255,250,240,0.85)'; ctx.lineWidth = 3.4; ctx.lineCap = 'round'; ctx.stroke();
    }
  }
  // Hanging plants and pavement.
  for (const px of [84, 476]) {
    line(ctx, px, 166, px, 196, '#5e3d2c', 3);
    poly(ctx, [[px - 18, 196], [px + 18, 196], [px + 12, 222], [px - 12, 222]], '#c8544a');
    scatter(ctx, rng, 12, { x: px - 24, y: 176, w: 48, h: 26 }, (x, y, r) => ellipse(ctx, x, y, 8, 5, r > 0.5 ? '#4e9a5f' : '#6cb877', r * 3));
  }
  rect(ctx, 0, 496, 560, 64, '#9a8a7d');
  scatter(ctx, rng, 30, { x: 0, y: 504, w: 560, h: 48 }, (x, y, r) => ellipse(ctx, x, y, 16 + r * 18, 5, 'rgba(255,255,255,0.12)'));
  grain(ctx, rng, 220);
  vignette(ctx);
}
