// Shot list on the ABSOLUTE script timeline (seconds). Gaps between blocks are left for images.
const SHOTS = [];
const S = (start, end, tr, draw, extra = {}) => SHOTS.push(Object.assign({ start, end, tr, draw }, extra));
const fig = (ctx, base, o) => drawStick(ctx, C(base, o));
const punch = (e, y = -.55) => ({ ik: [.1 + .27 * e, y] });
const lying = (o) => Object.assign({ lean: -1.45, shadowScale: 1.6 }, o);
const TIMESTOP = lt => 'invert(1) hue-rotate(180deg) saturate(1.3)';
const blink = (t, per = 3.1) => (t % per) < .12 ? 1 : 0;

// ================= A · GANCHO (0:00 - 0:40) =================
// A1 author drawing his hero, the hero pops out of the page
S(0, 5.2, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 980, y: 560, z: 1.02, vz: .035 });
  bgDesk(ctx, t, cam); applyCam(ctx, cam, 1);
  const draw = Math.sin(lt * 18) * .5;
  fig(ctx, AUTHOR, { x: 700, y: 1010, s: 560, shadow: false, arms: { L: [.4, -.4], R: { ik: [.36 + draw * .04, -.62 + Math.cos(lt * 18) * .02] } }, face: { eyes: lt > 3.2 ? 'wide' : 'happy', mouth: 'grin', look: [.8, .3] }, headTilt: .08 });
  deskFront(ctx);
  paperSheet(ctx, 1150, 700, 340, 220, -.06, (c) => { const pop = kf(lt, [[3.2, 0], [3.8, 1, backOut]]); fig(c, HERO, { x: 0, y: 80 - pop * 40, s: 140 + pop * 60, hat: HAIR.gold, shadow: false, arms: { L: [2.5, .3], R: [2.5, .3] }, face: { mouth: 'grin' } }); aura(c, 0, 80 - pop * 40, 140 + pop * 60, t, '255,210,60', pop); });
  drawPencil(ctx, 700 + 560 * (.36 + draw * .04) + 10, 1010 - 560 * .62 - 10, 1, .5);
  for (let i = 0; i < 5; i++) { const p = (lt * .7 + i / 5) % 1; sparkle(ctx, 1080 + i * 40 + Math.sin(i * 3) * 60, 640 - p * 300, 22 * (1 - p), lt > 1 ? 1 - p : 0); }
}, { sfx: [[3.3, 'pop'], [3.5, 'ding', .7]] });
// A2 reads the script, realises the hero can't lose
S(5.2, 10.5, 'whip', (ctx, lt, t) => {
  const zoom = lt > 3.2 ? 1.45 + (lt - 3.2) * .03 : 1.1 + lt * .03;
  const cam = camOf(t, lt, { x: lt > 3.2 ? 820 : 900, y: lt > 3.2 ? 470 : 520, z: zoom, vz: 0, drift: lt > 3.2 ? 7 : 4 });
  bgDesk(ctx, t, cam); applyCam(ctx, cam, 1);
  // the OP hero towering behind
  aura(ctx, 1350, 1000, 900, t, '255,210,60', .8); fig(ctx, HERO, { x: 1350, y: 1000, s: 900, hat: HAIR.gold, shadow: false, arms: { L: [.9, -2.2], R: [.9, -2.2] }, face: { eyes: 'smug', mouth: 'smirk', look: [-.6, .2] } });
  const scared = lt > 3.2;
  fig(ctx, AUTHOR, { x: 700, y: 1060, s: 600, shadow: false, arms: { L: { ik: [-.25, -.75] }, R: { ik: [.3, -.78] } }, face: { eyes: scared ? 'wide' : 'normal', mouth: scared ? 'o' : 'flat', look: [.3, .5], browUp: scared ? 1 : 0 } });
  paperSheet(ctx, 840, 680, 300, 380, .04, (c) => { for (let i = 0; i < 9; i++) line(c, -110, -150 + i * 36, 110 - (i % 3) * 30, -150 + i * 36, 6, '#9aa0b0'); });
  if (scared) { sweat(ctx, 640, 470, 30); sweat(ctx, 900, 440, 24, kf(lt, [[3.4, 0], [3.6, 1]])); }
  deskFront(ctx);
}, { sfx: [[3.2, 'zap'], [3.25, 'boom', .5]] });
// A3 it happens a lot: many authors sweating
S(10.5, 12.6, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { z: 1, vz: .06 });
  bgDesk(ctx, t, cam); applyCam(ctx, cam, 1);
  for (let i = 0; i < 3; i++) { const x = 380 + i * 580; aura(ctx, x + 150, 760, 240, t + i, '255,210,60', .7); fig(ctx, HERO, { x: x + 150, y: 760, s: 240, hat: HAIR.gold, shadow: false, flip: -1, arms: { L: [.9, -2.2], R: [.9, -2.2] }, face: { eyes: 'smug', mouth: 'smirk' } });
    fig(ctx, C(AUTHOR, { cols: [['#3fa35b', '#2f63c9', '#e04a7a'][i], ['#3fa35b', '#2f63c9', '#e04a7a'][i]] }), { x: x - 60, y: 930, s: 330, shadow: false, arms: { L: { ik: [-.2, -.78] }, R: { ik: [.2, -.78] } }, face: { eyes: 'wide', mouth: 'o', look: [.5, -.3] } }); sweat(ctx, x - 140, 590, 20); }
  deskFront(ctx);
});
// A4 hero one-shots everything, tension meter drains
S(12.6, 20.5, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 980, z: 1.0, vz: .015 });
  bgAlien(ctx, t, cam); applyCam(ctx, cam, 1);
  const hits = [1.0, 2.4, 3.8, 5.2];
  hits.forEach((h, i) => {
    const run = clamp((lt - (h - 1)) / 1); const fly = clamp((lt - h) / 1.2);
    if (run <= 0) return; const side = i % 2 ? -1 : 1;
    const x = 960 + side * lerp(900, 170, easeOut(run)) + side * fly * 1400, y = 920 - Math.sin(fly * Math.PI) * 500 - fly * 200;
    if (fly < 1) fig(ctx, GOON, { x, y, s: 300, flip: -side, lean: fly * 6 * side, legs: walkLegs(lt, 14), arms: { L: [2.5, .4], R: [2.5, .4] }, face: { eyes: fly > 0 ? 'x' : 'normal', mouth: fly > 0 ? 'o' : 'teeth' } });
    if (lt > h && lt < h + .25) burst(ctx, 960 + side * 170, 640, 120 * (1 - (lt - h) * 3), 11, '#ffd23a', i);
  });
  const near = hits.findIndex(h => lt > h - .15 && lt < h + .25);
  aura(ctx, 960, 920, 420, t, '255,210,60', 1);
  fig(ctx, HERO, { x: 960, y: 920, s: 420, hat: HAIR.gold, flip: near >= 0 && near % 2 ? -1 : 1, arms: near >= 0 ? { L: [.4, -.3], R: { ik: [.42, -.6] } } : { L: [.9, -2.2], R: [.9, -2.2] }, face: { eyes: lt > 6.2 ? 'half' : 'smug', mouth: lt > 6.2 ? 'o' : 'smirk' } });
  // tension thermometer
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const lvl = clamp(1 - lt / 6.2);
  rrect(ctx, 120, 220, 70, 560, 35); fillStroke(ctx, '#fffdf6', 8); circle(ctx, 155, 800, 62); fillStroke(ctx, '#e0392f', 8);
  rrect(ctx, 138, 240 + 520 * (1 - lvl), 34, 520 * lvl + 20, 17); ctx.fillStyle = '#e0392f'; ctx.fill();
}, { sfx: [[1.0, 'hit'], [2.4, 'hit'], [3.8, 'hit'], [5.2, 'hit'], [6.3, 'ding', .5]] });
// A5 the three ways out: (a) scissors nerf
S(20.5, 23.3, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { z: 1.05, vz: .03 });
  bgAlien(ctx, t, cam); applyCam(ctx, cam, 1);
  const cut = lt > 1.5; const shrink = kf(lt, [[1.5, 1], [1.9, .78, backOut]]);
  aura(ctx, 1120, 940, 440 * shrink, t, '255,210,60', cut ? clamp(1 - (lt - 1.5) * 3) : 1);
  fig(ctx, HERO, { x: 1120, y: 940, s: 440 * shrink, hat: cut ? HAIR.hero : HAIR.gold, arms: cut ? POSE.idle.arms : { L: [.9, -2.2], R: [.9, -2.2] }, face: { eyes: cut ? 'wide' : 'smug', mouth: cut ? 'frown' : 'smirk', look: [-.6, 0] } });
  fig(ctx, AUTHOR, { x: 520, y: 940, s: 380, arms: { L: { ik: [.25, -.62] }, R: { ik: [.3, -.5] } }, face: { eyes: 'squint', mouth: 'grin' } });
  drawScissors(ctx, 760, 620, 1.3, cut ? .05 : .55 + Math.sin(lt * 10) * .15, -.1);
  if (lt > 1.5 && lt < 1.8) burst(ctx, 950, 620, 90, 9, '#fff');
}, { sfx: [[1.5, 'snip']] });
// (b) a brand new rule out of nowhere: a padlock on the power
S(23.3, 25.9, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { z: 1.08, vz: .03 });
  bgAlien(ctx, t, cam); applyCam(ctx, cam, 1);
  const lock = kf(lt, [[.7, 0], [1.1, 1, backOut]]);
  aura(ctx, 960, 940, 440, t, '255,210,60', 1 - lock * .8);
  fig(ctx, HERO, { x: 960, y: 940, s: 440, hat: HAIR.gold, arms: { L: [.4, -.2], R: [.4, -.2] }, face: { eyes: lock > .5 ? 'wide' : 'normal', mouth: lock > .5 ? 'o' : 'smile', look: [0, .6] } });
  // chain + padlock around the waist
  ctx.save(); ctx.globalAlpha = clamp(lock); for (let i = 0; i < 9; i++) { ellipse(ctx, 960 - 80 + i * 20, 940 - 440 * .36, 13, 8); ctx.lineWidth = 6; ctx.strokeStyle = '#9aa0ac'; ctx.stroke(); }
  rrect(ctx, 960 - 40, 940 - 440 * .36, 80, 70, 10); fillStroke(ctx, '#f2c230', 6); ctx.beginPath(); ctx.arc(960, 940 - 440 * .36, 26, Math.PI, 0); ctx.lineWidth = 10; ctx.strokeStyle = '#9aa0ac'; ctx.stroke(); circle(ctx, 960, 940 - 440 * .36 + 32, 8); ctx.fillStyle = INK; ctx.fill(); ctx.restore();
}, { sfx: [[.75, 'clank']] });
// (c) pretend it never worked like that
S(25.9, 28.5, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { z: 1.05, vz: .03 });
  bgDesk(ctx, t, cam); applyCam(ctx, cam, 1);
  fig(ctx, HERO, { x: 1350, y: 1060, s: 520, shadow: false, arms: { L: [.4, -.2], R: [.4, -.2] }, face: { eyes: 'normal', mouth: 'flat', look: [-.7, 0] }, headTilt: .2 });
  fig(ctx, AUTHOR, { x: 700, y: 1010, s: 560, shadow: false, flip: -1, arms: { L: [.5, -.4], R: [.5, -.4] }, face: { eyes: 'happy', mouth: 'o', look: [-.4, -.6] }, headTilt: Math.sin(lt * 3) * .06 });
  for (let i = 0; i < 3; i++) { const p = (lt * .8 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - p; ctx.font = '700 60px Poppins'; ctx.fillStyle = INK; ctx.translate(560 - p * 80, 520 - p * 160); ctx.rotate(-.3); ctx.fillText('♪', 0, 0); ctx.restore(); }
  deskFront(ctx);
  ctx.save(); ctx.globalAlpha = kf(lt, [[.5, 0], [.8, 1]]); ctx.font = '700 160px Poppins'; ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.fillText('?', 1430, 420); ctx.restore();
});
// A6 the five broken powers line up; giant scissors
S(28.5, 35.6, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { y: 520, z: 1.0, vz: .02 });
  bgVoid(ctx, t, cam); applyCam(ctx, cam, 1);
  const shapes = [HERO, STOPPER, SURGEON, MASKED, BLIND];
  for (let i = 0; i < 5; i++) {
    const x = 330 + i * 315, on = clamp((lt - .5 - i * .55) / .25);
    ctx.save(); ctx.globalAlpha = .55 * on; ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createLinearGradient(x, -200, x, 900); g.addColorStop(0, 'rgba(255,240,190,.0)'); g.addColorStop(1, 'rgba(255,240,190,.5)');
    ctx.fillStyle = g; path(ctx, [[x - 30, -200], [x + 30, -200], [x + 170, 900], [x - 170, 900]]); ctx.fill(); ctx.restore();
    rrect(ctx, x - 130, 880, 260, 50 + (4 - i) * 0, 10); fillStroke(ctx, '#3b3150', 6);
    const cut = lt > 4.6 + i * .12;
    fig(ctx, shapes[i], { x, y: 880, s: 300, sil: on > .5 ? null : '#0f0b18', eyesGlow: true, t, alpha: .25 + .75 * on, arms: POSE.hips.arms, face: { eyes: cut ? 'wide' : 'smug', mouth: cut ? 'o' : 'smirk' } });
    if (cut && lt < 4.9 + i * .12) burst(ctx, x, 620, 70, 9, '#fff', i);
  }
  const sx = kf(lt, [[4.4, -300], [5.6, 2200]], x => x);
  drawScissors(ctx, sx, 620, 2.4, .3 + Math.abs(Math.sin(lt * 14)) * .5, 0);
}, { sfx: [[.5, 'ding', .5], [1.05, 'ding', .5], [1.6, 'ding', .5], [2.15, 'ding', .5], [2.7, 'ding', .5], [4.6, 'snip'], [4.9, 'snip'], [5.2, 'snip']] });
// A7 number one: the author hates his own character
S(35.6, 40.0, 'cut', (ctx, lt, t) => {
  const cam = camOf(t, lt, { y: 520, z: 1.05, vz: .05, drift: lt > 2 ? 8 : 4 });
  bgVoid(ctx, t, cam, '#3a1020', '#0b0610'); applyCam(ctx, cam, 1);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(1150, 880, 20, 1150, 880, 500); g.addColorStop(0, 'rgba(255,240,200,.45)'); g.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = g; ctx.fillRect(500, 300, 1300, 800); ctx.restore();
  fig(ctx, BLIND, { x: 1150, y: 900, s: 460, sil: '#0f0b18', eyesGlow: true, arms: POSE.hips.arms, face: { eyes: 'smug' } });
  const mad = kf(lt, [[.8, 0], [1.4, 1]]);
  fig(ctx, AUTHOR, { x: 560, y: 940, s: 420, flip: 1, arms: mad > .5 ? { L: [.7, -1.6], R: [.7, -1.6] } : POSE.idle.arms, face: { eyes: 'squint', mouth: mad > .5 ? 'teeth' : 'frown', browAng: .5 }, bob: Math.sin(t * 30) * .004 * mad });
  angerMark(ctx, 640, 520, 1.6, mad); steam(ctx, 520, 480, 1.4, t, mad); steam(ctx, 600, 470, 1.2, t + .4, mad);
}, { sfx: [[1.2, 'boom', .6]] });

