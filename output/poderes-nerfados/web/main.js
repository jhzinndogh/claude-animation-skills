// compositor (16:9, no captions): shots on the absolute script timeline, whip/cut transitions, per-shot filter, grade
const canvas = document.getElementById('c'); canvas.width = W; canvas.height = H;
const out = canvas.getContext('2d');
const buf = document.createElement('canvas'); buf.width = W; buf.height = H; const bctx = buf.getContext('2d');
const grains = [];
for (let k = 0; k < 4; k++) { const g = document.createElement('canvas'); g.width = g.height = 256; const gc = g.getContext('2d'); const id = gc.createImageData(256, 256); const R = rng(k + 11); for (let i = 0; i < id.data.length; i += 4) { const v = 128 + (R() - .5) * 120; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; } gc.putImageData(id, 0, 0); grains.push(g); }
function blit(src, dx, blur, filter) {
  const n = blur > 2 ? 9 : 1;
  out.save(); out.setTransform(1, 0, 0, 1, 0, 0); if (filter) out.filter = filter;
  for (let k = 0; k < n; k++) { const off = n > 1 ? (k / (n - 1) - .5) * blur : 0; out.globalAlpha = 1 / (k + 1); const x = dx + off; out.drawImage(src, x, 0); if (x > 0) out.drawImage(src, x - W, 0); if (x < 0) out.drawImage(src, x + W, 0); }
  out.restore();
}
function renderAt(t) {
  let i = SHOTS.findIndex(s => t >= s.start && t < s.end); if (i < 0) { out.setTransform(1,0,0,1,0,0); out.fillStyle = '#18161d'; out.fillRect(0, 0, W, H); return; }
  const s = SHOTS[i], WT = .2; let dx = 0, blur = 0;
  const nxt = SHOTS[i + 1], prev = SHOTS[i - 1];
  if (s.tr === 'whip' && nxt && Math.abs(nxt.start - s.end) < 1e-6 && t > s.end - WT) { const p = easeIn((t - (s.end - WT)) / WT); dx = -p * 700; blur = p * 420; }
  if (prev && prev.tr === 'whip' && Math.abs(prev.end - s.start) < 1e-6 && t < s.start + WT) { const p = 1 - easeOut((t - s.start) / WT); dx = p * 700; blur = p * 420; }
  bctx.setTransform(1, 0, 0, 1, 0, 0); bctx.globalAlpha = 1; bctx.filter = 'none'; bctx.fillStyle = '#000'; bctx.fillRect(0, 0, W, H);
  bctx.save(); s.draw(bctx, t - s.start, t); bctx.restore();
  out.setTransform(1, 0, 0, 1, 0, 0); out.fillStyle = '#000'; out.fillRect(0, 0, W, H);
  blit(buf, dx, blur, s.filter ? s.filter(t - s.start) : null);
  out.save(); out.setTransform(1, 0, 0, 1, 0, 0);
  const g = out.createRadialGradient(960, 540, 600, 960, 540, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,5,20,.3)'); out.fillStyle = g; out.fillRect(0, 0, W, H);
  const f = Math.round(t * FPS); out.globalCompositeOperation = 'overlay'; out.globalAlpha = .06; out.fillStyle = out.createPattern(grains[f % 4], 'repeat'); out.translate((f * 37) % 256, (f * 91) % 256); out.fillRect(-256, -256, W + 512, H + 512);
  out.restore();
  if (s.post) { out.save(); s.post(out, t - s.start, t); out.restore(); }
}
window.renderAt = renderAt; window.grab = (q = .93) => canvas.toDataURL('image/jpeg', q);
window.SFXLIST = () => SHOTS.flatMap(s => [...(s.sfx || []).map(([lt, k, g]) => [s.start + lt, k, g || 1]), ...(s.tr === 'whip' ? [[s.end - .2, 'whoosh', .7]] : [])]);
