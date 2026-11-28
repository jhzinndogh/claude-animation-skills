// ---------- prehistoric world ----------
const JUNGLE = { skyTop: '#f6c36a', skyBot: '#fff0c2', haze: '#cfe3a4', far: '#7fae5a', mid: '#4f8f3f', near: '#2f6e34', mud: '#8a5a32', mudD: '#6b4224' };
const REX = '#6f9a3c', REX_D = '#557a2c', REX_B = '#e6d29a';
const ME = { cols: ['#2f8fd8', '#2f8fd8'], hat: 'none', belt: false };

function fern(ctx, x, y, s, ang, col, t = 0, seed = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang + Math.sin(t * 1.3 + seed) * .03); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(40, -260, 10, -520); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke();
  for (let i = 1; i < 14; i++) {
    const k = i / 14, py = -k * 500, px = 30 * Math.sin(k * 2.6), L = 150 * (1 - k * .75);
    for (const sd of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + sd * L * .6, py - 40, px + sd * L, py - 10 + k * 20);
      ctx.quadraticCurveTo(px + sd * L * .55, py + 10, px, py + 14); ctx.closePath(); fillStroke(ctx, col, 5);
    }
  }
  ctx.restore();
}
function trunk(ctx, x, top, bottom, w, col = '#7a5232') {
  ctx.beginPath(); ctx.moveTo(x - w / 2, bottom); ctx.lineTo(x - w * .42, top); ctx.lineTo(x + w * .42, top); ctx.lineTo(x + w / 2, bottom); ctx.closePath(); fillStroke(ctx, col, 7);
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(30,10,0,.22)'; ctx.fillRect(x + w * .1, top, w, bottom - top);
  ctx.strokeStyle = 'rgba(40,20,10,.35)'; ctx.lineWidth = 4; for (let yy = top + 60; yy < bottom; yy += 90) { ctx.beginPath(); ctx.moveTo(x - w * .3, yy); ctx.quadraticCurveTo(x, yy + 18, x + w * .25, yy - 6); ctx.stroke(); }
  ctx.restore();
}
function canopy(ctx, x, y, r, col, seed) { const R = rng(seed); ctx.beginPath(); for (let i = 0; i < 7; i++) { const a = i / 7 * TAU, d = r * .55; const bx = x + Math.cos(a) * d, by = y + Math.sin(a) * d * .6, br = r * (.45 + R() * .2); ctx.moveTo(bx + br, by); ctx.arc(bx, by, br, 0, TAU); } ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke(); ctx.fillStyle = col; ctx.fill(); }
function volcano(ctx, x, base, s, t) {
  ctx.beginPath(); ctx.moveTo(x - 420 * s, base); ctx.lineTo(x - 90 * s, base - 360 * s); ctx.lineTo(x + 90 * s, base - 360 * s); ctx.lineTo(x + 420 * s, base); ctx.closePath(); fillStroke(ctx, '#9a7a6a', 5, 'rgba(60,40,40,.5)');
  for (let i = 0; i < 3; i++) { const k = ((t * .15 + i / 3) % 1); puff(ctx, x + Math.sin(k * 5 + i) * 40 * s, base - 380 * s - k * 300 * s, (50 + k * 90) * s, t, '#b9a89c', 20 + i, (1 - k) * .8); }
}
// layered jungle background; cam parallax
function jungleBG(ctx, t, cam, o = {}) {
  const night = o.night || 0;
  applyCam(ctx, cam, .05); drawSky(ctx, mix(JUNGLE.skyTop, '#141a3a', night), mix(JUNGLE.skyBot, '#2a2d55', night), -400, 1300);
  if (o.sun !== false && night < .9) { applyCam(ctx, cam, .08); drawSun(ctx, 820, 330 + night * 700, 80, t, .9 * (1 - night)); }
  applyCam(ctx, cam, .12); volcano(ctx, 260, 1050, 1, t);
  applyCam(ctx, cam, .25); for (let i = 0; i < 6; i++) canopy(ctx, -100 + i * 260, 960 - (i % 2) * 40, 190, mix(JUNGLE.far, '#1a2a30', night), i + 3);
  applyCam(ctx, cam, .45);
  for (let i = 0; i < 4; i++) { const x = 40 + i * 340; trunk(ctx, x, 300, 1300, 90, mix('#7a5232', '#1c1820', night)); canopy(ctx, x, 320, 260, mix(JUNGLE.mid, '#152420', night), i + 9); }
  applyCam(ctx, cam, 1);
  ctx.beginPath(); ctx.moveTo(-800, o.ground || 1250); ctx.quadraticCurveTo(540, (o.ground || 1250) - 60, 1880, o.ground || 1250); ctx.lineTo(1880, 3200); ctx.lineTo(-800, 3200); ctx.closePath(); fillStroke(ctx, mix(JUNGLE.mud, '#1a1418', night), 7);
  if (o.ferns !== false) { fern(ctx, -60, (o.ground || 1250) + 140, 1.3, .35, mix(JUNGLE.near, '#0f1a16', night), t, 1); fern(ctx, 1140, (o.ground || 1250) + 160, 1.4, -.4, mix(JUNGLE.near, '#0f1a16', night), t, 2); }
  if (o.haze) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(230,240,190,${o.haze})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
}
function heatWobble(ctx, t, a) { if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(800, 300, 80, 700, 600, 1600); g.addColorStop(0, `rgba(255,200,90,${.5 * a})`); g.addColorStop(1, `rgba(255,150,60,${.1 * a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }

// giant three-toed footprint pressed into mud (local origin = print centre)
function footprint(ctx, x, y, s, depth = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s * .55);
  const toe = (a, L, w) => { ctx.save(); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(-w, 0); ctx.quadraticCurveTo(-w * .8, -L * .8, 0, -L); ctx.quadraticCurveTo(w * .8, -L * .8, w, 0); ctx.closePath(); ctx.restore(); };
  const shape = () => { ctx.beginPath(); ellipse(ctx, 0, 40, 120, 95); };
  for (const [a, L] of [[-.55, 300], [0, 360], [.55, 300]]) { toe(a, L, 70); fillStroke(ctx, `rgba(60,34,16,${.9 * depth})`, 8); }
  ellipse(ctx, 0, 40, 125, 100); fillStroke(ctx, `rgba(60,34,16,${.9 * depth})`, 8);
  ctx.globalAlpha = .7 * depth; ctx.fillStyle = '#7fb8c9';
  ellipse(ctx, 10, 55, 90, 60); ctx.fill(); for (const [a, L] of [[-.55, 240], [0, 290], [.55, 240]]) { toe(a, L, 40); ctx.fill(); }
  ctx.restore();
}
function rexFoot(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // leg
  ctx.beginPath(); ctx.moveTo(-170, -1400); ctx.quadraticCurveTo(-200, -500, -140, -60); ctx.lineTo(160, -60); ctx.quadraticCurveTo(220, -600, 220, -1400); ctx.closePath(); fillStroke(ctx, REX, 9);
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(20,40,0,.25)'; ctx.fillRect(60, -1500, 300, 1500); ctx.fillStyle = 'rgba(30,60,10,.25)'; for (let i = 0; i < 12; i++) { circle(ctx, -80 + (i % 3) * 90, -1200 + i * 95, 22); ctx.fill(); } ctx.restore();
  for (const dx of [-170, 0, 170]) {
    ctx.beginPath(); ctx.moveTo(dx - 70, -90); ctx.quadraticCurveTo(dx - 80, 10, dx - 40, 30); ctx.lineTo(dx + 50, 30); ctx.quadraticCurveTo(dx + 80, -30, dx + 70, -90); ctx.closePath(); fillStroke(ctx, REX, 8);
    ctx.beginPath(); ctx.moveTo(dx - 30, 25); ctx.quadraticCurveTo(dx + 10, 70, dx + 60, 40); ctx.lineTo(dx + 35, 20); ctx.closePath(); fillStroke(ctx, '#efe4c8', 6);
  }
  ctx.restore();
}
function splash(ctx, x, y, s, k, seed = 4) {
  if (k <= 0 || k >= 1) return; const R = rng(seed);
  for (let i = 0; i < 22; i++) {
    const a = -Math.PI * (.08 + R() * .84), v = 500 + R() * 900, px = x + Math.cos(a) * v * k * s, py = y + (Math.sin(a) * v * k + 1400 * k * k) * s;
    circle(ctx, px, py, (14 + R() * 26) * s * (1 - k * .6)); fillStroke(ctx, i % 3 ? '#6b4224' : '#8fd0e6', 5);
  }
}
// wristwatch (big, readable)
function watch(ctx, x, y, s, str, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  // arm
  rrect(ctx, -900, -150, 1800, 300, 150); fillStroke(ctx, o.skin || '#f6f2ea', 10);
  ctx.save(); rrect(ctx, -900, -150, 1800, 300, 150); ctx.clip(); ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(-900, 50, 1800, 120); ctx.restore();
  rrect(ctx, -190, -220, 380, 440, 40); fillStroke(ctx, '#2b2a33', 10);
  rrect(ctx, -330, -230, 660, 460, 80); fillStroke(ctx, '#3a3946', 12);
  rrect(ctx, -280, -180, 560, 360, 50); fillStroke(ctx, o.screen || '#b9e6a0', 8);
  ctx.save(); rrect(ctx, -280, -180, 560, 360, 50); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.beginPath(); ctx.moveTo(-280, -180); ctx.lineTo(0, -180); ctx.lineTo(-180, 180); ctx.lineTo(-280, 180); ctx.fill(); ctx.restore();
  ctx.font = '700 130px Poppins'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = o.digit || '#1d2a18'; ctx.fillText(str, 0, 10);
  ctx.restore();
}
// T-Rex head, facing left; origin ~ at the eye; s = scale (head ~ 1300*s wide)
function rexHead(ctx, x, y, s, o = {}) {
  const jaw = o.jaw || 0, t = o.t || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip || 1), s); ctx.rotate(o.rot || 0);
  // neck
  ctx.beginPath(); ctx.moveTo(250, -180); ctx.quadraticCurveTo(700, -120, 900, 300); ctx.lineTo(900, 900); ctx.lineTo(200, 900); ctx.quadraticCurveTo(250, 400, 120, 200); ctx.closePath(); fillStroke(ctx, REX, 9);
  // lower jaw
  ctx.save(); ctx.translate(250, 150); ctx.rotate(-jaw * .45);
  ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(-980, -10); ctx.quadraticCurveTo(-1010, 60, -930, 90); ctx.quadraticCurveTo(-400, 160, 60, 150); ctx.closePath(); fillStroke(ctx, REX_B, 9);
  for (let i = 0; i < 9; i++) { const tx = -930 + i * 95; ctx.beginPath(); ctx.moveTo(tx, -8); ctx.lineTo(tx + 22, -70); ctx.lineTo(tx + 44, -8); ctx.closePath(); fillStroke(ctx, '#fff8e8', 5); }
  ctx.restore();
  if (jaw > .05) { ctx.beginPath(); ctx.moveTo(240, 120); ctx.lineTo(-900, 80); ctx.lineTo(-900, 80 + jaw * 380); ctx.lineTo(240, 160); ctx.closePath(); ctx.fillStyle = '#7a2630'; ctx.fill(); }
  // skull
  const skull = () => { ctx.beginPath(); ctx.moveTo(330, -120); ctx.quadraticCurveTo(250, -420, -100, -360); ctx.quadraticCurveTo(-600, -300, -1000, -170); ctx.quadraticCurveTo(-1080, -90, -1020, 60); ctx.lineTo(250, 140); ctx.quadraticCurveTo(380, 60, 330, -120); ctx.closePath(); };
  skull(); fillStroke(ctx, REX, 10);
  ctx.save(); skull(); ctx.clip(); ctx.fillStyle = REX_D; ctx.fillRect(-1100, 0, 1500, 200); ctx.fillStyle = 'rgba(30,60,10,.3)'; const R = rng(9); for (let i = 0; i < 18; i++) { circle(ctx, -800 + R() * 1100, -300 + R() * 260, 18 + R() * 20); ctx.fill(); } ctx.restore();
  for (let i = 0; i < 9; i++) { const tx = -980 + i * 105; ctx.beginPath(); ctx.moveTo(tx, 50); ctx.lineTo(tx + 25, 130); ctx.lineTo(tx + 50, 55); ctx.closePath(); fillStroke(ctx, '#fff8e8', 5); }
  // nostril
  ellipse(ctx, -930, -150, 34, 22, -.3); fillStroke(ctx, '#24301a', 6);
  // brow ridge + eye
  const er = 70, pd = o.pupil == null ? .35 : o.pupil;
  ellipse(ctx, 0, -170, er * 1.1, er); fillStroke(ctx, '#ffd23a', 8);
  ctx.save(); ellipse(ctx, 0, -170, er * 1.1, er); ctx.clip(); ellipse(ctx, (o.look || 0) * 25, -170, er * pd * .7, er * .95); ctx.fillStyle = INK; ctx.fill(); circle(ctx, -22, -200, 14); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-130, -240); ctx.quadraticCurveTo(0, -300 - (o.angry || 0) * 30, 120, -230); ctx.lineWidth = 22; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
  ctx.restore();
}
function giantFly(ctx, x, y, s, t, seed = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const fl = Math.sin(t * 60 + seed) * .5 + .5;
  ctx.globalAlpha = .55; for (const sd of [-1, 1]) for (const k of [0, 1]) { ellipse(ctx, sd * 230, -30 + k * 60 - fl * 50 * sd * 0, 230, 50 + fl * 25, sd * (.15 - k * .3 + fl * .2)); fillStroke(ctx, '#d6f2ff', 5); }
  ctx.globalAlpha = 1;
  for (let i = 0; i < 7; i++) { circle(ctx, 0, 40 + i * 55, 30 - i * 2); fillStroke(ctx, i % 2 ? '#2f7fa8' : '#3fb0a0', 5); }
  ellipse(ctx, 0, -10, 46, 56); fillStroke(ctx, '#2f7fa8', 6);
  for (const sd of [-1, 1]) { circle(ctx, sd * 36, -70, 40); fillStroke(ctx, '#d84a3a', 6); circle(ctx, sd * 30, -82, 12); ctx.fillStyle = '#fff'; ctx.fill(); }
  ctx.restore();
}
function germ(ctx, x, y, r, t, col = '#8ad04a', seed = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 3 + seed) * .3);
  const n = 9; ctx.beginPath(); for (let i = 0; i <= n * 2; i++) { const a = i / (n * 2) * TAU, rr = r * (i % 2 ? .82 : 1) * (1 + .05 * Math.sin(t * 8 + i)); i ? ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : ctx.moveTo(rr, 0); }
  ctx.closePath(); fillStroke(ctx, col, r * .08);
  for (const sd of [-1, 1]) { circle(ctx, sd * r * .3, -r * .1, r * .2); fillStroke(ctx, '#fff', r * .05); circle(ctx, sd * r * .25, -r * .05, r * .09); ctx.fillStyle = INK; ctx.fill(); }
  line(ctx, -r * .5, -r * .45, -r * .1, -r * .3, r * .07); line(ctx, r * .5, -r * .45, r * .1, -r * .3, r * .07);
  ctx.beginPath(); ctx.arc(0, r * .25, r * .3, .2, Math.PI - .2); ctx.lineWidth = r * .07; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}
function stream(ctx, y0, t, night = 0) {
  ctx.beginPath(); ctx.moveTo(-200, y0); ctx.quadraticCurveTo(540, y0 - 80, 1280, y0); ctx.lineTo(1280, y0 + 900); ctx.lineTo(-200, y0 + 900); ctx.closePath(); fillStroke(ctx, '#4fb0c0', 8);
  ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) { const yy = y0 + 70 + (i % 3) * 140 + Math.floor(i / 3) * 40, xx = ((i * 330 + t * 120) % 1500) - 200; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.quadraticCurveTo(xx + 50, yy - 14, xx + 110, yy); ctx.stroke(); }
  ctx.fillStyle = 'rgba(120,170,60,.35)'; for (let i = 0; i < 14; i++) { circle(ctx, (i * 173 + t * 60) % 1300 - 100, y0 + 120 + (i * 97) % 600, 10); ctx.fill(); }
  ctx.restore();
}
function glowEyes(ctx, x, y, s, a, blink = 0, col = '#ffe14d') {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
  for (const sd of [-1, 1]) { ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 30 * s; ellipse(ctx, x + sd * 34 * s, y, 20 * s, 12 * s * (1 - blink), sd * -.25); ctx.fillStyle = col; ctx.fill(); ctx.restore(); ellipse(ctx, x + sd * 34 * s, y, 4 * s, 10 * s * (1 - blink)); ctx.fillStyle = '#111'; ctx.fill(); }
  ctx.restore();
}
function scentLines(ctx, pts, t, a) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.setLineDash([26, 22]); ctx.lineDashOffset = -t * 160;
  for (let k = 0; k < 3; k++) { ctx.beginPath(); pts.forEach(([x, y], i) => { const yy = y + Math.sin(i * 1.7 + t * 3 + k) * 30 + k * 40; i ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); }); ctx.lineWidth = 12; ctx.strokeStyle = '#f2e27a'; ctx.lineCap = 'round'; ctx.stroke(); }
  ctx.restore();
}
function stars(ctx, a, t) { if (a <= 0) return; const R = rng(77); ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 60; i++) { const x = R() * 1300 - 100, y = R() * 900 - 100; circle(ctx, x, y, 2 + R() * 3 + Math.sin(t * 3 + i) * .8); ctx.fillStyle = '#fff8d0'; ctx.fill(); } ctx.restore(); }
function moon(ctx, x, y, r) { ctx.save(); ctx.shadowColor = '#fff6c8'; ctx.shadowBlur = 80; circle(ctx, x, y, r); ctx.fillStyle = '#fff6d6'; ctx.fill(); ctx.restore(); circle(ctx, x - r * .3, y - r * .2, r * .18); ctx.fillStyle = 'rgba(200,190,150,.5)'; ctx.fill(); circle(ctx, x + r * .3, y + r * .3, r * .12); ctx.fill(); }
function flash(ctx, a, col = '#fff') { if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(a); ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function fog(ctx, a, t, y = 1100) { if (a <= 0) return; for (let i = 0; i < 7; i++) puff(ctx, ((i * 210 + t * 30) % 1500) - 200, y + (i % 3) * 120, 220, t, '#e8efe0', 40 + i, a * .85); }