// ================= B · ZENKAI (0:49 - 1:45) =================
// B1 beaten saiyan gets healed and comes back stronger
S(49.7, 58.0, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 960, y: 600, z: 1.05, vz: .02 });
  bgAlien(ctx, t, cam); applyCam(ctx, cam, 1);
  const up = kf(lt, [[3.6, 0], [4.8, 1]]); const pow = kf(lt, [[5.2, 0], [5.6, 1, backOut]]);
  const heal = kf(lt, [[2.0, 0], [2.6, 1], [4.6, 1], [5.2, 0]]);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(960, 860, 20, 960, 860, 420); g.addColorStop(0, `rgba(120,255,140,${.55 * heal})`); g.addColorStop(1, 'rgba(120,255,140,0)'); ctx.fillStyle = g; ctx.fillRect(400, 300, 1200, 900); ctx.restore();
  aura(ctx, 960, 920, 420 + pow * 60, t, '255,210,60', pow);
  fig(ctx, HERO, { x: 960 - (1 - up) * 160, y: 920 - (1 - up) * 10, s: 420 + pow * 60, lean: -1.45 * (1 - up), shadowScale: 1 + (1 - up) * .6, arms: pow > .5 ? { L: [.6, -.3], R: [.6, -.3] } : { L: [.4, -.2], R: [.6, -.4] }, legs: pow > .5 ? { L: [.35, -.1], R: [.35, -.1] } : undefined, face: { eyes: up < .2 ? 'spiral' : pow > .5 ? 'squint' : 'normal', mouth: pow > .5 ? 'teeth' : up < .2 ? 'o' : 'flat', browAng: pow * .4 }, t });
  if (lt > 5.2 && lt < 5.5) { burst(ctx, 960, 650, 300 * (lt - 5.2) * 4, 13, 'rgba(255,240,150,.8)'); }
  if (up < .2) for (let i = 0; i < 3; i++) star5(ctx, 800 + Math.cos(t * 4 + i * 2.1) * 90, 760 + Math.sin(t * 4 + i * 2.1) * 30, 18, t * 3);
}, { sfx: [[2.0, 'heal'], [5.2, 'boom'], [5.25, 'aura', .7]] });
// B2 power reading explodes: 90 000 -> 3 000 000
S(58.0, 66.9, 'whip', (ctx, lt, t) => {
  const big = lt > 8.1; const cam = camOf(t, lt, { x: 900, y: 560, z: 1.1 + (big ? .15 : 0), vz: .02, drift: big ? 12 : 4 });
  bgAlien(ctx, t, cam, { top: '#2a9f86', bot: '#c6f0b8' }); applyCam(ctx, cam, 1);
  const p = kf(lt, [[1.5, 0], [8.1, 1]], x => x * x);
  aura(ctx, 700, 980, 560 + p * 200, t, '255,210,60', .4 + p * .6);
  fig(ctx, HERO, { x: 700, y: 980, s: 560, arms: { L: [.7, -.4], R: [.7, -.4] }, legs: { L: [.35, -.1], R: [.35, -.1] }, face: { eyes: 'squint', mouth: 'teeth', browAng: .45 }, bob: Math.sin(t * 40) * .003 * (1 + p * 3) });
  // reading panel (diegetic gauge)
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const val = Math.round(lerp(90000, 3000000, p) / 1000) * 1000;
  const sk = big ? shake(t, 10, 3) : [0, 0];
  ctx.save(); ctx.translate(1320 + sk[0], 220 + sk[1]);
  rrect(ctx, 0, 0, 480, 640, 30); ctx.fillStyle = 'rgba(30,200,120,.25)'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(120,255,170,.9)'; ctx.stroke();
  for (let i = 0; i < 14; i++) { const on = p * 14 > i; rrect(ctx, 60, 560 - i * 34, 360, 24, 8); ctx.fillStyle = on ? (i > 10 ? '#ff5a3a' : i > 6 ? '#ffd23a' : '#7cff9a') : 'rgba(255,255,255,.12)'; ctx.fill(); }
  text(ctx, val.toLocaleString('pt-BR'), 240, 50, big ? 64 : 56, '#eafff0', '#0b3a24', 10);
  ctx.restore();
  if (big) { flash(ctx, clamp(1 - (lt - 8.1) * 4) * .8); speedLines(ctx, 700, 600, t, 1); }
}, { sfx: [[1.5, 'rise', .8], [8.1, 'boom'], [8.15, 'hit']] });
// B3 the rival spots the bug
S(66.9, 70.7, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 1000, y: 500, z: 1.15, vz: .04 });
  bgAlien(ctx, t, cam); applyCam(ctx, cam, 1);
  rock(ctx, 1000, 980, 300, '#8e9c95', 7);
  const idea = lt > 1.4;
  fig(ctx, RIVAL, { x: 1000, y: 820, s: 460, arms: idea ? { L: [.9, -2.2], R: { ik: [.16, -.72] } } : { L: [.9, -2.2], R: [.9, -2.2] }, face: { eyes: idea ? 'smug' : 'squint', mouth: idea ? 'grin' : 'flat', look: [-.6, 0], browOne: idea ? 1 : 0 } });
  lightbulb(ctx, 1240, 270, 1.3 * kf(lt, [[1.4, 0], [1.7, 1, backOut]]), idea ? 1 : 0);
}, { sfx: [[1.4, 'ding']] });
// B4 "shoot me in the chest"
S(70.7, 80.3, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 960, y: 560, z: 1.0, vz: .015, drift: lt > 5 && lt < 5.6 ? 14 : 4 });
  bgAlien(ctx, t, cam); applyCam(ctx, cam, 1);
  const fired = lt > 5.2, fall = kf(lt, [[5.2, 0], [5.8, 1, easeOut]]), heal = kf(lt, [[6.8, 0], [7.3, 1], [8.4, 1], [8.8, 0]]), rise = kf(lt, [[8.1, 0], [8.9, 1]]);
  const down = fired ? fall * (1 - rise) : 0;
  // friend
  const charge = kf(lt, [[2.2, 0], [5.0, 1]]);
  fig(ctx, BALD, { x: 520, y: 930, s: 360, arms: lt > 2.2 ? { L: { ik: [.32, -.56] }, R: { ik: [.34, -.52] } } : { L: [2.4, .3], R: [2.4, .3] }, legs: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'wide', mouth: lt < 2.2 ? 'o' : 'teeth', look: [.8, 0] } });
  if (lt < 2.2) sweat(ctx, 450, 560, 26);
  if (charge > 0 && !fired) glowBall(ctx, 650, 740, 20 + charge * 30, '255,230,120', .9);
  if (fired && lt < 5.6) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; line(ctx, 650, 740, 1270, 720, 50, 'rgba(255,230,120,.9)'); line(ctx, 650, 740, 1270, 720, 20, '#fff'); ctx.restore(); }
  aura(ctx, 1300, 930, 420 + rise * 80, t, '255,210,60', rise);
  fig(ctx, RIVAL, { x: 1300 + down * 220, y: 930, s: 420 + rise * 80, flip: -1, lean: 1.45 * down, shadowScale: 1 + down * .6,
    arms: lt < 2.2 ? { L: [.9, -2.2], R: { ik: [.03, -.48], bend: -1 } } : rise > .5 ? { L: [.6, -.3], R: [.6, -.3] } : { L: [.9, -2.2], R: [.9, -2.2] },
    face: { eyes: down > .5 ? 'x' : rise > .5 ? 'smug' : 'squint', mouth: down > .5 ? 'o' : rise > .5 ? 'grin' : 'smirk', look: [-.6, 0] } });
  if (lt > 5.2 && lt < 5.5) burst(ctx, 1290, 700, 160, 12, '#ffd23a');
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(1500, 860, 20, 1500, 860, 380); g.addColorStop(0, `rgba(120,255,140,${.6 * heal})`); g.addColorStop(1, 'rgba(120,255,140,0)'); ctx.fillStyle = g; ctx.fillRect(1000, 400, 1000, 900); ctx.restore();
  if (fired) flash(ctx, clamp(1 - (lt - 5.2) * 5) * .7);
}, { sfx: [[2.2, 'charge'], [5.2, 'zap'], [5.25, 'hit'], [5.3, 'boom', .6], [6.8, 'heal'], [8.6, 'aura', .7]] });
// B5 the author panics
S(80.3, 87.2, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 900, y: 520, z: 1.12, vz: .03, drift: 6 });
  bgDesk(ctx, t, cam); applyCam(ctx, cam, 1);
  fig(ctx, AUTHOR, { x: 820, y: 1030, s: 600, shadow: false, arms: { L: { ik: [-.14, -.86] }, R: { ik: [.14, -.86] } }, face: { eyes: 'wide', mouth: 'grin', look: [Math.sin(t * 5) * .8, 0], browUp: 1 }, bob: Math.sin(t * 25) * .004 });
  sweat(ctx, 640, 470, 30); sweat(ctx, 1000, 450, 26);
  deskFront(ctx);
  for (let i = 0; i < 7; i++) { const p = (lt * .45 + i / 7) % 1; paperSheet(ctx, 300 + i * 220 + Math.sin(p * 9 + i) * 60, 850 - p * 900, 150, 110, p * 6 + i, (c) => { for (let k = 0; k < 4; k++) line(c, -50, -30 + k * 20, 50, -30 + k * 20, 4, '#9aa0b0'); }); }
}, { sfx: [[.2, 'whoosh', .4], [2.5, 'whoosh', .4], [4.8, 'whoosh', .4]] });
// B6 the infinite loop: fight, nearly die, eat a bean, repeat
S(87.2, 101.6, 'whip', (ctx, lt, t) => {
  const cyc = lt / 2.4 + lt * lt / 90; const n = Math.floor(cyc), p = cyc - n;
  const cam = camOf(t, lt, { x: 960, y: 560, z: 1.0 + Math.min(n, 9) * .012, vz: 0, drift: 4 + n * 1.2 });
  bgAlien(ctx, t, cam); applyCam(ctx, cam, 1);
  const pw = 1 + Math.min(n, 12) * .1;
  const fight = p < .4, down = p >= .4 && p < .62, eat = p >= .55 && p < .72, rise = p >= .72;
  const downK = down ? clamp((p - .4) / .06) : eat ? 1 - clamp((p - .62) / .1) : 0;
  sack(ctx, 960, 960, 1.1);
  for (const [base, x, fl] of [[HERO, 700, 1], [RIVAL, 1220, -1]]) {
    aura(ctx, x, 920, 380 * pw, t + x, '255,210,60', rise ? clamp((p - .72) * 5) * pw * .7 : fight ? .5 : 0);
    const hit = fight && Math.sin(p * 40 + (fl > 0 ? 0 : 1.5)) > .3;
    fig(ctx, base, { x: x - fl * downK * 120, y: 920, s: 380, flip: fl, lean: -1.45 * downK, shadowScale: 1 + downK * .6, arms: fight ? (hit ? { L: [.4, -.3], R: punch(1, -.58) } : { L: [.6, -1.6], R: [.6, -1.6] }) : eat ? { L: [.3, -.2], R: { ik: [.03, -.72], bend: -1 } } : { L: [.6, -.3], R: [.6, -.3] },
      face: { eyes: downK > .5 ? 'spiral' : fight ? 'squint' : 'smug', mouth: downK > .5 ? 'o' : fight ? 'teeth' : 'grin', browAng: .4 }, t });
    if (eat) bean(ctx, x + fl * 20, 920 - 380 * .78 + (1 - clamp((p - .55) / .08)) * 120, 1.4);
  }
  if (fight && Math.sin(p * 40) > .9) burst(ctx, 960, 650, 70, 9, '#ffd23a', n);
  // tally marks on a rock
  rock(ctx, 1640, 990, 160, '#8e9c95', 3);
  for (let i = 0; i < Math.min(n, 12); i++) { const gx = 1560 + (i % 5) * 26 + Math.floor(i / 5) * 160 - Math.floor(i / 5) * 30, gy = 900; if (i % 5 === 4) line(ctx, gx - 110, gy + 10, gx, gy - 40, 7, '#fff'); else line(ctx, gx, gy - 40, gx, gy + 10, 7, '#fff'); }
}, { sfx: [[0, 'hit', .5], [2.3, 'hit', .5], [4.3, 'hit', .5], [6.1, 'hit', .5], [7.8, 'hit', .5], [9.3, 'hit', .5], [10.7, 'hit', .5], [12.0, 'hit', .5], [13.2, 'hit', .5]] });
// B7 a weekend later: the universe goes boom
S(101.6, 105.6, 'cut', (ctx, lt, t) => {
  const cam = camOf(t, lt, { z: 1.0, vz: .04, drift: lt > 2 ? 18 : 4 });
  bgVoid(ctx, t, cam, '#1d1a4a', '#05040c'); applyCam(ctx, cam, 1);
  const boom = kf(lt, [[2.0, 0], [3.2, 1]], easeOut);
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + .3; const d = 300 + boom * 900; ctx.save(); ctx.translate(960 + Math.cos(a) * d, 540 + Math.sin(a) * d * .6); ctx.rotate(t + i); for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.ellipse(0, 0, 60 - k * 15, 22 - k * 5, 0, 0, TAU); ctx.fillStyle = `rgba(${180 + k * 30},${150 + k * 30},255,.5)`; ctx.fill(); } ctx.restore(); }
  if (boom < .2) { circle(ctx, 960, 560, 170); fillStroke(ctx, '#4f9f7e', 8); circle(ctx, 920, 520, 60); ctx.fillStyle = '#77c07a'; ctx.fill(); }
  const grow = kf(lt, [[0, .4], [2.0, 1.4]]);
  aura(ctx, 880, 470, 130 * grow, t, '255,210,60', 1); aura(ctx, 1040, 470, 130 * grow, t + 1, '120,170,255', 1);
  fig(ctx, HERO, { x: 880, y: 470, s: 120, shadow: false, arms: { L: [.6, -.3], R: [.6, -.3] }, face: { eyes: 'squint', mouth: 'teeth' } });
  fig(ctx, RIVAL, { x: 1040, y: 470, s: 120, flip: -1, shadow: false, arms: { L: [.6, -.3], R: [.6, -.3] }, face: { eyes: 'squint', mouth: 'teeth' } });
  if (boom > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(960, 560, 0, 960, 560, 1400 * boom); g.addColorStop(0, `rgba(255,255,230,${1 - boom * .6})`); g.addColorStop(.4, `rgba(255,180,80,${.8 - boom * .5})`); g.addColorStop(1, 'rgba(255,80,40,0)'); ctx.fillStyle = g; ctx.fillRect(-500, -500, 3000, 2000); ctx.restore(); }
}, { sfx: [[0, 'aura', .8], [2.0, 'boom'], [2.05, 'boom', .7]] });

