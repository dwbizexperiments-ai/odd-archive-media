// usage: node render.js page.html timing.json out.mp4 [--stills dir] [--from s --to s]
const {chromium} = require('playwright');
const fs = require('fs'), {spawn} = require('child_process'), path = require('path');
const [html, tjPath, outPath] = process.argv.slice(2);
const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
(async () => {
  const tj = JSON.parse(fs.readFileSync(tjPath));
  const b = await chromium.launch({args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--allow-file-access-from-files']});
  const p = await b.newPage({viewport: {width: 1080, height: 1920}});
  p.on('console', m => { if (m.type() === 'error') console.error('PAGE', m.text()); });
  p.on('pageerror', e => console.error('PAGEERR', e.message));
  await p.goto('file://' + path.resolve(html)); await p.waitForFunction('window.ready', null, {timeout: 60000});
  await p.evaluate(t => setTiming(t), tj);
  const total = tj.durs.reduce((a, c) => a + c, 0);
  const stills = arg('--stills');
  if (stills) { fs.mkdirSync(stills, {recursive: true}); let a = 0;
    for (let i = 0; i < tj.durs.length; i++) { const t = a + tj.durs[i] * 0.6; a += tj.durs[i];
      const u = await p.evaluate(t => frame(t), t); fs.writeFileSync(`${stills}/s${String(i).padStart(2, '0')}.jpg`, Buffer.from(u.split(',')[1], 'base64')); }
    await b.close(); return; }
  const fps = +(arg("--fps") || process.env.FPS || 30), n = Math.ceil(total * fps);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '19', '-pix_fmt', 'yuv420p', outPath]);
  const t0 = Date.now();
  for (let f = 0; f < n; f++) {
    const u = await p.evaluate(t => frame(t), f / fps);
    if (!ff.stdin.write(Buffer.from(u.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
    if (f % 150 === 0) console.log(`frame ${f}/${n} ${((Date.now() - t0) / 1000 / (f + 1)).toFixed(2)}s/f`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); console.log('wrote', outPath);
})();
