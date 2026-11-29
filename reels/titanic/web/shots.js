// ---------- Titanic: "E se você estivesse no Titanic?" ----------
const YOU = { cols: PAL.red, hat: 'cap', hatCol: '#6b5a44', belt: true };
const RICH = { cols: ['#1c1a22', '#1c1a22'], hat: 'top', belt: false, vest: '#f6f1e8' };
const LADY = { cols: PAL.purple, hat: 'bun', hatCol: '#5a3520', belt: false };
const POOR = { cols: PAL.green, hat: 'cap', hatCol: '#4a5a3a' };
const SAILOR = { cols: PAL.blue, hat: 'sailor', belt: false };
const C = (base, extra) => Object.assign({}, base, extra);
const walkLegs = (t, sp = 9, amp = .55) => ({ L: [Math.sin(t * sp) * amp + .05, -Math.max(0, Math.sin(t * sp + 1)) * .7], R: [-Math.sin(t * sp) * amp + .05, -Math.max(0, -Math.sin(t * sp + 1)) * .7] });
const walkArms = (t, sp = 9, amp = .6) => ({ L: [.3 - Math.sin(t * sp) * amp, -.3], R: [.3 + Math.sin(t * sp) * amp, -.3] });
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const flash = (ctx, a, col = '#fff') => { if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(a); ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); };
function nightBG(ctx, t, cam, horizon = 1000, moon = [820, 330, 60]) {
  applyCam(ctx, cam, .06); nightSky(ctx, t);
  if (moon) { applyCam(ctx, cam, .08); drawMoon(ctx, ...moon); }
  applyCam(ctx, cam, .4); darkSea(ctx, horizon, t);
}
function label(ctx, str, x, y, size, a = 1, col = '#ffd23a') { if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(a); const s = .8 + .2 * backOut(clamp(a)); ctx.translate(x, y); ctx.scale(s, s); text(ctx, str, 0, 0, size, col, INK, size * .16); ctx.restore(); }