// ================= C · PARAR O TEMPO (2:25 - 3:03) =================
const GHOST = (x, y, s, o = {}) => ({ x, y, s, sil: 'rgba(150,110,235,.6)', eyesGlow: true, shadow: false, ...o });
// C1 the stopper and his guardian freeze the world
S(145.8, 151.0, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { y: 520, z: 1.0, vz: .03 });
  bgTown(ctx, t, cam); applyCam(ctx, cam, 1);
  const tt = lt > 2.0 ? 2.0 + (lt - 2.0) * .0 : lt; // the world (clouds etc.) stops
  ctx.save(); ctx.globalAlpha = .9; fig(ctx, {}, GHOST(1080, 900, 560, { arms: POSE.hips.arms, bob: Math.sin(t * 2) * .01 })); ctx.restore();
  fig(ctx, STOPPER, { x: 900, y: 940, s: 420, arms: lt > 1.6 ? { L: [.3, -.1], R: { ik: [.38, -.8] } } : { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'half', mouth: 'flat' } });
  const ck = kf(lt, [[.9, 0], [1.3, 1, backOut]]);
  if (ck > 0) { ctx.save(); ctx.translate(1550, 300); ctx.scale(ck, ck); drawClock(ctx, 0, 0, 150, lt < 2.0 ? lt * 3 : 6, clamp((lt - 2.0) / 3.2)); ctx.restore(); }
  if (lt > 2.0 && lt < 2.25) flash(ctx, 1 - (lt - 2.0) * 4);
}, { filter: lt => lt > 2.0 ? TIMESTOP() : null, sfx: [[.9, 'pop'], [2.0, 'freeze']] });
// C2 five whole seconds
S(151.0, 153.0, 'whip', (ctx, lt, t) => {
  ctx.setTransform(1, 0, 0, 1, 0, 0); bgVoid(ctx, t, { x: 960, y: 540, z: 1 }, '#2c3d6e', '#0b0f20'); applyCam(ctx, camOf(t, lt, { z: 1.1, vz: .06 }), 1);
  drawClock(ctx, 960, 540, 330, 6, clamp(lt / 1.8));
  for (let i = 0; i < 5; i++) { const on = lt > i * .36; circle(ctx, 760 + i * 100, 940, 26); fillStroke(ctx, on ? '#ffd23a' : '#3a4060', 6); }
}, { filter: TIMESTOP, sfx: [[0, 'tick'], [.36, 'tick'], [.72, 'tick'], [1.08, 'tick'], [1.44, 'tick']] });
// C3 a hundred punches in one second
S(153.0, 159.5, 'whip', (ctx, lt, t) => {
  const resume = lt > 5.6; const cam = camOf(t, lt, { y: 500, z: 1.05, vz: .02, drift: resume ? 4 : 9 });
  bgTown(ctx, t, cam); applyCam(ctx, cam, 1);
  const fly = kf(lt, [[5.6, 0], [6.5, 1]], easeOut);
  fig(ctx, GOON, { x: 1300 + fly * 900, y: 860 - fly * 300, s: 380, flip: -1, lean: fly * 3, shadow: false, arms: { L: [2.2, .5], R: [2.2, .5] }, legs: { L: [.6, -.9], R: [.2, -.4] }, face: { eyes: lt > .5 ? 'x' : 'wide', mouth: 'o' } });
  ctx.save(); ctx.globalAlpha = .9; fig(ctx, {}, GHOST(840, 920, 520, { arms: { L: punch(.4 + Math.abs(Math.sin(t * 40)) * .6), R: punch(.4 + Math.abs(Math.cos(t * 40)) * .6, -.5) } })); ctx.restore();
  if (!resume) { const R = rng(Math.floor(t * 30)); for (let i = 0; i < 14; i++) { const x = 1000 + R() * 260, y = 420 + R() * 360; ctx.save(); ctx.globalAlpha = .75; circle(ctx, x, y, 34 + R() * 18); fillStroke(ctx, 'rgba(160,120,240,.8)', 5, '#4a2c8a'); ctx.restore(); } if (Math.floor(t * 15) % 2) burst(ctx, 1260, 560, 90, 9, '#ffd23a', Math.floor(t * 15)); }
  fig(ctx, STOPPER, { x: 620, y: 940, s: 400, arms: POSE.hips.arms, face: { eyes: 'half', mouth: 'flat' } });
  if (resume && lt < 5.85) flash(ctx, 1 - (lt - 5.6) * 4);
}, { filter: lt => lt < 5.6 ? TIMESTOP() : null, sfx: [[.3, 'barrage'], [1.6, 'barrage'], [2.9, 'barrage'], [4.2, 'barrage'], [5.6, 'boom']] });
// C4 nobody can touch him
S(159.5, 164.1, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { y: 520, z: 1.0, vz: .05 });
  bgTown(ctx, t, cam); applyCam(ctx, cam, 1);
  const pos = [[480, -1], [700, -1], [1220, 1], [1440, 1]];
  pos.forEach(([x, side], i) => fig(ctx, GOON, { x, y: 960 + (i % 2) * 30, s: 340, flip: side, lean: -side * .25, arms: { L: [1.4, .1], R: [1.6, 0] }, legs: { L: [.5, -.5], R: [-.3, -.2] }, face: { eyes: 'wide', mouth: 'teeth' } }));
  fig(ctx, STOPPER, { x: 960, y: 930, s: 420, arms: POSE.hips.arms, face: { eyes: 'half', mouth: 'smirk', look: [Math.sin(lt) * .6, 0] } });
}, { filter: TIMESTOP, sfx: [[0, 'freeze', .5]] });
// C5 new town, the villains are sweating
S(164.1, 172.3, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 900 + lt * 20, y: 520, z: 1.0, vz: .015 });
  bgTown(ctx, t, cam); applyCam(ctx, cam, 1);
  const peek = [[150, -100, 1.0], [620, 60, 2.2], [1100, -100, 3.4], [1580, 60, 4.6]];
  peek.forEach(([hx, wx, at], i) => { const up = kf(lt, [[at, 0], [at + .3, 1, backOut], [6.6 + i * .2, 1], [6.9 + i * .2, 0]]); if (up <= 0) return; ctx.save(); rrect(ctx, hx + wx, GROUND - 330, 70, 80, 6); ctx.clip(); fig(ctx, GOON, { x: hx + wx + 35, y: GROUND - 250 + 120 * (1 - up) + 90, s: 150, shadow: false, face: { eyes: 'wide', mouth: 'o', look: [(960 - hx) > 0 ? .8 : -.8, .3] } }); ctx.restore(); sweat(ctx, hx + wx + 80, GROUND - 330, 14, up); });
  const x = kf(lt, [[0, -200], [5.5, 960]], x => x);
  fig(ctx, STOPPER, { x, y: 1000, s: 400, legs: lt < 5.5 ? walkLegs(lt, 7, .4) : undefined, arms: POSE.hips.arms, face: { eyes: 'half', mouth: 'flat', look: [.6, 0] } });
});
// C6 walks in, stops time, punches, leaves for lunch
S(172.3, 183.6, 'cut', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 960, y: 520, z: 1.0, vz: .01 });
  bgRoom(ctx, t, cam); applyCam(ctx, cam, 1);
  const door = kf(lt, [[.2, 0], [.7, 1, backOut]]);
  rrect(ctx, 100, 360, 260, 480, 6); ctx.fillStyle = '#2a1e18'; ctx.fill(); ctx.save(); ctx.translate(100, 360); ctx.scale(1 - door * .8, 1); rrect(ctx, 0, 0, 260, 480, 6); fillStroke(ctx, '#9a5a2a', 6); circle(ctx, 220, 250, 14); fillStroke(ctx, '#e8c04a', 4); ctx.restore();
  // villain
  const hit = lt > 4.5; const fly = kf(lt, [[5.2, 0], [5.6, 1]], easeOut);
  rrect(ctx, 1220, 720, 360, 30, 6); fillStroke(ctx, '#8a5a34', 6); line(ctx, 1260, 750, 1260, 880, 10); line(ctx, 1540, 750, 1540, 880, 10);
  if (fly >= 1) { burst(ctx, 1840, 560, 120, 11, '#d9cbb0', 3); }
  fig(ctx, GOON, { x: 1400 + fly * 400, y: 900 - fly * 200, s: 380, flip: -1, lean: fly * 1.2, arms: hit ? { L: [2.4, .3], R: [2.4, .3] } : POSE.hips.arms, face: { eyes: hit ? 'x' : 'smug', mouth: hit ? 'o' : 'grin' } });
  const enter = kf(lt, [[.8, 200], [2.4, 760]], x => x), leave = kf(lt, [[6.2, 0], [10.5, 1]], x => x);
  const x = lt < 6.2 ? enter : lerp(760, -300, leave);
  if (lt > 4.2 && lt < 5.4) { ctx.save(); ctx.globalAlpha = .9; fig(ctx, {}, GHOST(x + 260, 920, 480, { arms: { L: [.3, -.1], R: punch(kf(lt, [[4.3, 0], [4.55, 1]])) } })); ctx.restore(); }
  fig(ctx, STOPPER, { x, y: 940, s: 400, flip: lt < 6.2 ? 1 : -1, legs: (lt > .8 && lt < 2.4) || lt > 6.2 ? walkLegs(lt, 7, .4) : undefined,
    arms: lt > 7.4 ? { L: [.3, -.1], R: { ik: [.25, -.6] } } : POSE.hips.arms, face: { eyes: 'half', mouth: lt > 7.4 ? 'smile' : 'flat' } });
  if (lt > 7.4) { const hx = x - 400 * .25, hy = 940 - 400 * .6; ctx.beginPath(); ctx.arc(hx, hy, 46, 0, Math.PI); ctx.closePath(); fillStroke(ctx, '#f6f1e8', 6); ellipse(ctx, hx, hy, 46, 10); fillStroke(ctx, '#f2c230', 4); steam(ctx, hx, hy - 20, .9, t); }
  const ts = lt > 2.8 && lt < 5.2;
  if ((lt > 2.8 && lt < 3.0) || (lt > 5.2 && lt < 5.4)) flash(ctx, .8);
  if (ts) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); drawClock(ctx, 1700, 200, 110, 6, clamp((lt - 2.8) / 2.4)); ctx.restore(); }
}, { filter: lt => lt > 2.8 && lt < 5.2 ? TIMESTOP() : null, sfx: [[.2, 'door'], [2.8, 'freeze'], [4.5, 'hit'], [5.2, 'boom'], [5.6, 'hit', .6], [7.4, 'pop', .6]] });

