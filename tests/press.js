// Run: node tests/press.js — checks taps on the player: short tap pauses, long press ignored, back button only while paused (needs the playwright package).
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '..'), vids = path.join(__dirname, 'fixtures'), shots = require('os').tmpdir();
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  fs.readFile(path.join(dir, p), (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': p.endsWith('.js') ? 'text/javascript' : p.endsWith('.html') ? 'text/html; charset=utf-8' : 'application/octet-stream' }); r.end(d); }); }).listen(8770);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 800 } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8770/'); await p.waitForTimeout(300);
  await p.evaluate(() => openAdmin());
  await p.fill('#nfName', '테스트'); await p.click('#newFolder button[type=submit]'); await p.waitForTimeout(400);
  // 30s clip so it keeps playing through the checks
  await p.locator('#adminFolders .card input[accept^=video]').setInputFiles(path.join(vids, 'long.mp4'));
  await p.waitForFunction(() => /넣었어요/.test(document.getElementById('status').textContent), null, { timeout: 60000 });
  await p.click('#close'); await p.waitForTimeout(300);
  await p.locator('#folders .book').first().click(); await p.waitForTimeout(500);
  await p.locator('#videos .book').first().click(); await p.waitForTimeout(800);
  const paused = () => p.evaluate(() => document.getElementById('pv').paused);
  const r = { startPaused: await paused() };
  await p.mouse.click(640, 400); await p.waitForTimeout(200); r.afterTap = await paused(); r.bigShown = await p.isVisible('#playBig');
  await p.mouse.click(640, 400); await p.waitForTimeout(200); r.afterSecondTap = await paused();
  await p.mouse.move(640, 400); await p.mouse.down(); await p.waitForTimeout(1000); await p.mouse.up(); await p.waitForTimeout(200); r.afterLongPress = await paused();
  r.ctxPrevented = await p.evaluate(() => { const ev = new MouseEvent('contextmenu', { bubbles: true, cancelable: true }); document.getElementById('shield').dispatchEvent(ev); return ev.defaultPrevented; });
  r.stopHiddenWhilePlaying = await p.isHidden('#stop');
  await p.mouse.click(640, 400); await p.waitForTimeout(200); // pause first: the back button only shows while paused
  await p.evaluate(() => { $('stop').click(); $('stop').click(); }); await p.waitForTimeout(300); r.backToFolder = await p.isVisible('#folder') && !(await p.isVisible('#player')); r.doubleTapStaysInFolder = await p.isHidden('#home');
  await b.close(); srv.close();
  const want = { startPaused: false, afterTap: true, bigShown: true, afterSecondTap: false, afterLongPress: false, ctxPrevented: true, stopHiddenWhilePlaying: true, backToFolder: true, doubleTapStaysInFolder: true };
  const bad = Object.keys(want).filter(k => r[k] !== want[k]).map(k => `${k}: got ${r[k]}`);
  if (errs.length || bad.length) { console.error('FAIL', [...bad, ...errs].join('\n')); process.exit(1); }
  console.log('PASS press.js');
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