const SHOTS = [];
// A1 — pocket watch 23:40, ticking, a jolt
SHOTS.push({ start: 0, end: 1.6, tr: 'cut', draw(ctx, lt, t) {
  const hit = lt > 1.15 ? shake(lt, 22 * Math.exp(-(lt - 1.15) * 5), 3) : [0, 0];
  const cam = { x: 540 + hit[0], y: 900 + hit[1], z: 1.05 + lt * .08, r: Math.sin(t * .8) * .01 };
  nightBG(ctx, t, cam, 1300, null);
  applyCam(ctx, cam, .7); drawLiner(ctx, 420, 1250, .7, t, { smoke: true });
  applyCam(ctx, cam, 1);
  ctx.save(); ctx.globalAlpha = .55; ctx.fillStyle = '#081026'; ctx.fillRect(-500, -500, 2100, 3000); ctx.restore();
  pocketWatch(ctx, 540, 820, 330, 11, 40, t, lt > 1.15 ? 1 : 0);
  label(ctx, '23:40', 540, 330, 130, inv(.2, .45, lt));
  flash(ctx, kf(lt, [[1.12, 0], [1.18, .7], [1.45, 0]]));
} });
// A2 — the hull scrapes the iceberg
SHOTS.push({ start: 1.6, end: 3.2, tr: 'whip', draw(ctx, lt, t) {
  const sh = shake(t, 10 + 14 * Math.exp(-lt * 2), 2.5);
  const cam = { x: 540 + sh[0], y: 960 + sh[1], z: 1.0 + lt * .1, r: -.02 };
  nightBG(ctx, t, cam, 1180, [180, 300, 50]);
  applyCam(ctx, cam, 1);
  const bx = kf(lt, [[0, 380], [1.6, 640]], x => x);
  drawLiner(ctx, bx - 260, 1180, 1.25, t, { tilt: .02 });
  drawIceberg(ctx, 860, 1190, 1.2);
  // sparks + ice chunks at the contact point
  const R = rng((t * 30) | 0);
  for (let i = 0; i < 14; i++) { const a = -Math.PI * (.2 + R() * .7), d = 30 + R() * 160; line(ctx, 690, 1120, 690 + Math.cos(a) * d, 1120 + Math.sin(a) * d, 5, i % 2 ? '#ffd23a' : '#fff'); }
  iceShards(ctx, 700, 1040, 160 + lt * 80, 1, (t * 10) | 0);
  burst(ctx, 690, 1120, 70 + Math.sin(t * 40) * 10, 11, '#fff3b0', 3);
  splash(ctx, 680, 1190, 380, (lt * .9) % 1, 4);
} });
// B — icy water bursts into a third-class corridor
SHOTS.push({ start: 3.2, end: 6.5, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 5); const hit = lt > .5 ? shake(lt, 18 * Math.exp(-(lt - .5) * 3), 3) : [0, 0];
  const cam = { x: 540 + hh[0] + hit[0], y: 960 + hh[1] + hit[1], z: 1 + lt * .05, r: .03 };
  applyCam(ctx, cam, 1);
  // corridor in one-point perspective
  ctx.fillStyle = '#e9dcc0'; ctx.fillRect(-300, -300, 1700, 2600);
  path(ctx, [[-300, -300], [1380, -300], [640, 760], [440, 760]]); ctx.fillStyle = '#cdbb98'; ctx.fill();
  path(ctx, [[-300, 2300], [1380, 2300], [640, 1060], [440, 1060]]); ctx.fillStyle = '#8a5a3a'; ctx.fill();
  rrect(ctx, 440, 760, 200, 300, 4); fillStroke(ctx, '#3a2a2a', 6);
  for (const k of [.25, .5, .75]) { const xl = lerp(-300, 440, k), yt = lerp(-300, 760, k), yb = lerp(2300, 1060, k); line(ctx, xl, yt, xl, yb, 6); const xr = lerp(1380, 640, k); line(ctx, xr, yt, xr, yb, 6); rrect(ctx, xl + 30 * (1 - k), lerp(yt, yb, .3), 90 * (1 - k) + 20, (yb - yt) * .45, 6); fillStroke(ctx, '#a0693e', 5); }
  for (const k of [.2, .6]) { const y = lerp(-300, 760, k); circle(ctx, 540, y + 40, 26 * (1.2 - k)); ctx.fillStyle = `rgba(255,220,120,${.6 + .4 * Math.sin(t * 30) * (lt > .5 ? 1 : 0)})`; ctx.fill(); }
  // flood
  const w = kf(lt, [[.45, 0], [1.1, 1, easeOut], [3.3, 1.4]]);
  if (w > 0) {
    const top = lerp(1060, 820, Math.min(1, w)) - (w - 1) * 260;
    ctx.beginPath(); ctx.moveTo(-400, 2400);
    for (let x = -400; x <= 1500; x += 40) ctx.lineTo(x, top + Math.sin(x * .02 + t * 9) * 30 + Math.abs(x - 540) * .15 * (1.2 - Math.min(1, w)));
    ctx.lineTo(1500, 2400); ctx.closePath(); ctx.fillStyle = 'rgba(40,110,190,.88)'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#d6f1ff'; ctx.stroke();
    splash(ctx, 540, 900, 700, (lt * 1.3) % 1, 7); splash(ctx, 540, 900, 500, (lt * 1.3 + .5) % 1, 8);
  }
  // you, running toward camera in panic
  const run = lt * 1.8;
  drawStick(ctx, C(YOU, { x: 540 + Math.sin(t * 4) * 40, y: 1950 + Math.abs(Math.sin(t * 9)) * -20, s: 620, t, legs: walkLegs(t, 13, .7), arms: { L: [2.6, .3], R: [2.6, .3] }, face: { eyes: 'wide', mouth: 'o', browUp: 1 }, lean: -.05 }));
  sweat(ctx, 760, 1180, 40, lt > .6 ? 1 : 0);
  flash(ctx, kf(lt, [[.45, 0], [.5, .5], [.75, 0]]), '#cfefff');
} });
// C — calm passengers on deck; nobody believes it
SHOTS.push({ start: 6.5, end: 10.7, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0] + lt * 12, y: 960 + hh[1], z: 1.0 + lt * .04, r: kf(lt, [[0, 0], [4.2, .035]]) };
  nightBG(ctx, t, cam, 900, [860, 260, 55]);
  applyCam(ctx, cam, 1);
  // deck rail and planks
  ctx.fillStyle = '#c99a63'; ctx.fillRect(-600, 1080, 2400, 1400);
  for (let i = 0; i < 14; i++) line(ctx, -600, 1100 + i * i * 6, 1800, 1100 + i * i * 6, 3, 'rgba(90,50,20,.35)');
  ctx.fillStyle = '#f4efe2'; ctx.fillRect(-600, 960, 2400, 22); for (let x = -600; x < 1800; x += 70) line(ctx, x, 980, x, 1080, 8, '#f4efe2'); line(ctx, -600, 1080, 1800, 1080, 6);
  // lamps
  for (const x of [130, 950]) { line(ctx, x, 1080, x, 700, 10); circle(ctx, x, 690, 30); fillStroke(ctx, '#ffe7a0', 6); }
  chair(ctx, 860, 1520, 2);
  drawStick(ctx, C(RICH, { x: 330, y: 1580, s: 520, t, arms: { L: [.3, -.1], R: [1.9, -1.4] }, face: { eyes: 'smug', mouth: 'smirk', look: [.5, 0] }, headTilt: -.05,
    prop: (c, k, p) => { if (k !== 'R') return; c.save(); c.translate(p[0], p[1]); path(c, [[-.03, -.12], [.03, -.12], [.01, -.03], [-.01, -.03]]); fillStroke(c, 'rgba(255,230,150,.9)', .008); line(c, 0, -.03, 0, .03, .008); c.restore(); } }));
  drawStick(ctx, C(LADY, { x: 720, y: 1600, s: 500, t, arms: { L: [.5, -.3], R: [.3, -.2] }, face: { eyes: 'happy', mouth: 'smile', look: [-.5, 0] }, blush: true, bob: Math.sin(t * 3) * .005 }));
  // speech bubble
  const b = inv(.6, 1, lt);
  if (b > 0) { ctx.save(); ctx.translate(560, 430); const s = backOut(b); ctx.scale(s, s); rrect(ctx, -330, -95, 660, 190, 60); fillStroke(ctx, '#fff', 8); path(ctx, [[-120, 90], [-60, 90], [-180, 180]]); fillStroke(ctx, '#fff', 8); ctx.fillStyle = '#fff'; ctx.fillRect(-125, 80, 70, 16); text(ctx, 'inafundável', 0, 0, 82, INK); ctx.restore(); }
  // slow tilt warning
  const tilt = kf(lt, [[2.8, 0], [3.4, 1]]); label(ctx, '⟋ inclinando...', 540, 720, 60, tilt * (.6 + .4 * Math.sin(t * 8)), '#ff8a7a');
} });
// D — lifeboat lowered half empty
SHOTS.push({ start: 10.7, end: 13.1, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 960 + hh[1] + lt * 20, z: 1.05 + lt * .05, r: 0 };
  nightBG(ctx, t, cam, 1450, [200, 280, 50]);
  applyCam(ctx, cam, 1);
  // hull wall with portholes
  ctx.fillStyle = '#1d1b24'; ctx.fillRect(-500, 300, 2200, 1150); ctx.fillStyle = '#f4efe2'; ctx.fillRect(-500, 280, 2200, 30);
  for (let i = 0; i < 9; i++) { circle(ctx, 40 + i * 130, 560, 18); ctx.fillStyle = '#ffd66e'; ctx.fill(); circle(ctx, 100 + i * 130, 900, 18); ctx.fill(); }
  line(ctx, 330, 300, 330, 80, 14); line(ctx, 330, 80, 400, 80, 14); line(ctx, 750, 300, 750, 80, 14); line(ctx, 750, 80, 680, 80, 14);
  const y = kf(lt, [[0, 520], [2.4, 1000]], x => x);
  const sway = Math.sin(t * 2) * .02;
  drawLifeboat(ctx, 540, y, 1.55, t, { tilt: sway, ropes: (y - 80) / 1.55 - 60, label: '7',
    pax: [C(LADY, { x: -110, y: -40, s: 230, face: { eyes: 'normal', mouth: 'frown', look: [0, -.5] } }), C(RICH, { x: 90, y: -40, s: 230, face: { eyes: 'normal', mouth: 'flat' } })] });
  // seat counter
  label(ctx, '28 de 65 lugares', 540, 1640, 74, inv(.5, .8, lt), '#fff');
  // empty seats markers
  for (let i = 0; i < 6; i++) { const a = inv(.9 + i * .12, 1.05 + i * .12, lt); if (a > 0) { ctx.save(); ctx.globalAlpha = a; circle(ctx, 300 + i * 96, y - 230, 26); ctx.setLineDash([8, 8]); ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.restore(); } }
} });
// E — panic: only half the people fit
SHOTS.push({ start: 13.1, end: 16.7, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 7);
  const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1.0 + lt * .06, r: .05 + Math.sin(t * 1.3) * .01 };
  nightBG(ctx, t, cam, 860, null);
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#b48552'; ctx.fillRect(-600, 1000, 2400, 1600);
  ctx.fillStyle = '#f4efe2'; ctx.fillRect(-600, 900, 2400, 20);
  // crowd: 16 figures, half turn grey (no seat)
  const cols = [PAL.red, PAL.blue, PAL.green, PAL.yellow, PAL.purple, PAL.navy];
  const grey = inv(1.6, 2.4, lt);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) {
    const k = r * 6 + i; const x = 60 + i * 190 + (r % 2) * 90 + Math.sin(t * 7 + k) * 14, y = 1180 + r * 230;
    const left = k % 2 === 1 && grey > 0;
    drawStick(ctx, { x, y, s: 260 + r * 50, t: t + k, cols: left ? ['#7a7f8c', '#7a7f8c'] : cols[k % 6], hat: ['cap', 'top', 'bun', 'none'][k % 4], legs: walkLegs(t + k, 12, .4), arms: { L: [2.4 + Math.sin(t * 9 + k) * .4, .3], R: [2.4 + Math.cos(t * 9 + k) * .4, .3] }, face: { eyes: 'wide', mouth: left ? 'frown' : 'o', browUp: 1 }, alpha: left ? lerp(1, .55, grey) : 1 });
  }
  // capacity bar
  const a = inv(.3, .6, lt);
  if (a > 0) {
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
    rrect(ctx, 140, 300, 800, 90, 45); fillStroke(ctx, '#3a3f52', 8);
    rrect(ctx, 150, 310, 780 * .53 * clamp(kf(lt, [[.5, 0], [1.6, 1]])), 70, 35); ctx.fillStyle = '#3fd47a'; ctx.fill();
    text(ctx, 'botes: 1178 vagas', 540, 250, 58, '#fff', INK, 10);
    text(ctx, 'a bordo: 2224', 540, 470, 58, '#ff8a7a', INK, 10);
    ctx.restore();
  }
} });
// F — the stern rises vertical against the stars, you fall
SHOTS.push({ start: 16.7, end: 19.0, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 4);
  const cam = { x: 540 + hh[0], y: 960 + hh[1] - lt * 20, z: 1.0 + lt * .05, r: 0 };
  nightBG(ctx, t, cam, 1450, [180, 330, 55]);
  applyCam(ctx, cam, 1);
  const tilt = kf(lt, [[0, -1.0], [2.3, -1.38]]);
  drawLiner(ctx, 560, 1520, 1.45, t, { tilt, lights: lt < 1.2 ? 1 : (Math.sin(t * 40) > 0 ? .6 : 0), smoke: false, flip: -1 });
  // water foam at the break
  for (let i = 0; i < 6; i++) puff(ctx, 380 + i * 70, 1470 + Math.sin(i) * 10, 50, t, '#cfe6ff', i + 20, .9);
  // falling figure (you)
  const fy = kf(lt, [[.6, 520], [2.2, 1480, easeIn]]);
  if (lt > .6) drawStick(ctx, C(YOU, { x: 760 + (lt - .6) * 30, y: fy, s: 150, shadow: false, t, lean: lt * 3, arms: { L: [2.8, .2], R: [2.6, -.4] }, legs: { L: [.8, -.6], R: [-.3, -.4] }, face: { eyes: 'wide', mouth: 'o' } }));
  for (let i = 0; i < 4; i++) { const y = kf(lt, [[.2 + i * .3, 420 + i * 60], [1.8 + i * .2, 1480, easeIn]]); if (y < 1470) drawStick(ctx, { x: 360 + i * 60, y, s: 70, shadow: false, sil: '#0c0c14', lean: t * 4 + i, arms: { L: [2.6, .2], R: [2.6, .2] } }); }
  splash(ctx, 790, 1470, 260, inv(2.15, 2.3, lt), 5);
} });
// G — POV into the black water, thermometer -2°C
SHOTS.push({ start: 19.0, end: 22.1, tr: 'whip', draw(ctx, lt, t) {
  const hit = shake(lt, 30 * Math.exp(-lt * 3), 3);
  const cam = { x: 540 + hit[0], y: 960 + hit[1], z: 1.08 + lt * .05, r: Math.sin(t * 1.5) * .02 };
  applyCam(ctx, cam, 1);
  const g = ctx.createLinearGradient(0, -200, 0, 2200); g.addColorStop(0, '#1d4e8a'); g.addColorStop(.4, '#0b2950'); g.addColorStop(1, '#020812');
  ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800);
  // surface line and rays
  ctx.beginPath(); for (let x = -400; x <= 1500; x += 30) ctx.lineTo(x, 150 + Math.sin(x * .01 + t * 3) * 20); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(200,230,255,.6)'; ctx.stroke();
  // bubbles
  const R = rng(13);
  for (let i = 0; i < 45; i++) { const x = R() * 1080, sp = 300 + R() * 700, y = 1900 - ((lt * sp + R() * 1900) % 2000), r = 6 + R() * 22; circle(ctx, x, y, r); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(220,240,255,.75)'; ctx.stroke(); }
  // your hands, entering frame
  for (const side of [-1, 1]) {
    const hx = 540 + side * 330 + Math.sin(t * 5 + side) * 20, hy = 1650 - Math.sin(t * 6) * 30;
    line(ctx, 540 + side * 520, 2100, hx, hy, 70, INK); circle(ctx, hx, hy, 70); fillStroke(ctx, '#f6f2ea', 12);
    for (let f = 0; f < 4; f++) line(ctx, hx + (f - 1.5) * 32, hy - 50, hx + (f - 1.5) * 38, hy - 120, 22, INK);
  }
  const bl = lt > 1.0 ? (Math.sin(lt * 14) > -.3 ? 1 : .25) : 0;
  thermometer(ctx, 270, 900, 1.1, kf(lt, [[.9, .9], [1.6, .05, easeOut]]), '-2°C', bl);
  frost(ctx, inv(1.5, 3, lt) * .6);
  flash(ctx, kf(lt, [[0, .9], [.35, 0]]), '#dff4ff');
} });
// H — two minutes: muscles lock, can't swim
SHOTS.push({ start: 22.1, end: 26.0, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 980 + hh[1], z: 1.1 + lt * .06, r: 0 };
  nightBG(ctx, t, cam, 900, [820, 300, 45]);
  applyCam(ctx, cam, 1);
  const stiff = inv(1.2, 2.6, lt);
  const sp = lerp(9, .8, stiff);
  drawStick(ctx, C(YOU, { x: 540, y: 1560 + Math.sin(t * 2) * 10, s: 700, shadow: false, t,
    arms: { L: [lerp(2.3 + Math.sin(t * sp) * .5, 1.2, stiff), lerp(.2, -1.6, stiff)], R: [lerp(2.3 - Math.sin(t * sp) * .5, 1.2, stiff), lerp(.2, -1.6, stiff)] },
    face: { eyes: stiff > .7 ? 'squint' : 'wide', mouth: stiff > .5 ? 'teeth' : 'o', browUp: 1, browAng: -.3 * stiff }, squash: 1 + Math.sin(t * 40) * .01 * stiff }));
  // water covers the lower body
  ctx.beginPath(); ctx.moveTo(-500, 2400); for (let x = -500; x <= 1600; x += 30) ctx.lineTo(x, 1260 + Math.sin(x * .015 + t * 2.5) * 18); ctx.lineTo(1600, 2400); ctx.closePath(); ctx.fillStyle = 'rgba(18,48,92,.92)'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = '#a8d4ff'; ctx.stroke();
  iceShards(ctx, 540, 900, 260, stiff, 3);
  // breath puffs
  for (let i = 0; i < 3; i++) { const p = ((lt + i * .4) % 1.2) / 1.2; puff(ctx, 600 + p * 120, 860 - p * 120, 30 + p * 40, t, '#e8f4ff', i + 40, (1 - p) * .7); }
  timerBadge(ctx, 820, 420, 110, inv(.2, 1.2, lt), '2 min');
  frost(ctx, .35 + stiff * .35);
} });
// I — fifteen minutes: vision blurs and goes dark
SHOTS.push({ start: 26.0, end: 29.4, tr: 'cut', draw(ctx, lt, t) {
  const cam = { x: 540 + Math.sin(t * .9) * 40, y: 960 + Math.sin(t * .7) * 30, z: 1.0 + lt * .08, r: Math.sin(t * .6) * .06 };
  ctx.save(); ctx.filter = `blur(${lerp(1, 16, inv(.5, 3.2, lt))}px)`;
  nightBG(ctx, t, cam, 1050, [700, 400, 60]);
  applyCam(ctx, cam, 1);
  drawLifeboat(ctx, 300, 1050, .8, t, { tilt: Math.sin(t) * .05, label: '13' });
  for (let i = 0; i < 5; i++) { const x = 600 + i * 110, y = 1080 + Math.sin(t * 2 + i) * 8; circle(ctx, x, y, 26); fillStroke(ctx, '#f6f2ea', 5); }
  ctx.restore();
  timerBadge(ctx, 540, 520, 120, inv(.1, 1.4, lt), '15 min', '#7a4bc4');
  // brain fading
  const b = 1 - inv(1.6, 3.0, lt); ctx.save(); ctx.globalAlpha = .9 * b; ctx.translate(540, 960);
  for (const [dx, dy, r] of [[-60, -20, 70], [0, -50, 80], [65, -15, 70], [-30, 40, 60], [40, 40, 60]]) { circle(ctx, dx, dy, r); fillStroke(ctx, '#ff9fb8', 7); }
  ctx.restore();
  // dark tunnel vignette closing
  const v = inv(.8, 3.3, lt); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createRadialGradient(540, 960, lerp(900, 60, v), 540, 960, lerp(1300, 520, v)); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
  darkness(ctx, inv(2.9, 3.4, lt));
} });
// J — the real chance: run to the deck in the first ten minutes
SHOTS.push({ start: 29.4, end: 32.75, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 4);
  const cam = { x: 540 + hh[0], y: 960 + hh[1] - lt * 40, z: 1.0 + lt * .04, r: 0 };
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#e9dcc0'; ctx.fillRect(-400, -400, 1900, 2800);
  // grand staircase diagonal
  for (let i = 0; i < 16; i++) { const x = -200 + i * 90, y = 1900 - i * 90; rrect(ctx, x, y, 200, 90, 4); fillStroke(ctx, '#b0303a', 5); ctx.fillStyle = '#8a5a3a'; ctx.fillRect(x, y + 60, 200, 30); }
  line(ctx, -200, 1650, 1300, 150, 14, '#7a4a2a'); for (let i = 0; i < 16; i++) line(ctx, -150 + i * 90, 1600 - i * 90, -150 + i * 90, 1800 - i * 90, 6, '#7a4a2a');
  // EXIT sign up top
  rrect(ctx, 650, 260, 330, 110, 14); fillStroke(ctx, '#3fa35b', 8); text(ctx, 'CONVÉS ↑', 815, 315, 54, '#fff');
  const p = clamp(lt / 3.2); const sx = lerp(100, 820, p), sy = lerp(1780, 1080, p);
  drawStick(ctx, C(YOU, { x: sx, y: sy + Math.abs(Math.sin(t * 12)) * -25, s: 380, t, lean: .2, legs: walkLegs(t, 14, .8), arms: walkArms(t, 14, .9), face: { eyes: 'normal', mouth: 'flat', browAng: .3, look: [.6, -.4] } }));
  for (let i = 0; i < 3; i++) puff(ctx, sx - 120 - i * 50, sy - 10, 26, t, '#f3efe6', i + 7, .6 * (1 - i * .3));
  timerBadge(ctx, 200, 480, 110, 1 - p * .9, '10 min', '#3fa35b');
} });
// K — first lifeboat, before the chaos
SHOTS.push({ start: 32.75, end: 35.5, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1.0 + lt * .06, r: 0 };
  nightBG(ctx, t, cam, 1300, [820, 320, 55]);
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#c99a63'; ctx.fillRect(-600, 1180, 2400, 1400); ctx.fillStyle = '#f4efe2'; ctx.fillRect(-600, 1160, 2400, 22);
  line(ctx, 240, 1170, 240, 500, 14); line(ctx, 240, 500, 360, 500, 14); line(ctx, 860, 1170, 860, 500, 14); line(ctx, 860, 500, 740, 500, 14);
  const jp = inv(.4, 1.3, lt);
  const jx = lerp(100, 520, jp), jy = lerp(1650, 960, jp) - Math.sin(jp * Math.PI) * 300;
  const pax = [C(LADY, { x: -120, y: -40, s: 220, face: { eyes: 'happy', mouth: 'smile' } }), C(SAILOR, { x: 120, y: -40, s: 220, face: { eyes: 'normal', mouth: 'smile' } })];
  if (jp >= 1) pax.push(C(YOU, { x: 0, y: -40, s: 230, arms: { L: [2.5, .2], R: [2.5, .2] }, face: { eyes: 'happy', mouth: 'grin' } }));
  drawLifeboat(ctx, 540, 1000 + Math.sin(t * 2) * 6, 1.6, t, { ropes: 300, label: '1', pax });
  if (jp < 1) drawStick(ctx, C(YOU, { x: jx, y: jy, s: 380, shadow: false, t, lean: .3, arms: { L: [2.4, .3], R: [2.4, .3] }, legs: { L: [.9, -1.2], R: [.3, -1.0] }, face: { eyes: 'wide', mouth: 'grin' } }));
  sparkle(ctx, 760, 760, 70 * inv(1.3, 1.5, lt), 1 - inv(1.7, 2.2, lt));
  // the chaos arriving behind
  const ch = inv(1.6, 2.6, lt); for (let i = 0; i < 6; i++) drawStick(ctx, { x: -140 + ch * 160 + i * 70, y: 1700, s: 230, sil: '#3a2f3a', legs: walkLegs(t + i, 14, .6), arms: { L: [2.6, .3], R: [2.6, .3] }, alpha: ch });
} });
// L — the ship disappears; silence. "Você sobreviveria?"
SHOTS.push({ start: 35.5, end: 38.2, tr: 'cut', draw(ctx, lt, t) {
  const cam = { x: 540, y: 960, z: 1.0 + lt * .05, r: 0 };
  nightBG(ctx, t, cam, 1150, [540, 420, 70]);
  applyCam(ctx, cam, 1);
  const sink = kf(lt, [[0, 0], [1.8, 1, easeIn]]);
  ctx.save(); ctx.beginPath(); ctx.rect(-500, -500, 2100, 1650 + 1); ctx.clip();
  drawLiner(ctx, 560, 1150 + sink * 760, 1.2, t, { tilt: -1.5, lights: 0, smoke: false, flip: -1 });
  ctx.restore();
  applyCam(ctx, cam, .4); darkSea(ctx, 1150, t); applyCam(ctx, cam, 1);
  ctx.save(); ctx.globalAlpha = 1 - inv(1.6, 2.4, lt); for (let i = 0; i < 5; i++) puff(ctx, 420 + i * 60, 1150, 40 * (1 - sink * .5), t, '#cfe6ff', i + 60, .8); ctx.restore();
  darkness(ctx, inv(1.4, 2.4, lt) * .55);
} });
