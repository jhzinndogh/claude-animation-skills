// ---------- night Atlantic props for the Titanic reel ----------
function nightSky(ctx, t, top = '#0b1638', bot = '#2a3f78', y0 = -600, y1 = 1300, stars = 1) {
  drawSky(ctx, top, bot, y0, y1);
  const R = rng(77);
  for (let i = 0; i < 160; i++) {
    const x = R() * 1800 - 360, y = R() * (y1 - y0) * .8 + y0, r = 1.5 + R() * 3.2;
    const tw = .55 + .45 * Math.sin(t * (2 + R() * 3) + i);
    ctx.globalAlpha = stars * tw; circle(ctx, x, y, r); ctx.fillStyle = '#fff8e0'; ctx.fill();
  }
  ctx.globalAlpha = 1;
}
function drawMoon(ctx, x, y, r) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(x, y, r * .5, x, y, r * 4); g.addColorStop(0, 'rgba(200,220,255,.35)'); g.addColorStop(1, 'rgba(200,220,255,0)');
  ctx.fillStyle = g; ctx.fillRect(x - r * 4, y - r * 4, r * 8, r * 8); ctx.restore();
  circle(ctx, x, y, r); fillStroke(ctx, '#f3f0dc', r * .06, '#8e95b8');
  circle(ctx, x - r * .3, y - r * .2, r * .18); ctx.fillStyle = '#dcd8bf'; ctx.fill();
  circle(ctx, x + r * .3, y + r * .3, r * .12); ctx.fill();
}
function darkSea(ctx, horizon, t, depthTo = 2600, pal = ['#24406e', '#132a52', '#081633']) {
  const g = ctx.createLinearGradient(0, horizon, 0, depthTo); g.addColorStop(0, pal[0]); g.addColorStop(.35, pal[1]); g.addColorStop(1, pal[2]);
  ctx.fillStyle = g; ctx.fillRect(-1500, horizon, 4080, depthTo - horizon + 3000);
  ctx.strokeStyle = 'rgba(160,200,255,.22)'; ctx.lineCap = 'round';
  for (let r = 0; r < 14; r++) {
    const y = horizon + 20 + r * r * 9; ctx.lineWidth = 2 + r * .5;
    for (let k = -2; k < 8; k++) { const x = ((k * 230 + r * 97 + t * (20 + r * 3)) % 1800) - 300; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 30 + r * 3, y - 6 - r * .5, x + 60 + r * 6, y); ctx.stroke(); }
  }
  line(ctx, -1500, horizon, 2600, horizon, 4, 'rgba(180,210,255,.35)');
}
// four-funnel ocean liner, side view, facing right. origin = waterline at middle. o.tilt rotates about origin.
function drawLiner(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.tilt || 0); ctx.scale(s * (o.flip || 1), s);
  const L = 520, lw = 5 / Math.max(.3, s);
  // funnels
  for (let i = 0; i < 4; i++) {
    const fx = -190 + i * 105; path(ctx, [[fx - 22, -150], [fx + 22, -150], [fx + 30, -255], [fx - 14, -255]]); fillStroke(ctx, '#e8a33a', lw);
    ctx.fillStyle = INK; ctx.fillRect(fx - 15, -258, 46, 22);
    if (o.smoke !== false) puff(ctx, fx + 30 + t * 8 % 30, -290 - (t * 20 % 40), 26, t, '#9aa3b8', i + 1, .5);
  }
  // upper decks
  rrect(ctx, -250, -150, 470, 50, 6); fillStroke(ctx, '#f4efe2', lw);
  rrect(ctx, -280, -100, 540, 45, 6); fillStroke(ctx, '#f4efe2', lw);
  // hull
  path(ctx, [[-L / 2 - 20, -55], [L / 2 + 60, -60], [L / 2 + 20, 70], [-L / 2 + 10, 70]]); fillStroke(ctx, '#1d1b24', lw);
  ctx.save(); path(ctx, [[-L / 2 - 20, -55], [L / 2 + 60, -60], [L / 2 + 20, 70], [-L / 2 + 10, 70]]); ctx.clip();
  ctx.fillStyle = '#a3302b'; ctx.fillRect(-400, 30, 900, 60); ctx.fillStyle = '#f4efe2'; ctx.fillRect(-400, -58, 900, 8); ctx.restore();
  // portholes / windows
  const lights = o.lights == null ? 1 : o.lights;
  for (let r = 0; r < 3; r++) for (let i = 0; i < 18; i++) {
    const px = -240 + i * 27, py = r === 0 ? -125 : r === 1 ? -78 : -20;
    if (r === 0 && (px < -235 || px > 210)) continue;
    const on = lights > 0 && ((i * 7 + r * 3) % 5 !== 0 || lights > .9);
    circle(ctx, px, py, 5); ctx.fillStyle = on ? `rgba(255,214,110,${.4 + .6 * lights})` : '#3b3a48'; ctx.fill();
  }
  // masts
  line(ctx, -300, -100, -300, -330, lw * .8); line(ctx, 290, -100, 300, -330, lw * .8);
  line(ctx, -300, -330, 300, -330, lw * .35, 'rgba(30,30,40,.7)');
  ctx.restore();
}
function drawIceberg(ctx, x, y, s, under = true) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (under) { path(ctx, [[-260, 0], [260, 0], [330, 260], [80, 420], [-220, 330]]); ctx.fillStyle = 'rgba(120,190,230,.35)'; ctx.fill(); }
  path(ctx, [[-240, 0], [-180, -170], [-90, -230], [-20, -420], [60, -300], [140, -330], [230, -120], [270, 0]]); fillStroke(ctx, '#eaf6ff', 7);
  path(ctx, [[-20, -420], [60, -300], [140, -330], [230, -120], [270, 0], [60, 0], [40, -200]]); ctx.fillStyle = '#b9dcf2'; ctx.fill();
  line(ctx, -90, -230, -40, -90, 5, '#9cc7e6'); line(ctx, 60, -300, 40, -200, 5, '#9cc7e6');
  ctx.restore();
}
function pocketWatch(ctx, x, y, r, hh, mm, t, crack = 0) {
  ctx.save(); ctx.translate(x, y);
  // chain
  ctx.beginPath(); ctx.moveTo(0, -r * 1.15); ctx.bezierCurveTo(-r * .2, -r * 1.8, -r * 1.2, -r * 1.9, -r * 1.6, -r * 2.6); ctx.lineWidth = r * .05; ctx.strokeStyle = '#c99a2e'; ctx.setLineDash([r * .07, r * .05]); ctx.stroke(); ctx.setLineDash([]);
  rrect(ctx, -r * .15, -r * 1.25, r * .3, r * .22, r * .05); fillStroke(ctx, '#e2b443', r * .03);
  circle(ctx, 0, 0, r * 1.12); fillStroke(ctx, '#d9a63a', r * .04);
  circle(ctx, 0, 0, r * .98); fillStroke(ctx, '#fbf6e8', r * .025);
  for (let i = 0; i < 60; i++) { const a = i / 60 * TAU, l = i % 5 ? .06 : .14; line(ctx, Math.sin(a) * r * .9, -Math.cos(a) * r * .9, Math.sin(a) * r * (.9 - l), -Math.cos(a) * r * (.9 - l), r * (i % 5 ? .012 : .03)); }
  ctx.font = `700 ${r * .2}px Lora`; ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ['XII', 'III', 'VI', 'IX'].forEach((n, i) => { const a = i * Math.PI / 2; ctx.fillText(n, Math.sin(a) * r * .62, -Math.cos(a) * r * .62); });
  const ma = mm / 60 * TAU, ha = (hh % 12 + mm / 60) / 12 * TAU;
  line(ctx, 0, 0, Math.sin(ha) * r * .45, -Math.cos(ha) * r * .45, r * .06);
  line(ctx, 0, 0, Math.sin(ma) * r * .75, -Math.cos(ma) * r * .75, r * .035);
  const sa = t * TAU / 4; line(ctx, 0, 0, Math.sin(sa) * r * .8, -Math.cos(sa) * r * .8, r * .012, '#c0392b');
  circle(ctx, 0, 0, r * .05); ctx.fillStyle = INK; ctx.fill();
  if (crack > 0) { ctx.globalAlpha = crack; ctx.beginPath(); ctx.moveTo(r * .2, -r * .5); ctx.lineTo(r * .05, -r * .1); ctx.lineTo(r * .3, r * .1); ctx.lineTo(r * .1, r * .55); ctx.moveTo(r * .05, -r * .1); ctx.lineTo(-r * .3, r * .05); ctx.lineWidth = r * .015; ctx.strokeStyle = '#555'; ctx.stroke(); ctx.globalAlpha = 1; }
  // glass glint
  ctx.beginPath(); ctx.arc(0, 0, r * .85, -2.6, -1.9); ctx.lineWidth = r * .06; ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.stroke();
  ctx.restore();
}
function thermometer(ctx, x, y, s, level, label, blink) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -60, -420, 120, 520, 60); fillStroke(ctx, '#f6f2ea', 10);
  rrect(ctx, -22, -380, 44, 400, 22); fillStroke(ctx, '#dfe9f3', 6);
  circle(ctx, 0, 60, 62); fillStroke(ctx, '#2f7fd6', 10);
  const top = lerp(20, -360, level); rrect(ctx, -14, top, 28, 60 - top, 14); ctx.fillStyle = '#2f7fd6'; ctx.fill();
  for (let i = 0; i < 9; i++) line(ctx, 22, -340 + i * 42, 40, -340 + i * 42, 5);
  ctx.restore();
  if (label) {
    ctx.save(); ctx.globalAlpha = blink; text(ctx, label, x + s * 250, y - s * 200, 190 * s, '#7fd0ff', INK, 18 * s, 'Poppins', 700); ctx.restore();
  }
}
// lifeboat, side view, origin at middle of keel line
function drawLifeboat(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.tilt || 0); ctx.scale(s, s);
  if (o.ropes) { line(ctx, -150, -60, -150, -60 - o.ropes, 5, '#c8b48a'); line(ctx, 150, -60, 150, -60 - o.ropes, 5, '#c8b48a'); }
  (o.pax || []).forEach(p => drawStick(ctx, Object.assign({ shadow: false, t }, p)));
  ctx.beginPath(); ctx.moveTo(-210, -70); ctx.quadraticCurveTo(-190, 40, -60, 50); ctx.lineTo(60, 50); ctx.quadraticCurveTo(190, 40, 210, -70); ctx.closePath(); fillStroke(ctx, '#f4efe2', 8);
  ctx.fillStyle = '#c5452f'; ctx.fillRect(-195, -70, 390, 18); line(ctx, -210, -70, 210, -70, 8);
  ctx.font = '700 30px Poppins'; ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.fillText(o.label || '7', 0, 0);
  ctx.restore();
}
function splash(ctx, x, y, r, p, seed = 9) {
  if (p <= 0 || p >= 1) return; const R = rng(seed);
  for (let i = 0; i < 18; i++) {
    const a = -Math.PI / 2 + (R() - .5) * 2.2, v = r * (.5 + R()); const px = x + Math.cos(a) * v * p, py = y + Math.sin(a) * v * p + 900 * p * p * (r / 400);
    circle(ctx, px, py, r * .06 * (1 - p) + 4); fillStroke(ctx, '#bfe6ff', 4, '#1a3a66');
  }
}
function frost(ctx, a) {
  if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createRadialGradient(540, 900, 300, 540, 960, 1150); g.addColorStop(0, 'rgba(200,235,255,0)'); g.addColorStop(1, `rgba(200,235,255,${.75 * a})`);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const R = rng(4); ctx.strokeStyle = `rgba(255,255,255,${.8 * a})`; ctx.lineWidth = 3;
  for (let i = 0; i < 40; i++) { const edge = R() * 4 | 0; let x = edge === 0 ? R() * W : edge === 1 ? W : edge === 2 ? R() * W : 0, y = edge === 0 ? 0 : edge === 1 ? R() * H : edge === 2 ? H : R() * H; ctx.beginPath(); ctx.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (540 - x) * .08 * a + (R() - .5) * 60; y += (960 - y) * .08 * a + (R() - .5) * 60; ctx.lineTo(x, y); } ctx.stroke(); }
  ctx.restore();
}
function timerBadge(ctx, x, y, r, frac, label, col = '#e0392f') {
  circle(ctx, x, y, r); fillStroke(ctx, '#f6f2ea', r * .08);
  ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r * .82, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(frac)); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
  rrect(ctx, x - r * .15, y - r * 1.28, r * .3, r * .22, r * .05); fillStroke(ctx, '#f6f2ea', r * .06);
  text(ctx, label, x, y + r * 1.55, r * .62, '#fff', INK, r * .1);
}
function chair(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); path(ctx, [[-50, 0], [-40, -60], [50, -60], [60, 0]], false); ctx.lineWidth = 8; ctx.strokeStyle = '#7a4a2a'; ctx.stroke(); line(ctx, 40, -60, 70, -160, 8, '#7a4a2a'); ctx.restore(); }
function iceShards(ctx, x, y, r, a, seed = 2) { if (a <= 0) return; const R = rng(seed); ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 9; i++) { const ang = R() * TAU, d = r * (.4 + R() * .8); const cx = x + Math.cos(ang) * d, cy = y + Math.sin(ang) * d, s = 10 + R() * 18; path(ctx, [[cx, cy - s], [cx + s * .5, cy], [cx, cy + s], [cx - s * .5, cy]]); fillStroke(ctx, '#dff4ff', 3, '#5aa0d0'); } ctx.restore(); }
