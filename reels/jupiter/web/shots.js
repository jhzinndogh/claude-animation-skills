// ---------- Júpiter 2011: VHS horror stick-figure reel ----------
const SHOTS = [];
const hat0 = { hat: 'none', belt: false };
const CREW = {
  speed: Object.assign({ cols: ['#d8312b', '#f6f1e8'], name: 'SPEED' }, hat0),
  caseoh: Object.assign({ cols: ['#f2b52a', '#f2b52a'], name: 'CASEOH' }, hat0),
  kreek: Object.assign({ cols: ['#3fa35b', '#3fa35b'], name: 'KREEKCRAFT' }, hat0),
  joe: Object.assign({ cols: ['#2f63c9', '#f6f1e8'], name: 'JOE' }, hat0),
  jynx: Object.assign({ cols: ['#7a4bc4', '#7a4bc4'], name: 'JYNXZI' }, hat0),
};
const ORDER = ['speed', 'caseoh', 'kreek', 'joe', 'jynx'];
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const RED = '#e0242b', GREEN = '#3dff7a';

// ---------- VHS + horror helpers ----------
function vhs(ctx, t, o = {}) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  // scanlines
  ctx.fillStyle = 'rgba(0,0,0,.18)'; for (let y = 0; y < H; y += 6) ctx.fillRect(0, y, W, 2);
  // tracking band
  const by = ((t * 260) % (H + 400)) - 200; const R = rng(Math.floor(t * 30) + 7);
  ctx.globalAlpha = .22 * (o.band ?? 1); ctx.fillStyle = '#fff';
  for (let i = 0; i < 40; i++) ctx.fillRect(R() * W, by + R() * 90, 20 + R() * 140, 2 + R() * 3);
  ctx.globalAlpha = 1;
  // occasional glitch tear
  if ((o.glitch || 0) > 0 && R() < o.glitch) { const y = R() * H; const h = 30 + R() * 120; ctx.drawImage(ctx.canvas, 0, y, W, h, (R() - .5) * 80, y, W, h); }
  if (o.rec !== false) {
    ctx.font = '700 44px Poppins'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fff'; ctx.fillText(o.label || 'PLAY ▶', 120, 260);
    if (Math.floor(t * 2) % 2 === 0) { circle(ctx, 880, 260, 16); ctx.fillStyle = RED; ctx.fill(); }
    ctx.fillStyle = '#fff'; ctx.textAlign = 'right'; ctx.fillText('REC', 860, 260);
    if (o.stamp) { ctx.textAlign = 'left'; ctx.font = '700 38px Poppins'; ctx.fillText(o.stamp, 120, 1530); }
  }
  ctx.restore();
}
function noise(ctx, f, a) { if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; const R = rng(f * 13 + 1); for (let i = 0; i < 900; i++) { const v = R() * 255 | 0; ctx.fillStyle = `rgb(${v},${v},${v})`; ctx.fillRect(R() * W, R() * H, 6 + R() * 30, 4 + R() * 6); } ctx.restore(); }
function flash(ctx, a, col = '#fff') { if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(a); ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function dark(ctx, a, col = '#000') { flash(ctx, a, col); }
function bg(ctx, top, bot) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-500, -500, W + 1000, H + 1000); }
function stampTxt(ctx, str, x, y, size, k, rot = -.15, col = RED) {
  if (k <= 0) return; const sc = 1 + 1.6 * (1 - easeOut(clamp(k * 3))); ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.globalAlpha = clamp(k * 4) * .92;
  ctx.font = `700 ${size}px Poppins`; const w = ctx.measureText(str).width + size * .8;
  ctx.lineWidth = size * .1; ctx.strokeStyle = col; ctx.strokeRect(-w / 2, -size * .75, w, size * 1.5);
  text(ctx, str, 0, 0, size, col); ctx.restore();
}
function spot(ctx, x, y, r, a = .92) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(x, y, r * .3, x, y, r); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function cam(ctx, x, y, z, rot = 0) { ctx.translate(540, 900); ctx.rotate(rot); ctx.scale(z, z); ctx.translate(-x, -y); }
function crew(ctx, k, o) { const c = CREW[k]; drawStick(ctx, C(c, Object.assign({ s: k === 'caseoh' ? 300 : 280, squash: 1 }, o))); if (k === 'caseoh' && !o.sil) {} }
function nameTag(ctx, k, x, y, size = 30, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.font = `700 ${size}px Poppins`; const w = ctx.measureText(CREW[k].name).width + 24; rrect(ctx, x - w / 2, y - size * .7, w, size * 1.4, 8); fillStroke(ctx, '#111', 0); text(ctx, CREW[k].name, x, y, size, '#fff'); ctx.restore(); }
function drawKey(ctx, x, y, s, rot, glow = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  if (glow) { ctx.shadowColor = '#ffe9a6'; ctx.shadowBlur = 60 * glow; }
  const col = glow ? '#ffe39a' : '#b9bcc4';
  circle(ctx, -60, 0, 34); fillStroke(ctx, col, 8); circle(ctx, -60, 0, 13); ctx.fillStyle = '#0b0b10'; ctx.fill(); ctx.stroke();
  path(ctx, [[-28, -9], [70, -9], [70, 9], [-28, 9]]); fillStroke(ctx, col, 8);
  path(ctx, [[40, 9], [40, 30], [52, 30], [52, 9]]); fillStroke(ctx, col, 7); path(ctx, [[58, 9], [58, 24], [68, 24], [68, 9]]); fillStroke(ctx, col, 7);
  ctx.restore();
}
function drawJupiter(ctx, x, y, r, t) {
  ctx.save(); circle(ctx, x, y, r); ctx.clip();
  const bands = ['#f0d9b5', '#c98a54', '#e9c391', '#a8633a', '#f3dfc0', '#c2774a', '#e6b985', '#9a5634', '#efd4ad'];
  bands.forEach((c, i) => { ctx.fillStyle = c; const yy = y - r + i * 2 * r / bands.length; ctx.beginPath(); ctx.moveTo(x - r, yy); for (let k = 0; k <= 20; k++) { const xx = x - r + k * r / 10; ctx.lineTo(xx, yy + Math.sin(k * .9 + i + t * .3) * r * .02); } ctx.lineTo(x + r, yy + 2 * r / bands.length + 4); ctx.lineTo(x - r, yy + 2 * r / bands.length + 4); ctx.fill(); });
  ellipse(ctx, x + r * .3, y + r * .28, r * .2, r * .11); ctx.fillStyle = '#b4472c'; ctx.fill();
  const g = ctx.createRadialGradient(x - r * .4, y - r * .4, r * .2, x, y, r * 1.05); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,0,10,.75)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  ctx.restore(); circle(ctx, x, y, r); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
}
function stars(ctx, seed, n = 160, drift = 0) { const R = rng(seed); ctx.fillStyle = '#fff'; for (let i = 0; i < n; i++) { const r = R() * 3 + .5; ctx.globalAlpha = .3 + R() * .7; ctx.fillRect((R() * 1600 - 260 + drift * (r)) , R() * 2200 - 140, r, r); } ctx.globalAlpha = 1; }
function drawRocket(ctx, x, y, s, fire = 0, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (fire > 0) { for (let i = 0; i < 3; i++) { const fl = 160 + Math.sin(t * 40 + i) * 30; ctx.beginPath(); ctx.moveTo(-40 + i * 40 - 22, 250); ctx.quadraticCurveTo(-40 + i * 40, 250 + fl * fire * 2, -40 + i * 40 + 22, 250); fillStroke(ctx, i === 1 ? '#fff3b0' : '#ff8a1e', 6); } }
  ctx.beginPath(); ctx.moveTo(0, -330); ctx.quadraticCurveTo(80, -200, 80, 0); ctx.lineTo(80, 240); ctx.lineTo(-80, 240); ctx.lineTo(-80, 0); ctx.quadraticCurveTo(-80, -200, 0, -330); fillStroke(ctx, '#eceae4', 10);
  ctx.beginPath(); ctx.moveTo(80, 120); ctx.lineTo(150, 260); ctx.lineTo(80, 240); fillStroke(ctx, RED, 10); ctx.beginPath(); ctx.moveTo(-80, 120); ctx.lineTo(-150, 260); ctx.lineTo(-80, 240); fillStroke(ctx, RED, 10);
  circle(ctx, 0, -90, 34); fillStroke(ctx, '#2a3550', 10); text(ctx, 'NASA', 0, 60, 40, '#1d2a6b', INK, 0, 'Poppins', 700); ctx.restore();
}
function drawShip(ctx, x, y, s, rot = 0, broken = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -220, -60, 380, 120, 50); fillStroke(ctx, '#dcdad2', 10);
  ctx.beginPath(); ctx.moveTo(160, -50); ctx.quadraticCurveTo(260, 0, 160, 50); fillStroke(ctx, '#dcdad2', 10);
  for (let i = 0; i < 4; i++) { circle(ctx, -150 + i * 70, 0, 18); fillStroke(ctx, broken ? '#2a0d0d' : '#ffd36b', 7); }
  path(ctx, [[-220, -60], [-300, -140], [-260, -40]]); fillStroke(ctx, '#9aa1ad', 9); path(ctx, [[-220, 60], [-300, 140], [-260, 40]]); fillStroke(ctx, '#9aa1ad', 9);
  if (broken) { path(ctx, [[0, -62], [-30, -10], [20, 10], [-10, 62]], false); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke(); }
  ctx.restore();
}
function drawPhoto(ctx, t, fade = [0, 0, 0, 0, 0], stamps = [0, 0, 0, 0, 0], crack = 0) {
  // polaroid with five friends hugging
  const pw = 820, ph = 900;
  const half = (side) => {
    ctx.save();
    rrect(ctx, -pw / 2, -ph / 2, pw, ph, 10); fillStroke(ctx, '#ede6d6', 8);
    ctx.save(); rrect(ctx, -pw / 2 + 40, -ph / 2 + 40, pw - 80, ph - 200, 4); ctx.clip();
    bg(ctx, '#7a8fa0', '#c9b796'); ctx.fillStyle = '#6d7b55'; ctx.fillRect(-500, 140, 1000, 400);
    drawRocket(ctx, 260, -60, .5);
    const xs = [-270, -135, 0, 135, 270];
    ORDER.forEach((k, i) => crew(ctx, k, { x: xs[i], y: 300, s: k === 'caseoh' ? 250 : 220, shadow: false, arms: { L: [1.9, -.3], R: [1.9, -.3] }, face: { eyes: 'happy', mouth: 'grin' } }));
    ORDER.forEach((k, i) => { if (fade[i] > 0) { circle(ctx, xs[i], 300 - 215 * (k === 'caseoh' ? 250 / 220 : 1) * .78, 62); ctx.fillStyle = `rgba(8,6,8,${fade[i] * .93})`; ctx.fill(); } });
    ctx.fillStyle = 'rgba(120,80,30,.25)'; ctx.fillRect(-500, -500, 1000, 1000);
    ctx.restore();
    ORDER.forEach((k, i) => stampTxt(ctx, 'DESAPARECIDO', xs[i], 120 - 120 * (i % 2), 26, stamps[i], -.35 + i * .12));
    ctx.restore();
  };
  if (!crack) { half(); return; }
  const g = easeIn(clamp(crack)) * 140;
  [-1, 1].forEach(sd => { ctx.save(); ctx.translate(sd * g, 0); ctx.rotate(sd * g * .0016); ctx.beginPath(); const zz = [[0, -ph / 2 - 10], [30, -300], [-25, -120], [35, 40], [-20, 220], [15, ph / 2 + 10]]; ctx.moveTo(sd * 600, -ph); zz.forEach(p => ctx.lineTo(p[0], p[1])); ctx.lineTo(sd * 600, ph); ctx.closePath(); ctx.clip(); half(); ctx.restore(); });
}
function monitorFrame(ctx, x, y, w, h) { rrect(ctx, x - 20, y - 20, w + 40, h + 40, 30); fillStroke(ctx, '#2b2d33', 10); rrect(ctx, x, y, w, h, 12); fillStroke(ctx, '#03100a', 6); }
function ekg(ctx, x, y, w, t, phase, dead, col = GREEN) {
  ctx.beginPath(); for (let i = 0; i <= 120; i++) { const px = x + i / 120 * w; const tt = (i / 120 + t * .6 + phase) % 1; let v = 0; const local = px > x + w * dead; if (!local || dead >= 1) { const b = (tt * 3) % 1; v = b > .45 && b < .5 ? -50 : b > .5 && b < .55 ? 40 : b > .55 && b < .58 ? -12 : 0; } if (i === 0) ctx.moveTo(px, y + v); else ctx.lineTo(px, y + v); }
  ctx.lineWidth = 6; ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16; ctx.stroke(); ctx.shadowBlur = 0;
}
function folder(ctx, x, y, s, label, k) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); path(ctx, [[-300, -200], [-120, -200], [-90, -240], [300, -240], [300, 200], [-300, 200]]); fillStroke(ctx, '#c9a66b', 9); rrect(ctx, -250, -150, 500, 300, 6); fillStroke(ctx, '#efe7d6', 6); for (let i = 0; i < 5; i++) { ctx.fillStyle = '#9b937f'; ctx.fillRect(-210, -100 + i * 45, 300 + (i * 57) % 120, 14); } if (label) text(ctx, label, 0, -200, 34, '#3a2a12'); ctx.restore(); }
function helmet(ctx, k, x, y, s) { ctx.save(); circle(ctx, x, y, s); ctx.fillStyle = 'rgba(170,220,255,.18)'; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = '#e8e8e8'; ctx.stroke(); ctx.restore(); }
const WHIP = 'whip', CUT = 'cut';