// ================= D · SALA (4:12 - 4:29 e 4:54 - 5:20) =================
const GX = 1450; // the bosses' island
S(252.4, 258.6, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 1100, y: 520, z: 1.05, vz: .02 });
  seaBG(ctx, t, cam, 560); applyCam(ctx, cam, 1);
  island(ctx, 1150, 900, 700);
  const wave = kf(lt, [[2.0, 0], [3.0, 1]]); const wilt = kf(lt, [[3.0, 0], [3.6, 1]]);
  fig(ctx, GIANT, { x: 950, y: 860, s: 520 * (1 - wilt * .12), squash: 1 - wilt * .1, lean: wilt * .25, arms: wilt > .5 ? { L: [.15, 0], R: [.15, 0] } : POSE.hips.arms, face: { eyes: wilt > .5 ? 'half' : 'smug', mouth: wilt > .5 ? 'frown' : 'grin', look: [0, wilt] } });
  fig(ctx, QUEEN, { x: 1380, y: 870, s: 460 * (1 - wilt * .12), squash: 1 - wilt * .1, lean: -wilt * .25, arms: wilt > .5 ? { L: [.15, 0], R: [.15, 0] } : POSE.hips.arms, face: { eyes: wilt > .5 ? 'half' : 'smug', mouth: wilt > .5 ? 'frown' : 'grin', look: [0, wilt] } });
  if (wave > 0 && wave < 1) { ctx.save(); ctx.beginPath(); const wx = lerp(-200, 1900, wave); ctx.moveTo(wx - 500, 1000); ctx.quadraticCurveTo(wx - 200, 500, wx, 560); ctx.quadraticCurveTo(wx + 120, 620, wx + 60, 1000); ctx.closePath(); fillStroke(ctx, 'rgba(60,180,220,.85)', 8, '#1d6b8a'); ctx.restore(); }
  if (wilt > 0) { sweat(ctx, 900, 330, 26, wilt); sweat(ctx, 1330, 380, 24, wilt); for (let i = 0; i < 6; i++) { const p = (lt * .9 + i / 6) % 1; circle(ctx, 900 + i * 90, 880 - p * 60, 8); ctx.fillStyle = `rgba(200,240,255,${wilt * (1 - p)})`; ctx.fill(); } }
}, { sfx: [[2.0, 'splash'], [3.1, 'deflate', .7]] });
// D2 pebble into the sea, swap
S(258.6, 267.0, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 960, y: 500, z: 1.0, vz: .015, drift: lt > 5 && lt < 5.6 ? 14 : 4 });
  seaBG(ctx, t, cam, 560); applyCam(ctx, cam, 1);
  island(ctx, GX, 820, 380); rock(ctx, 360, 960, 260, '#8e9c95', 4);
  const dm = kf(lt, [[.3, 0], [1.6, 1]], easeOut); dome(ctx, 960, 980, 1400 * dm, .9);
  const swap = lt > 5.0; const sp = clamp((lt - 5.0) / .5);
  // pebble flight
  const th = clamp((lt - 2.0) / 1.4); const px = lerp(460, 980, th), py = lerp(560, 920, th) - Math.sin(th * Math.PI) * 280;
  if (lt > 1.8 && lt < 3.4) { circle(ctx, px, py, 14); fillStroke(ctx, '#9aa7a0', 4); }
  if (lt > 3.4 && !swap) splash(ctx, 980, 900, 120, clamp((lt - 3.4) / .9));
  if (swap) { circle(ctx, GX, 780, 14); fillStroke(ctx, '#9aa7a0', 4); splash(ctx, 980, 900, 260, clamp(sp * 1.2)); }
  const gx = swap ? 980 : GX, gy = swap ? 900 + kf(lt, [[5.0, 0], [8.4, 160]]) : 790;
  if (swap) { ctx.save(); ctx.beginPath(); ctx.rect(0, -1000, 3000, gy - 520 * .3 + 1000 - (gy - 900)); ctx.clip(); }
  fig(ctx, GIANT, { x: gx, y: gy, s: swap ? 520 : 340, shadow: !swap, arms: swap ? { L: [2.5, .3], R: [2.5, .3] } : POSE.hips.arms, face: { eyes: swap ? 'wide' : 'smug', mouth: swap ? 'o' : 'grin' } });
  if (swap) ctx.restore();
  if (lt > 4.95 && lt < 5.15) flash(ctx, .7, '160,220,255');
  fig(ctx, SURGEON, { x: 360, y: 850, s: 400, arms: lt > 1.6 && lt < 2.2 ? { L: [.3, -.1], R: { ik: [.38, -.72] } } : lt > 4.6 && lt < 5.4 ? { L: [.3, -.1], R: { ik: [.3, -.95] } } : { L: [.3, -.1], R: [.4, -.2] }, face: { eyes: 'half', mouth: lt > 5.4 ? 'smirk' : 'flat', look: [.8, 0] } });
  // sword on the back
  line(ctx, 260, 560, 470, 790, 14, '#2b2230'); line(ctx, 255, 556, 285, 584, 22, '#d9a84a');
}, { sfx: [[.3, 'dome'], [1.9, 'whoosh', .5], [3.4, 'splash', .7], [5.0, 'swap'], [5.1, 'splash']] });
// D3 the giant sinks; game over
S(267.0, 269.6, 'cut', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 960, y: 560, z: 1.25, vz: .04 });
  seaBG(ctx, t, cam, 420); applyCam(ctx, cam, 1);
  const sink = kf(lt, [[0, 0], [2.6, 1]]);
  ctx.save(); ctx.beginPath(); ctx.rect(0, -1000, 3000, 1000 + 640); ctx.clip();
  fig(ctx, GIANT, { x: 960, y: 1000 + sink * 300, s: 520, shadow: false, arms: { L: [2.6, .2 + Math.sin(t * 10) * .3], R: [2.6, .2 + Math.cos(t * 10) * .3] }, face: { eyes: 'x', mouth: 'o' } });
  ctx.restore();
  for (let i = 0; i < 8; i++) { const p = (lt * 1.2 + i / 8) % 1; circle(ctx, 900 + Math.sin(i * 7) * 120, 660 - p * 120, 10 + i % 3 * 4); fillStroke(ctx, 'rgba(220,250,255,.8)', 3, '#1d6b8a'); }
}, { sfx: [[0, 'bubbles']] });

