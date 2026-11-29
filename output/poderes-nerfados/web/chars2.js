// ---------- hair, hats, masks and props for the anime-power reel (original archetypes) ----------
function hairSpikes(o) {
  // o: col, n, len, a0, a1 (angles, -PI/2 is up), up (0..1 bias to point up), fringe (n zigzags), fy (fringe y as fraction of hr)
  return (ctx, hx, hy, hr, lw) => {
    const n = o.n || 7, a0 = o.a0 ?? Math.PI * 1.08, a1 = o.a1 ?? Math.PI * 1.92, up = o.up || 0;
    const R = rng(o.seed || 3);
    const pts = [];
    for (let i = 0; i <= n * 2; i++) {
      const a = lerp(a0, a1, i / (n * 2));
      const tip = i % 2 === 1;
      const L = tip ? hr * (1 + (o.len || .7) * (.75 + R() * .5)) : hr * 1.02;
      let dx = Math.cos(a), dy = Math.sin(a);
      if (tip) { dx = lerp(dx, 0, up); dy = lerp(dy, -1, up); const m = Math.hypot(dx, dy); dx /= m; dy /= m; }
      const bx = hx + Math.cos(a) * hr * .9, by = hy + Math.sin(a) * hr * .9;
      pts.push(tip ? [bx + dx * (L - hr * .9), by + dy * (L - hr * .9)] : [hx + Math.cos(a) * L, hy + Math.sin(a) * L]);
    }
    // fringe back across the forehead
    const fy = hy - hr * (o.fy ?? .32), fn = o.fringe || 4;
    const xr = hx + Math.cos(a1) * hr, xl = hx + Math.cos(a0) * hr;
    for (let i = 0; i <= fn * 2; i++) {
      const x = lerp(xr, xl, i / (fn * 2));
      pts.push([x, i % 2 ? fy + hr * .28 : fy]);
    }
    path(ctx, pts); fillStroke(ctx, o.col || '#1c1a22', lw);
    if (o.shine) { ctx.save(); path(ctx, pts); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.16)'; ellipse(ctx, hx - hr * .35, hy - hr * 1.05, hr * .35, hr * .12, -.4); ctx.fill(); ctx.restore(); }
  };
}
const HAIR = {
  hero: hairSpikes({ col: '#1c1a22', n: 6, len: .85, seed: 4, fringe: 3, shine: true }),
  rival: hairSpikes({ col: '#1c1a22', n: 5, len: 1.5, up: .85, seed: 8, fringe: 1, fy: .45, a0: Math.PI * 1.12, a1: Math.PI * 1.88, shine: true }),
  white: hairSpikes({ col: '#f4f6ff', n: 7, len: 1.0, up: .55, seed: 12, fringe: 3, fy: .5 }),
  author: hairSpikes({ col: '#6a4126', n: 9, len: .35, seed: 5, fringe: 5, fy: .38 }),
  gold: hairSpikes({ col: '#ffd23a', n: 6, len: 1.25, up: .7, seed: 9, fringe: 3, shine: true }),
};
function capHat(col = '#1d2236') {
  return (ctx, hx, hy, hr, lw) => {
    // hair flowing out the back
    ctx.beginPath(); ctx.moveTo(hx - hr * .9, hy - hr * .5); ctx.quadraticCurveTo(hx - hr * 1.5, hy - hr * .2, hx - hr * 1.35, hy + hr * .35); ctx.lineTo(hx - hr * 1.0, hy + hr * .05); ctx.closePath(); fillStroke(ctx, '#1c1a22', lw);
    ctx.beginPath(); ctx.arc(hx, hy, hr * 1.04, Math.PI * 1.02, Math.PI * 1.98); ctx.lineTo(hx + hr * 1.04, hy - hr * .32); ctx.lineTo(hx - hr * 1.04, hy - hr * .32); ctx.closePath(); fillStroke(ctx, col, lw);
    rrect(ctx, hx - hr * .2, hy - hr * .5, hr * 1.55, hr * .2, hr * .08); fillStroke(ctx, col, lw);
    circle(ctx, hx + hr * .15, hy - hr * .72, hr * .1); fillStroke(ctx, '#e8c04a', lw * .7);
  };
}
function furHat(ctx, hx, hy, hr, lw) {
  ctx.beginPath(); ctx.arc(hx, hy - hr * .5, hr * 1.02, Math.PI, 0); ctx.closePath(); fillStroke(ctx, '#f7f5ef', lw);
  ctx.fillStyle = '#5a3b2a'; [[-.45, -1.0], [.1, -1.25], [.55, -.9], [-.1, -.8]].forEach(([a, b]) => { ellipse(ctx, hx + a * hr, hy + b * hr, hr * .12, hr * .08); ctx.fill(); });
  ctx.beginPath(); for (let i = 0; i < 9; i++) { const x = hx - hr * 1.1 + i * hr * .275; ctx.moveTo(x + hr * .15, hy - hr * .5); ctx.arc(x, hy - hr * .5, hr * .15, 0, TAU); } fillStroke(ctx, '#fbfaf6', lw * .8);
}
function hornsHat(ctx, hx, hy, hr, lw) {
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(hx + s * hr * .45, hy - hr * .8); ctx.quadraticCurveTo(hx + s * hr * 1.4, hy - hr * 1.3, hx + s * hr * 1.25, hy - hr * 2.1); ctx.quadraticCurveTo(hx + s * hr * .9, hy - hr * 1.3, hx + s * hr * .15, hy - hr * .95); ctx.closePath(); fillStroke(ctx, '#f3e9cf', lw); }
  hairSpikes({ col: '#2b1f2e', n: 4, len: .5, seed: 21, fringe: 2 })(ctx, hx, hy, hr, lw);
}
function puffHair(ctx, hx, hy, hr, lw) {
  const R = rng(31); const b = []; for (let i = 0; i < 11; i++) { const a = Math.PI * (.9 + i * .12); b.push([hx + Math.cos(a) * hr * 1.15, hy + Math.sin(a) * hr * 1.05, hr * (.42 + R() * .18)]); }
  ctx.beginPath(); b.forEach(c => { ctx.moveTo(c[0] + c[2], c[1]); ctx.arc(c[0], c[1], c[2], 0, TAU); }); ctx.lineWidth = lw * 2; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); b.forEach(c => { ctx.moveTo(c[0] + c[2], c[1]); ctx.arc(c[0], c[1], c[2], 0, TAU); }); ctx.fillStyle = '#ff7eb6'; ctx.fill();
}
const glasses = (ctx, hx, hy, hr, lw) => { for (const s of [-1, 1]) { circle(ctx, hx + s * .072, hy - .005, .055); ctx.lineWidth = .012; ctx.strokeStyle = INK; ctx.stroke(); } line(ctx, hx - .017, hy - .01, hx + .017, hy - .01, .01); };
const dots6 = (ctx, hx, hy, hr) => { ctx.fillStyle = INK; for (let i = 0; i < 6; i++) { circle(ctx, hx - .03 + (i % 3) * .03, hy - hr * .62 - Math.floor(i / 3) * .03, .007); ctx.fill(); } };
function blindfold(ctx, hx, hy, hr, lw) {
  ctx.save(); circle(ctx, hx, hy, hr); ctx.clip(); ctx.fillStyle = '#15131a'; ctx.fillRect(hx - hr - .01, hy - .06, hr * 2 + .02, .1); ctx.restore();
  line(ctx, hx - hr, hy - .06, hx + hr, hy - .06, .008, '#000'); line(ctx, hx - hr, hy + .04, hx + hr, hy + .04, .008, '#000');
}
function spiralMask(ctx, hx, hy, hr, lw, o) {
  ctx.save(); circle(ctx, hx, hy, hr * 1.01); ctx.clip();
  ctx.fillStyle = '#f08a24'; ctx.fillRect(hx - hr * 1.2, hy - hr * 1.2, hr * 2.4, hr * 2.4);
  const ex = hx + .075, ey = hy - .01; const rot = (o.t || 0) * 1.5;
  ctx.beginPath(); for (let a = .6; a < 30; a += .15) { const r = a * .0105; const px = ex + Math.cos(a + rot) * r, py = ey + Math.sin(a + rot) * r; a > .6 ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
  ctx.lineWidth = .014; ctx.strokeStyle = '#b4531a'; ctx.stroke(); ctx.restore();
  circle(ctx, ex, ey, .03); ctx.fillStyle = '#100a0c'; ctx.fill(); circle(ctx, ex, ey, .013); ctx.fillStyle = '#ff3030'; ctx.fill();
  circle(ctx, hx, hy, hr); fillStroke(ctx, null, lw);
}
// six-eyes glow (when the blindfold is up)
function blueEyes(ctx, hx, hy, hr, lw, o) { const a = o.eyeGlow || 0; if (!a) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const s of [-1, 1]) { const g = ctx.createRadialGradient(hx + s * .072, hy, 0, hx + s * .072, hy, .09); g.addColorStop(0, `rgba(120,220,255,${a})`); g.addColorStop(1, 'rgba(60,140,255,0)'); ctx.fillStyle = g; circle(ctx, hx + s * .072, hy, .09); ctx.fill(); } ctx.restore(); for (const s of [-1, 1]) { circle(ctx, hx + s * .072, hy - .005, .022); ctx.fillStyle = `rgba(80,200,255,${a})`; ctx.fill(); } }

