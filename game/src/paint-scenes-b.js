// Painters for the last three paintings: observatory, rainy bookshop and clockwork fair.
// `alt` is the set of difference ids active in the right-hand picture; empty for the left.
import {
  bricks, circle, cobbles, ellipse, grain, lampPost, line, pine, poly, rect, roundRect,
  scatter, skyGradient, sparkle, star, vignette, windowPane,
} from './paint-kit.js';

export function paintObservatory(ctx, alt, rng) {
  skyGradient(ctx, [[0, '#141b3d'], [0.55, '#27356b'], [0.8, '#4a5a94']]);
  scatter(ctx, rng, 150, { x: 0, y: 0, w: 560, h: 330 }, (x, y, r) => {
    circle(ctx, x, y, 0.7 + r * 1.7, `rgba(255,248,225,${0.35 + r * 0.6})`);
    if (r > 0.93) sparkle(ctx, x, y, 6, 'rgba(255,248,225,0.8)');
  });
  circle(ctx, 76, 78, 26, '#f7ecd7');
  circle(ctx, 90, 70, 22, '#1c2450');
  if (!alt.has('comet')) {
    circle(ctx, 196, 58, 7, '#dff2ff');
    poly(ctx, [[192, 52], [128, 30], [150, 66], [190, 66]], 'rgba(150,210,250,0.55)');
    poly(ctx, [[194, 54], [146, 44], [158, 68], [192, 64]], 'rgba(220,245,255,0.6)');
  }
  // Ringed planet.
  circle(ctx, 452, 98, 24, '#e8b06a');
  ellipse(ctx, 444, 90, 12, 6, 'rgba(255,240,210,0.55)', -0.4);
  if (!alt.has('planet-ring')) {
    ctx.beginPath(); ctx.ellipse(452, 98, 44, 13, -0.32, 0, Math.PI * 2);
    ctx.strokeStyle = '#f3d38a'; ctx.lineWidth = 6; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(452, 98, 54, 16, -0.32, Math.PI * 0.05, Math.PI * 0.95);
    ctx.strokeStyle = 'rgba(243,211,138,0.55)'; ctx.lineWidth = 3; ctx.stroke();
  }
  // Constellation: a little fox of stars; one star is a difference.
  const fox = [[168, 168], [196, 138], [228, 150], [252, 122], [238, 176]];
  for (let i = 0; i < fox.length - 1; i += 1) {
    line(ctx, fox[i][0], fox[i][1], fox[i + 1][0], fox[i + 1][1], 'rgba(190,220,255,0.5)', 1.6);
  }
  fox.forEach(([x, y], i) => {
    if (i === 2 && alt.has('constellation')) return;
    star(ctx, x, y, i === 2 ? 8 : 6, '#fff3c4');
  });
  // Snowy ridge and pines.
  poly(ctx, [[0, 420], [120, 330], [250, 392], [380, 322], [560, 410], [560, 560], [0, 560]], '#dfe9f5');
  poly(ctx, [[0, 470], [180, 408], [360, 458], [560, 420], [560, 560], [0, 560]], '#eef4fb');
  scatter(ctx, rng, 60, { x: 0, y: 430, w: 560, h: 120 }, (x, y, r) => sparkle(ctx, x, y, 3 + r * 3, 'rgba(255,255,255,0.85)'));
  pine(ctx, 54, 452, 1.25, '#2c5a52', '#21463f');
  pine(ctx, 116, 470, 0.95, '#35705f', '#2c5a52');
  pine(ctx, 508, 458, 1.2, '#2c5a52', '#21463f');
  pine(ctx, 452, 440, 0.85, '#35705f', '#2c5a52');
  // Owl on the left pine.
  if (!alt.has('owl')) {
    ellipse(ctx, 94, 330, 15, 19, '#8a6a4a');
    circle(ctx, 88, 322, 6.5, '#f7ecd7');
    circle(ctx, 100, 322, 6.5, '#f7ecd7');
    circle(ctx, 88, 322, 2.6, '#241a33');
    circle(ctx, 100, 322, 2.6, '#241a33');
    poly(ctx, [[91, 328], [97, 328], [94, 333]], '#e8b64c');
    poly(ctx, [[80, 312], [86, 300], [90, 313]], '#8a6a4a');
    poly(ctx, [[98, 313], [102, 300], [108, 312]], '#8a6a4a');
    ellipse(ctx, 94, 342, 8, 10, '#e8d5ae');
  }
  // Observatory tower and dome.
  rect(ctx, 238, 300, 128, 168, '#8a7a9e');
  bricks(ctx, 238, 300, 128, 168, 'rgba(138,122,158,0)', 'rgba(60,48,90,0.35)', rng);
  rect(ctx, 228, 288, 148, 18, '#5e4a78');
  ctx.beginPath(); ctx.arc(302, 292, 76, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = '#c8d4e8'; ctx.fill();
  ctx.beginPath(); ctx.arc(302, 292, 76, Math.PI * 1.08, Math.PI * 1.55);
  ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 7; ctx.stroke();
  if (!alt.has('dome-slit')) {
    poly(ctx, [[290, 292], [290, 222], [314, 222], [314, 292]], '#1c2450');
    line(ctx, 302, 238, 356, 196, '#e8d5ae', 13);
    line(ctx, 302, 238, 356, 196, '#8a6a4a', 7);
    circle(ctx, 360, 193, 9, '#e8b64c');
    if (alt.has('telescope-star')) sparkle(ctx, 386, 268, 15, '#fff3c4');
  } else {
    line(ctx, 302, 216, 302, 292, 'rgba(90,110,150,0.8)', 5);
    if (alt.has('telescope-star')) sparkle(ctx, 386, 268, 15, '#fff3c4');
  }
  windowPane(ctx, 262, 336, 24, 32, '#ffd968', '#4a3a63');
  windowPane(ctx, 322, 336, 24, 32, '#ffd968', '#4a3a63');
  roundRect(ctx, 282, 402, 42, 66, 18, '#4a3a63');
  circle(ctx, 316, 438, 3.6, '#e8b64c');
  if (!alt.has('door-wreath')) {
    ctx.beginPath(); ctx.arc(302, 428, 13, 0, Math.PI * 2);
    ctx.strokeStyle = '#35705f'; ctx.lineWidth = 8; ctx.stroke();
    for (let i = 0; i < 6; i += 1) {
      const a = (i / 6) * Math.PI * 2;
      circle(ctx, 302 + Math.cos(a) * 13, 428 + Math.sin(a) * 13, 3, '#e2546a');
    }
  }
  // Path lanterns and snowman.
  poly(ctx, [[286, 560], [298, 468], [312, 468], [332, 560]], '#cddcf0');
  const lantern = alt.has('lantern-color') ? '#7ae8d8' : '#ffd968';
  rect(ctx, 162, 462, 6, 34, '#4a3a63');
  circle(ctx, 165, 452, 16, 'rgba(255,214,120,0.30)');
  roundRect(ctx, 154, 440, 22, 26, 5, lantern);
  lampPost(ctx, 396, 512, 0.85, '#ffd968', '#4a3a63');
  circle(ctx, 454, 492, 34, '#ffffff');
  circle(ctx, 454, 438, 23, '#ffffff');
  circle(ctx, 446, 432, 2.6, '#241a33');
  circle(ctx, 462, 432, 2.6, '#241a33');
  poly(ctx, [[454, 438], [478, 443], [454, 446]], '#e8873f');
  const scarf = alt.has('snowman-scarf') ? '#2e8f86' : '#e2546a';
  rect(ctx, 432, 452, 44, 11, scarf);
  rect(ctx, 462, 460, 12, 30, scarf);
  circle(ctx, 454, 478, 3.4, '#33284e');
  circle(ctx, 454, 494, 3.4, '#33284e');
  line(ctx, 424, 478, 392, 452, '#6b4632', 5);
  line(ctx, 484, 478, 514, 456, '#6b4632', 5);
  grain(ctx, rng, 200, 0.04);
  vignette(ctx);
}

export function paintBookshop(ctx, alt, rng) {
  skyGradient(ctx, [[0, '#5a6a8a'], [0.6, '#7d8aa8'], [1, '#9aa5ba']]);
  scatter(ctx, rng, 170, { x: 0, y: 0, w: 560, h: 470 }, (x, y, r) => {
    line(ctx, x, y, x - 5, y + 15 + r * 10, 'rgba(220,235,250,0.5)', 1.6);
  });
  // Brick buildings either side of the lane.
  bricks(ctx, 0, 60, 150, 420, '#8a5a52', 'rgba(90,50,44,0.4)', rng);
  bricks(ctx, 410, 40, 150, 440, '#6e5a72', 'rgba(60,44,74,0.4)', rng);
  poly(ctx, [[0, 62], [150, 62], [132, 22], [18, 22]], '#3e3a55');
  poly(ctx, [[410, 42], [560, 42], [542, 4], [428, 4]], '#332f4a');
  windowPane(ctx, 26, 96, 34, 48, '#ffd968', '#3e3a55');
  windowPane(ctx, 88, 96, 34, 48, '#9fc4d8', '#3e3a55');
  windowPane(ctx, 438, 84, 34, 48, '#9fc4d8', '#332f4a');
  windowPane(ctx, 496, 84, 34, 48, '#ffd968', '#332f4a');
  windowPane(ctx, 496, 168, 34, 48, '#ffd968', '#332f4a');
  // The bookshop front between them.
  rect(ctx, 150, 150, 260, 330, '#2e5a5e');
  rect(ctx, 150, 150, 260, 44, '#22474b');
  ctx.fillStyle = '#f3d38a';
  ctx.font = '700 27px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('BOOKS', 280, 182);
  rect(ctx, 168, 210, 224, 168, '#fdeed3');
  const shopGlass = ctx.createLinearGradient(0, 210, 0, 378);
  shopGlass.addColorStop(0, 'rgba(255,238,205,0.95)');
  shopGlass.addColorStop(1, 'rgba(230,180,120,0.6)');
  ctx.fillStyle = shopGlass; ctx.fillRect(168, 210, 224, 168);
  // Bookshelves: rows of spines, one red book is a difference.
  const spineColors = ['#c8544a', '#2e8f86', '#e8b64c', '#7a5aa8', '#4a7ac8', '#e8875a', '#57a86a'];
  for (const shelfY of [238, 292, 346]) {
    rect(ctx, 176, shelfY + 30, 208, 7, '#6b4632');
    let bx = 182;
    let index = 0;
    while (bx < 372) {
      const bw = 11 + rng() * 8;
      const bh = 24 + rng() * 8;
      const isTarget = shelfY === 238 && bx > 318 && bx < 344;
      if (!(isTarget && alt.has('book-spine'))) {
        rect(ctx, bx, shelfY + 30 - bh, bw, bh, isTarget ? '#c82e4a' : spineColors[Math.floor(rng() * spineColors.length)]);
        line(ctx, bx + 2, shelfY + 36 - bh, bx + bw - 2, shelfY + 36 - bh, 'rgba(255,246,227,0.7)', 2);
      }
      bx += bw + 2.5;
      index += 1;
      if (index > 40) break;
    }
  }
  // Poster in the window: sun or moon.
  rect(ctx, 188, 272, 52, 66, '#fff6e3');
  rect(ctx, 188, 272, 52, 66, 'rgba(0,0,0,0)');
  if (alt.has('poster-moon')) {
    circle(ctx, 214, 300, 15, '#3b3a6e');
    circle(ctx, 222, 295, 13, '#fff6e3');
    star(ctx, 198, 322, 5, '#e8b64c');
  } else {
    circle(ctx, 214, 300, 15, '#f2c14e');
    for (let i = 0; i < 8; i += 1) {
      const a = (i / 8) * Math.PI * 2;
      line(ctx, 214 + Math.cos(a) * 19, 300 + Math.sin(a) * 19, 214 + Math.cos(a) * 25, 300 + Math.sin(a) * 25, '#e8873f', 3);
    }
  }
  line(ctx, 196, 330, 232, 330, '#8a7a9e', 3);
  // Window plant on the left building sill (window first, plant in front of the glass).
  windowPane(ctx, 88, 216, 48, 64, '#ffd968', '#3e3a55');
  rect(ctx, 82, 292, 62, 8, '#3e3a55');
  if (!alt.has('window-plant')) {
    poly(ctx, [[98, 262], [128, 262], [122, 292], [104, 292]], '#c8544a');
    scatter(ctx, rng, 16, { x: 88, y: 228, w: 52, h: 36 }, (x, y, r) => ellipse(ctx, x, y, 10, 6, r > 0.5 ? '#4e9a5f' : '#6cb877', r * 3));
    circle(ctx, 104, 240, 4, '#f2a7c3');
    circle(ctx, 124, 248, 4, '#f2a7c3');
  }
  // Hanging sign: moon, or a star when altered.
  line(ctx, 410, 140, 468, 140, '#332f4a', 6);
  line(ctx, 468, 140, 468, 158, '#332f4a', 4);
  circle(ctx, 468, 184, 27, '#22474b');
  circle(ctx, 468, 184, 27, 'rgba(0,0,0,0)');
  ctx.beginPath(); ctx.arc(468, 184, 27, 0, Math.PI * 2);
  ctx.strokeStyle = '#f3d38a'; ctx.lineWidth = 3; ctx.stroke();
  if (alt.has('hanging-sign')) star(ctx, 468, 184, 15, '#f3d38a');
  else { circle(ctx, 464, 184, 13, '#f3d38a'); circle(ctx, 472, 179, 11, '#22474b'); }
  // Lane, puddles and the lamp.
  cobbles(ctx, 0, 478, 560, 82, '#5a5f78', '#767d99', rng);
  ellipse(ctx, 150, 522, 74, 13, 'rgba(170,205,235,0.55)');
  ellipse(ctx, 432, 514, 84, 14, 'rgba(170,205,235,0.55)');
  if (!alt.has('puddle-reflection')) {
    ellipse(ctx, 432, 512, 34, 7, 'rgba(255,217,104,0.75)');
    scatter(ctx, rng, 10, { x: 396, y: 504, w: 72, h: 16 }, (x, y) => line(ctx, x, y, x + 12, y, 'rgba(255,233,163,0.8)', 2.4));
  }
  scatter(ctx, rng, 16, { x: 90, y: 508, w: 420, h: 40 }, (x, y, r) => {
    ctx.beginPath(); ctx.ellipse(x, y, 6 + r * 10, 2.4 + r * 2, 0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(220,240,255,0.65)'; ctx.lineWidth = 1.6; ctx.stroke();
  });
  lampPost(ctx, 58, 356, 1.15, alt.has('lamp-glow') ? '#5a6274' : '#ffd968', '#2c2c44');
  if (!alt.has('lamp-glow')) circle(ctx, 58, 243, 34, 'rgba(255,214,120,0.22)');
  // Reader under an umbrella, little dog beside.
  const umbrella = alt.has('umbrella-color') ? '#c8544a' : '#2e8f86';
  ctx.beginPath(); ctx.arc(150, 362, 62, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = umbrella; ctx.fill();
  for (let i = 0; i <= 4; i += 1) {
    const a = Math.PI + (i / 4) * Math.PI;
    line(ctx, 150, 362, 150 + Math.cos(a) * 62, 362 + Math.sin(a) * 62, 'rgba(0,0,0,0.18)', 3);
    ellipse(ctx, 150 + Math.cos(a) * 52, 362, 13, 6, umbrella);
  }
  line(ctx, 150, 300, 150, 288, '#33284e', 4);
  circle(ctx, 150, 392, 17, '#f2c49b');
  poly(ctx, [[128, 410], [172, 410], [182, 486], [118, 486]], '#7a5aa8');
  rect(ctx, 134, 432, 32, 24, '#fff6e3');
  line(ctx, 150, 432, 150, 456, '#c8b8a8', 3);
  line(ctx, 168, 420, 154, 380, '#6a4a96', 9);
  line(ctx, 150, 362, 150, 404, '#33284e', 5);
  ellipse(ctx, 132, 494, 15, 6, '#33284e');
  ellipse(ctx, 168, 494, 15, 6, '#33284e');
  // Dog with a collar.
  ellipse(ctx, 250, 478, 27, 15, '#d8c8b0');
  circle(ctx, 276, 464, 13, '#d8c8b0');
  ellipse(ctx, 268, 456, 6, 11, '#a98a68', 0.4);
  circle(ctx, 280, 462, 2.2, '#241a33');
  circle(ctx, 288, 468, 2.6, '#33284e');
  rect(ctx, 262, 470, 15, 7, alt.has('dog-collar') ? '#2e8f86' : '#c82e4a');
  line(ctx, 224, 470, 206, 452, '#d8c8b0', 7);
  rect(ctx, 232, 488, 8, 16, '#c8b498');
  rect(ctx, 262, 488, 8, 16, '#c8b498');
  // Rain boots by the door.
  const boot = (x) => {
    poly(ctx, [[x, 446], [x + 18, 446], [x + 18, 486], [x + 30, 486], [x + 30, 498], [x, 498]], '#f2c14e');
    rect(ctx, x, 446, 18, 7, '#e8873f');
  };
  boot(452);
  if (!alt.has('rain-boot')) boot(484);
  roundRect(ctx, 330, 398, 56, 82, 8, '#22474b');
  windowPane(ctx, 342, 410, 32, 36, '#ffd968', '#17363a');
  circle(ctx, 378, 446, 3.6, '#f3d38a');
  grain(ctx, rng, 220, 0.04);
  vignette(ctx);
}

export function paintFair(ctx, alt, rng) {
  skyGradient(ctx, [[0, '#2c2a5e'], [0.55, '#6e4a7e'], [0.82, '#c86a7a']]);
  scatter(ctx, rng, 90, { x: 0, y: 0, w: 560, h: 260 }, (x, y, r) => circle(ctx, x, y, 0.8 + r * 1.5, `rgba(255,244,214,${0.3 + r * 0.6})`));
  circle(ctx, 506, 62, 22, '#f7ecd7');
  circle(ctx, 518, 55, 18, '#37336b');
  if (!alt.has('firework')) {
    for (let i = 0; i < 14; i += 1) {
      const a = (i / 14) * Math.PI * 2;
      line(ctx, 110 + Math.cos(a) * 12, 80 + Math.sin(a) * 12, 110 + Math.cos(a) * 40, 80 + Math.sin(a) * 40, i % 2 ? '#f2a7c3' : '#f3d38a', 3.4);
      circle(ctx, 110 + Math.cos(a) * 44, 80 + Math.sin(a) * 44, 3, '#fff3c4');
    }
    circle(ctx, 110, 80, 6, '#ffffff');
  }
  for (let i = 0; i < 10; i += 1) {
    const a = (i / 10) * Math.PI * 2;
    line(ctx, 392 + Math.cos(a) * 8, 66 + Math.sin(a) * 8, 392 + Math.cos(a) * 26, 66 + Math.sin(a) * 26, '#7ae8d8', 2.6);
  }
  // Ferris wheel.
  const hub = { x: 280, y: 238 };
  const radius = 126;
  ctx.beginPath(); ctx.arc(hub.x, hub.y, radius, 0, Math.PI * 2);
  ctx.strokeStyle = '#f3d38a'; ctx.lineWidth = 6; ctx.stroke();
  ctx.beginPath(); ctx.arc(hub.x, hub.y, radius - 26, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(243,211,138,0.55)'; ctx.lineWidth = 3; ctx.stroke();
  const cabinColors = ['#e2546a', '#2e8f86', '#e8b64c', '#7a5aa8', '#4a86c8', '#e8875a', '#57a86a', '#e96a9a'];
  for (let i = 0; i < 8; i += 1) {
    const a = -Math.PI / 2 + (i / 8) * Math.PI * 2;
    const cx = hub.x + Math.cos(a) * radius;
    const cy = hub.y + Math.sin(a) * radius;
    line(ctx, hub.x, hub.y, cx, cy, 'rgba(247,236,215,0.75)', 3.4);
    const color = i === 0 && alt.has('ferris-cabin') ? '#2e8f86' : cabinColors[i];
    line(ctx, cx, cy, cx, cy + 12, '#f7ecd7', 3.4);
    roundRect(ctx, cx - 21, cy + 12, 42, 32, 9, color);
    rect(ctx, cx - 14, cy + 18, 28, 13, 'rgba(255,246,227,0.9)');
    circle(ctx, cx, cy, 5, '#fff3c4');
  }
  line(ctx, hub.x, hub.y, 196, 452, '#4a3a63', 10);
  line(ctx, hub.x, hub.y, 364, 452, '#4a3a63', 10);
  circle(ctx, hub.x, hub.y, 21, '#33284e');
  if (!alt.has('hub-star')) star(ctx, hub.x, hub.y, 14, '#f3d38a');
  else circle(ctx, hub.x, hub.y, 7, '#7a6a96');
  // Bunting across the fairground; one flag and one bulb are differences.
  const bunting = (y0, sag) => {
    ctx.beginPath(); ctx.moveTo(0, y0);
    ctx.quadraticCurveTo(280, y0 + sag * 2, 560, y0);
    ctx.strokeStyle = 'rgba(247,236,215,0.8)'; ctx.lineWidth = 2.6; ctx.stroke();
    for (let i = 0; i < 11; i += 1) {
      const t = (i + 0.5) / 11;
      const x = t * 560;
      const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + sag * 2) + t * t * y0;
      const isMiddle = i === 5 && y0 === 226;
      const color = isMiddle && alt.has('bunting-flag') ? '#2e8f86' : cabinColors[i % cabinColors.length];
      poly(ctx, [[x - 15, y], [x + 15, y], [x, y + 30]], color);
    }
  };
  bunting(226, 26);
  // String lights lower down.
  ctx.beginPath(); ctx.moveTo(300, 282);
  ctx.quadraticCurveTo(430, 330, 560, 282);
  ctx.strokeStyle = 'rgba(247,236,215,0.7)'; ctx.lineWidth = 2.4; ctx.stroke();
  for (let i = 0; i < 9; i += 1) {
    const t = (i + 0.5) / 9;
    const x = (1 - t) * (1 - t) * 300 + 2 * (1 - t) * t * 430 + t * t * 560;
    const y = (1 - t) * (1 - t) * 282 + 2 * (1 - t) * t * 330 + t * t * 282;
    const out = i === 4 && alt.has('string-bulb');
    line(ctx, x, y, x, y + 9, '#33284e', 2.4);
    circle(ctx, x, y + 16, 7, out ? '#5a6274' : '#ffd968');
    if (!out) circle(ctx, x, y + 16, 13, 'rgba(255,214,120,0.25)');
  }
  // Clock tower.
  rect(ctx, 442, 196, 54, 256, '#5e4a78');
  poly(ctx, [[434, 198], [504, 198], [469, 146]], '#33284e');
  circle(ctx, 469, 168, 27, '#33284e');
  circle(ctx, 469, 168, 21, '#fff6e3');
  const hourA = alt.has('clock-hands') ? Math.PI * 0.75 : -Math.PI / 2 + 0.9;
  line(ctx, 469, 168, 469 + Math.cos(hourA) * 12, 168 + Math.sin(hourA) * 12, '#33284e', 4.4);
  line(ctx, 469, 168, 469 + 15, 168 - 7, '#33284e', 3);
  windowPane(ctx, 458, 248, 22, 30, '#ffd968', '#33284e');
  windowPane(ctx, 458, 316, 22, 30, '#ffd968', '#33284e');
  // Balloon bunch.
  const balloon = (x, y, color) => {
    ellipse(ctx, x, y, 21, 26, color);
    ellipse(ctx, x - 7, y - 9, 6, 10, 'rgba(255,255,255,0.45)', -0.4);
    poly(ctx, [[x - 4, y + 25], [x + 4, y + 25], [x, y + 32]], color);
    ctx.beginPath(); ctx.moveTo(x, y + 32);
    ctx.quadraticCurveTo(x + 8, y + 58, 96, 268);
    ctx.strokeStyle = 'rgba(247,236,215,0.75)'; ctx.lineWidth = 1.8; ctx.stroke();
  };
  balloon(70, 196, '#e2546a');
  balloon(122, 196, '#2e8f86');
  balloon(96, 156, '#e8b64c');
  if (alt.has('balloon-extra')) balloon(96, 214, '#7a5aa8');
  circle(ctx, 96, 272, 7, '#f2c49b');
  poly(ctx, [[82, 282], [110, 282], [116, 340], [76, 340]], '#4a86c8');
  // Ground and carousel horse.
  rect(ctx, 0, 452, 560, 108, '#4a3a63');
  scatter(ctx, rng, 70, { x: 0, y: 458, w: 560, h: 94 }, (x, y, r) => ellipse(ctx, x, y, 9 + r * 14, 4, 'rgba(255,214,150,0.14)'));
  rect(ctx, 132, 372, 10, 104, '#e8b64c');
  ellipse(ctx, 168, 438, 52, 24, '#f7ecd7');
  poly(ctx, [[206, 424], [238, 392], [252, 402], [224, 442]], '#f7ecd7');
  poly(ctx, [[232, 390], [244, 372], [252, 392]], '#e8b64c');
  circle(ctx, 240, 400, 3, '#241a33');
  const saddle = alt.has('carousel-saddle') ? '#2e8f86' : '#e2546a';
  roundRect(ctx, 146, 410, 46, 26, 8, saddle);
  star(ctx, 169, 423, 9, '#f3d38a');
  for (const [lx, bend] of [[132, -14], [156, 10], [188, -10], [208, 14]]) {
    line(ctx, lx, 456, lx + bend, 486, '#f7ecd7', 10);
    circle(ctx, lx + bend, 488, 6, '#e8b64c');
  }
  ctx.beginPath(); ctx.arc(118, 428, 26, Math.PI * 0.5, Math.PI * 1.5);
  ctx.strokeStyle = '#e96a9a'; ctx.lineWidth = 9; ctx.stroke();
  poly(ctx, [[96, 372], [240, 372], [218, 344], [118, 344]], '#c8544a');
  for (let i = 0; i < 5; i += 1) ellipse(ctx, 118 + i * 30, 374, 15, 8, i % 2 ? '#f7ecd7' : '#c8544a');
  // Ticket booth and popcorn cart.
  rect(ctx, 388, 356, 92, 100, '#7a4a63');
  poly(ctx, [[380, 358], [488, 358], [434, 318]], '#c8544a');
  rect(ctx, 404, 384, 60, 44, '#fdeed3');
  if (!alt.has('ticket-star')) star(ctx, 434, 378, 13, '#f3d38a');
  ctx.fillStyle = '#5e3d2c';
  ctx.font = '700 17px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('TICKETS', 434, 410);
  roundRect(ctx, 470, 452, 62, 48, 6, '#c8544a');
  for (let x = 480; x < 528; x += 13) rect(ctx, x, 452, 6, 48, '#f7ecd7');
  const popcorn = alt.has('popcorn') ? '#f2a7c3' : '#fff3d8';
  scatter(ctx, rng, 20, { x: 472, y: 428, w: 58, h: 26 }, (x, y, r) => circle(ctx, x, y, 7 + r * 5, popcorn));
  circle(ctx, 484, 508, 10, '#33284e');
  circle(ctx, 520, 508, 10, '#33284e');
  lampPost(ctx, 36, 512, 0.95, '#ffd968', '#2c2444');
  lampPost(ctx, 330, 516, 0.9, '#ffd968', '#2c2444');
  grain(ctx, rng, 220, 0.04);
  vignette(ctx);
}