// 0: VHS photo, AGOSTO DE 2011 blinking
SHOTS.push({ start: 0, end: 3.0, tr: CUT, draw(ctx, lt, t) {
  bg(ctx, '#140f0c', '#050304');
  const z = kf(lt, [[0, 1.25], [3, 1.08]]); cam(ctx, 0, 0, z, -.03);
  drawPhoto(ctx, lt);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (Math.floor(lt * 3) % 2 === 0 || lt > 2) text(ctx, 'AGOSTO DE 2011', 540, 330, 92, RED, '#000', 10);
  vhs(ctx, t, { stamp: 'AGO 14 2011  03:12', glitch: .15 }); noise(ctx, Math.floor(t * 30), lt < .25 ? .9 : 0);
} });
// 1: faces darken, DESAPARECIDO
SHOTS.push({ start: 3.0, end: 6.12, tr: CUT, draw(ctx, lt, t) {
  bg(ctx, '#140f0c', '#050304');
  const z = kf(lt, [[0, 1.08], [3.1, 1.28]]); cam(ctx, 0, kf(lt, [[0, 0], [3, -60]]), z);
  const ti = [.3, 0, .9, 1.5, 2.1], idx = [0, -1, 2, 3, 4];
  const fade = ORDER.map((k, i) => k === 'caseoh' ? 0 : clamp((lt - ti[i]) / .4)); const st = ORDER.map((k, i) => k === 'caseoh' ? 0 : clamp((lt - ti[i] - .15) / .6));
  drawPhoto(ctx, lt, fade, st);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (lt > 2.4) { const k = clamp((lt - 2.4) / .3); ctx.save(); ctx.globalAlpha = k; const g = ctx.createRadialGradient(540, 700, 30, 540, 700, 260); g.addColorStop(0, 'rgba(255,230,150,.45)'); g.addColorStop(1, 'rgba(255,230,150,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  vhs(ctx, t, { stamp: 'AGO 14 2011  03:12', glitch: .1 });
} });
// 2: only one came back
SHOTS.push({ start: 6.12, end: 8.12, tr: CUT, draw(ctx, lt, t) {
  bg(ctx, '#07070b', '#000');
  const z = kf(lt, [[0, 1], [2, 1.15]]); cam(ctx, 540, 900, z);
  const xs = [160, 350, 540, 730, 920];
  ORDER.forEach((k, i) => { if (k === 'caseoh') return; drawStick(ctx, C(CREW[k], { x: xs[i] < 540 ? xs[i] - 40 : xs[i] + 40, y: 1150, s: 260, sil: '#16161c', alpha: 1 - clamp(lt / 1.6) * .8, shadow: false })); });
  ctx.save(); ctx.globalAlpha = .5; path(ctx, [[480, -100], [600, -100], [720, 1200], [360, 1200]]); ctx.fillStyle = '#fff1c4'; ctx.fill(); ctx.restore();
  crew(ctx, 'caseoh', { x: 540, y: 1180, s: 320, face: { eyes: 'wide', mouth: 'flat', look: [0, .2] }, arms: { L: [.15, 0], R: [.15, 0] } });
  nameTag(ctx, 'caseoh', 540, 1230, 30, clamp((lt - .4) * 3));
  vhs(ctx, t, { label: 'PLAY ▶', glitch: .05 });
} });
// 3: childhood, B&W, looking at night sky
SHOTS.push({ start: 8.12, end: 11.4, tr: CUT, draw(ctx, lt, t) {
  ctx.filter = 'grayscale(1) contrast(1.1)';
  const [hx, hy] = handheld(lt, 6); cam(ctx, 540 + hx, 900 + hy + kf(lt, [[0, 60], [3.3, -40]]), 1.05);
  bg(ctx, '#0c1430', '#2c3d6a'); stars(ctx, 4, 200); circle(ctx, 820, 330, 70); ctx.fillStyle = '#f4f0dc'; ctx.fill();
  ctx.fillStyle = '#1d2a2a'; ctx.fillRect(-300, 1180, 1700, 800);
  const xs = [190, 360, 540, 720, 890];
  ORDER.forEach((k, i) => crew(ctx, k, { x: xs[i], y: 1180, s: 250, face: { eyes: 'round', mouth: 'o', look: [0, -1] }, headTilt: -.25, arms: i === 2 ? { L: [.3, 0], R: [2.8, .1] } : { L: [.3, -.1], R: [.3, -.1] }, bob: Math.sin(lt * 3 + i) * .006 }));
  ctx.filter = 'none';
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(120,90,40,.18)'; ctx.fillRect(0, 0, W, H);
  vhs(ctx, t, { stamp: 'ARQUIVO 1999', rec: true });
} });
// 4: mission files with names
SHOTS.push({ start: 11.4, end: 15.48, tr: CUT, draw(ctx, lt, t) {
  bg(ctx, '#2a2420', '#120e0c');
  const times = [0, .55, 1.25, 1.95, 2.4]; // Speed, CaseOh, KreekCraft, Joe, Jynxzi
  let cur = 0; times.forEach((tt, i) => { if (lt >= tt) cur = i; });
  for (let i = 0; i <= cur; i++) {
    const k = clamp((lt - times[i]) / .18); const R = rng(i + 3);
    ctx.save(); ctx.translate(540 + (R() - .5) * 60 + (1 - easeOut(k)) * 900, 860 + (R() - .5) * 60); ctx.rotate((R() - .5) * .14);
    rrect(ctx, -380, -470, 760, 940, 10); fillStroke(ctx, '#efe7d6', 8);
    text(ctx, 'NASA  PROJETO J-11', 0, -400, 40, '#1d2a6b'); text(ctx, 'FICHA DE TRIPULANTE', 0, -345, 30, '#555');
    rrect(ctx, -300, -290, 280, 320, 6); fillStroke(ctx, '#cfd5d9', 6);
    ctx.save(); rrect(ctx, -300, -290, 280, 320, 6); ctx.clip(); crew(ctx, ORDER[i], { x: -160, y: 230, s: 300, shadow: false, face: { eyes: 'normal', mouth: 'flat' } }); ctx.restore();
    text(ctx, 'NOME', 150, -250, 30, '#777'); text(ctx, CREW[ORDER[i]].name, 150, -195, CREW[ORDER[i]].name.length > 8 ? 40 : 56, '#111');
    text(ctx, 'Nº 0' + (i + 1), 150, -120, 34, '#444');
    for (let j = 0; j < 5; j++) { ctx.fillStyle = '#b5ae9c'; ctx.fillRect(-300, 90 + j * 50, 560 - (j * 73) % 200, 16); }
    stampTxt(ctx, 'APROVADO', 140, 300, 50, clamp((lt - times[i] - .2) / .5), -.2, '#2a8a3c');
    ctx.restore();
  }
  vhs(ctx, t, { stamp: 'ARQUIVO NASA', glitch: .05 });
} });
// 5: NASA secret project
SHOTS.push({ start: 15.48, end: 19.12, tr: WHIP, draw(ctx, lt, t) {
  bg(ctx, '#0e1626', '#05070c');
  const z = kf(lt, [[0, 1.2], [3.6, 1]]); cam(ctx, 540, 860, z);
  folder(ctx, 540, 760, 1.25, 'PROJETO J-11', 1);
  text(ctx, 'EXPLORAÇÃO', 540, 690, 60, '#3a2a12'); text(ctx, 'TRIPULADA', 540, 770, 60, '#3a2a12');
  stampTxt(ctx, 'ULTRASSECRETO', 540, 950, 70, clamp((lt - .9) / .5), -.18);
  ctx.setTransform(1, 0, 0, 1, 0, 0); spot(ctx, 540, 820, 760, .85);
  vhs(ctx, t, { stamp: 'NASA  1998' });
} });
// 6: training hidden
SHOTS.push({ start: 19.12, end: 21.52, tr: CUT, draw(ctx, lt, t) {
  bg(ctx, '#1b1d22', '#0a0b0e'); const [hx, hy] = handheld(lt, 5); cam(ctx, 540 + hx, 900 + hy, 1.05);
  ctx.fillStyle = '#25262c'; ctx.fillRect(-300, 1180, 1700, 900);
  const xs = [170, 355, 540, 725, 910];
  ORDER.forEach((k, i) => { const j = Math.sin(lt * 9 + i * .7); crew(ctx, k, { x: xs[i], y: 1180, s: 270, face: { eyes: 'squint', mouth: 'teeth' }, arms: { L: [1.4 + j * 1.2, -.2], R: [1.4 + j * 1.2, -.2] }, legs: { L: [.2 + j * .2, -.05], R: [.2 + j * .2, -.05] }, bob: -Math.abs(j) * .03 }); });
  // hanging lamp
  line(ctx, 540, -200, 540, 300, 6, '#555'); path(ctx, [[470, 300], [610, 300], [650, 360], [430, 360]]); fillStroke(ctx, '#333', 6);
  ctx.setTransform(1, 0, 0, 1, 0, 0); spot(ctx, 540, 900, 700, .9);
  // calendar
  const yr = 2003 + Math.min(8, Math.floor(lt * 4)); text(ctx, String(yr), 540, 440, 120, '#fff', '#000', 12);
  vhs(ctx, t, { stamp: 'TREINO ' + yr });
} });
// 7: newspaper "sonda vazia"
SHOTS.push({ start: 21.52, end: 23.8, tr: CUT, draw(ctx, lt, t) {
  bg(ctx, '#1a1612', '#000'); const r = kf(lt, [[0, 1.4], [.35, 0, easeOut]]);
  cam(ctx, 540, 860, kf(lt, [[0, 3], [.35, 1.05, easeOut], [2.3, 1.12]]), r * 2);
  rrect(ctx, 100, 300, 880, 1080, 4); fillStroke(ctx, '#e8e1cf', 8);
  text(ctx, 'O DIÁRIO', 540, 380, 70, '#111', INK, 0, 'Lora', 700); ctx.fillStyle = '#111'; ctx.fillRect(140, 430, 800, 6);
  text(ctx, 'NASA LANÇA', 540, 520, 84, '#111'); text(ctx, 'SONDA VAZIA', 540, 620, 84, '#111'); text(ctx, 'RUMO A JÚPITER', 540, 710, 50, '#8a1d1d');
  rrect(ctx, 150, 760, 380, 420, 4); fillStroke(ctx, '#7a7f86', 5); drawRocket(ctx, 340, 990, .45);
  for (let j = 0; j < 10; j++) { ctx.fillStyle = '#9b937f'; ctx.fillRect(560, 780 + j * 40, 360 - (j * 41) % 90, 14); }
  vhs(ctx, t, { stamp: 'AGO 05 2011' }); flash(ctx, 1 - lt / .2);
} });
// 8: rocket launch at night in rain
SHOTS.push({ start: 23.8, end: 25.88, tr: WHIP, draw(ctx, lt, t) {
  const [sx, sy] = shake(lt, 10, 2); cam(ctx, 540 + sx, 900 + sy, 1);
  bg(ctx, '#050812', '#16203a');
  ctx.fillStyle = '#0b0d12'; ctx.fillRect(-300, 1300, 1700, 800);
  const ry = 1040 - easeIn(clamp(lt / 2.2)) * 900;
  path(ctx, [[360, 1300], [400, 400], [420, 400], [400, 1300]]); fillStroke(ctx, '#2a2d35', 6);
  puff(ctx, 420, 1330, 220, lt, '#bfb7a8', 2); puff(ctx, 720, 1320, 200, lt, '#a59d90', 5);
  drawRocket(ctx, 560, ry, .95, 1, lt);
  ctx.save(); ctx.globalAlpha = .5; const g = ctx.createRadialGradient(560, ry + 400, 20, 560, ry + 400, 600); g.addColorStop(0, 'rgba(255,160,60,.8)'); g.addColorStop(1, 'rgba(255,160,60,0)'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2500); ctx.restore();
  // rain
  ctx.setTransform(1, 0, 0, 1, 0, 0); const R = rng(Math.floor(t * 30) + 1); ctx.strokeStyle = 'rgba(190,210,255,.45)'; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i < 160; i++) { const x = R() * W, y = R() * H; ctx.moveTo(x, y); ctx.lineTo(x - 18, y + 70); } ctx.stroke();
  flash(ctx, (Math.sin(lt * 3) > .97 ? .5 : 0));
  vhs(ctx, t, { stamp: 'AGO 05 2011  23:58' });
} });
// 9: cabin, five laughing on radio
SHOTS.push({ start: 25.88, end: 28.3, tr: CUT, draw(ctx, lt, t) {
  const [hx, hy] = handheld(lt, 7); cam(ctx, 540 + hx, 900 + hy, kf(lt, [[0, 1.1], [2.4, 1.0]]));
  bg(ctx, '#2c3038', '#16181d');
  rrect(ctx, 0, 240, 1080, 700, 60); fillStroke(ctx, '#3a3f49', 10);
  circle(ctx, 540, 520, 160); fillStroke(ctx, '#050812', 12); ctx.save(); circle(ctx, 540, 520, 160); ctx.clip(); stars(ctx, 9, 60, lt * 20); circle(ctx, 610, 560, 40); ctx.fillStyle = '#c1502e'; ctx.fill(); ctx.restore();
  for (let i = 0; i < 6; i++) { circle(ctx, 120 + i * 30, 330, 9); ctx.fillStyle = i % 2 ? '#3dff7a' : '#ffb000'; ctx.fill(); }
  const xs = [140, 330, 540, 750, 940];
  ORDER.forEach((k, i) => { const l = Math.sin(lt * 14 + i * 2); crew(ctx, k, { x: xs[i], y: 1240, s: k === 'caseoh' ? 330 : 300, face: { eyes: 'happy', mouth: 'grin' }, lean: l * .04, bob: Math.abs(l) * -.01, arms: i === 0 ? { L: [.3, -.1], R: [2.2, -1.6] } : { L: [.6 + l * .2, -1.2], R: [.6 - l * .2, -1.2] } }); helmet(ctx, k, xs[i], 1240 - (k === 'caseoh' ? 330 : 300) * .78, 82); });
  vhs(ctx, t, { stamp: 'DIA 41  CAM 02' });
} });
// 10: ship passes Mars toward Jupiter
SHOTS.push({ start: 28.3, end: 30.32, tr: CUT, draw(ctx, lt, t) {
  bg(ctx, '#020208', '#05050f'); stars(ctx, 21, 220, -lt * 30);
  const z = kf(lt, [[0, .9], [2, 1.05]]); cam(ctx, 540, 900, z);
  drawJupiter(ctx, 700, 420, 300 + lt * 30, lt);
  circle(ctx, 200 - lt * 120, 1300, 120); fillStroke(ctx, '#c1502e', 8);
  drawShip(ctx, lerp(150, 700, ease(lt / 2)), lerp(1050, 820, ease(lt / 2)), .7, -.35);
  vhs(ctx, t, { stamp: 'ÓRBITA DE MARTE' });
} });
// 11: entering orange clouds, red panels
SHOTS.push({ start: 30.32, end: 34.04, tr: CUT, draw(ctx, lt, t) {
  const split = lt > 2.1;
  if (!split) {
    bg(ctx, '#d68b4a', '#6b2c13'); const [sx, sy] = shake(lt, 4 + lt * 6, 2); cam(ctx, 540 + sx, 900 + sy, 1);
    for (let i = 0; i < 8; i++) { const y = ((i * 260 + lt * 500) % 2200) - 200; ctx.fillStyle = i % 2 ? 'rgba(255,220,160,.35)' : 'rgba(120,50,20,.35)'; ctx.fillRect(-300, y, 1700, 120); }
    drawShip(ctx, 540, 800, 1.2, .25 + Math.sin(lt * 6) * .04);
    for (let i = 0; i < 6; i++) puff(ctx, ((i * 330 + lt * 900) % 1700) - 300, 400 + i * 200, 140, lt, '#e7a868', i + 1, .8);
  } else {
    const lt2 = lt - 2.1; bg(ctx, '#1a0b0b', '#070303'); const [sx, sy] = shake(lt2, 8, 3); cam(ctx, 540 + sx, 900 + sy, 1.05);
    for (let r = 0; r < 6; r++) for (let c = 0; c < 5; c++) { rrect(ctx, 90 + c * 185, 260 + r * 160, 160, 120, 12); const on = (Math.floor(lt2 * 8) + r + c) % 2 === 0; fillStroke(ctx, on ? '#ff2a2a' : '#4a0d0d', 6); if (on) text(ctx, '!', 170 + c * 185, 320 + r * 160, 70, '#fff'); }
  }
  vhs(ctx, t, { stamp: 'NUVENS SUPERIORES', glitch: lt > 2 ? .4 : .1 });
  if (lt > 2.1) flash(ctx, (Math.floor(lt * 8) % 2) * .15, RED);
} });
// 12: radio died
SHOTS.push({ start: 34.04, end: 36.28, tr: CUT, draw(ctx, lt, t) {
  bg(ctx, '#0b0b0d', '#000'); cam(ctx, 540, 860, kf(lt, [[0, 1], [2.2, 1.2]]));
  rrect(ctx, 160, 520, 760, 520, 40); fillStroke(ctx, '#3a3c42', 10);
  rrect(ctx, 220, 580, 640, 200, 12); fillStroke(ctx, '#071a0f', 6);
  const dead = lt > .9; ctx.beginPath(); for (let i = 0; i <= 80; i++) { const x = 240 + i * 7.5; const y = 680 + (dead ? 0 : Math.sin(i * .7 + lt * 30) * 50 * Math.sin(i * .13)); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.lineWidth = 6; ctx.strokeStyle = dead ? '#3dff7a' : '#3dff7a'; ctx.stroke();
  text(ctx, dead ? 'SEM SINAL' : 'CANAL 7', 540, 880, 64, dead ? RED : '#9adfb0');
  for (let i = 0; i < 2; i++) { circle(ctx, 330 + i * 420, 970, 40); fillStroke(ctx, '#222', 8); }
  noise(ctx, Math.floor(t * 30), dead ? .0 : .25);
  vhs(ctx, t, { stamp: 'TRANSMISSÃO', glitch: dead ? 0 : .5 });
  if (dead) dark(ctx, clamp((lt - 1.6) / .6) * .6);
} });
// 13: 72 hours silence
SHOTS.push({ start: 36.28, end: 38.72, tr: CUT, draw(ctx, lt, t) {
  bg(ctx, '#000', '#000');
  const h = Math.min(72, Math.floor(easeIn(clamp(lt / 2)) * 72)), m = Math.floor((lt * 1371) % 60), s = Math.floor((lt * 4111) % 60);
  const str = `${String(h).padStart(2, '0')}:${String(lt > 2 ? 0 : m).padStart(2, '0')}:${String(lt > 2 ? 0 : s).padStart(2, '0')}`;
  ctx.setTransform(1, 0, 0, 1, 0, 0); text(ctx, str, 540, 820, 170, '#e9e9e9'); text(ctx, 'HORAS SEM CONTATO', 540, 990, 52, '#888');
  if (lt > 2) { ctx.save(); ctx.shadowColor = RED; ctx.shadowBlur = 40; text(ctx, str, 540, 820, 170, RED); ctx.restore(); }
  vhs(ctx, t, { rec: false });
} });
// 14: black box waveform
SHOTS.push({ start: 38.72, end: 42.92, tr: CUT, draw(ctx, lt, t) {
  bg(ctx, '#050505', '#000'); const [sx, sy] = shake(lt, lt > 2.7 ? 6 : 1, 3); cam(ctx, 540 + sx, 860 + sy, kf(lt, [[0, 1.15], [4.2, 1]]));
  rrect(ctx, 240, 280, 600, 300, 24); fillStroke(ctx, '#ff6a00', 10); text(ctx, 'CAIXA-PRETA', 540, 380, 58, '#111'); text(ctx, 'J-11  REC 001', 540, 470, 40, '#111');
  monitorFrame(ctx, 90, 680, 900, 480);
  const amp = lt < 1.5 ? 4 : kf(lt, [[1.5, 30], [3.2, 230]]);
  ctx.beginPath(); for (let i = 0; i <= 200; i++) { const x = 110 + i * 4.3; const R = rng(i * 7 + Math.floor(lt * 20)); const v = (R() - .5) * 2 * amp * Math.sin(i / 200 * Math.PI); i ? ctx.lineTo(x, 920 + Math.max(-220, Math.min(220, v))) : ctx.moveTo(x, 920); }
  ctx.lineWidth = 5; ctx.strokeStyle = GREEN; ctx.shadowColor = GREEN; ctx.shadowBlur = 18; ctx.stroke(); ctx.shadowBlur = 0;
  if (lt > 2.8 && Math.floor(lt * 6) % 2) text(ctx, 'LIMITE', 540, 730, 40, RED);
  vhs(ctx, t, { stamp: 'ÁUDIO DE EMERGÊNCIA', glitch: lt > 2.7 ? .4 : 0 });
} });
// 15: Speed screams, something in the hull
SHOTS.push({ start: 42.92, end: 47.48, tr: CUT, draw(ctx, lt, t) {
  const [sx, sy] = shake(lt, 9, 3); cam(ctx, 540 + sx, 860 + sy, kf(lt, [[0, 1.0], [4.5, 1.35]]));
  bg(ctx, '#1a0606', '#050101');
  // hull wall with dents
  rrect(ctx, -100, 150, 1280, 1000, 30); fillStroke(ctx, '#3a3d44', 10);
  for (let i = 0; i < 6; i++) { line(ctx, -100, 260 + i * 160, 1180, 260 + i * 160, 5, '#24262b'); }
  const dents = [[780, 420, 2.4], [300, 560, 3.1], [820, 860, 3.6], [560, 300, 4.1]];
  dents.forEach(([x, y, at]) => { const k = clamp((lt - at) / .12); if (k <= 0) return; circle(ctx, x, y, 90 * k); ctx.fillStyle = '#23252a'; ctx.fill(); circle(ctx, x + 10, y + 10, 60 * k); ctx.fillStyle = '#16171b'; ctx.fill(); for (let a = 0; a < 6; a++) { const an = a / 6 * TAU; line(ctx, x, y, x + Math.cos(an) * 130 * k, y + Math.sin(an) * 130 * k, 5); } });
  crew(ctx, 'speed', { x: 420, y: 1250, s: 420, face: { eyes: 'wide', mouth: 'o', look: [.6, -.6] }, arms: { L: [2.6, .6], R: [2.6, .6] }, lean: Math.sin(lt * 30) * .03 });
  helmet(ctx, 'speed', 420, 1250 - 420 * .78, 116);
  ctx.setTransform(1, 0, 0, 1, 0, 0); flash(ctx, (Math.floor(lt * 3) % 2) * .22, RED);
  dents.forEach(([x, y, at]) => flash(ctx, (1 - clamp((lt - at) / .15)) * (lt > at ? .35 : 0)));
  vhs(ctx, t, { stamp: 'ÁUDIO 00:41', glitch: .35 });
} });
// 16: helmet cam corridor, floating keys turn to the lens
SHOTS.push({ start: 47.48, end: 52.64, tr: CUT, draw(ctx, lt, t) {
  const [hx, hy] = handheld(lt, 14); ctx.translate(hx, hy);
  bg(ctx, '#06080a', '#000');
  // corridor perspective
  const vx = 540, vy = 820;
  ctx.strokeStyle = '#2a3036'; ctx.lineWidth = 6; for (let i = 0; i < 8; i++) { const k = Math.pow(.72, i) ; const w = 900 * k, h = 1300 * k; ctx.strokeRect(vx - w / 2, vy - h / 2, w, h); }
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => line(ctx, vx, vy, vx + a * 1000, vy + b * 1400, 6, '#2a3036'));
  ctx.save(); const g = ctx.createRadialGradient(540, 820, 50, 540, 820, 700); g.addColorStop(0, 'rgba(160,220,255,.16)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
  const R = rng(77); const turn = clamp((lt - 1.5) / 3);
  for (let i = 0; i < 26; i++) { const d = .25 + R() * .9; const x = vx + (R() - .5) * 1500 * d, y = vy + (R() - .5) * 1500 * d + Math.sin(lt + i) * 10; const rot0 = R() * TAU; const target = Math.atan2(vy + 600 - y, vx - x); drawKey(ctx, x, y, .55 * d + .1, lerp(rot0, rot0 + ((target - rot0 + Math.PI * 3) % TAU - Math.PI), ease(turn)) + Math.sin(lt * .8 + i) * .05 * (1 - turn)); }
  // helmet HUD
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.ellipse(540, 860, 560, 760, 0, 0, TAU); ctx.fillStyle = '#000'; ctx.fill('evenodd'); ctx.restore();
  text(ctx, 'CAM CAPACETE  JOE', 540, 220, 40, '#9adfb0');
  vhs(ctx, t, { rec: false, glitch: .2 });
} });
// 17: vital signs, four go flat
SHOTS.push({ start: 52.64, end: 57.32, tr: CUT, draw(ctx, lt, t) {
  bg(ctx, '#050807', '#000'); cam(ctx, 540, 880, kf(lt, [[0, 1.05], [4.7, 1.12]]));
  monitorFrame(ctx, 80, 230, 920, 1000);
  const deaths = { speed: 1.4, kreek: 2.2, joe: 3.0, jynx: 3.7 };
  ORDER.forEach((k, i) => { const y = 420 + i * 170; const td = deaths[k]; const dead = td != null ? clamp((lt - td) / .35) : 0; const col = dead >= 1 ? RED : GREEN;
    ctx.font = '700 28px Poppins'; ctx.textAlign = 'left'; ctx.fillStyle = col; ctx.fillText(CREW[k].name, 110, y - 55);
    ekg(ctx, 110, y + 20, 860, lt, i * .21, td != null && lt > td ? 1 - dead : 1.01, col);
    text(ctx, dead >= 1 ? '0' : String(118 + ((i * 7 + Math.floor(lt * 5)) % 20)), 930, y - 55, 36, col);
  });
  ctx.setTransform(1, 0, 0, 1, 0, 0); Object.values(deaths).forEach(td => flash(ctx, (1 - clamp((lt - td) / .25)) * (lt > td ? .3 : 0), RED));
  vhs(ctx, t, { stamp: 'SINAIS VITAIS' });
} });
// 18: escape capsule ejects
SHOTS.push({ start: 57.32, end: 60.72, tr: CUT, draw(ctx, lt, t) {
  bg(ctx, '#020206', '#050310'); stars(ctx, 33, 200);
  cam(ctx, 540, 900, kf(lt, [[0, 1], [3.4, .85]]));
  drawJupiter(ctx, 540, 1700, 700, lt);
  drawShip(ctx, 520, 760, 1.1, .4 + lt * .05, 1);
  puff(ctx, 600, 760, 160, lt, '#5b4a44', 8, .8);
  const k = clamp((lt - .6) / 2.8); const cx = lerp(640, 960, easeOut(k)), cy = lerp(700, 330, easeOut(k));
  if (lt > .6) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(lt * 1.5); ellipse(ctx, 0, 0, 60, 42); fillStroke(ctx, '#e5e2da', 8); circle(ctx, 10, -4, 16); fillStroke(ctx, '#ffd36b', 5); ctx.restore(); burst(ctx, 640, 700, 90 * (1 - clamp((lt - .6) / .3)), 10, '#ffd23a', 4); }
  vhs(ctx, t, { stamp: 'CÁPSULA 01' });
} });
// 19: rescue opens capsule
SHOTS.push({ start: 60.72, end: 62.68, tr: CUT, draw(ctx, lt, t) {
  bg(ctx, '#132235', '#060b12'); const [hx, hy] = handheld(lt, 6); cam(ctx, 540 + hx, 900 + hy, 1.05);
  ctx.fillStyle = '#0c1a2a'; ctx.fillRect(-300, 1100, 1700, 900);
  ellipse(ctx, 540, 1000, 360, 230); fillStroke(ctx, '#d9d5cc', 10);
  const open = ease(clamp(lt / 1.4)); ctx.save(); ctx.translate(540, 800); ctx.rotate(-open * 1.3); ellipse(ctx, 0, 0, 180, 60); fillStroke(ctx, '#bdb8ae', 10); ctx.restore();
  ctx.save(); ctx.globalAlpha = open; path(ctx, [[460, 0], [620, 0], [760, 900], [320, 900]]); ctx.fillStyle = 'rgba(255,255,230,.35)'; ctx.fill(); ctx.restore();
  [[150, 1150], [930, 1150]].forEach(([x, y], i) => drawStick(ctx, { x, y, s: 250, cols: ['#e46a1c', '#e46a1c'], hat: 'none', belt: false, flip: i ? -1 : 1, face: { eyes: 'normal', mouth: 'flat', look: [i ? -1 : 1, 0] }, arms: { L: [1.2, -.6], R: [1.4, -.3] } }));
  vhs(ctx, t, { stamp: 'RESGATE  OCEANO PACÍFICO' });
} });
// 20: CaseOh in shock, silent
SHOTS.push({ start: 62.68, end: 66.64, tr: CUT, draw(ctx, lt, t) {
  bg(ctx, '#0b0c10', '#000');
  cam(ctx, 540, 700, kf(lt, [[0, 1.3], [4, 1.9]]));
  crew(ctx, 'caseoh', { x: 540, y: 1200, s: 600, face: { eyes: 'wide', mouth: 'flat', look: [0, 0] }, arms: { L: [.1, 0], R: [.1, 0] }, bob: Math.sin(lt * 40) * .002 });
  ctx.setTransform(1, 0, 0, 1, 0, 0); spot(ctx, 540, 680, 520, .95);
  const k = clamp((lt - 1.8) / .3); if (k > 0) { ctx.save(); ctx.globalAlpha = k; rrect(ctx, 640, 420, 170, 110, 30); fillStroke(ctx, '#fff', 6); text(ctx, '...', 725, 465, 70, '#111'); ctx.restore(); }
  vhs(ctx, t, { stamp: 'INTERROGATÓRIO  DIA 1' });
} });
// 21: NASA locks the files
SHOTS.push({ start: 66.64, end: 68.48, tr: CUT, draw(ctx, lt, t) {
  bg(ctx, '#1b1d22', '#08090b'); cam(ctx, 540, 860, kf(lt, [[0, 1.15], [1.8, 1]]));
  rrect(ctx, 200, 300, 680, 1000, 14); fillStroke(ctx, '#5d636d', 10);
  for (let i = 0; i < 3; i++) { rrect(ctx, 250, 350 + i * 310, 580, 270, 10); fillStroke(ctx, '#717883', 8); rrect(ctx, 460, 440 + i * 310, 160, 40, 10); fillStroke(ctx, '#3a3d44', 6); }
  const k = clamp((lt - .5) / .3); ctx.save(); ctx.translate(540, 800); ctx.scale(1 + (1 - easeOut(k)) * .8, 1 + (1 - easeOut(k)) * .8); ctx.globalAlpha = k;
  rrect(ctx, -110, -40, 220, 180, 20); fillStroke(ctx, '#c9a23a', 10); ctx.beginPath(); ctx.arc(0, -40, 75, Math.PI, 0); ctx.lineWidth = 26; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 14; ctx.strokeStyle = '#9aa1ad'; ctx.stroke(); circle(ctx, 0, 40, 22); ctx.fillStyle = INK; ctx.fill(); ctx.restore();
  vhs(ctx, t, { stamp: 'ARQUIVO CENTRAL' });
} });
// 22: CONFIDENCIAL, names erased, "no human ever went"
SHOTS.push({ start: 68.48, end: 73.32, tr: CUT, draw(ctx, lt, t) {
  bg(ctx, '#2a2420', '#0e0b09'); const [sx, sy] = shake(lt, 2); cam(ctx, 540 + sx, 860 + sy, kf(lt, [[0, 1.05], [4.8, 1.2]]));
  folder(ctx, 540, 760, 1.35, '', 1);
  ORDER.forEach((k, i) => { const y = 600 + i * 70; text(ctx, CREW[k].name, 540, y, 46, '#222'); const e = clamp((lt - .5 - i * .3) / .3); if (e > 0 && k !== 'caseoh') { ctx.fillStyle = '#111'; ctx.fillRect(330, y - 26, 420 * e, 52); } });
  stampTxt(ctx, 'CONFIDENCIAL', 540, 470, 80, clamp((lt - 2.2) / .5), -.12);
  stampTxt(ctx, 'APAGAR REGISTROS', 540, 1040, 58, clamp((lt - 2.9) / .5), -.08);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (lt > 3.6) { const k = clamp((lt - 3.6) / .2); dark(ctx, .6 * k); text(ctx, 'NENHUM HUMANO', 540, 760, 86, '#fff', '#000', 10); text(ctx, 'FOI A JÚPITER', 540, 870, 86, '#fff', '#000', 10); text(ctx, 'NASA, 2011', 540, 970, 40, '#bbb'); }
  vhs(ctx, t, { stamp: 'AGO 30 2011' });
} });
// 23: leaked audio
SHOTS.push({ start: 73.32, end: 75.76, tr: CUT, draw(ctx, lt, t) {
  bg(ctx, '#0a0a0a', '#000'); const [hx, hy] = handheld(lt, 6); cam(ctx, 540 + hx, 860 + hy, kf(lt, [[0, 1], [2.4, 1.12]]));
  rrect(ctx, 150, 500, 780, 480, 24); fillStroke(ctx, '#2a2a2e', 10); rrect(ctx, 220, 560, 640, 180, 10); fillStroke(ctx, '#e8e1cf', 6); text(ctx, 'J-11  NÃO OUVIR', 540, 650, 46, '#8a1d1d');
  [370, 710].forEach(x => { circle(ctx, x, 850, 70); fillStroke(ctx, '#111', 8); ctx.save(); ctx.translate(x, 850); ctx.rotate(lt * 6); for (let a = 0; a < 6; a++) { ctx.rotate(TAU / 6); ctx.fillStyle = '#e8e1cf'; ctx.fillRect(-6, -60, 12, 30); } ctx.restore(); });
  ctx.setTransform(1, 0, 0, 1, 0, 0); stampTxt(ctx, 'VAZADO', 540, 380, 90, clamp((lt - .8) / .4), .1);
  vhs(ctx, t, { stamp: 'FITA 001', glitch: .3 }); noise(ctx, Math.floor(t * 30), lt < .2 ? .8 : .05);
} });
// 24: photo cracks, one glowing key, hard cut
SHOTS.push({ start: 75.76, end: 80.6, tr: CUT, draw(ctx, lt, t) {
  bg(ctx, '#000', '#000');
  if (lt < 4.4) {
    cam(ctx, 0, 0, kf(lt, [[0, 1.0], [4.4, 1.15]]));
    ctx.save(); ctx.globalAlpha = 1 - clamp((lt - 1.6) / 1.2); drawPhoto(ctx, lt, [1, 0, 1, 1, 1], [0, 0, 0, 0, 0], clamp((lt - .3) / 1.4)); ctx.restore();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const kg = clamp((lt - 1.4) / 1.2); if (kg > 0) { ctx.save(); ctx.globalAlpha = kg; drawKey(ctx, 540, 820, 2.1, -.5 + Math.sin(lt) * .05, 1 + Math.sin(lt * 6) * .3); ctx.restore(); }
    vhs(ctx, t, { stamp: 'AGO 14 2011  03:12', glitch: .2 });
  }
  // hard cut to black at the end
} });