// ---------- character presets ----------
const AUTHOR = { cols: ['#3fa35b', '#3fa35b'], hat: HAIR.author, over: glasses, belt: false };
const HERO = { cols: ['#f07a1e', '#f07a1e'], hat: HAIR.hero, belt: true };
const RIVAL = { cols: ['#2f4fc9', '#2f4fc9'], hat: HAIR.rival, belt: false };
const BALD = { cols: ['#f07a1e', '#f07a1e'], hat: 'none', over: dots6 };
const STOPPER = { cols: ['#1d2236', '#1d2236'], hat: capHat(), belt: false };
const SURGEON = { cols: ['#f2c230', '#1c1a22'], hat: furHat, belt: false };
const GIANT = { cols: ['#7a4bc4', '#7a4bc4'], hat: hornsHat, belt: false };
const QUEEN = { cols: ['#e04a7a', '#f6f1e8'], hat: puffHair, belt: false };
const MASKED = { cols: ['#1c1a22', '#1c1a22'], hat: 'none', over: spiralMask, belt: false };
const BLIND = { cols: ['#1c1a22', '#1c1a22'], hat: HAIR.white, over: blindfold, belt: false };
const GOON = { cols: ['#8a8f99', '#8a8f99'], hat: 'none', belt: false };
const KID1 = { cols: ['#2a63c8', '#2a63c8'], hat: HAIR.author, belt: false };
const KID2 = { cols: ['#e0392f', '#e0392f'], hat: hairSpikes({ col: '#f2b52a', n: 5, len: .6, seed: 17, fringe: 3 }), belt: false };

