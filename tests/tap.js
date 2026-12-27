// Run: node tests/tap.js — a quick still tap opens a book; a short drag or a lingering press does not (needs the playwright package).
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const srv = http.createServer((q, r) => { r.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); r.end(fs.readFileSync(path.join(__dirname, '..', 'index.html'))); }).listen(8772);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 800 }, hasTouch: true, isMobile: true });
  const bad = []; p.on('pageerror', e => bad.push(e.message));
  await p.goto('http://localhost:8772/'); await p.waitForTimeout(300);
  await p.evaluate(() => { window.opened = 0; $('home').hidden = true; $('folder').hidden = false;
    $('videos').replaceChildren(...Array.from({ length: 24 }, (_, i) => bookButton('v' + i, 'sky', '', () => opened++))); });
  const cdp = await p.context().newCDPSession(p);
  const touch = (type, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: 200, y }] });
  for (const [move, hold, want] of [[0, 50, 1], [5, 50, 1], [12, 50, 0], [40, 50, 0], [0, 400, 1], [0, 1000, 0], [0, 50, 1]]) {
    await p.evaluate(() => { opened = 0; scrollTo(0, 300); }); await p.waitForTimeout(100);
    await touch('touchStart', 400); if (move) await touch('touchMove', 400 - move);
    await p.waitForTimeout(hold); await touch('touchEnd'); await p.waitForTimeout(500);
    const got = await p.evaluate(() => opened); if (got !== want) bad.push(`move ${move}px, hold ${hold}ms: opened ${got}, want ${want}`);
  }
  await p.evaluate(() => { opened = 0; document.querySelector('#videos .book').focus(); }); await p.keyboard.press('Enter'); await p.waitForTimeout(400);
  if (await p.evaluate(() => opened) !== 1) bad.push('Enter key did not open');
  await b.close(); srv.close();
  if (bad.length) { console.error('FAIL', bad.join('\n')); process.exit(1); }
  console.log('PASS tap.js');
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