// D4 the swap fails on the bosses (haki)
const haki = (ctx, x, y, s, t) => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const R = rng(Math.floor(t * 20)); for (let i = 0; i < 5; i++) { let px = x + (R() - .5) * s * .6, py = y - s * R(); ctx.beginPath(); ctx.moveTo(px, py); for (let k = 0; k < 5; k++) { px += (R() - .5) * 80; py += (R() - .5) * 80; ctx.lineTo(px, py); } ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,60,60,.85)'; ctx.stroke(); } ctx.restore(); aura(ctx, x, y, s, t, '120,20,40', .5); };
S(294.7, 304.0, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 960, y: 520, z: 1.0, vz: .015 });
  seaBG(ctx, t, cam, 560, { top: '#6a4a8a', bot: '#f3a06a' }); applyCam(ctx, cam, 1);
  island(ctx, 1300, 900, 620); dome(ctx, 960, 980, 1300, .7);
  haki(ctx, 1150, 870, 480, t); haki(ctx, 1500, 870, 440, t + 1);
  fig(ctx, GIANT, { x: 1150, y: 870, s: 480, arms: POSE.hips.arms, face: { eyes: 'smug', mouth: 'grin', look: [-.6, 0] } });
  fig(ctx, QUEEN, { x: 1500, y: 870, s: 440, arms: POSE.hips.arms, face: { eyes: 'smug', mouth: 'grin', look: [-.6, 0] } });
  const tries = [1.2, 3.8, 6.4]; const k = tries.filter(x => lt > x).length;
  const snap = tries.some(x => lt > x && lt < x + .5);
  fig(ctx, SURGEON, { x: 400, y: 920, s: 400, arms: snap ? { L: [.3, -.1], R: { ik: [.3, -.95] } } : { L: [.3, -.1], R: [.4, -.2] }, face: { eyes: k >= 2 ? 'wide' : 'half', mouth: k >= 3 ? 'teeth' : k >= 1 ? 'flat' : 'smirk', look: [.8, 0] } });
  for (let i = 0; i < k; i++) sweat(ctx, 300 + i * 50, 520 - i * 10, 20);
  tries.forEach(x => { const p = clamp((lt - x - .2) / .5); if (p > 0 && p < 1) { for (let j = 0; j < 6; j++) { const a = j / 6 * TAU; circle(ctx, 1320 + Math.cos(a) * p * 120, 560 + Math.sin(a) * p * 120, 10 * (1 - p)); ctx.fillStyle = '#9fe0ff'; ctx.fill(); } puff(ctx, 1320, 560, 50 * (1 - p), t, '#d9dde6', 6, 1 - p); } });
}, { sfx: [[1.4, 'fizzle'], [4.0, 'fizzle'], [6.6, 'fizzle'], [0, 'crackle', .5]] });
// D5 "their haki is too strong": crackling close-up
S(304.0, 309.4, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 1200, y: 420, z: 1.3, vz: .03, drift: 7 });
  seaBG(ctx, t, cam, 560, { top: '#4a2a6a', bot: '#e3806a' }); applyCam(ctx, cam, 1);
  haki(ctx, 1150, 900, 600, t); haki(ctx, 1500, 900, 540, t + 2);
  fig(ctx, GIANT, { x: 1150, y: 900, s: 600, arms: POSE.hips.arms, face: { eyes: 'squint', mouth: 'teeth', look: [-.6, 0], browAng: .4 } });
  fig(ctx, QUEEN, { x: 1500, y: 900, s: 540, arms: POSE.hips.arms, face: { eyes: 'squint', mouth: 'grin', look: [-.6, 0], browAng: .4 } });
}, { sfx: [[0, 'crackle'], [2.5, 'crackle']] });
// D6 the invisible wall: works on everyone except the bosses
S(309.4, 320.0, 'cut', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 960, y: 520, z: 1.0, vz: .01 });
  seaBG(ctx, t, cam, 560); applyCam(ctx, cam, 1);
  island(ctx, 960, 960, 1100);
  // goons popping around (swaps work)
  const pops = [[.6, 300, 1500], [1.4, 520, 640], [2.2, 680, 260], [3.0, 200, 760]];
  const goonPos = [300, 520, 680, 200].map((x, i) => { let p = x; pops.forEach(([at, a, b], j) => { if (j === i && lt > at) p = b; }); return p; });
  goonPos.forEach((x, i) => fig(ctx, GOON, { x, y: 900 + (i % 2) * 20, s: 220, face: { eyes: lt > pops[i][0] ? 'spiral' : 'normal', mouth: 'o' }, t }));
  pops.forEach(([at, a, b]) => { const p = clamp((lt - at) / .4); if (p > 0 && p < 1) { puff(ctx, a, 820, 70 * (1 - p), t, '#cfe9ff', 2, 1 - p); puff(ctx, b, 820, 70 * (1 - p), t, '#cfe9ff', 3, 1 - p); } });
  // wall
  const bonk = kf(lt, [[6.0, 0], [6.25, 1]]); const wallA = .25 + bonk * .5;
  ctx.save(); ctx.globalAlpha = wallA; rrect(ctx, 1180, 220, 40, 760, 10); ctx.fillStyle = 'rgba(200,240,255,.6)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#bfefff'; ctx.stroke(); ctx.restore();
  if (lt > 6.2 && lt < 7) for (let i = 0; i < 3; i++) { ctx.save(); ctx.globalAlpha = 1 - (lt - 6.2) / .8; ellipse(ctx, 1200, 560, 30 + (lt - 6.2) * 300 * (1 + i * .3), 60 + (lt - 6.2) * 500); ctx.lineWidth = 4; ctx.strokeStyle = '#dff7ff'; ctx.stroke(); ctx.restore(); }
  haki(ctx, 1450, 900, 440, t); haki(ctx, 1720, 900, 400, t + 1);
  fig(ctx, GIANT, { x: 1450, y: 900, s: 440, arms: lt > 6.4 ? { L: [2.2, .5], R: [.9, -2.2] } : POSE.hips.arms, face: { eyes: lt > 6.4 ? 'happy' : 'smug', mouth: 'grin' }, bob: lt > 6.4 ? Math.abs(Math.sin(t * 12)) * -.01 : 0 });
  fig(ctx, QUEEN, { x: 1720, y: 900, s: 400, arms: lt > 6.4 ? { L: [2.2, .5], R: [.9, -2.2] } : POSE.hips.arms, face: { eyes: lt > 6.4 ? 'happy' : 'smug', mouth: 'grin' }, bob: lt > 6.4 ? Math.abs(Math.sin(t * 12 + 1)) * -.01 : 0 });
  const sx = kf(lt, [[3.6, 860], [6.0, 1140, easeIn], [6.4, 1050, easeOut]], x => x);
  const dazed = lt > 6.2;
  fig(ctx, SURGEON, { x: sx, y: 920, s: 380, legs: lt > 3.6 && lt < 6 ? walkLegs(lt, 12, .5) : undefined, lean: dazed ? -.15 : 0, arms: dazed ? { L: [.6, -.2], R: [.6, -.2] } : lt < 3.4 ? { L: [.3, -.1], R: { ik: [.3, -.95] } } : walkArms(lt, 12), face: { eyes: dazed ? 'spiral' : 'squint', mouth: dazed ? 'o' : 'grin', look: [.8, 0] }, t });
  if (dazed) for (let i = 0; i < 3; i++) star5(ctx, 1030 + Math.cos(t * 5 + i * 2.1) * 80, 560 + Math.sin(t * 5 + i * 2.1) * 25, 18, t * 3);
}, { sfx: [[.6, 'swap', .6], [1.4, 'swap', .6], [2.2, 'swap', .6], [3.0, 'swap', .6], [6.1, 'bonk'], [6.2, 'glass', .7], [6.5, 'laugh', .6]] });

