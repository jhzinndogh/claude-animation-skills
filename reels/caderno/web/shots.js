// ---------- characters & helpers ----------
const YOU = { cols: ['#2d3550', '#2d3550'], hat: 'none', belt: false };
const C = (b, e) => Object.assign({}, b, e);
const hh = (t, a = 4) => shake(t * .35, a, 1, 2);
const cam0 = (t, lt, z0 = 1, dz = .04, a = 3) => { const h = hh(t, a); return { x: 540 + h[0], y: 960 + h[1], z: z0 + lt * dz, r: Math.sin(t * .5) * .005 }; };
function fill(ctx, c) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = c; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function vgrad(ctx, top, bot, y0 = 0, y1 = H) { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600); }
function flash(ctx, a, col = '#fff') { if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(a); ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function rain(ctx, t, a = 1, n = 90) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.strokeStyle = 'rgba(200,225,255,.55)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  const R = rng(9); for (let i = 0; i < n; i++) { const x = R() * 1300 - 100, sp = 1800 + R() * 900, y = ((R() * 2200 + t * sp) % 2200) - 150; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 18, y + 70); ctx.stroke(); }
  ctx.restore();
}
// the black notebook (closed / open)
function notebook(ctx, x, y, s, rot = 0, glow = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  if (o.open) {
    rrect(ctx, -330, -230, 660, 460, 14); fillStroke(ctx, '#151217', 8);
    rrect(ctx, -315, -215, 305, 430, 6); fillStroke(ctx, '#f4efe2', 5); rrect(ctx, 10, -215, 305, 430, 6); fillStroke(ctx, '#f4efe2', 5);
    ctx.save(); ctx.globalAlpha = .35; for (let i = 0; i < 9; i++) { line(ctx, -290, -160 + i * 42, -35, -160 + i * 42, 2, '#8aa'); line(ctx, 35, -160 + i * 42, 290, -160 + i * 42, 2, '#8aa'); } ctx.restore();
    if (o.rules) { for (let i = 0; i < 6; i++) { ctx.globalAlpha = 1; line(ctx, -280, -150 + i * 42, -280 + 140 + ((i * 53) % 100), -150 + i * 42, 9, '#3a3438'); } }
    if (o.name) { const k = o.name; const pts = []; for (let i = 0; i <= 40 * k; i++) pts.push([40 + i * 6, -120 + Math.sin(i * 1.3) * 14 + Math.sin(i * .37) * 6]); if (pts.length > 1) { ctx.beginPath(); ctx.moveTo(...pts[0]); pts.forEach(p => ctx.lineTo(...p)); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); } }
    line(ctx, 0, -225, 0, 225, 8, '#0b090c');
  } else {
    rrect(ctx, -230, -310, 460, 620, 16); fillStroke(ctx, '#17141a', 8);
    ctx.save(); rrect(ctx, -230, -310, 460, 620, 16); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fillRect(-230, -310, 120, 620); ctx.restore();
    rrect(ctx, -230, -310, 40, 620, 10); ctx.fillStyle = '#0c0a0e'; ctx.fill();
    ctx.save(); if (glow > 0) { ctx.shadowColor = `rgba(255,255,255,${glow})`; ctx.shadowBlur = 50 * glow; }
    ctx.font = "600 86px Lora"; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = mix('#8d8794', '#ffffff', glow);
    ctx.fillText('DEATH', 15, -40); ctx.fillText('NOTE', 15, 60); ctx.restore();
  }
  ctx.restore();
}
function hand(ctx, x, y, s, rot = 0, sleeve = '#2d3550') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -70, 120, 140, 400, 30); fillStroke(ctx, sleeve, 7);
  ctx.beginPath(); ctx.roundRect(-75, -40, 150, 170, 60); fillStroke(ctx, HEAD, 7);
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.roundRect(-70 + i * 37, -120 + Math.abs(i - 1.5) * 14, 34, 110, 17); fillStroke(ctx, HEAD, 6); }
  ctx.beginPath(); ctx.roundRect(55, -10, 34, 100, 17); fillStroke(ctx, HEAD, 6);
  ctx.restore();
}
function roomBG(ctx, cam, dark = 0) {
  applyCam(ctx, cam, .5); vgrad(ctx, mix('#4a5fa8', '#121424', dark), mix('#6b7fc4', '#1a1c30', dark));
  // window
  rrect(ctx, 640, 380, 300, 380, 10); fillStroke(ctx, mix('#18264f', '#05060c', dark), 10); line(ctx, 790, 380, 790, 760, 10); line(ctx, 640, 570, 940, 570, 10);
  circle(ctx, 880, 450, 30); ctx.fillStyle = 'rgba(255,245,210,.85)'; ctx.fill();
  // poster
  rrect(ctx, 140, 420, 220, 300, 8); fillStroke(ctx, mix('#e9c46a', '#2a2620', dark), 7); star5(ctx, 250, 560, 60, .2, mix('#e76f51', '#2a1a16', dark));
  applyCam(ctx, cam, 1);
  ctx.fillStyle = mix('#7a4e3a', '#1a1210', dark); ctx.fillRect(-600, 1180, 2300, 1200);
  line(ctx, -600, 1180, 1700, 1180, 8);
}
function bed(ctx, x, y, dark = 0) { rrect(ctx, x - 330, y - 140, 660, 170, 22); fillStroke(ctx, mix('#e35d5d', '#2a1414', dark), 8); rrect(ctx, x - 330, y - 200, 200, 90, 30); fillStroke(ctx, mix('#f5f0e6', '#333', dark), 7); rrect(ctx, x - 350, y + 20, 700, 50, 10); fillStroke(ctx, mix('#6b3f2a', '#140c08', dark), 7); }
function desk(ctx, x, y, dark = 0) { rrect(ctx, x - 380, y, 760, 50, 8); fillStroke(ctx, mix('#b07a4f', '#20150e', dark), 8); rrect(ctx, x - 340, y + 50, 40, 400, 6); fillStroke(ctx, mix('#8a5a38', '#1a100a', dark), 7); rrect(ctx, x + 300, y + 50, 40, 400, 6); fillStroke(ctx, mix('#8a5a38', '#1a100a', dark), 7); }
function phone(ctx, x, y, s, rot, t, red = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -120, -230, 240, 460, 34); fillStroke(ctx, '#1b1b22', 8);
  rrect(ctx, -100, -200, 200, 400, 14); ctx.fillStyle = mix('#eef2f8', '#ff2b2b', red); ctx.fill();
  rrect(ctx, -100, -200, 200, 70, [14, 14, 0, 0]); ctx.fillStyle = '#d62828'; ctx.fill();
  text(ctx, 'URGENTE', 0, -165, 34, '#fff', INK, 0);
  rrect(ctx, -80, -110, 160, 120, 8); ctx.fillStyle = '#9aa7bd'; ctx.fill(); circle(ctx, 0, -70, 26); ctx.fillStyle = '#56607a'; ctx.fill(); rrect(ctx, -40, -40, 80, 50, 20); ctx.fill();
  for (let i = 0; i < 4; i++) { rrect(ctx, -80, 40 + i * 36, 160 - (i % 2) * 50, 16, 8); ctx.fillStyle = '#b4bccb'; ctx.fill(); }
  ctx.restore();
}
function eyesGlow(ctx, x, y, s, open = 1, t = 0) {
  for (const sd of [-1, 1]) {
    ctx.save(); ctx.translate(x + sd * 150 * s, y); ctx.scale(s, s * Math.max(.04, open));
    ctx.shadowColor = '#ffd400'; ctx.shadowBlur = 80; ellipse(ctx, 0, 0, 110, 70, sd * -.15); ctx.fillStyle = '#ffd92e'; ctx.fill();
    ctx.shadowBlur = 0; ellipse(ctx, 0, 0, 14, 60); ctx.fillStyle = '#c40d0d'; ctx.fill();
    ctx.restore();
  }
}
function stopwatch(ctx, x, y, s, secs, red = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -40, -330, 80, 70, 12); fillStroke(ctx, '#c9ccd4', 7);
  circle(ctx, 0, 0, 270); fillStroke(ctx, '#d8dbe2', 12); circle(ctx, 0, 0, 225); fillStroke(ctx, mix('#ffffff', '#ffd9d9', red), 8);
  const a = secs / 60 * TAU; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 210, -Math.PI / 2, -Math.PI / 2 + a); ctx.closePath(); ctx.fillStyle = `rgba(214,40,40,${.25 + red * .4})`; ctx.fill();
  line(ctx, 0, 0, Math.sin(a) * 190, -Math.cos(a) * 190, 12, '#d62828'); circle(ctx, 0, 0, 18); ctx.fillStyle = INK; ctx.fill();
  rrect(ctx, -140, 70, 280, 100, 18); fillStroke(ctx, '#18161c', 6);
  text(ctx, '00:' + String(Math.floor(secs)).padStart(2, '0'), 0, 122, 76, '#ff4d4d', INK, 0);
  ctx.restore();
}
function keyCap(ctx, str, lt0, lt, y = 1345, col = '#fff', size = 92) {
  const k = clamp((lt - lt0) / .12); if (k <= 0) return; const sc = .7 + .3 * backOut(k);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(540, y); ctx.scale(sc, sc);
  ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 6; text(ctx, str, 0, 0, size, col, '#111', 16);
  ctx.shadowColor = 'transparent'; text(ctx, str, 0, 0, size, col, '#111', 0); ctx.restore();
}

