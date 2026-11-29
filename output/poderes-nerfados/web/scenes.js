// ---------- 16:9 backgrounds ----------
const GROUND = 880;
const hh = (t, a = 4) => shake(t * .35, a, 1, 2);
function camOf(t, lt, o = {}) { const h = hh(t, o.drift ?? 4); return { x: (o.x ?? 960) + h[0] + (o.vx || 0) * lt, y: (o.y ?? 540) + h[1] + (o.vy || 0) * lt, z: (o.z ?? 1) + (o.vz ?? .02) * lt, r: o.r || 0 }; }
function skyGrad(ctx, top, bot, y0 = -300, y1 = 900) { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-3000, -3000, 8000, 8000); }
function hills(ctx, y, col, amp, seed, stroke = 'rgba(30,20,40,.35)') {
  const R = rng(seed); ctx.beginPath(); ctx.moveTo(-1500, 3000); let x = -1500; ctx.lineTo(x, y);
  while (x < 3500) { const w = 200 + R() * 300; ctx.quadraticCurveTo(x + w / 2, y - amp * (.4 + R()), x + w, y); x += w; }
  ctx.lineTo(3500, 3000); ctx.closePath(); fillStroke(ctx, col, 5, stroke);
}
function rock(ctx, x, y, s, col = '#9aa7a0', seed = 1) {
  const R = rng(seed); const pts = []; for (let i = 0; i < 7; i++) { const a = Math.PI + i / 6 * Math.PI; pts.push([x + Math.cos(a) * s * (.8 + R() * .3), y + Math.sin(a) * s * (.6 + R() * .5)]); }
  path(ctx, pts); fillStroke(ctx, col, 5); ctx.save(); path(ctx, pts); ctx.clip(); ctx.fillStyle = 'rgba(30,10,40,.18)'; ctx.fillRect(x + s * .1, y - s * 2, s * 2, s * 2); ctx.restore();
}
function groundPlane(ctx, col, col2) { const g = ctx.createLinearGradient(0, GROUND - 60, 0, 1400); g.addColorStop(0, col); g.addColorStop(1, col2); ctx.fillStyle = g; ctx.fillRect(-3000, GROUND - 40, 8000, 3000); line(ctx, -3000, GROUND - 40, 5000, GROUND - 40, 5, 'rgba(30,20,40,.3)'); }