// ================= E · KAMUI (5:31 - 5:48) =================
const DUSK = { top: '#3b2a5a', bot: '#f39a6a' };
S(331.5, 336.3, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { y: 500, z: 1.1, vz: .05 });
  bgAlien(ctx, t, cam, DUSK); applyCam(ctx, cam, 1);
  const ph = kf(lt, [[1.6, 0], [2.4, 1]]);
  vortex(ctx, 960, 520, 300 * ph, t, ph * .5);
  fig(ctx, MASKED, { x: 960, y: 940, s: 460, alpha: 1 - ph * .55, arms: POSE.idle.arms, t });
  if (ph > 0) for (let i = 0; i < 4; i++) { const p = (lt * .8 + i / 4) % 1; ctx.save(); ctx.globalAlpha = ph * (1 - p); ellipse(ctx, 960, 760, 120 + p * 260, 260 + p * 360); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(190,150,255,.9)'; ctx.stroke(); ctx.restore(); }
}, { sfx: [[1.6, 'swirl']] });
S(336.3, 342.1, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { y: 520, z: 1.0, vz: .02 });
  bgAlien(ctx, t, cam, DUSK); applyCam(ctx, cam, 1);
  fig(ctx, MASKED, { x: 1100, y: 940, s: 420, alpha: .45, arms: { L: [.3, -.1], R: [.3, -.1] }, t });
  // punch passes through
  const dash = kf(lt, [[.2, 300], [1.0, 1450]], x => x);
  if (lt < 1.6) fig(ctx, KID2, { x: dash, y: 940, s: 380, legs: walkLegs(lt, 16, .7), arms: { L: [.3, -.3], R: punch(1, -.58) }, face: { eyes: lt > .9 ? 'wide' : 'squint', mouth: lt > .9 ? 'o' : 'teeth' } });
  // kunai
  const kx = kf(lt, [[2.0, -100], [2.7, 2100]], x => x);
  if (lt > 2.0 && lt < 2.7) for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(kx - i * 120, 600 + i * 90); path(ctx, [[0, 0], [-60, -12], [-60, 12]]); fillStroke(ctx, '#c8ced8', 4); line(ctx, -60, 0, -110, 0, 8); circle(ctx, -118, 0, 10); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); }
  // explosion
  const ex = clamp((lt - 3.8) / 1.2);
  if (ex > 0 && ex < 1) { puff(ctx, 1100, 700, 380 * easeOut(ex), t, '#ffb347', 13, 1 - ex); burst(ctx, 1100, 700, 260 * (1 - ex * .5), 13, `rgba(255,220,90,${1 - ex})`, 2); }
  for (let i = 0; i < 3; i++) { const p = (lt * .9 + i / 3) % 1; ctx.save(); ctx.globalAlpha = .6 * (1 - p); ellipse(ctx, 1100, 760, 120 + p * 220, 240 + p * 300); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(190,150,255,.9)'; ctx.stroke(); ctx.restore(); }
}, { sfx: [[.7, 'whoosh', .6], [2.1, 'whoosh', .6], [3.8, 'boom']] });
S(342.1, 347.8, 'cut', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 1000, y: 480, z: 1.1, vz: .04 });
  bgAlien(ctx, t, cam, DUSK); applyCam(ctx, cam, 1);
  const grab = lt > 1.4; const suck = clamp((lt - 2.0) / 2.2);
  const vx = 1200, vy = 520;
  vortex(ctx, vx, vy, 340 * clamp((lt - 1.6) / .5) * (1 - clamp((lt - 4.6) / .6)), t, .9);
  if (suck < 1) { ctx.save(); const kx = lerp(780, vx, easeIn(suck)), ky = lerp(940, vy + 100, easeIn(suck)); ctx.translate(kx, ky); ctx.rotate(suck * 8); ctx.scale(1 - suck * .95, 1 - suck * .95); fig(ctx, KID1, { x: 0, y: 0, s: 400, shadow: false, arms: { L: [2.5, .4], R: [2.5, .4] }, legs: { L: [.4, -.6], R: [.3, -.4] }, face: { eyes: 'wide', mouth: 'o' } }); ctx.restore(); }
  fig(ctx, MASKED, { x: 1150, y: 940, s: 420, flip: -1, arms: grab && suck < .3 ? { L: [.3, -.1], R: { ik: [.42, -.58] } } : POSE.idle.arms, t });
}, { sfx: [[1.4, 'pop', .5], [1.8, 'swirl'], [3.0, 'swirl', .6]] });

