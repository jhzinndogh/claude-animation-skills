const SHOTS = [];
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const C = (base, extra) => Object.assign({}, base, extra);
const scared = (o = {}) => Object.assign({ eyes: 'wide', mouth: 'o', browUp: 1, browAng: -.25 }, o);
const tremble = (t, a = .006) => Math.sin(t * 60) * a;

// 0 — HOOK: giant T-Rex foot stomps into mud, splash, screen shake
SHOTS.push({ start: 0, end: 1.95, tr: 'cut', draw(ctx, lt, t) {
  const hit = .32; const k = clamp((lt - hit) / .9);
  const sh = lt > hit ? shake(lt, 40 * Math.exp(-(lt - hit) * 4), 3) : [0, 0];
  const cam = { x: 540 + sh[0], y: 1000 + sh[1] - lt * 20, z: 1.05 + lt * .05, r: sh[0] * .0006 };
  jungleBG(ctx, t, cam, { ground: 1150, ferns: false });
  applyCam(ctx, cam, 1);
  footprint(ctx, 560, 1470, 1.25, clamp((lt - hit) * 6));
  const fy = kf(lt, [[0, -400], [hit, 1500, easeIn]]);
  rexFoot(ctx, 560, fy, .95);
  splash(ctx, 560, 1460, 1, k, 3); splash(ctx, 560, 1460, .7, clamp(k * 1.2), 8);
  fern(ctx, -40, 1900, 1.6, .45, JUNGLE.near, t, 1); fern(ctx, 1130, 1950, 1.7, -.45, JUNGLE.near, t, 2);
  if (lt > hit && lt < hit + .18) burst(ctx, 560, 1440, 330, 13, '#ffd23a', 5);
  flash(ctx, kf(lt, [[hit, .7], [hit + .15, 0]]) * (lt > hit ? 1 : 0));
} });
// 1 — watch 23:59:59
SHOTS.push({ start: 1.95, end: 3.29, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 5);
  const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1 + lt * .08, r: -.03 };
  jungleBG(ctx, t, { x: 540, y: 1000, z: 1.4, r: 0 }, { haze: .1 });
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'blur(10px)'; ctx.globalAlpha = .4; ctx.fillStyle = '#2a3a20'; ctx.fillRect(0, 0, W, H); ctx.restore();
  applyCam(ctx, cam, 1);
  const pop = backOut(clamp(lt / .25));
  watch(ctx, 540, 820, .95 * pop, '23:59:59', t, { rot: -.08, skin: '#f6f2ea' });
  const p = Math.sin(lt * 12) > 0 ? 1 : .6; ctx.save(); ctx.globalAlpha = .5 * p; circle(ctx, 820, 560, 26); ctx.fillStyle = '#e0392f'; ctx.fill(); ctx.restore();
} });
// 2 — tiny you in a giant jungle (won't last the first hour)
SHOTS.push({ start: 3.29, end: 6.54, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 4);
  const cam = { x: 540 + hh[0], y: kf(lt, [[0, 760], [3.2, 1080]]) + hh[1], z: kf(lt, [[0, 1], [3.2, 1.32]]), r: 0 };
  jungleBG(ctx, t, cam, { ground: 1250 });
  applyCam(ctx, cam, 1);
  trunk(ctx, 130, -400, 1300, 240); trunk(ctx, 960, -400, 1300, 280);
  fern(ctx, 330, 1290, 1.0, -.2, JUNGLE.near, t, 3); fern(ctx, 780, 1300, 1.1, .25, '#3a7f3a', t, 4);
  const look = Math.sin(lt * 2.2);
  drawStick(ctx, C(ME, { x: 540, y: 1270, s: 260, headTilt: look * .12, lean: tremble(t), arms: { L: [.5, -.6], R: [.5, -.6] }, face: scared({ look: [look, -.4], mouth: lt > 1.6 ? 'frown' : 'o' }) }));
  if (lt > 1.8) sweat(ctx, 600, 980, 22, clamp((lt - 1.8) * 3));
} });
// 3 — hot, oxygen-rich air: coughing, dizzy
SHOTS.push({ start: 6.54, end: 10.54, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 6); const wob = Math.sin(t * 2.3) * .03 * clamp((lt - 1.5) / 1.5);
  const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.15 + lt * .04, r: wob };
  jungleBG(ctx, t, cam, { ground: 1350 });
  heatWobble(ctx, t, .7);
  applyCam(ctx, cam, 1);
  // drifting O2 bubbles
  for (let i = 0; i < 9; i++) { const y = 1400 - ((lt * 160 + i * 170) % 1100), x = 160 + i * 100 + Math.sin(t * 2 + i) * 30; circle(ctx, x, y, 34); fillStroke(ctx, 'rgba(220,245,255,.75)', 5); text(ctx, 'O₂', x, y + 2, 30, '#2f6fa0', INK, 0); }
  const cough = lt < 1.6 && (lt % .5) < .18;
  const dizzy = lt > 1.7;
  drawStick(ctx, C(ME, { x: 540, y: 1440, s: 620, lean: dizzy ? Math.sin(t * 3) * .1 : (cough ? .12 : 0), headTilt: dizzy ? Math.sin(t * 3 + 1) * .15 : 0,
    arms: { L: cough ? { ik: [-.02, -.72] } : [.4, -.4], R: dizzy ? [2.3, .6] : [.35, -.2] },
    face: dizzy ? { eyes: 'spiral', mouth: 'grin', browUp: .5 } : { eyes: cough ? 'squint' : 'half', mouth: cough ? 'o' : 'frown' }, t }));
  if (cough) { puff(ctx, 420, 900, 50, t, '#f3efe6', 7, .9); }
  if (dizzy) for (let i = 0; i < 4; i++) { const a = t * 4 + i * TAU / 4; star5(ctx, 540 + Math.cos(a) * 170, 830 + Math.sin(a) * 40, 26, a); }
} });
// 4 — giant insects fly into the lens
SHOTS.push({ start: 10.54, end: 14.92, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 5);
  const cam = { x: 540 + hh[0], y: 980 + hh[1], z: 1.1 + lt * .03, r: 0 };
  jungleBG(ctx, t, cam, { ground: 1300 });
  applyCam(ctx, cam, 1);
  const swat = Math.sin(t * 9);
  drawStick(ctx, C(ME, { x: 540, y: 1400, s: 440, lean: swat * .06, arms: { L: [2.2 + swat * .6, .3], R: [2.2 - swat * .6, .3] }, legs: { L: [.25, -.1], R: [.25, -.1] }, face: scared({ look: [swat * .6, -.6], mouth: 'grin' }) }));
  // a few flies circling (arm-sized) + one zooming into camera
  for (let i = 0; i < 3; i++) { const a = t * 2.4 + i * 2.1; giantFly(ctx, 540 + Math.cos(a) * 330, 860 + Math.sin(a * 1.3) * 150, .42, t, i); }
  const z = clamp((lt - 1.4) / 2.6);
  if (z > 0) { const zz = easeIn(z); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); giantFly(ctx, lerp(820, 560, zz), lerp(500, 1000, zz), .4 + zz * 3.6, t, 9); ctx.restore(); }
  // arm-length comparison bar
  if (lt < 1.4) { const a = clamp(lt * 4) * clamp((1.4 - lt) * 4); ctx.save(); ctx.globalAlpha = a; giantFly(ctx, 820, 520, .5, t, 4); line(ctx, 690, 690, 950, 690, 8, '#fff'); text(ctx, '≈ 70 cm', 820, 740, 46, '#fff', INK, 10); ctx.restore(); }
} });
// 5 — drinking from the stream
SHOTS.push({ start: 14.92, end: 16.9, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 1050 + hh[1], z: 1.1 + lt * .06, r: 0 };
  jungleBG(ctx, t, cam, { ground: 1150 });
  applyCam(ctx, cam, 1);
  stream(ctx, 1380, t);
  const sip = Math.sin(lt * 10) > 0;
  drawStick(ctx, C(ME, { x: 520, y: 1430, s: 520, lean: .55, arms: { L: { ik: [-.05, -.62] }, R: { ik: [.05, -.62] } }, legs: { L: [.9, -1.6], R: [.7, -1.5] }, face: { eyes: 'happy', mouth: sip ? 'o' : 'smile' } }));
  // tiny germs in water, hidden-ish
  for (let i = 0; i < 6; i++) germ(ctx, 160 + i * 150, 1560 + (i % 2) * 70, 26, t, '#8ad04a', i);
} });
// 6 — sick: bacteria take you down
SHOTS.push({ start: 16.9, end: 19.35, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 5);
  const cam = { x: 540 + hh[0], y: 980 + hh[1], z: 1.2 + lt * .05, r: Math.sin(t * 2) * .02 };
  jungleBG(ctx, t, cam, { ground: 1350, haze: .05 });
  applyCam(ctx, cam, 1);
  const fall = kf(lt, [[1.3, 0], [1.8, 1, easeIn]]);
  drawStick(ctx, C(ME, { x: 540, y: 1460 + fall * 30, s: 560, lean: fall * 1.35 + Math.sin(t * 5) * .04, squash: 1,
    cols: ['#2f8fd8', '#2f8fd8'], arms: { L: { ik: [-.03, -.4] }, R: { ik: [.04, -.42] } },
    face: { eyes: fall > .9 ? 'x' : 'squint', mouth: 'frown', browAng: .3 } }));
  // green face tint (overlay a translucent circle where the head is when standing)
  if (fall < .3) { ctx.save(); ctx.globalAlpha = .35 * clamp(lt * 2); circle(ctx, 540, 1460 - .765 * 560, .19 * 560); ctx.fillStyle = '#8ad04a'; ctx.fill(); ctx.restore(); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + t * .8, r = lerp(520, 300, clamp(lt / 1.5)); germ(ctx, 540 + Math.cos(a) * r, 1050 + Math.sin(a) * r * .8, 60 + (i % 3) * 14, t, ['#8ad04a', '#c46be0', '#f0a23a'][i % 3], i); }
  if (fall > .95) { burst(ctx, 900, 1430, 120 * clamp((lt - 1.8) * 6), 9, '#fff', 3); }
} });
// 7 — branches crack, T-Rex head pushes out of the fog and locks on you
SHOTS.push({ start: 19.35, end: 22.69, tr: 'cut', draw(ctx, lt, t) {
  const crack = .35; const sh = lt > crack && lt < crack + .5 ? shake(lt, 14) : [0, 0];
  const cam = { x: 540 + sh[0], y: 960 + sh[1], z: 1 + lt * .05, r: 0 };
  jungleBG(ctx, t, cam, { ground: 1500, night: .15, sun: false });
  applyCam(ctx, cam, 1);
  const out = kf(lt, [[.6, 0], [1.9, 1, easeOut]]);
  rexHead(ctx, lerp(1500, 760, out), 820, .62, { jaw: kf(lt, [[1.9, 0], [2.3, .35], [2.9, .1]]), pupil: .3, look: -1, t, angry: 1 });
  fog(ctx, kf(lt, [[0, 1], [2, .55]]), t, 760);
  // breaking branch
  ctx.save(); ctx.translate(980, 600); ctx.rotate(lt > crack ? kf(lt, [[crack, 0], [crack + .4, .9, easeOut]]) : 0); rrect(ctx, -500, -22, 520, 44, 20); fillStroke(ctx, '#7a5232', 7); fern(ctx, -480, 0, .4, -1.5, JUNGLE.mid, t, 6); ctx.restore();
  if (lt > crack && lt < crack + .2) burst(ctx, 980, 600, 110, 9, '#fff', 4);
  drawStick(ctx, C(ME, { x: 230, y: 1700, s: 520, lean: tremble(t, .01), arms: { L: [.6, -1.3], R: [.6, -1.3] }, face: scared({ look: [1, -.3], mouth: lt > 2 ? 'teeth' : 'o' }) }));
  if (lt > 2.1) for (const dx of [-60, 70]) line(ctx, 230 + dx, 1250 - (lt % .2) * 0, 230 + dx * 1.4, 1200, 7);
} });
// 8 — extreme close-up: eye dilates (better than an eagle)
SHOTS.push({ start: 22.69, end: 24.79, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 2);
  const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1 + lt * .06, r: 0 };
  applyCam(ctx, cam, 1); ctx.fillStyle = REX; ctx.fillRect(-500, -500, 2100, 2900);
  ctx.save(); const R = rng(4); ctx.fillStyle = 'rgba(30,60,10,.3)'; for (let i = 0; i < 40; i++) { circle(ctx, R() * 1080, R() * 1920, 30 + R() * 50); ctx.fill(); } ctx.restore();
  const pd = kf(lt, [[.2, .35], [.55, 1.0, backOut]]);
  ellipse(ctx, 540, 820, 420, 380); fillStroke(ctx, '#ffd23a', 22);
  ctx.save(); ellipse(ctx, 540, 820, 420, 380); ctx.clip();
  for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; line(ctx, 540 + Math.cos(a) * 140, 820 + Math.sin(a) * 140, 540 + Math.cos(a) * 400, 820 + Math.sin(a) * 360, 6, 'rgba(160,100,0,.35)'); }
  ellipse(ctx, 540, 820, 110 * pd + 30, 360 * (.5 + pd * .5)); ctx.fillStyle = INK; ctx.fill();
  circle(ctx, 450, 660, 50); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore();
  ctx.beginPath(); ctx.moveTo(60, 470); ctx.quadraticCurveTo(540, 260, 1020, 430); ctx.lineWidth = 90; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
  // eagle comparison badge
  const b = clamp((lt - .9) * 4);
  if (b > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(540, 1520); ctx.scale(backOut(b), backOut(b)); rrect(ctx, -330, -80, 660, 160, 40); fillStroke(ctx, '#fff', 10); text(ctx, 'visão > águia', 0, 4, 64, INK, INK, 0); ctx.restore(); }
} });
// 9 — sniffing: scent trail from far away
SHOTS.push({ start: 24.79, end: 26.58, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 4);
  const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1.05 + lt * .04, r: 0 };
  jungleBG(ctx, t, cam, { ground: 1350, night: .25, sun: false });
  applyCam(ctx, cam, 1);
  const sniff = Math.sin(lt * 18) * .02;
  rexHead(ctx, 820, 620, .55, { rot: -.12 + sniff, pupil: .8, look: -1, t, angry: 1 });
  // nostril flare puffs
  if (Math.sin(lt * 18) > .6) puff(ctx, 820 - 930 * .55, 620 - 150 * .55, 30, t, '#e8efe0', 3, .6);
  scentLines(ctx, [[140, 1500], [260, 1300], [180, 1050], [260, 800], [300, 600]], t, clamp(lt * 3));
  drawStick(ctx, C(ME, { x: 150, y: 1560, s: 140, face: scared() }));
  text(ctx, 'km', 330, 1440, 60, '#fff', INK, 12);
} });
// 10 — night falls: glowing eyes everywhere
SHOTS.push({ start: 26.58, end: 29.67, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 4); const n = kf(lt, [[0, .2], [1.2, 1]]);
  const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.05 + lt * .06, r: 0 };
  jungleBG(ctx, t, cam, { ground: 1350, night: n, sun: true });
  applyCam(ctx, cam, .05); stars(ctx, clamp(n * 1.5 - .5), t); moon(ctx, 820, 260 + (1 - n) * 300, 70);
  applyCam(ctx, cam, 1);
  const E = [[150, 900], [380, 1050], [930, 980], [720, 1160], [120, 1280], [980, 1300], [560, 860], [300, 1420]];
  E.forEach(([x, y], i) => { const a = clamp((lt - .9 - i * .17) * 4); const bl = ((t + i * .7) % 2.3) < .12 ? 1 : 0; glowEyes(ctx, x, y, 1 + (i % 3) * .25, a, bl, i % 3 ? '#ffe14d' : '#ff6a3a'); });
  drawStick(ctx, C(ME, { x: 540, y: 1520, s: 300, lean: tremble(t, .012), arms: { L: [.8, -2.2], R: [.8, -2.2] }, face: scared({ look: [Math.sin(t * 3), 0] }) }));
} });
// 11 — climb the tallest tree, keep quiet
SHOTS.push({ start: 29.67, end: 34.9, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: kf(lt, [[0, 1500], [2.4, 700], [5.2, 640]]) + hh[1], z: kf(lt, [[0, 1], [5.2, 1.15]]), r: 0 };
  applyCam(ctx, cam, .05); drawSky(ctx, '#141a3a', '#2a2d55', -1400, 2600); stars(ctx, 1, t); moon(ctx, 850, 260, 70);
  applyCam(ctx, cam, .4); for (let i = 0; i < 6; i++) canopy(ctx, -100 + i * 260, 1500, 220, '#152420', i + 3);
  applyCam(ctx, cam, 1);
  trunk(ctx, 540, 400, 2700, 210, '#2a2028');
  canopy(ctx, 540, 360, 360, '#1d3a2a', 31);
  for (const [bx, by, d] of [[540, 700, 1], [540, 1300, -1], [540, 1900, 1]]) { rrect(ctx, d > 0 ? bx : bx - 380, by - 18, 380, 36, 18); fillStroke(ctx, '#2a2028', 6); }
  const climb = clamp(lt / 2.3);
  const y = lerp(2350, 700, ease(climb));
  const step = Math.sin(lt * 14) * (climb < 1 ? 1 : 0);
  const sit = climb >= 1;
  drawStick(ctx, C(ME, { x: sit ? 690 : 640, y: y, s: 260, lean: sit ? tremble(t, .02) : -.15,
    arms: sit ? { L: [1.0, -2.4], R: [1.0, -2.4] } : { L: [2.6 + step * .4, .2], R: [2.6 - step * .4, .2] },
    legs: sit ? { L: [1.5, -1.9], R: [1.4, -1.9] } : { L: [.6 + step * .4, -1], R: [.6 - step * .4, -1] },
    face: sit ? { eyes: 'wide', mouth: 'flat', browUp: 1, browAng: -.3, look: [-.6, .5] } : scared({ look: [0, -1] }) }));
  // "shh" moment
  if (lt > 2.8 && lt < 4.3) { const a = clamp((lt - 2.8) * 5) * clamp((4.3 - lt) * 5); ctx.save(); ctx.globalAlpha = a; text(ctx, 'shh', 860, 480, 70, '#fff', INK, 12); ctx.restore(); }
  // eyes below
  for (let i = 0; i < 4; i++) glowEyes(ctx, 200 + i * 230, 1500 + (i % 2) * 200, 1.1, clamp(lt - 2), ((t + i) % 2.1) < .1 ? 1 : 0);
} });
// 12 — trembling at the top, watch reads 00:00:01, hard cut
SHOTS.push({ start: 34.9, end: 37.0, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1 + lt * .05, r: 0 };
  applyCam(ctx, cam, .05); drawSky(ctx, '#141a3a', '#2a2d55'); stars(ctx, 1, t); moon(ctx, 850, 300, 80);
  applyCam(ctx, cam, 1);
  canopy(ctx, 540, 1550, 520, '#1d3a2a', 31);
  drawStick(ctx, C(ME, { x: 540, y: 1460, s: 520, lean: tremble(t, .025), arms: { L: [1.0, -2.4], R: { ik: [.24, -.5] } }, legs: { L: [1.5, -1.9], R: [1.4, -1.9] }, face: { eyes: 'wide', mouth: 'flat', browUp: 1, browAng: -.3, look: [.8, .6] } }));
  watch(ctx, 600, 560, .55, '00:00:01', t, { rot: .05, screen: '#e0392f', digit: '#fff' });
  if (lt > 2.0) flash(ctx, 1, '#000');
} });
