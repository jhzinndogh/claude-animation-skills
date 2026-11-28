// ---------- city world for "o último humano" ----------
function drawHair(ctx, hx, hy, hr, lw, col) {
  ctx.beginPath(); ctx.arc(hx, hy, hr + .008, Math.PI + .25, -.25);
  ctx.quadraticCurveTo(hx + hr * .55, hy - hr * .55, hx + hr * .1, hy - hr * .62);
  ctx.quadraticCurveTo(hx - hr * .2, hy - hr * .45, hx - hr * .5, hy - hr * .58);
  ctx.quadraticCurveTo(hx - hr * .9, hy - hr * .45, hx - hr * .97, hy - hr * .25); ctx.closePath();
  fillStroke(ctx, col, lw);
  ctx.save(); ctx.fillStyle = 'rgba(255,255,255,.18)'; ellipse(ctx, hx - hr * .3, hy - hr * .85, hr * .3, hr * .07, -.25); ctx.fill(); ctx.restore();
}
const YOU = { cols: ['#2f63c9', '#2f63c9'], hat: 'hair', belt: false };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const walkLegs = (t, sp = 9, amp = .55) => ({ L: [Math.sin(t * sp) * amp + .05, -Math.max(0, Math.sin(t * sp + 1)) * .7], R: [-Math.sin(t * sp) * amp + .05, -Math.max(0, -Math.sin(t * sp + 1)) * .7] });
const SIT = { L: [1.45, -1.45], R: [1.45, -1.45] };
const headAt = (o) => [o.x, o.y - .765 * o.s];