// ================= F · INFINITO (7:14 - 7:51) =================
const rings = (ctx, x, y, t, a = 1) => { for (let i = 1; i < 9; i++) { const r = 60 * Math.pow(1.45, i); ctx.save(); ctx.globalAlpha = a * (.5 - i * .04); circle(ctx, x, y, r); ctx.lineWidth = 3; ctx.setLineDash([16, 14]); ctx.lineDashOffset = -t * 40 * (i % 2 ? 1 : -1); ctx.strokeStyle = '#9fe0ff'; ctx.stroke(); ctx.restore(); } };
S(434.4, 441.0, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { y: 500, z: 1.0, vz: .03 });
  bgVoid(ctx, t, cam, '#1d2a55', '#060914'); applyCam(ctx, cam, 1);
  // geometry grid
  ctx.save(); ctx.globalAlpha = kf(lt, [[.5, 0], [2, .45]]); ctx.strokeStyle = '#6fc8ff'; ctx.lineWidth = 2; for (let i = -10; i <= 10; i++) { ctx.beginPath(); ctx.moveTo(960 + i * 90, 940); ctx.lineTo(960 + i * 400, 1300); ctx.stroke(); } for (let j = 0; j < 6; j++) { const y = 940 + j * j * 14; line(ctx, -200, y, 2200, y, 2, '#6fc8ff'); } ctx.restore();
  rings(ctx, 960, 620, t, kf(lt, [[1.5, 0], [3, 1]]));
  fig(ctx, BLIND, { x: 960, y: 940, s: 460, arms: { L: [.25, -.9], R: [.25, -.9] }, face: { mouth: 'smirk' } });
}, { sfx: [[1.5, 'hum']] });
S(441.0, 445.9, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { x: 1050, y: 460, z: 1.35, vz: .02 });
  bgVoid(ctx, t, cam, '#1d2a55', '#060914'); applyCam(ctx, cam, 1);
  rings(ctx, 860, 520, t, 1);
  const gap = 520 * Math.exp(-lt * 1.6) + 18; const fx = 860 + 95 + gap;
  fig(ctx, BLIND, { x: 860, y: 940, s: 440, arms: { L: [.25, -.9], R: [.25, -.9] }, face: { mouth: lt > 3 ? 'o' : 'smirk' } });
  fig(ctx, GOON, { x: fx + 330, y: 940, s: 440, flip: -1, lean: -.15, arms: { L: [.4, -.3], R: { ik: [.1 + (330 - 20) / 440, -.82] } }, face: { eyes: 'squint', mouth: 'teeth', browAng: .4 }, bob: Math.sin(t * 50) * .002 });
  sweat(ctx, fx + 420, 500, 20, clamp(lt - 1.5));
  for (let i = 0; i < 6; i++) { const x = 860 + 95 + gap * (i / 6); ctx.save(); ctx.globalAlpha = .7; line(ctx, x, 560, x, 700, 2 + (6 - i), '#9fe0ff'); ctx.restore(); }
}, { sfx: [[0, 'slow'], [3.4, 'ding', .4]] });
S(445.9, 456.8, 'whip', (ctx, lt, t) => {
  const dom = lt > 5.6; const cam = camOf(t, lt, { y: 480, z: dom ? 1.05 + (lt - 5.6) * .03 : 1.1, vz: 0, drift: dom ? 6 : 4 });
  if (dom) { bgVoid(ctx, t, cam, '#0a0a20', '#000'); applyCam(ctx, cam, .4); const R = rng(3); for (let i = 0; i < 120; i++) { const a = R() * TAU, sp = .3 + R(); const d = ((lt - 5.6) * 600 * sp + R() * 1600) % 1600; line(ctx, 960 + Math.cos(a) * d, 540 + Math.sin(a) * d, 960 + Math.cos(a) * (d + 60 * sp), 540 + Math.sin(a) * (d + 60 * sp), 3, `rgba(${180 + R() * 75},${200 + R() * 55},255,.8)`); } }
  else { bgVoid(ctx, t, cam, '#1d2a55', '#060914'); }
  applyCam(ctx, cam, 1);
  const lift = kf(lt, [[.4, 0], [1.1, 1]]);
  const tp = [[2.4, 640, 1200], [3.6, 1200, 760]];
  let bx = 760; tp.forEach(([at, a, b], i) => { if (lt > at) bx = b; else if (i === 0) bx = 760; });
  if (lt < 2.4) bx = 760; else if (lt < 3.6) bx = 1200; else bx = 760;
  tp.forEach(([at]) => { const p = clamp((lt - at) / .35); if (p > 0 && p < 1) { puff(ctx, lt < 3.6 ? 760 : 1200, 700, 120 * (1 - p), t, '#bfe6ff', 4, 1 - p); burst(ctx, bx, 640, 100 * (1 - p), 9, 'rgba(160,220,255,.8)'); } });
  const over = (c, hx, hy, hr, lw, o) => { if (lift < 1) { ctx.save(); c.translate(0, -lift * .14); blindfold(c, hx, hy, hr, lw); c.restore(); } blueEyes(c, hx, hy, hr, lw, o); };
  if (dom) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(bx, 600, 0, bx, 600, 700); g.addColorStop(0, 'rgba(120,200,255,.35)'); g.addColorStop(1, 'rgba(120,200,255,0)'); ctx.fillStyle = g; ctx.fillRect(-500, -500, 3000, 2000); ctx.restore(); }
  fig(ctx, BLIND, { x: bx, y: 940, s: 440, over, eyeGlow: lift, hat: HAIR.white, arms: dom ? { L: [.3, -.1], R: { ik: [.05, -.95], bend: -1 } } : { L: [.25, -.9], R: [.25, -.9] }, face: { eyes: 'normal', mouth: 'smirk', look: [.6, 0] } });
  if (dom) fig(ctx, GOON, { x: 1350, y: 940, s: 440, flip: -1, arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'spiral', mouth: 'o' }, bob: Math.sin(t * 40) * .002, t });
}, { sfx: [[.4, 'whoosh', .4], [1.0, 'ding', .6], [2.4, 'tele'], [3.6, 'tele'], [5.6, 'boom', .7], [5.65, 'hum']] });
// F4 the protagonists, ready to fight...
S(456.8, 463.6, 'whip', (ctx, lt, t) => {
  const cam = camOf(t, lt, { y: 520, z: 1.0, vz: .025 });
  bgTown(ctx, t, cam); applyCam(ctx, cam, 1);
  [[620, KID1], [960, KID2], [1300, HERO]].forEach(([x, b], i) => fig(ctx, b, { x, y: 960, s: 400, arms: { L: [.6, -1.6], R: [.6, -1.6] }, legs: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'squint', mouth: 'teeth', browAng: .4 }, bob: Math.sin(t * 3 + i) * .006 }));
});
// F5 ...but he solves it in seconds; they're left bored
S(463.6, 471.0, 'cut', (ctx, lt, t) => {
  const cam = camOf(t, lt, { y: 520, z: 1.0, vz: .015 });
  bgTown(ctx, t, cam); applyCam(ctx, cam, 1);
  const vil = kf(lt, [[.3, 0], [.7, 1]]); const fly = kf(lt, [[2.2, 0], [3.0, 1]], easeOut);
  if (vil > 0 && fly < 1) { fig(ctx, GIANT, { x: 1450 + fly * 800, y: 960 - fly * 800, s: 520 * vil, flip: -1, lean: fly * 4, arms: fly > 0 ? { L: [2.5, .3], R: [2.5, .3] } : { L: [1.2, -.4], R: [1.2, -.4] }, face: { eyes: fly > 0 ? 'x' : 'squint', mouth: fly > 0 ? 'o' : 'teeth', browAng: .5 } }); }
  if (lt > .3 && lt < .9) puff(ctx, 1450, 760, 260 * (1 - (lt - .3) / .6), t, '#6a5a7a', 8, 1 - (lt - .3) / .6);
  if (fly >= 1 && lt < 3.6) sparkle(ctx, 1900, 100, 40, 1 - (lt - 3) / .6);
  const app = lt > 1.5;
  if (app) fig(ctx, BLIND, { x: 1180, y: 960, s: 420, arms: lt > 2.1 && lt < 2.6 ? { L: [.25, -.9], R: { ik: [.4, -.7] } } : { L: [.25, -.9], R: [.25, -.9] }, face: { mouth: 'smirk' } });
  if (lt > 1.5 && lt < 1.85) puff(ctx, 1180, 760, 200 * (1 - (lt - 1.5) / .35), t, '#bfe6ff', 4, 1 - (lt - 1.5) / .35);
  if (lt > 2.2 && lt < 2.4) burst(ctx, 1380, 560, 110, 9, '#fff');
  const bored = lt > 3.6;
  [[330, KID1], [620, KID2], [910, HERO]].forEach(([x, b], i) => fig(ctx, b, { x, y: 960, s: 360, arms: bored ? { L: [.1, 0], R: i === 1 ? { ik: [.03, -.72], bend: -1 } : [.1, 0] } : { L: [.6, -1.6], R: [.6, -1.6] }, lean: bored ? .05 * (i - 1) : 0, headTilt: bored ? (i - 1) * .15 : 0, squash: bored ? .95 : 1, face: { eyes: bored ? 'half' : 'wide', mouth: bored ? (i === 1 ? 'o' : 'flat') : 'o', look: [.8, 0] } }));
  if (bored) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); drawClock(ctx, 1700, 200, 100, (lt - 3.6) * 3, clamp((lt - 3.6) / 3.4) * .5); ctx.restore(); }
}, { sfx: [[.3, 'boom', .5], [1.5, 'tele'], [2.2, 'hit'], [3.0, 'ding', .5], [4.2, 'yawn', .6]] });

// blocks to render (absolute seconds)
const BLOCKS = [[0, 40], [49.7, 105.6], [145.8, 183.6], [252.4, 269.6], [294.7, 320], [331.5, 347.8], [434.4, 471.0]];
