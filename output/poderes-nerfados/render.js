// node render.js stills t1,t2,...   |  node render.js range t0 t1 out.mp4  |  node render.js sfx
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const fs = require('fs');
(async () => {
  const mode = process.argv[2];
  const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  page.on('pageerror', e => console.log('[err]', e.message)); page.on('console', m => console.log('[page]', m.text()));
  await page.goto('file://' + __dirname + '/web/index.html'); await page.evaluate(() => document.fonts.load('700 40px Poppins'));
  if (mode === 'stills') {
    fs.mkdirSync(__dirname + '/stills', { recursive: true });
    for (const t of process.argv[3].split(',').map(Number)) { const d = await page.evaluate(t => { renderAt(t); return grab(.85); }, t); fs.writeFileSync(`${__dirname}/stills/s_${t.toFixed(2)}.jpg`, Buffer.from(d.split(',')[1], 'base64')); }
  } else if (mode === 'sfx') { console.log(JSON.stringify(await page.evaluate(() => SFXLIST()))); }
  else {
    const t0 = +process.argv[3], t1 = +process.argv[4], outF = process.argv[5];
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'fast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30', outF], { stdio: ['pipe', 'inherit', 'inherit'] });
    const f0 = Math.round(t0 * 30), f1 = Math.round(t1 * 30);
    for (let f = f0; f < f1; f++) { const d = await page.evaluate(t => { renderAt(t); return grab(.92); }, f / 30); if (!ff.stdin.write(Buffer.from(d.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r)); }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
  }
  await browser.close();
})();