// ---------- effects ----------
function aura(ctx, x, y, s, t, col = '255,210,60', a = 1) {
  if (a <= 0) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 3; k++) {
    const pts = []; const n = 18;
    for (let i = 0; i <= n; i++) {
      const u = i / n; const ang = Math.PI * (1 + u);
      const fl = .55 + .45 * Math.abs(Math.sin(t * (9 + k * 3) + i * 1.7 + k));
      const rx = s * (.33 + k * .06), ry = s * (.62 + k * .08) * (i % 2 ? 1 : .8 + fl * .45);
      pts.push([x + Math.cos(ang) * rx, y - s * .45 + Math.sin(ang) * ry]);
    }
    pts.push([x + s * (.3 + k * .05), y]); pts.push([x - s * (.3 + k * .05), y]);
    path(ctx, pts); ctx.fillStyle = `rgba(${col},${(.22 - k * .05) * a})`; ctx.fill();
  }
  const g = ctx.createRadialGradient(x, y - s * .5, s * .1, x, y - s * .5, s * .9); g.addColorStop(0, `rgba(${col},${.35 * a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - s, y - s * 1.5, s * 2, s * 2);
  ctx.restore();
}
function glowBall(ctx, x, y, r, col = '120,200,255', a = 1) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3); g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(.25, `rgba(${col},${.9 * a})`); g.addColorStop(1, `rgba(${col},0)`);
  ctx.fillStyle = g; circle(ctx, x, y, r * 3); ctx.fill(); ctx.restore();
}
function speedLines(ctx, cx, cy, t, a = 1, n = 40, r0 = 380, col = '255,255,255') {
  if (a <= 0) return; const R = rng(77 + Math.floor(t * 12));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = `rgba(${col},${.55 * a})`; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const ang = R() * TAU; const r1 = r0 + R() * 200; ctx.lineWidth = 2 + R() * 6; ctx.beginPath(); ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1); ctx.lineTo(cx + Math.cos(ang) * 1400, cy + Math.sin(ang) * 1400); ctx.stroke(); }
  ctx.restore();
}
function flash(ctx, a, col = '255,255,255') { if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${clamp(a)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function drawClock(ctx, x, y, r, ang, lit = 0, col = '#ffd23a') {
  circle(ctx, x, y, r); fillStroke(ctx, '#fbf7ee', r * .08);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(ctx, x + Math.sin(a) * r * .78, y - Math.cos(a) * r * .78, x + Math.sin(a) * r * .9, y - Math.cos(a) * r * .9, r * .05); }
  if (lit > 0) { ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r * .7, -Math.PI / 2, -Math.PI / 2 + lit * TAU); ctx.closePath(); ctx.fillStyle = col; ctx.globalAlpha = .55; ctx.fill(); ctx.globalAlpha = 1; }
  line(ctx, x, y, x + Math.sin(ang / 12) * r * .45, y - Math.cos(ang / 12) * r * .45, r * .09);
  line(ctx, x, y, x + Math.sin(ang) * r * .7, y - Math.cos(ang) * r * .7, r * .06, '#d8312b');
  circle(ctx, x, y, r * .08); ctx.fillStyle = INK; ctx.fill();
}
function drawScissors(ctx, x, y, s, open = .5, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  for (const k of [-1, 1]) {
    ctx.save(); ctx.rotate(k * open * .5);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(160, -8 * k); ctx.lineTo(170, 0); ctx.lineTo(0, 10 * k); ctx.closePath(); fillStroke(ctx, '#d9e2ea', 5);
    ellipse(ctx, -55, 18 * k, 38, 24, 0); fillStroke(ctx, '#e0392f', 6); ellipse(ctx, -55, 18 * k, 20, 11, 0); ctx.fillStyle = 'rgba(0,0,0,0)'; ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.restore();
    ctx.restore();
  }
  circle(ctx, 0, 0, 9); fillStroke(ctx, '#888', 4);
  ctx.restore();
}
function drawPencil(ctx, x, y, s, ang) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  rrect(ctx, -10, -90, 20, 90, 3); fillStroke(ctx, '#f2c230', 4); ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(10, 0); ctx.lineTo(0, 26); ctx.closePath(); fillStroke(ctx, '#f0d2a8', 4);
  circle(ctx, 0, 22, 4); ctx.fillStyle = INK; ctx.fill(); rrect(ctx, -10, -104, 20, 16, 3); fillStroke(ctx, '#e88ab0', 4);
  ctx.restore();
}
function steam(ctx, x, y, s, t, a = 1) { for (let i = 0; i < 3; i++) { const p = (t * .8 + i / 3) % 1; puff(ctx, x + Math.sin(p * 6 + i) * 10 * s, y - p * 120 * s, (14 + p * 24) * s, t, '#ffffff', 40 + i, a * (1 - p)); } }
function lightbulb(ctx, x, y, s, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(x, y); ctx.scale(s, s);
  glowBall(ctx, 0, 0, 40, '255,230,120', .6);
  circle(ctx, 0, 0, 38); fillStroke(ctx, '#fff27a', 5); rrect(ctx, -16, 34, 32, 22, 4); fillStroke(ctx, '#b8bcc4', 5);
  for (let i = 0; i < 8; i++) { const an = i / 8 * TAU - Math.PI / 2; line(ctx, Math.cos(an) * 55, Math.sin(an) * 55, Math.cos(an) * 75, Math.sin(an) * 75, 6, '#ffcf3a'); }
  ctx.restore();
}
function angerMark(ctx, x, y, s, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s); for (let i = 0; i < 4; i++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.moveTo(8, -26); ctx.quadraticCurveTo(10, -10, 26, -8); ctx.lineWidth = 9; ctx.strokeStyle = '#e0392f'; ctx.lineCap = 'round'; ctx.stroke(); } ctx.restore(); }
function bean(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ellipse(ctx, 0, 0, 16 * s, 10 * s); fillStroke(ctx, '#7cc44a', 3 * s); ellipse(ctx, -4 * s, -3 * s, 5 * s, 2.5 * s, -.3); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fill(); ctx.restore(); }
function sack(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-60, 0); ctx.quadraticCurveTo(-75, -80, -25, -110); ctx.lineTo(25, -110); ctx.quadraticCurveTo(75, -80, 60, 0); ctx.closePath(); fillStroke(ctx, '#c79a5b', 6); line(ctx, -28, -104, 28, -104, 8, '#7a4a24'); for (let i = 0; i < 3; i++) bean(ctx, -20 + i * 20, -118, 1.1, i); ctx.restore(); }
