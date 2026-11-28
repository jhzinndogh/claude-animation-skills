const SHOTS = [];
const talk = (t, a = 'o', b = 'flat') => (Math.sin(t * 15) > 0 ? a : b);
// A: empty avenue, cars abandoned with doors open
SHOTS.push({ start: 0, end: 1.75, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 980 + hh[1], z: 1.0 + lt * .07, r: -.01 };
  cityBG(ctx, t, cam, { sun: [820, 330, 70], sunPow: .8 });
  applyCam(ctx, cam, 1);
  drawCar(ctx, 600, 1180, .28, '#e9dfcf', { door: 1 }); drawCar(ctx, 430, 1240, .38, '#5f9fd8', { door: .8, flip: -1 });
  drawCar(ctx, 760, 1380, .62, '#f2b84b', { door: 1 });
  drawCar(ctx, 240, 1600, 1.0, '#e8705a', { door: 1, flip: -1 });
  drawCar(ctx, 930, 1900, 1.35, '#6fb6a8', { door: .9 });
  // a lonely paper bag tumbling
  const bx = 300 + lt * 260; ctx.save(); ctx.translate(bx, 1450 - Math.abs(Math.sin(lt * 6)) * 30); ctx.rotate(lt * 4); rrect(ctx, -22, -22, 44, 44, 4); fillStroke(ctx, '#d9c49a', 4); ctx.restore();
} });
// B: you in the middle of the asphalt, phone with no signal
SHOTS.push({ start: 1.75, end: 3.52, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1050 + hh[1], z: 1.05 + lt * .05, r: 0 };
  cityBG(ctx, t, cam, { sun: [880, 300, 70], sunPow: .8, horizon: 1000 });
  applyCam(ctx, cam, 1);
  drawCar(ctx, 120, 1300, .7, '#8a7fd0', { door: 1 }); drawCar(ctx, 1010, 1330, .75, '#f2b84b', { door: 1, flip: -1 });
  const shakeP = lt > .9 ? Math.sin(lt * 30) * .04 : 0;
  const ph = { prop: (c, k, p, a, side) => { if (k === 'R') drawPhone(c, p[0] - .02, p[1] - .08, .0019, -.15 + shakeP, t, lt > .5); } };
  drawStick(ctx, C(YOU, Object.assign({ x: 540, y: 1720, s: 760, arms: { L: [.35, -.2], R: { ik: [.02, -.6], bend: -1 } },
    face: { eyes: lt > .5 ? 'wide' : 'normal', look: [.4, .6], mouth: lt > .9 ? 'frown' : 'flat', browUp: lt > .5 ? 1 : 0 }, headTilt: .08 }, ph)));
  if (lt > .9) sweat(ctx, 540 + 150, 1720 - .8 * 760, 34, clamp((lt - .9) * 4));
} });
// C: paradise: arms up, sun, sparkles
SHOTS.push({ start: 3.52, end: 5.3, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 4); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.0 + lt * .06, r: .01 };
  cityBG(ctx, t, cam, { sun: [540, 520, 110], sunPow: 1.4 });
  applyCam(ctx, cam, 1);
  const jump = Math.abs(Math.sin(lt * 5.5)) * 70;
  drawStick(ctx, C(YOU, { x: 540, y: 1640 - jump, s: 680, shadowScale: 1 - jump / 300, arms: { L: [2.6 + Math.sin(t * 11) * .2, .3], R: [2.6 - Math.sin(t * 11) * .2, .3] },
    legs: jump > 30 ? { L: [.5, -.8], R: [.5, -.8] } : { L: [.2, -.05], R: [.2, -.05] }, face: { eyes: 'happy', mouth: 'grin' }, blush: true }));
  for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + t; const k = (lt * 1.3 + i * .14) % 1; sparkle(ctx, 540 + Math.cos(a) * (250 + k * 200), 1000 + Math.sin(a) * (220 + k * 160), 34 * (1 - k), 1 - k); }
} });
// D: dusk, a street lamp flickers and dies
SHOTS.push({ start: 5.3, end: 7.17, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.08 + lt * .05, r: 0 };
  const off = lt > 1.1 ? 1 : (lt > .7 && Math.sin(lt * 60) > 0 ? 1 : 0);
  cityBG(ctx, t, cam, { sky: 'night', night: 1, lights: off ? .05 : .7, horizon: 1050 });
  applyCam(ctx, cam, 1);
  line(ctx, 830, 1700, 830, 520, 22, '#3a3a4a'); line(ctx, 830, 530, 690, 530, 16, '#3a3a4a');
  rrect(ctx, 630, 520, 120, 40, 12); fillStroke(ctx, off ? '#555a6a' : '#fff1b0', 6);
  if (!off) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; path(ctx, [[640, 560], [740, 560], [960, 1750], [380, 1750]]); const g = ctx.createLinearGradient(0, 560, 0, 1750); g.addColorStop(0, 'rgba(255,230,150,.55)'); g.addColorStop(1, 'rgba(255,230,150,.05)'); ctx.fillStyle = g; ctx.fill(); ctx.restore(); }
  drawStick(ctx, C(YOU, { x: 560, y: 1680, s: 640, arms: POSE.idle.arms, face: { eyes: off ? 'wide' : 'normal', look: [.4, -.8], mouth: off ? 'o' : 'smile' }, headTilt: -.1 }));
  if (off) darkness(ctx, .25);
} });
// E: the whole world is yours: standing on a car roof
SHOTS.push({ start: 7.17, end: 9.5, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: kf(lt, [[0, 1150], [2.3, 1000]]) + hh[1], z: kf(lt, [[0, 1.15], [2.3, .98]]), r: 0 };
  cityBG(ctx, t, cam, { sun: [880, 380, 80], sunPow: 1.1, horizon: 1080 });
  applyCam(ctx, cam, 1);
  drawCar(ctx, 540, 1720, 1.55, '#e8705a', { door: 0 });
  const open = kf(lt, [[.2, 0], [.6, 1, backOut]]);
  drawStick(ctx, C(YOU, { x: 560, y: 1720 - 185 * 1.55 + 8, s: 560, arms: { L: [lerp(.3, 1.9, open), .1], R: [lerp(.3, 1.9, open), .1] }, legs: { L: [.28, -.05], R: [.28, -.05] }, face: { eyes: 'happy', mouth: 'grin' }, blush: true }));
  // flag of confetti
  for (let i = 0; i < 18; i++) { const R = rng(i + 3); const x = R() * 1080, y = ((R() * 1900 + lt * 500) % 1900) - 100; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 3 + i); ctx.fillStyle = BCOLS[i % 7]; ctx.fillRect(-10, -6, 20, 12); ctx.restore(); }
} });
// F: driving a luxury car at full speed
SHOTS.push({ start: 9.5, end: 10.85, tr: 'whip', draw(ctx, lt, t) {
  const hh = shake(t, 7, 2); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.05, r: -.02 };
  applyCam(ctx, cam, .05); drawSky(ctx, '#4fb3f0', '#d9f1fb', -500, 1200);
  applyCam(ctx, cam, .3); ctx.save(); ctx.translate(-((t * 900) % 1400), 0); skyline(ctx, 1200, 11, { flat: '#a8cfe6', x0: -200, x1: 3000 }); ctx.restore();
  applyCam(ctx, cam, .6); ctx.save(); ctx.translate(-((t * 2200) % 1600), 0); skyline(ctx, 1260, 12, { x0: -200, x1: 3400, hmin: 220, hvar: 300 }); ctx.restore();
  applyCam(ctx, cam, 1); ctx.fillStyle = '#5a5a66'; ctx.fillRect(-300, 1260, 1700, 900); for (let i = 0; i < 6; i++) { const x = 1300 - ((t * 3000 + i * 320) % 1900); rrect(ctx, x, 1540, 160, 18, 6); ctx.fillStyle = '#f4e7a0'; ctx.fill(); }
  const bump = Math.sin(t * 40) * 4;
  // driver in the cabin (drawn first, car body over the legs)
  drawStick(ctx, C(YOU, { x: 600, y: 1420 + bump, s: 330, shadow: false, lean: -.15, arms: { L: [1.4, -.4], R: [1.5, -.5] }, face: { eyes: 'wide', mouth: 'grin', look: [1, 0] }, headTilt: -.1 }));
  drawCar(ctx, 560, 1520 + bump, 1.75, '#d8312b', { lux: true, spin: t * 40 });
  for (let i = 0; i < 4; i++) puff(ctx, 90 - i * 60 - ((t * 400) % 60), 1480 + i * 8, 40 + i * 14, t, '#e9e4da', i + 2, .7 - i * .15);
  speedLines(ctx, t, .8);
} });
// G: sleeping in a mansion
SHOTS.push({ start: 10.85, end: 11.87, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.0 + lt * .08, r: 0 };
  applyCam(ctx, cam, .05); drawSky(ctx, '#4fb3f0', '#d9f1fb', -500, 1300);
  applyCam(ctx, cam, .1); drawSun(ctx, 860, 330, 70, t, .9);
  applyCam(ctx, cam, 1); ctx.fillStyle = '#7cc66a'; ctx.fillRect(-300, 1280, 1700, 900);
  drawMansion(ctx, 540, 1300, 1.1);
  path(ctx, [[480, 1300], [600, 1300], [900, 2000], [180, 2000]]); fillStroke(ctx, '#e9dfcf', 6);
  for (const bx of [130, 950]) { circle(ctx, bx, 1220, 90); fillStroke(ctx, '#3fa35b', 6); rrect(ctx, bx - 15, 1260, 30, 60, 4); fillStroke(ctx, '#7a4a2a', 5); }
  drawStick(ctx, C(YOU, { x: 540, y: 1700, s: 520, arms: { L: [.9, -2.2], R: [.9, -2.2] }, face: { eyes: 'half', mouth: 'smirk' }, headTilt: .05 }));
} });
// H: filling a cart in an empty supermarket
SHOTS.push({ start: 11.87, end: 13.98, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0] + lt * 20, y: 1000 + hh[1], z: 1.02 + lt * .04, r: 0 };
  applyCam(ctx, cam, .4); ctx.fillStyle = '#f3efe6'; ctx.fillRect(-500, -500, 2100, 1700);
  for (let i = 0; i < 6; i++) { rrect(ctx, -200 + i * 260, 120, 160, 26, 8); ctx.fillStyle = '#fffbe6'; ctx.fill(); }
  drawShelf(ctx, -260, 1250, 560, 760, 3); drawShelf(ctx, 780, 1250, 560, 760, 4);
  applyCam(ctx, cam, 1); ctx.fillStyle = '#d9d2c2'; ctx.fillRect(-300, 1250, 1700, 900);
  for (let i = 0; i < 9; i++) line(ctx, -300, 1300 + i * 90, 1400, 1300 + i * 90, 3, 'rgba(0,0,0,.08)');
  const fill = clamp(lt / 1.6);
  drawStick(ctx, C(YOU, { x: 300, y: 1700, s: 600, arms: { L: { ik: [.42, -.55] }, R: { ik: [.38, -.5] } }, face: { eyes: 'happy', mouth: 'grin' }, lean: .05 }));
  drawCart(ctx, 700, 1720, 1.1, fill, t);
} });
// I: nobody maintains the system: power gauge sinks
SHOTS.push({ start: 13.98, end: 15.8, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.0 + lt * .05, r: 0 };
  applyCam(ctx, cam, .05); drawSky(ctx, '#7d8fb8', '#e9c9a8', -500, 1300);
  applyCam(ctx, cam, .4); for (const [x, s] of [[150, .7], [540, .9], [930, .7]]) drawPylon(ctx, x, 1320, 700, s);
  ctx.beginPath(); ctx.moveTo(-300, 760); ctx.quadraticCurveTo(350, 900, 540, 740); ctx.quadraticCurveTo(740, 900, 1400, 760); ctx.lineWidth = 4; ctx.strokeStyle = '#3a3a4a'; ctx.stroke();
  applyCam(ctx, cam, 1); ctx.fillStyle = '#a8b48a'; ctx.fillRect(-300, 1320, 1700, 900);
  rrect(ctx, 260, 1000, 560, 560, 30); fillStroke(ctx, '#e8e2d6', 8);
  const v = kf(lt, [[0, .85], [1.6, .04]]) + Math.sin(t * 25) * .015;
  drawGauge(ctx, 540, 1250, 220, v);
  const blink = Math.sin(t * 12) > 0 && lt > .8; circle(ctx, 540, 1470, 30); fillStroke(ctx, blink ? '#ff4a3a' : '#6a2a2a', 6);
  for (let i = 0; i < 3; i++) { circle(ctx, 380 + i * 60, 1060, 12); ctx.fillStyle = INK; ctx.fill(); }
} });
// J: whole city blacks out
SHOTS.push({ start: 15.8, end: 18.6, tr: 'cut', draw(ctx, lt, t) {
  const fall = 17.92 - 15.8;
  const lights = lt < fall - .6 ? .85 : lt < fall ? (Math.sin(lt * 50) > 0 ? .85 : .3) * (1 - (lt - (fall - .6)) / .8) : 0;
  const hh = lt > fall ? shake(t, 10 * Math.exp(-(lt - fall) * 4), 3) : handheld(t, 2);
  const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.0 + lt * .03, r: 0 };
  cityBG(ctx, t, cam, { sky: 'night', night: 1, lights, horizon: 1300, stars: lights < .1 });
  if (lt > fall) { const f = Math.exp(-(lt - fall) * 6); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(255,255,255,${f * .35})`; ctx.fillRect(0, 0, W, H); ctx.restore(); darkness(ctx, .3 * (1 - f)); }
} });
// K: dry tap
SHOTS.push({ start: 18.6, end: 20.71, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.0 + lt * .06, r: 0 };
  applyCam(ctx, cam, .5); ctx.fillStyle = '#5c7a8a'; ctx.fillRect(-500, -500, 2100, 3000);
  for (let i = 0; i < 12; i++) for (let j = 0; j < 20; j++) { rrect(ctx, -200 + i * 130, -200 + j * 130, 124, 124, 6); ctx.fillStyle = (i + j) % 2 ? '#6a8a99' : '#628392'; ctx.fill(); }
  applyCam(ctx, cam, 1);
  drawTap(ctx, 600, 820, 1.15);
  // turning handle + one sad last drop that never falls
  const tw = Math.sin(lt * 10) * .25 * (lt < 1.2 ? 1 : 0);
  const dropY = 820 - 290 * 1.15 + 40 + kf(lt, [[0, 0], [1.2, 18]]);
  sweat(ctx, 600 + 175 * 1.15, dropY, 22, kf(lt, [[0, 0], [.4, 1]]));
  drawStick(ctx, C(YOU, { x: 230, y: 1900, s: 820, shadow: false, arms: { L: [.3, -.1], R: { ik: [.62 + tw * .1, -.95] } }, face: { eyes: 'wide', look: [1, -.3], mouth: 'frown', browAng: -.3 }, headTilt: .05 }));
  darkness(ctx, .18);
} });
// L: food rotting in a dead fridge
SHOTS.push({ start: 20.71, end: 22.04, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.0 + lt * .08, r: 0 };
  applyCam(ctx, cam, .5); ctx.fillStyle = '#3e4a5e'; ctx.fillRect(-500, -500, 2100, 3000);
  applyCam(ctx, cam, 1); ctx.fillStyle = '#2c3444'; ctx.fillRect(-300, 1500, 1700, 900);
  drawFridge(ctx, 620, 1520, 1.15, 1, t, kf(lt, [[0, .3], [1, 1]]));
  drawStick(ctx, C(YOU, { x: 180, y: 1760, s: 560, arms: { L: [.3, -.1], R: { ik: [-.05, -.75], bend: -1 } }, face: { eyes: 'squint', mouth: 'teeth', browAng: .3 }, headTilt: -.15, lean: -.1 }));
  darkness(ctx, .12);
} });
// M: nuclear plant failing, black smoke
SHOTS.push({ start: 22.04, end: 24.94, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 4); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.0 + lt * .05, r: 0 };
  applyCam(ctx, cam, .05); drawSky(ctx, '#5a4a6a', '#e08a5a', -500, 1350);
  applyCam(ctx, cam, .2); skyline(ctx, 1350, 21, { flat: '#6a5a78', hmin: 100, hvar: 150 });
  applyCam(ctx, cam, .6);
  smokeColumn(ctx, 330, 930, t, 1, .9); smokeColumn(ctx, 760, 870, t + 1.3, 1, 1.1);
  drawTower(ctx, 330, 1400, 420, 500); drawTower(ctx, 760, 1400, 480, 560);
  rrect(ctx, 480, 1250, 140, 150, 6); fillStroke(ctx, '#bdb6aa', 6);
  applyCam(ctx, cam, 1); ctx.fillStyle = '#6a6a4a'; ctx.fillRect(-300, 1400, 1700, 900);
  // warning sign
  const a = Math.sin(t * 10) > 0; ctx.save(); ctx.translate(540, 1640); path(ctx, [[0, -150], [160, 110], [-160, 110]]); fillStroke(ctx, a ? '#ffd23a' : '#d9a520', 10);
  circle(ctx, 0, 30, 22); ctx.fillStyle = INK; ctx.fill();
  for (let k = 0; k < 3; k++) { ctx.beginPath(); const b = -Math.PI / 2 + k * TAU / 3; ctx.moveTo(0, 30); ctx.arc(0, 30, 70, b - .5, b + .5); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  if (a) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(255,40,30,.12)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
} });
// N: alone in the dark, talking to a mannequin
SHOTS.push({ start: 24.94, end: 28.2, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 2); const cam = { x: 540 + hh[0], y: 1050 + hh[1], z: 1.0 + lt * .05, r: 0 };
  applyCam(ctx, cam, .5); ctx.fillStyle = '#2a2638'; ctx.fillRect(-500, -500, 2100, 3000);
  rrect(ctx, 80, 300, 920, 700, 10); fillStroke(ctx, '#151426', 8); line(ctx, 540, 300, 540, 1000, 8, '#3a3650');
  applyCam(ctx, cam, 1); ctx.fillStyle = '#3a3048'; ctx.fillRect(-300, 1560, 1700, 900);
  // mannequin, featureless head
  const mq = { x: 780, y: 1640, s: 600, cols: ['#e6c7a2', '#e6c7a2'], hat: 'none', belt: false, arms: { L: [.4, -.2], R: [.25, -.1] }, face: { eyes: 'x' }, legs: { L: [.08, 0], R: [.08, 0] } };
  drawStick(ctx, mq); const [mx, my] = headAt(mq); circle(ctx, mx, my, .19 * 600); fillStroke(ctx, '#ecd2b2', .017 * 600);
  ctx.save(); circle(ctx, mx, my, .19 * 600); ctx.clip(); ctx.fillStyle = 'rgba(80,40,20,.15)'; ctx.fillRect(mx + 40, my - 120, 200, 240); ctx.restore();
  // you, sitting on a box, talking
  rrect(ctx, 150, 1490, 280, 120, 8); fillStroke(ctx, '#8a5a3a', 6);
  drawCandle(ctx, 520, 1640, .55, t);
  drawStick(ctx, C(YOU, { x: 290, y: 1490 + .12 * 560 + .3 * 0, s: 560, shadow: false, legs: SIT, arms: { L: [.5, -.6], R: { ik: [.36, -.6 + Math.sin(t * 6) * .05], bend: -1 } }, face: { eyes: lt > 2 ? 'half' : 'normal', look: [1, 0], mouth: talk(t, 'o', 'smile') }, headTilt: .1 + Math.sin(t * 3) * .04 }));
  lightPool(ctx, 520, 1540, 900, .82, .35);
} });
// O: wide: tiny figure, candle, a city with no lights
SHOTS.push({ start: 28.2, end: 30.37, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 2); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.0 + lt * .04, r: 0 };
  applyCam(ctx, cam, .05); drawSky(ctx, '#03050f', '#101634', -500, 1300);
  { const R = rng(9); for (let i = 0; i < 90; i++) { circle(ctx, R() * 1300 - 100, R() * 1100 - 100, 2 + R() * 2.5); ctx.fillStyle = `rgba(255,255,240,${.35 + .35 * Math.sin(t * 2 + i)})`; ctx.fill(); } }
  applyCam(ctx, cam, .3); skyline(ctx, 1450, 3, { flat: '#0d1028', hmin: 400, hvar: 600 });
  applyCam(ctx, cam, .6); skyline(ctx, 1550, 7, { flat: '#080a1c', hmin: 200, hvar: 400, x0: -600, x1: 1700 });
  applyCam(ctx, cam, 1); rrect(ctx, 280, 1560, 520, 600, 0); ctx.fillStyle = '#05060f'; ctx.fill();
  drawStick(ctx, C(YOU, { x: 540, y: 1560 + .12 * 150, s: 150, shadow: false, legs: SIT, arms: { L: [.5, -.6], R: [.5, -.6] }, face: { eyes: 'normal', mouth: 'flat', look: [0, .5] } }));
  drawCandle(ctx, 610, 1565, .2, t);
  lightPool(ctx, 600, 1500, 380, .55, .45);
} });
// P: close on your face, lit only by the candle
SHOTS.push({ start: 30.37, end: 36.3, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 2); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.0 + lt * .035, r: 0 };
  applyCam(ctx, cam, .3); ctx.fillStyle = '#05060f'; ctx.fillRect(-500, -500, 2100, 3000);
  skyline(ctx, 1700, 13, { flat: '#0b0d22', hmin: 500, hvar: 700 });
  applyCam(ctx, cam, 1);
  const q = lt > 3.1; // the question
  drawStick(ctx, C(YOU, { x: 540, y: 2350, s: 1500, shadow: false, arms: { L: [.2, -.1], R: [.2, -.1] },
    face: { eyes: q ? 'normal' : 'half', look: q ? [0, 0] : [-.4, .6], mouth: lt > 3.1 && lt < 4.7 ? talk(t, 'o', 'flat') : 'flat', blink: (lt > 1.6 && lt < 1.72) ? 1 : 0, browAng: -.2 } }));
  if (lt > .8) { const a = clamp((lt - .8) * 2); ctx.save(); ctx.globalAlpha = a; const ty = 2350 - .765 * 1500 + 30 + (lt - .8) * 90; ellipse(ctx, 540 + .08 * 1500 + 6, ty, 10, 16); ctx.fillStyle = '#9fdcff'; ctx.fill(); ctx.restore(); }
  drawCandle(ctx, 540, 1850, 1.25, t);
  lightPool(ctx, 540, 1550, 1100, .88, .5);
} });