const SHOTS = [];
// 0 — calendar 28 nov + notebook falls on wet asphalt
SHOTS.push({ start: 0, end: 2.1, tr: 'cut', draw(ctx, lt, t) {
  const cam = cam0(t, lt, 1.02, .05);
  applyCam(ctx, cam, .4); vgrad(ctx, '#1c2440', '#3b4a6e');
  applyCam(ctx, cam, 1);
  // asphalt
  ctx.fillStyle = '#2b2e36'; ctx.fillRect(-500, 1150, 2100, 1300); line(ctx, -500, 1150, 1600, 1150, 8);
  for (let i = 0; i < 5; i++) { rrect(ctx, 80 + i * 260 - (lt * 60) % 260, 1500, 140, 22, 8); ctx.fillStyle = '#d9c94a'; ctx.fill(); }
  ellipse(ctx, 560, 1330, 300, 40); ctx.fillStyle = 'rgba(140,170,220,.25)'; ctx.fill();
  // calendar page
  const cy = kf(lt, [[0, 0], [.9, 0], [1.3, -40]]);
  ctx.save(); ctx.translate(540, 600 + cy); ctx.rotate(-.04);
  rrect(ctx, -260, -300, 520, 560, 18); fillStroke(ctx, '#f7f3ea', 9);
  rrect(ctx, -260, -300, 520, 130, [18, 18, 0, 0]); fillStroke(ctx, '#d62828', 9);
  text(ctx, 'NOVEMBRO', 0, -235, 62, '#fff', INK, 0);
  const pulse = 1 + Math.sin(lt * 9) * .03; ctx.save(); ctx.scale(pulse, pulse); text(ctx, '28', 0, 40, 270, '#d62828', INK, 10); ctx.restore();
  ctx.restore();
  // falling notebook
  const fy = kf(lt, [[.6, -500], [1.35, 1250, easeIn]]), fr = kf(lt, [[.6, -.8], [1.35, .12, easeIn]]);
  const land = lt > 1.35 ? 1 : 0;
  if (land) { ctx.save(); ctx.translate(540, 1300); ctx.scale(1, .32); notebook(ctx, 0, 0, .55, .12); ctx.restore(); }
  else notebook(ctx, 540 + Math.sin(lt * 3) * 30, fy, .45, fr);
  const sp = inv(1.35, 1.8, lt); if (sp > 0 && sp < 1) { for (let i = 0; i < 9; i++) { const a = Math.PI + i / 8 * Math.PI; circle(ctx, 540 + Math.cos(a) * 260 * sp, 1300 + Math.sin(a) * 150 * sp - 80 * sp * (1 - sp) * 4, 14 * (1 - sp)); ctx.fillStyle = '#9fc2f0'; ctx.fill(); } }
  if (lt > 1.35) { const s = shake(lt, 14 * Math.max(0, 1 - (lt - 1.35) * 4)); ctx.translate(s[0], s[1]); }
  rain(ctx, t);
} });
// 1 — POV hand picks up the notebook, title glows
SHOTS.push({ start: 2.1, end: 4.4, tr: 'whip', draw(ctx, lt, t) {
  const cam = cam0(t, lt, 1.0, .07);
  applyCam(ctx, cam, .5); vgrad(ctx, '#232a40', '#2b2e36');
  applyCam(ctx, cam, 1);
  ctx.fillStyle = 'rgba(160,190,240,.12)'; for (let i = 0; i < 6; i++) { ellipse(ctx, 200 + i * 150, 1500 + (i % 2) * 200, 120, 25); ctx.fill(); }
  const up = kf(lt, [[.3, 0], [1.1, 1]]);
  const g = kf(lt, [[1.0, 0], [1.6, 1]]);
  const ny = lerp(1300, 900, up), rot = lerp(.14, -.04, up);
  if (g > 0) { ctx.save(); const rg = ctx.createRadialGradient(540, ny, 50, 540, ny, 700); rg.addColorStop(0, `rgba(255,255,255,${.25 * g})`); rg.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = rg; ctx.fillRect(-200, 0, 1500, 2200); ctx.restore(); }
  notebook(ctx, 540, ny, 1.15, rot, g);
  hand(ctx, lerp(900, 830, up), lerp(1900, ny + 420, kf(lt, [[0, 0], [.35, 1]])), 1.1, -.5);
  rain(ctx, t, .7);
  sparkle(ctx, 360, ny - 330, 60 * g, g * (1 - inv(1.6, 2.2, lt)));
} });
// 2 — "e se fosse você?" holding it in the rain
SHOTS.push({ start: 4.4, end: 7.2, tr: 'whip', draw(ctx, lt, t) {
  const cam = cam0(t, lt, 1.0, .05);
  applyCam(ctx, cam, .3); vgrad(ctx, '#1c2440', '#46557c');
  applyCam(ctx, cam, .6); for (let i = 0; i < 6; i++) { rrect(ctx, -60 + i * 210, 500 - (i * 97 % 260), 170, 900, 6); fillStroke(ctx, '#2a3150', 6); for (let j = 0; j < 8; j++) { rrect(ctx, -30 + i * 210 + (j % 2) * 70, 560 - (i * 97 % 260) + Math.floor(j / 2) * 110, 40, 60, 4); ctx.fillStyle = (i + j) % 3 ? '#f3d27a' : '#3a4266'; ctx.fill(); } }
  applyCam(ctx, cam, 1); ctx.fillStyle = '#2b2e36'; ctx.fillRect(-500, 1400, 2100, 900); line(ctx, -500, 1400, 1600, 1400, 8);
  drawStick(ctx, C(YOU, { x: 540, y: 1520, s: 900, headTilt: Math.sin(t * 2) * .04,
    face: { eyes: lt > 1 ? 'wide' : 'normal', look: [0, .6], mouth: 'o', browUp: 1 },
    arms: { L: { ik: [-.05, -.46] }, R: { ik: [.08, -.46], bend: -1 } },
    prop: (c, k) => { if (k === 'R') { c.save(); c.translate(.01, -.48); notebook(c, 0, 0, .00028, 0, .3); c.restore(); } } }));
  const q = kf(lt, [[.3, 0], [.6, 1, backOut]]); if (q > 0) { ctx.save(); ctx.translate(860, 420); ctx.rotate(Math.sin(t * 3) * .1); ctx.scale(q, q); text(ctx, '?', 0, 0, 260, '#ffd23a', INK, 14); ctx.restore(); }
  rain(ctx, t, .8);
  keyCap(ctx, 'e se fosse você?', .4, lt, 300);
} });
// 3 — laughing on the bed, flipping the rules
SHOTS.push({ start: 7.2, end: 10.1, tr: 'cut', draw(ctx, lt, t) {
  const cam = cam0(t, lt, 1.0, .05); roomBG(ctx, cam); bed(ctx, 540, 1320);
  const laugh = Math.sin(t * 22) * .5 + .5;
  drawStick(ctx, C(YOU, { x: 420, y: 1200, s: 620, bob: -laugh * .01, lean: -.08, headTilt: -.15 + laugh * .05,
    face: { eyes: 'happy', mouth: 'grin' }, legs: { L: [1.4, -1.4], R: [1.3, -1.2] }, arms: { L: [.9, -1.6], R: [1.6, -.9] } }));
  notebook(ctx, 700, 1000, .42, -.1, 0, { open: true, rules: true });
  const pf = (lt * 3) % 1; ctx.save(); ctx.translate(700, 1000); ctx.scale(Math.cos(pf * Math.PI), 1); rrect(ctx, 0, -95, 128, 180, 4); fillStroke(ctx, '#f4efe2', 4); ctx.restore();
  for (let i = 0; i < 3; i++) { const a = ((lt + i * .4) % 1.2) / 1.2; ctx.save(); ctx.globalAlpha = 1 - a; text(ctx, 'ha', 250 + i * 90, 640 - a * 180, 70, '#ffd23a', INK, 10); ctx.restore(); }
  rrect(ctx, 760, 760, 170, 120, 12); fillStroke(ctx, '#ff8fb1', 6); text(ctx, 'cosplay?', 845, 820, 34, INK, INK, 0);
} });
// 4 — writes a name while the phone shows breaking news
SHOTS.push({ start: 10.1, end: 14.0, tr: 'cut', draw(ctx, lt, t) {
  const cam = cam0(t, lt, 1.05, .06); roomBG(ctx, cam, .35); desk(ctx, 540, 1250, .3);
  const wr = kf(lt, [[1.6, 0], [3.6, 1, t => t]]);
  drawStick(ctx, C(YOU, { x: 300, y: 1500, s: 720, lean: .12,
    face: { eyes: 'normal', look: [.8, .5], mouth: 'flat', browAng: .25 },
    arms: { L: [1.2, -1.3], R: { ik: [.36 + wr * .14, -.36 + Math.sin(t * 30) * .006], bend: 1 } } }));
  notebook(ctx, 640, 1190, .45, .05, 0, { open: true, name: wr });
  // pen in hand
  ctx.save(); const px = 300 + (.36 + wr * .14) * 720 * 1, py = 1500 - .36 * 720; line(ctx, px, py, px + 50, py - 130, 14, '#e8e4dc'); line(ctx, px, py, px + 8, py - 20, 10, INK); ctx.restore();
  phone(ctx, 860, 880, .75, .12, t, 0);
} });
// 5 — 00:40, news flash red
SHOTS.push({ start: 14.0, end: 16.25, tr: 'whip', draw(ctx, lt, t) {
  const cam = cam0(t, lt, 1.0, .06);
  applyCam(ctx, cam, .5); vgrad(ctx, '#13121b', '#2a2233');
  applyCam(ctx, cam, 1);
  const secs = Math.min(40, kf(lt, [[0, 28], [1.75, 40, t => t]]));
  const hit = lt > 1.8 ? 1 : 0;
  stopwatch(ctx, 540, 820, 1.25, secs, hit);
  if (hit) { const s = shake(lt, 22 * Math.max(0, 1 - (lt - 1.8) * 3)); ctx.translate(s[0], s[1]); burst(ctx, 540, 820, 420, 13, '#ff3b3b'); stopwatch(ctx, 540, 820, 1.25, 40, 1); }
  flash(ctx, hit * Math.max(0, 1 - (lt - 1.8) * 3) * .8, '#ff2020');
  keyCap(ctx, '40 segundos', .2, lt, 1400, '#fff', 100);
} });
// 6 — giant yellow eyes in the dark corner
SHOTS.push({ start: 16.25, end: 18.4, tr: 'cut', draw(ctx, lt, t) {
  const cam = cam0(t, lt, 1.0, .07, 2); roomBG(ctx, cam, .9);
  const op = kf(lt, [[.3, 0], [.55, 1, backOut]]);
  eyesGlow(ctx, 640, 600, 1.15, op, t);
  drawStick(ctx, C(YOU, { x: 300, y: 1700, s: 760, lean: -.15, headTilt: -.1, squash: .97,
    face: { eyes: 'wide', look: [.8, -.6], mouth: 'o', browUp: 1.5 }, arms: { L: [2.2, .5], R: [2.4, .4] } }));
  sweat(ctx, 450, 990, 40, op);
  darkness(ctx, .2);
} });
// 7 — "1 semana": calendar pages flying
SHOTS.push({ start: 18.4, end: 21.3, tr: 'whip', draw(ctx, lt, t) {
  const cam = cam0(t, lt, 1.0, .05);
  applyCam(ctx, cam, .5); vgrad(ctx, '#3b2a4a', '#1b1424');
  applyCam(ctx, cam, 1);
  for (let i = 0; i < 7; i++) { const k = clamp((lt - .2 - i * .28) / .5); const x = 540 + (k > 0 ? (i % 2 ? 1 : -1) * k * 700 : 0), y = 700 - k * 300; ctx.save(); ctx.translate(x, y); ctx.rotate(k * (i % 2 ? 1.2 : -1.2)); rrect(ctx, -200, -230, 400, 440, 14); fillStroke(ctx, '#f7f3ea', 8); rrect(ctx, -200, -230, 400, 90, [14, 14, 0, 0]); fillStroke(ctx, '#d62828', 8); text(ctx, String(28 + 6 - i > 30 ? (28 + 6 - i) - 30 : 28 + 6 - i), 0, 40, 180, INK, INK, 0); ctx.restore(); }
  drawStick(ctx, C(YOU, { x: 540, y: 1700, s: 560, face: { eyes: 'wide', look: [0, -.5], mouth: 'frown', browAng: -.3 }, arms: { L: [.6, -.3], R: [.6, -.3] } }));
  sweat(ctx, 680, 1300, 34);
  keyCap(ctx, 'nem 1 semana', 1.9, lt, 300, '#ffd23a');
} });
// 8a — CCTV zoom
SHOTS.push({ start: 21.3, end: 22.65, tr: 'cut', draw(ctx, lt, t) {
  const z = kf(lt, [[0, 1], [1.3, 1.8]]); const cam = { x: 600, y: 1150, z, r: 0 };
  applyCam(ctx, cam, 1); vgrad(ctx, '#2c3140', '#41485a');
  ctx.fillStyle = '#353a46'; ctx.fillRect(-500, 1300, 2100, 1000);
  for (let i = 0; i < 4; i++) { rrect(ctx, 20 + i * 280, 300, 220, 1000, 4); fillStroke(ctx, '#4b5266', 6); }
  drawStick(ctx, C(YOU, { x: 600, y: 1420, s: 420, legs: walkLegsS(t), face: { eyes: 'normal', look: [-.6, 0], mouth: 'flat' } }));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(40,255,120,.08)'; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 8; const b = 90; [[b, b, 1, 1], [W - b, b, -1, 1], [b, H - b, 1, -1], [W - b, H - b, -1, -1]].forEach(([x, y, sx, sy]) => { ctx.beginPath(); ctx.moveTo(x, y + sy * 90); ctx.lineTo(x, y); ctx.lineTo(x + sx * 90, y); ctx.stroke(); });
  if (Math.floor(t * 2) % 2) { circle(ctx, 170, 250, 18); ctx.fillStyle = '#ff2b2b'; ctx.fill(); } text(ctx, 'REC  CAM 07', 360, 250, 44, '#fff', INK, 0);
  ctx.strokeStyle = '#ff3b3b'; ctx.lineWidth = 7; ctx.strokeRect(390, 520, 300, 400); ctx.restore();
} });
// 8b — browser history
SHOTS.push({ start: 22.65, end: 23.95, tr: 'cut', draw(ctx, lt, t) {
  const cam = cam0(t, lt, 1.0, .08);
  applyCam(ctx, cam, 1); vgrad(ctx, '#20263a', '#20263a');
  rrect(ctx, 90, 380, 900, 1060, 26); fillStroke(ctx, '#f4f6fa', 9);
  rrect(ctx, 90, 380, 900, 110, [26, 26, 0, 0]); fillStroke(ctx, '#d9dee8', 9);
  for (let i = 0; i < 3; i++) { circle(ctx, 150 + i * 50, 435, 15); ctx.fillStyle = ['#ff5f57', '#febc2e', '#28c840'][i]; ctx.fill(); }
  text(ctx, 'Histórico', 540, 560, 64, INK, INK, 0);
  const items = ['ataque cardíaco causa', 'criminoso morre ao vivo', 'como apagar histórico', 'shinigami existe?'];
  items.forEach((s, i) => { const k = clamp((lt - i * .2) / .15); if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; rrect(ctx, 140, 650 + i * 170, 800, 130, 16); fillStroke(ctx, i === 3 ? '#ffe1e1' : '#fff', 5); text(ctx, s, 540, 715 + i * 170, 44, INK, INK, 0); ctx.restore(); });
} });
// 8c — IP map trace
SHOTS.push({ start: 23.95, end: 26.85, tr: 'whip', draw(ctx, lt, t) {
  const z = kf(lt, [[0, 1], [2.4, 1.6]]); const cam = { x: 700, y: 1000, z, r: 0 };
  applyCam(ctx, cam, 1); ctx.fillStyle = '#0d1a2a'; ctx.fillRect(-1000, -1000, 3000, 4000);
  ctx.strokeStyle = 'rgba(60,180,255,.25)'; ctx.lineWidth = 3; for (let i = -10; i < 30; i++) { line(ctx, i * 80, -500, i * 80, 2500, 3, 'rgba(60,180,255,.18)'); line(ctx, -500, i * 80, 1600, i * 80, 3, 'rgba(60,180,255,.18)'); }
  ctx.fillStyle = '#17385a'; [[150, 500, 300, 380], [520, 300, 380, 520], [250, 1100, 420, 500], [720, 1000, 300, 600]].forEach(r => { rrect(ctx, ...r, 60); ctx.fill(); });
  const nodes = [[160, 300], [900, 420], [300, 900], [980, 1500], [700, 1000]]; const k = kf(lt, [[0, 0], [2.0, 4, t => t]]);
  for (let i = 0; i < 4; i++) { const p = clamp(k - i); if (p <= 0) break; const [a, b] = [nodes[i], nodes[i + 1]]; line(ctx, a[0], a[1], lerp(a[0], b[0], p), lerp(a[1], b[1], p), 9, '#ff4040'); circle(ctx, a[0], a[1], 18); ctx.fillStyle = '#ff4040'; ctx.fill(); }
  if (k >= 4) { const pk = 1 + Math.sin(t * 12) * .15; circle(ctx, 700, 1000, 60 * pk); fillStroke(ctx, 'rgba(255,40,40,.4)', 8, '#ff4040'); circle(ctx, 700, 1000, 16); ctx.fillStyle = '#fff'; ctx.fill(); }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); text(ctx, '187.64.' + (Math.floor(t * 40) % 255) + '.' + (Math.floor(t * 17) % 255), 540, 300, 64, '#7fe0ff', INK, 0); ctx.restore();
  if (k >= 4) keyCap(ctx, 'te achamos', 2.05, lt, 1400, '#ff5252');
} });
// 9a — paranoid at the blinds
SHOTS.push({ start: 26.85, end: 28.6, tr: 'cut', draw(ctx, lt, t) {
  const cam = cam0(t, lt, 1.1, .06, 6); applyCam(ctx, cam, 1); vgrad(ctx, '#0f1220', '#1a1d2e');
  rrect(ctx, 100, 350, 880, 1000, 10); fillStroke(ctx, '#2a3150', 10);
  const gap = 560;
  for (let i = 0; i < 12; i++) { const y = 380 + i * 80; if (Math.abs(y - gap) < 50) continue; rrect(ctx, 110, y, 860, 60, 6); fillStroke(ctx, '#cfc6b5', 5); }
  ctx.fillStyle = '#f3d27a'; ctx.fillRect(110, gap - 40, 860, 60);
  drawStick(ctx, C(YOU, { x: 560, y: 1950, s: 1500, face: { eyes: 'wide', look: [Math.sin(t * 5), 0], mouth: 'flat', browAng: -.2, pupil: .3 }, arms: { L: [2.0, -.4], R: [2.0, -.4] } }));
  // eye bags
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(560 + sd * .072 * 1500, 1950 - .77 * 1500 + 75, 50, .3, Math.PI - .3); ctx.lineWidth = 9; ctx.strokeStyle = '#6a4b7a'; ctx.stroke(); }
  sweat(ctx, 820, 700, 40);
} });
// 9b — distorted shadow on the wall
SHOTS.push({ start: 28.6, end: 30.4, tr: 'whip', draw(ctx, lt, t) {
  const cam = cam0(t, lt, 1.0, .06); roomBG(ctx, cam, .85);
  const g = kf(lt, [[0, 0], [1.5, 1]]);
  ctx.save(); ctx.translate(560, 1180); ctx.scale(1 + g * .4, 1 + g * .8); ctx.transform(1, 0, -.1 - g * .15, 1, 0, 0);
  drawStick(ctx, C(YOU, { x: 0, y: 0, s: 780, sil: 'rgba(5,0,10,.85)', shadow: false, arms: { L: [2.6 + Math.sin(t * 3) * .2, .8], R: [2.7, .9] } }));
  // horns / grin
  ctx.restore();
  ctx.save(); ctx.globalAlpha = g; ctx.translate(560 - g * 90, 1180 - 780 * .77 * (1 + g * .8)); ctx.beginPath(); ctx.arc(0, 0, 90, .2, Math.PI - .2); ctx.lineWidth = 12; ctx.strokeStyle = '#ff2b2b'; ctx.stroke(); circle(ctx, -50, -50, 16); ctx.fillStyle = '#ff2b2b'; ctx.fill(); circle(ctx, 50, -50, 16); ctx.fill(); ctx.restore();
  desk(ctx, 540, 1400, .8); notebook(ctx, 540, 1395, .3, 0, .2);
  drawStick(ctx, C(YOU, { x: 330, y: 1850, s: 620, face: { eyes: 'half', mouth: 'smirk', browAng: .4 }, arms: { L: [.3, -.1], R: [.4, -.2] } }));
  keyCap(ctx, 'paranoia', .9, lt, 1500, '#ff5252');
} });
// 10 — notebook on table: "sua sentença"
SHOTS.push({ start: 30.4, end: 34.6, tr: 'cut', draw(ctx, lt, t) {
  const cam = cam0(t, lt, 1.0, .05, 2);
  applyCam(ctx, cam, .5); vgrad(ctx, '#08070c', '#1c1620');
  applyCam(ctx, cam, 1);
  const lamp = ctx.createRadialGradient(540, 1000, 80, 540, 1000, 800); lamp.addColorStop(0, 'rgba(255,220,150,.35)'); lamp.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = lamp; ctx.fillRect(-200, 0, 1500, 2200);
  ctx.fillStyle = '#3a2618'; ctx.fillRect(-500, 1150, 2100, 1200); line(ctx, -500, 1150, 1600, 1150, 8);
  notebook(ctx, 540, 1300, .8, -.05, 0, { open: true, name: 1 });
  // the name turns into the writer's own: a red X over it near the end
  const s2 = kf(lt, [[3.0, 0], [3.4, 1]]);
  if (s2 > 0) { ctx.save(); ctx.globalAlpha = s2; line(ctx, 590, 1150, 820, 1240, 14, '#d62828'); line(ctx, 820, 1150, 590, 1240, 14, '#d62828'); ctx.restore(); flash(ctx, (1 - inv(3.0, 3.4, lt)) * .5 * (lt > 3.0 ? 1 : 0)); }
  ctx.save(); ctx.globalAlpha = .7; ctx.translate(540, 600); ctx.scale(1.2, 1.4); drawStick(ctx, C(YOU, { x: 0, y: 0, s: 600, sil: '#000', shadow: false })); ctx.restore();
  if (lt < 3.3) keyCap(ctx, 'não é um deus', 1.5, lt, 300);
  if (lt > 3.4) keyCap(ctx, 'é sua sentença', 3.4, lt, 300, '#ff5252');
} });
// 11 — pen trembling over a blank page, hard cut
SHOTS.push({ start: 34.6, end: 38.0, tr: 'cut', draw(ctx, lt, t) {
  const cam = { x: 540, y: 960, z: 1.15 + lt * .06, r: 0 };
  applyCam(ctx, cam, 1); ctx.fillStyle = '#f4efe2'; ctx.fillRect(-500, -500, 2100, 3000);
  ctx.save(); ctx.globalAlpha = .4; for (let i = 0; i < 20; i++) line(ctx, -200, 300 + i * 90, 1300, 300 + i * 90, 3, '#8aa'); ctx.restore();
  line(ctx, 180, -200, 180, 2400, 5, '#e08b8b');
  const tr = shake(t * 3, 6 + lt * 3, 3, 1);
  ctx.save(); ctx.translate(560 + tr[0], 1090 + tr[1]); ctx.rotate(-.55);
  rrect(ctx, -26, -760, 52, 680, 20); fillStroke(ctx, '#1a1820', 8); rrect(ctx, -26, -400, 52, 60, 6); ctx.fillStyle = '#c9a14a'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-26, -80); ctx.lineTo(26, -80); ctx.lineTo(0, -6); ctx.closePath(); fillStroke(ctx, '#d0d2d8', 6);
  ctx.restore();
  ellipse(ctx, 560, 1100, 30, 10); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fill();
  hand(ctx, 860 + tr[0], 520 + tr[1], 1.0, -.6);
  darkness(ctx, .15 + lt * .05);
  keyCap(ctx, 'você teria coragem?', .6, lt, 1500, '#fff', 86);
  if (lt > 2.75) fill(ctx, '#000');
} });
function walkLegsS(t, sp = 9, amp = .5) { return { L: [Math.sin(t * sp) * amp + .05, -Math.max(0, Math.sin(t * sp + 1)) * .7], R: [-Math.sin(t * sp) * amp + .05, -Math.max(0, -Math.sin(t * sp + 1)) * .7] }; }