// alien green world (DBZ-like but generic): teal sky, blue-green grass, round-top spires
function bgAlien(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .08); skyGrad(ctx, o.top || '#3fc7a6', o.bot || '#d8f5c8');
  applyCam(ctx, cam, .12); drawCloud(ctx, 300 + t * 8, 160, 90, 1, .8); drawCloud(ctx, 1500 + t * 6, 120, 70, 2, .8);
  applyCam(ctx, cam, .25); for (const [x, h] of [[200, 300], [520, 220], [1450, 340], [1750, 240], [-100, 260]]) { rrect(ctx, x - 40, GROUND - 40 - h, 80, h + 40, 30); fillStroke(ctx, '#7fb3a2', 5); circle(ctx, x, GROUND - 40 - h, 70); fillStroke(ctx, '#4f9f7e', 5); }
  applyCam(ctx, cam, .4); hills(ctx, GROUND - 80, '#5bb28b', 90, 3);
  applyCam(ctx, cam, 1); groundPlane(ctx, '#77c07a', '#3f8f5a');
  rock(ctx, 260, GROUND + 40, 70, '#9aa7a0', 2); rock(ctx, 1700, GROUND + 70, 90, '#8e9c95', 5);
}
function bgDesk(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .2); ctx.fillStyle = '#f3dcb4'; ctx.fillRect(-2000, -2000, 6000, 6000);
  // window
  rrect(ctx, 1240, 120, 460, 360, 14); fillStroke(ctx, '#8fd3f5', 10, '#6b4a33'); ctx.save(); rrect(ctx, 1240, 120, 460, 360, 14); ctx.clip(); drawCloud(ctx, 1400 + t * 6, 250, 60, 3); ctx.restore(); line(ctx, 1470, 120, 1470, 480, 10, '#6b4a33'); line(ctx, 1240, 300, 1700, 300, 10, '#6b4a33');
  // shelf of volumes
  rrect(ctx, 120, 160, 620, 26, 4); fillStroke(ctx, '#8a5a34', 5);
  const cols = ['#e0392f', '#2f63c9', '#f2b52a', '#3fa35b', '#7a4bc4', '#f07a1e', '#e04a7a'];
  for (let i = 0; i < 14; i++) { rrect(ctx, 140 + i * 42, 40 + (i % 3) * 6, 36, 120 - (i % 3) * 6, 4); fillStroke(ctx, cols[i % 7], 4); }
}
function deskFront(ctx) { rrect(ctx, -400, 760, 2800, 60, 8); fillStroke(ctx, '#b07445', 7); ctx.fillStyle = '#8a5a34'; ctx.fillRect(-400, 820, 2800, 600); line(ctx, -400, 822, 2400, 822, 5, 'rgba(30,20,10,.35)'); }
function paperSheet(ctx, x, y, w, h, rot = 0, draw) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rrect(ctx, -w / 2, -h / 2, w, h, 6); fillStroke(ctx, '#fffdf6', 5); if (draw) draw(ctx, w, h); ctx.restore(); }
function bgVoid(ctx, t, cam, c1 = '#2a1d4a', c2 = '#0b0816') {
  ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(960, 540, 100, 960, 540, 1200); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  applyCam(ctx, cam, .2); const R = rng(9); for (let i = 0; i < 160; i++) { const x = R() * 2600 - 340, y = R() * 1500 - 200, r = R() * 3 + .5; circle(ctx, x, y, r); ctx.fillStyle = `rgba(255,255,255,${.3 + .5 * Math.abs(Math.sin(t * 2 + i))})`; ctx.fill(); }
}
function bgTown(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .08); skyGrad(ctx, '#6cc3f2', '#fde8c8');
  applyCam(ctx, cam, .15); drawCloud(ctx, 400 + t * 6, 170, 80, 4); drawCloud(ctx, 1400 + t * 5, 120, 100, 5);
  applyCam(ctx, cam, .35); const R = rng(4); for (let i = 0; i < 12; i++) { const x = -300 + i * 230, h = 180 + R() * 200; rrect(ctx, x, GROUND - 60 - h, 200, h + 40, 6); fillStroke(ctx, mix('#e9c39a', '#bfe3f5', .5), 5); }
  applyCam(ctx, cam, 1); groundPlane(ctx, '#c9c2b8', '#9d958c');
  const houses = [[150, '#e86a4a'], [620, '#f2c230'], [1100, '#5aa0e0'], [1580, '#7cc47a']];
  for (const [x, c] of houses) {
    rrect(ctx, x - 190, GROUND - 400, 380, 360, 6); fillStroke(ctx, '#f7efe2', 6);
    path(ctx, [[x - 220, GROUND - 390], [x, GROUND - 560], [x + 220, GROUND - 390]]); fillStroke(ctx, c, 6);
    for (const wx of [-110, 50]) { rrect(ctx, x + wx, GROUND - 330, 70, 80, 6); fillStroke(ctx, '#9ed6f5', 5); }
    rrect(ctx, x - 40, GROUND - 170, 80, 130, 6); fillStroke(ctx, '#8a5a34', 5);
  }
}
function bgRoom(ctx, t, cam) {
  applyCam(ctx, cam, .3); ctx.fillStyle = '#d9cbb0'; ctx.fillRect(-3000, -3000, 8000, 8000);
  for (let i = -4; i < 14; i++) line(ctx, i * 180, -300, i * 180, GROUND - 40, 3, 'rgba(120,90,60,.15)');
  rrect(ctx, 1300, 200, 300, 220, 8); fillStroke(ctx, '#7fc9ee', 8, '#6b4a33');
  applyCam(ctx, cam, 1); groundPlane(ctx, '#a8784c', '#7b5434');
}
function seaBG(ctx, t, cam, hz = 560, o = {}) {
  applyCam(ctx, cam, .08); skyGrad(ctx, o.top || '#49a9ee', o.bot || '#fbe2bd', -200, hz);
  applyCam(ctx, cam, .12); drawCloud(ctx, 300 + t * 7, 170, 90, 1); drawCloud(ctx, 1300 + t * 5, 120, 110, 2); drawCloud(ctx, 1800 + t * 6, 260, 60, 3, .9);
  applyCam(ctx, cam, .5);
  const g = ctx.createLinearGradient(0, hz, 0, hz + 800); g.addColorStop(0, '#7fd3e0'); g.addColorStop(.3, '#18a3c0'); g.addColorStop(1, '#0b6f94'); ctx.fillStyle = g; ctx.fillRect(-3000, hz, 8000, 3000);
  const R = rng(42); ctx.strokeStyle = 'rgba(210,250,255,.55)'; ctx.lineCap = 'round';
  for (let i = 0; i < 140; i++) { const d = R(); const y = hz + 10 + d * d * 700; const sc = .3 + d * 1.6; const x = ((R() * 3200 + t * 14 * sc) % 3200) - 640; ctx.lineWidth = 2 + sc * 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 22 * sc, y - 6 * sc, x + 44 * sc, y); ctx.stroke(); }
}
function island(ctx, x, y, w) { ctx.beginPath(); ctx.ellipse(x, y, w, w * .22, 0, Math.PI, 0); fillStroke(ctx, '#e9cf8f', 6); ctx.beginPath(); ctx.ellipse(x - w * .1, y - w * .12, w * .7, w * .28, 0, Math.PI, 0); fillStroke(ctx, '#6cbf5a', 6); }
function splash(ctx, x, y, s, p) { if (p <= 0 || p >= 1) return; const R = rng(5); for (let i = 0; i < 12; i++) { const a = Math.PI * (1.1 + R() * .8); const d = easeOut(p) * s * (.6 + R() * .6); const yy = y + Math.sin(a) * d + p * p * s * .8; circle(ctx, x + Math.cos(a) * d, yy, s * .08 * (1 - p)); fillStroke(ctx, '#dff7ff', 3, '#1d6b8a'); } puff(ctx, x, y - s * .1 * p, s * .4 * (1 - p * .5), 0, '#e9fbff', 9, 1 - p); }
function dome(ctx, x, y, r, a = 1, t = 0) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
  ctx.beginPath(); ctx.arc(x, y, r, Math.PI, 0); ctx.closePath(); ctx.fillStyle = 'rgba(90,170,255,.22)'; ctx.fill();
  ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(140,210,255,.9)'; ctx.beginPath(); ctx.arc(x, y, r, Math.PI, 0); ctx.stroke();
  for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.ellipse(x, y, r, r * i / 4, 0, Math.PI, 0); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(160,220,255,.35)'; ctx.stroke(); }
  ctx.restore();
}
function vortex(ctx, x, y, r, t, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y);
  for (let k = 0; k < 5; k++) { ctx.beginPath(); for (let u = 0; u < 1; u += .01) { const ang = u * 9 + t * 6 + k * TAU / 5; const rr = r * (1 - u); const px = Math.cos(ang) * rr, py = Math.sin(ang) * rr * .9; u ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.lineWidth = r * .06; ctx.strokeStyle = k % 2 ? 'rgba(60,30,90,.85)' : 'rgba(150,110,200,.8)'; ctx.stroke(); }
  circle(ctx, 0, 0, r * .12); ctx.fillStyle = '#0b0610'; ctx.fill(); ctx.restore();
}
const C = (base, extra) => Object.assign({}, base, extra);
const walkLegs = (t, sp = 9, amp = .55) => ({ L: [Math.sin(t * sp) * amp + .05, -Math.max(0, Math.sin(t * sp + 1)) * .7], R: [-Math.sin(t * sp) * amp + .05, -Math.max(0, -Math.sin(t * sp + 1)) * .7] });
const walkArms = (t, sp = 9, amp = .6) => ({ L: [.3 - Math.sin(t * sp) * amp, -.3], R: [.3 + Math.sin(t * sp) * amp, -.3] });