const SKY = { day: ['#4fb3f0', '#d9f1fb'], dusk: ['#3b3f86', '#f39a6b'], night: ['#070b22', '#18204a'] };
const BCOLS = ['#e8705a', '#f2b84b', '#6fb6a8', '#8a7fd0', '#e9dfcf', '#5f9fd8', '#d96a8c'];
function drawBuilding(ctx, x, base, w, h, col, seed, lights = 0, night = 0, lw = 6) {
  const R = rng(seed);
  rrect(ctx, x, base - h, w, h, 6); fillStroke(ctx, night ? mix(col, '#0c1030', .72 * night) : col, lw);
  // roof bits
  if (R() > .5) { rrect(ctx, x + w * .2, base - h - 30, w * .25, 30, 3); fillStroke(ctx, night ? '#1a1d3a' : mix(col, '#221c22', .3), lw * .7); }
  if (R() > .6) { line(ctx, x + w * .7, base - h, x + w * .7, base - h - 70, lw * .6, night ? '#1a1d3a' : INK); }
  // shade side
  ctx.save(); rrect(ctx, x, base - h, w, h, 6); ctx.clip(); ctx.fillStyle = 'rgba(30,10,40,.16)'; ctx.fillRect(x + w * .72, base - h, w, h); ctx.restore();
  const cols = Math.max(2, Math.round(w / 55)), rows = Math.max(3, Math.round(h / 70));
  const ww = w / cols * .5, wh = h / rows * .45;
  for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols; i++) {
    const wx = x + (i + .25) * w / cols, wy = base - h + (j + .45) * h / rows;
    const on = R() < lights;
    ctx.beginPath(); ctx.rect(wx, wy, ww, wh);
    if (night) { ctx.fillStyle = on ? '#ffd76a' : '#0d1128'; ctx.fill(); if (on) { ctx.save(); ctx.globalAlpha = .25; ctx.fillStyle = '#ffd76a'; ctx.fillRect(wx - 5, wy - 5, ww + 10, wh + 10); ctx.restore(); } }
    else { ctx.fillStyle = '#bfe3f5'; ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(wx, wy, ww * .35, wh); }
  }
}
function skyline(ctx, base, seed, o = {}) {
  const R = rng(seed); let x = o.x0 ?? -500;
  while (x < (o.x1 ?? 1600)) {
    const w = 120 + R() * 140, h = (o.hmin ?? 320) + R() * (o.hvar ?? 520);
    const col = o.flat ? o.flat : BCOLS[Math.floor(R() * BCOLS.length)];
    if (o.flat) { rrect(ctx, x, base - h, w, h, 4); ctx.fillStyle = o.flat; ctx.fill(); if (o.lights) { const r2 = rng(seed * 7 + x | 0); for (let j = 0; j < h / 40 - 1; j++) for (let i = 0; i < w / 30 - 1; i++) if (r2() < o.lights) { ctx.fillStyle = '#ffd76a'; ctx.fillRect(x + 12 + i * 30, base - h + 16 + j * 40, 9, 13); } } }
    else drawBuilding(ctx, x, base, w, h, col, seed * 31 + Math.round(x), o.lights || 0, o.night || 0, o.lw || 6);
    x += w + 8 + R() * 30;
  }
}
function drawRoad(ctx, hz, o = {}) {
  const night = o.night || 0;
  ctx.fillStyle = night ? '#1a1a2a' : '#c9c2b4'; ctx.fillRect(-1500, hz, 4100, 3000);   // sidewalk
  path(ctx, [[420, hz], [660, hz], [2300, 2600], [-1220, 2600]]); ctx.fillStyle = night ? '#14141f' : '#5a5a66'; ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  // curbs
  line(ctx, 420, hz, -1220, 2600, 14, night ? '#2a2a3a' : '#e8e2d6'); line(ctx, 660, hz, 2300, 2600, 14, night ? '#2a2a3a' : '#e8e2d6');
  // dashes (perspective)
  const off = o.scroll || 0;
  for (let k = 0; k < 14; k++) {
    let u = ((k + off) % 14) / 14; const y0 = hz + Math.pow(u, 2.2) * (2600 - hz), y1 = hz + Math.pow(u + .035, 2.2) * (2600 - hz);
    const w0 = 3 + u * 40, w1 = 3 + (u + .035) * 40;
    path(ctx, [[540 - w0 / 2, y0], [540 + w0 / 2, y0], [540 + w1 / 2, y1], [540 - w1 / 2, y1]]); ctx.fillStyle = night ? '#55553a' : '#f4e7a0'; ctx.fill();
  }
}
function drawCar(ctx, x, y, s, col, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip || 1), s);
  ellipse(ctx, 0, 0, 230, 22); ctx.fillStyle = 'rgba(30,20,30,.25)'; ctx.fill();
  const lux = o.lux;
  // body
  ctx.beginPath();
  if (lux) { ctx.moveTo(-230, -40); ctx.lineTo(-235, -80); ctx.quadraticCurveTo(-200, -100, -110, -105); ctx.quadraticCurveTo(-40, -160, 40, -150); ctx.quadraticCurveTo(110, -140, 150, -100); ctx.quadraticCurveTo(225, -95, 240, -60); ctx.lineTo(235, -40); ctx.closePath(); }
  else { ctx.moveTo(-215, -40); ctx.lineTo(-215, -105); ctx.quadraticCurveTo(-210, -118, -150, -120); ctx.lineTo(-110, -185); ctx.lineTo(95, -185); ctx.lineTo(150, -120); ctx.quadraticCurveTo(215, -118, 215, -100); ctx.lineTo(215, -40); ctx.closePath(); }
  fillStroke(ctx, col, 6 / s * s);
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(30,10,40,.18)'; ctx.fillRect(-300, -75, 600, 60); ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fillRect(-300, -112, 600, 8); ctx.restore();
  // windows
  ctx.beginPath();
  if (lux) { ctx.moveTo(-95, -108); ctx.quadraticCurveTo(-35, -150, 35, -142); ctx.quadraticCurveTo(95, -132, 125, -105); ctx.closePath(); }
  else { ctx.moveTo(-100, -125); ctx.lineTo(-75, -172); ctx.lineTo(85, -172); ctx.lineTo(130, -125); ctx.closePath(); }
  fillStroke(ctx, o.night ? '#1a2040' : '#a9dcf2', 5);
  if (!lux) line(ctx, 5, -172, 5, -125, 6);
  if (o.headlight) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(225, -75, 5, 225, -75, 160); g.addColorStop(0, 'rgba(255,240,180,.8)'); g.addColorStop(1, 'rgba(255,240,180,0)'); ctx.fillStyle = g; ctx.fillRect(60, -240, 330, 330); ctx.restore(); }
  rrect(ctx, 200, -85, 22, 14, 4); fillStroke(ctx, '#fff6c4', 4); rrect(ctx, -228, -88, 16, 14, 4); fillStroke(ctx, '#e0392f', 4);
  // wheels
  for (const wx of [-135, 140]) { circle(ctx, wx, -38, 40); fillStroke(ctx, '#2a2530', 6); circle(ctx, wx, -38, 18); fillStroke(ctx, '#c9c9d2', 4);
    const a = o.spin || 0; line(ctx, wx + Math.cos(a) * 16, -38 + Math.sin(a) * 16, wx - Math.cos(a) * 16, -38 - Math.sin(a) * 16, 4); }
  // open door (swung toward camera)
  if (o.door) { const d = o.door; ctx.beginPath(); ctx.moveTo(-10, -170); ctx.lineTo(-10, -45); ctx.lineTo(-10 + 70 * d, -30); ctx.lineTo(-10 + 70 * d, -160); ctx.closePath(); fillStroke(ctx, mix(col, '#221c22', .25), 5);
    ctx.beginPath(); ctx.moveTo(-6, -165); ctx.lineTo(-14 + 70 * d, -156); ctx.lineTo(-14 + 70 * d, -122); ctx.lineTo(-6, -126); ctx.closePath(); fillStroke(ctx, '#a9dcf2', 4); }
  ctx.restore();
}
function drawPhone(ctx, x, y, s, ang, t, noSignal = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  rrect(ctx, -60, -110, 120, 220, 18); fillStroke(ctx, '#22202a', 6);
  rrect(ctx, -50, -96, 100, 190, 10); ctx.fillStyle = '#e9f3ff'; ctx.fill();
  // signal bars, empty
  for (let i = 0; i < 4; i++) { rrect(ctx, -30 + i * 16, 10 - i * 14, 11, 20 + i * 14, 2); ctx.lineWidth = 3; ctx.strokeStyle = '#8a93a8'; ctx.stroke(); }
  if (noSignal) { const p = (Math.sin(t * 8) > 0) ? 1 : .55; ctx.globalAlpha = p; line(ctx, -36, -40, 36, 40, 7, '#e0392f'); line(ctx, 36, -40, -36, 40, 7, '#e0392f'); ctx.globalAlpha = 1; }
  ctx.restore();
}
function drawMansion(ctx, x, y, s, night = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const wall = night ? '#cfc4dd' : '#f6ecd8';
  rrect(ctx, -420, -420, 840, 420, 6); fillStroke(ctx, wall, 6);
  path(ctx, [[-470, -420], [0, -640], [470, -420]]); fillStroke(ctx, '#b84a3a', 6);
  rrect(ctx, -140, -540, 280, 120, 4); fillStroke(ctx, wall, 6); path(ctx, [[-170, -540], [0, -620], [170, -540]]); fillStroke(ctx, '#a33f32', 6);
  for (const cx of [-110, -40, 40, 110]) { rrect(ctx, cx - 14, -400, 28, 400, 4); fillStroke(ctx, '#fffaf0', 5); }
  for (const wx of [-360, -260, 200, 300]) for (const wy of [-360, -180]) { rrect(ctx, wx, wy, 64, 100, 6); fillStroke(ctx, '#ffe08a', 5); line(ctx, wx + 32, wy, wx + 32, wy + 100, 4); }
  rrect(ctx, -50, -170, 100, 170, [50, 50, 0, 0]); fillStroke(ctx, '#7a4a2a', 6);
  ctx.save(); rrect(ctx, -420, -420, 840, 420, 6); ctx.clip(); ctx.fillStyle = 'rgba(30,10,40,.13)'; ctx.fillRect(220, -500, 300, 600); ctx.restore();
  ctx.restore();
}
function drawCart(ctx, x, y, s, fill = 1, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // goods
  const items = [['#e0392f', -120, 0], ['#f2b52a', -40, 1], ['#3fa35b', 50, 2], ['#7a4bc4', 130, 3], ['#2f63c9', -80, 4], ['#ff8a3d', 10, 5], ['#e8d24a', 95, 6], ['#d96a8c', -10, 7]];
  items.forEach(([c, ix, k], i) => { const show = clamp(fill * 8 - i); if (show <= 0) return; const iy = -260 - (i >= 4 ? 70 : 0) - (1 - backOut(show)) * 200;
    if (k % 3 === 0) { rrect(ctx, ix - 38, iy - 70, 76, 110, 8); fillStroke(ctx, c, 5); rrect(ctx, ix - 28, iy - 40, 56, 34, 4); ctx.fillStyle = '#fff'; ctx.fill(); }
    else if (k % 3 === 1) { rrect(ctx, ix - 22, iy - 90, 44, 130, [16, 16, 6, 6]); fillStroke(ctx, c, 5); rrect(ctx, ix - 10, iy - 110, 20, 24, 3); fillStroke(ctx, '#fff', 4); }
    else { circle(ctx, ix, iy, 42); fillStroke(ctx, c, 5); line(ctx, ix, iy - 42, ix + 8, iy - 62, 5, '#5a3a1a'); } });
  // basket
  path(ctx, [[-220, -300], [230, -300], [190, -110], [-180, -110]]); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.fillStyle = 'rgba(200,210,225,.35)'; ctx.fill(); ctx.stroke();
  for (let i = 1; i < 8; i++) line(ctx, -220 + i * 56, -300, -180 + i * 46, -110, 4, '#8890a0');
  for (let j = 1; j < 3; j++) line(ctx, -220 + j * 13, -300 + j * 63, 230 - j * 13, -300 + j * 63, 4, '#8890a0');
  line(ctx, 230, -300, 300, -360, 8); line(ctx, -180, -110, -170, -40, 7); line(ctx, 190, -110, 180, -40, 7); line(ctx, -190, -60, 200, -60, 7);
  for (const wx of [-160, 170]) { circle(ctx, wx, -22, 22); fillStroke(ctx, '#2a2530', 6); }
  ctx.restore();
}
function drawShelf(ctx, x, y, w, h, seed, tint = 0) {
  rrect(ctx, x, y - h, w, h, 4); fillStroke(ctx, mix('#e9e4da', '#101020', tint), 6);
  const R = rng(seed);
  for (let j = 0; j < 4; j++) { const sy = y - h + 40 + j * (h - 40) / 4; line(ctx, x, sy + (h - 40) / 4 - 6, x + w, sy + (h - 40) / 4 - 6, 6);
    let bx = x + 12; while (bx < x + w - 50) { const bw = 30 + R() * 30, bh = 40 + R() * 60; rrect(ctx, bx, sy + (h - 40) / 4 - 8 - bh, bw, bh, 4); fillStroke(ctx, mix(BCOLS[Math.floor(R() * 7)], '#101020', tint), 4); bx += bw + 6; } }
}
function drawGauge(ctx, x, y, r, val, col = '#e0392f') {
  circle(ctx, x, y, r); fillStroke(ctx, '#fbf7ee', r * .08);
  for (let i = 0; i <= 8; i++) { const a = Math.PI * .8 + i / 8 * Math.PI * 1.4; line(ctx, x + Math.cos(a) * r * .72, y + Math.sin(a) * r * .72, x + Math.cos(a) * r * .86, y + Math.sin(a) * r * .86, r * .05, i < 3 ? '#e0392f' : INK); }
  ctx.beginPath(); ctx.arc(x, y, r * .62, Math.PI * .8, Math.PI * 1.22); ctx.lineWidth = r * .1; ctx.strokeStyle = 'rgba(224,57,47,.5)'; ctx.stroke();
  const a = Math.PI * .8 + val * Math.PI * 1.4; line(ctx, x, y, x + Math.cos(a) * r * .7, y + Math.sin(a) * r * .7, r * .07, col); circle(ctx, x, y, r * .1); ctx.fillStyle = INK; ctx.fill();
}
function drawPylon(ctx, x, base, h, s = 1) {
  ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
  const pts = [[-90, 0], [-25, -h], [25, -h], [90, 0]]; ctx.lineWidth = 8; ctx.strokeStyle = '#4a4a5a'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(...pts[0]); ctx.lineTo(...pts[1]); ctx.moveTo(...pts[3]); ctx.lineTo(...pts[2]); ctx.stroke();
  for (let k = 0; k < 6; k++) { const y0 = -k * h / 6, y1 = -(k + 1) * h / 6, w0 = 90 - 65 * k / 6, w1 = 90 - 65 * (k + 1) / 6; ctx.beginPath(); ctx.moveTo(-w0, y0); ctx.lineTo(w1, y1); ctx.moveTo(w0, y0); ctx.lineTo(-w1, y1); ctx.lineWidth = 5; ctx.stroke(); }
  for (const [yy, ww] of [[-h * .85, 150], [-h * .65, 120]]) line(ctx, -ww, yy, ww, yy, 9, '#4a4a5a');
  ctx.restore();
}
function drawTap(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -330, 60, 660, 80, 12); fillStroke(ctx, '#e9e4da', 7);
  ctx.beginPath(); ctx.moveTo(-280, 60); ctx.quadraticCurveTo(-270, 300, 0, 300); ctx.quadraticCurveTo(270, 300, 280, 60); ctx.closePath(); fillStroke(ctx, '#cfd8e0', 7);
  rrect(ctx, -40, -260, 80, 320, 14); fillStroke(ctx, '#c8ccd6', 7);
  ctx.beginPath(); ctx.moveTo(-30, -240); ctx.quadraticCurveTo(-30, -330, 90, -330); ctx.lineTo(170, -330); ctx.lineTo(170, -270); ctx.lineTo(110, -270); ctx.quadraticCurveTo(40, -270, 40, -220); ctx.closePath(); fillStroke(ctx, '#c8ccd6', 7);
  rrect(ctx, 130, -275, 50, 30, 6); fillStroke(ctx, '#a9afbc', 6);
  rrect(ctx, -120, -230, 80, 34, 10); fillStroke(ctx, '#e0392f', 6); rrect(ctx, 40, -230, 80, 34, 10); fillStroke(ctx, '#2f63c9', 6);
  ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fillRect(-28, -240, 14, 280);
  ctx.restore();
}
function drawFridge(ctx, x, y, s, open, t, rot = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -230, -760, 460, 760, 24); fillStroke(ctx, '#e8edf2', 8);
  rrect(ctx, -200, -730, 400, 700, 10); fillStroke(ctx, '#3a3f4a', 6);   // dark inside, no light
  for (const sy of [-520, -300]) line(ctx, -200, sy, 200, sy, 7, '#7c8494');
  // rotten food
  const g = mix('#f2b84b', '#7fa13a', rot), m = mix('#e0392f', '#6b7a2a', rot);
  ctx.beginPath(); ctx.ellipse(-80, -560, 70, 36, 0, Math.PI, 0); ctx.closePath(); fillStroke(ctx, m, 6);
  for (let i = 0; i < 5; i++) { circle(ctx, -110 + i * 15, -570 + (i % 2) * 10, 8 * rot); ctx.fillStyle = '#c8e070'; ctx.fill(); }
  rrect(ctx, 50, -650, 90, 130, 10); fillStroke(ctx, '#f4f1e6', 6); rrect(ctx, 50, -610, 90, 40, 0); ctx.fillStyle = '#2f63c9'; ctx.fill();
  circle(ctx, -60, -350, 45); fillStroke(ctx, g, 6); circle(ctx, 60, -345, 40); fillStroke(ctx, mix('#ff8a3d', '#6a7a30', rot), 6);
  // fly
  for (let k = 0; k < 3; k++) { const fx = Math.sin(t * (4 + k) + k * 2) * 120, fy = -440 + Math.cos(t * (5 + k) + k) * 80; circle(ctx, fx, fy, 9); ctx.fillStyle = INK; ctx.fill(); ellipse(ctx, fx - 6, fy - 10, 8, 5, -.5); ellipse(ctx, fx + 6, fy - 10, 8, 5, .5); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fill(); }
  // stink lines
  ctx.save(); ctx.globalAlpha = rot;
  for (let k = 0; k < 3; k++) { ctx.beginPath(); const sx = -120 + k * 110; for (let i = 0; i <= 20; i++) { const yy = -250 - i * 22 - (t * 60 % 22); const xx = sx + Math.sin(i * .6 + t * 4 + k) * 18; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.lineWidth = 10; ctx.strokeStyle = '#8fbf3a'; ctx.lineCap = 'round'; ctx.stroke(); }
  ctx.restore();
  // door swung open (left)
  ctx.beginPath(); ctx.moveTo(-230, -760); ctx.lineTo(-230 - 190 * open, -720); ctx.lineTo(-230 - 190 * open, -40); ctx.lineTo(-230, 0); ctx.closePath(); fillStroke(ctx, '#d6dde5', 8);
  line(ctx, -230 - 150 * open, -500, -230 - 150 * open, -360, 12, '#9aa3b0');
  ctx.restore();
}
function drawTower(ctx, x, base, w, h, col = '#d9d3c7') {
  ctx.beginPath(); ctx.moveTo(x - w / 2, base); ctx.quadraticCurveTo(x - w * .22, base - h * .55, x - w * .32, base - h);
  ctx.lineTo(x + w * .32, base - h); ctx.quadraticCurveTo(x + w * .22, base - h * .55, x + w / 2, base); ctx.closePath(); fillStroke(ctx, col, 7);
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(30,10,40,.2)'; ctx.fillRect(x + w * .08, base - h, w, h); ctx.fillStyle = 'rgba(224,57,47,.85)'; ctx.fillRect(x - w, base - h * .82, w * 2, h * .07); ctx.restore();
  ellipse(ctx, x, base - h, w * .32, 18); fillStroke(ctx, '#3a3440', 6);
}
function smokeColumn(ctx, x, y, t, a = 1, scale = 1, col = '#2a2530', n = 9) {
  for (let i = n - 1; i >= 0; i--) { const k = ((t * .35 + i / n) % 1); const r = (60 + k * 190) * scale;
    puff(ctx, x + Math.sin(k * 5 + i) * 40 * scale + k * 120 * scale, y - k * 900 * scale, r, t, mix(col, '#55505c', k * .6), 20 + i, a * (k < .1 ? k / .1 : 1 - Math.max(0, k - .7) / .3)); }
}
function drawCandle(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 0, 70, 16); fillStroke(ctx, '#c9b48a', 5);
  rrect(ctx, -26, -150, 52, 150, 8); fillStroke(ctx, '#f8f1dc', 6);
  ctx.beginPath(); ctx.moveTo(-26, -140); ctx.quadraticCurveTo(-10, -120, -8, -95); ctx.quadraticCurveTo(-4, -120, 8, -140); ctx.closePath(); ctx.fillStyle = '#fffaf0'; ctx.fill();
  line(ctx, 0, -150, 0, -170, 5);
  const fl = 1 + Math.sin(t * 23) * .06 + Math.sin(t * 13.7) * .05, sw = Math.sin(t * 9.1) * 4;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, -200, 5, 0, -200, 170 * fl); g.addColorStop(0, 'rgba(255,200,90,.7)'); g.addColorStop(1, 'rgba(255,140,40,0)'); ctx.fillStyle = g; ctx.fillRect(-200, -400, 400, 400); ctx.restore();
  ctx.beginPath(); ctx.moveTo(0, -166); ctx.quadraticCurveTo(-24, -190, sw, -235 * fl + 20); ctx.quadraticCurveTo(24, -190, 0, -166); fillStroke(ctx, '#ffb43a', 4, '#c0561e');
  ctx.beginPath(); ctx.moveTo(0, -170); ctx.quadraticCurveTo(-11, -186, sw * .6, -212 * fl + 14); ctx.quadraticCurveTo(11, -186, 0, -170); ctx.fillStyle = '#fff6c4'; ctx.fill();
  ctx.restore();
}
// darkness with a warm light hole (world coords converted to screen)
function lightPool(ctx, wx, wy, r, dark = .9, warm = .35) {
  const m = ctx.getTransform(); const p = m.transformPoint(new DOMPoint(wx, wy)); const sc = Math.hypot(m.a, m.b); const R = r * sc;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createRadialGradient(p.x, p.y, R * .12, p.x, p.y, R); g.addColorStop(0, 'rgba(8,6,16,0)'); g.addColorStop(.55, `rgba(8,6,16,${dark * .55})`); g.addColorStop(1, `rgba(5,4,12,${dark})`);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (warm > 0) { ctx.globalCompositeOperation = 'overlay'; const h = ctx.createRadialGradient(p.x, p.y, 10, p.x, p.y, R * .8); h.addColorStop(0, `rgba(255,170,70,${warm})`); h.addColorStop(1, 'rgba(255,170,70,0)'); ctx.fillStyle = h; ctx.fillRect(0, 0, W, H); }
  ctx.restore();
}
function speedLines(ctx, t, a = 1, seed = 4) {
  const R = rng(seed); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  for (let i = 0; i < 26; i++) { const y = R() * H, len = 200 + R() * 500, x = W - ((t * (1800 + R() * 1400) + R() * 3000) % (W + len + 600)); line(ctx, x, y, x + len, y, 4 + R() * 6, 'rgba(255,255,255,.75)'); }
  ctx.restore();
}
function cityBG(ctx, t, cam, o = {}) {
  const hz = o.horizon ?? 1050, night = o.night || 0, sky = o.sky || 'day';
  applyCam(ctx, cam, .05); drawSky(ctx, SKY[sky][0], SKY[sky][1], -500, hz);
  if (o.sun) { applyCam(ctx, cam, .08); drawSun(ctx, o.sun[0], o.sun[1], o.sun[2], t, o.sunPow ?? 1); }
  if (night && o.stars !== false) { applyCam(ctx, cam, .05); const R = rng(9); for (let i = 0; i < 70; i++) { const sx = R() * 1500 - 200, sy = R() * hz * .8 - 300; circle(ctx, sx, sy, 2 + R() * 3); ctx.fillStyle = `rgba(255,255,240,${.4 + .4 * Math.sin(t * 2 + i)})`; ctx.fill(); } }
  if (!night) { applyCam(ctx, cam, .12); drawCloud(ctx, 200 + t * 8, 300, 110, 1); drawCloud(ctx, 850 + t * 5, 200, 80, 2); }
  applyCam(ctx, cam, .25); skyline(ctx, hz, 3, { flat: night ? '#141a3a' : '#a8cfe6', hmin: 380, hvar: 520, lights: (o.lights ?? 0) * .6 });
  applyCam(ctx, cam, .5); skyline(ctx, hz, 5, { hmin: 260, hvar: 420, night, lights: o.lights ?? 0, x0: -700, x1: 1800 });
  applyCam(ctx, cam, 1); drawRoad(ctx, hz, { night, scroll: o.scroll || 0 });
}
