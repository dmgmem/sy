// Run: node tests/limit.js — checks the paused-only back button and the time limit (needs the playwright package).
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '..'), vids = path.join(__dirname, 'fixtures'), shots = require('os').tmpdir();
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  fs.readFile(path.join(dir, p), (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': p.endsWith('.js') ? 'text/javascript' : p.endsWith('.html') ? 'text/html; charset=utf-8' : 'application/octet-stream' }); r.end(d); }); }).listen(8782);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1340, height: 840 } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8782/'); await p.waitForTimeout(300); await p.evaluate(() => openAdmin());
  await p.fill('#nfName', 'T'); await p.click('#newFolder button[type=submit]'); await p.waitForTimeout(300);
  await p.locator('#adminFolders .card input[data-any]').setInputFiles([path.join(vids, 'long.mp4')]);
  await p.waitForFunction(() => /넣었어요/.test(document.getElementById('status').textContent), null, { timeout: 60000 });
  const r = { noLimitText: await p.textContent('#limitNow') };
  await p.click('#close'); await p.waitForTimeout(300); await p.locator('#folders .book').first().click(); await p.waitForTimeout(400);
  await p.locator('#videos .book:not(.filler)').first().click(); await p.waitForTimeout(1000);
  r.playing = { paused: await p.evaluate(() => $('pv').paused), stopHidden: await p.isHidden('#stop') };
  await p.mouse.click(670, 420); await p.waitForTimeout(300);
  r.afterTap = { paused: await p.evaluate(() => $('pv').paused), stopHidden: await p.isHidden('#stop') };
  await p.screenshot({ path: path.join(shots, 'paused-back.png') });
  await p.mouse.click(670, 420); await p.waitForTimeout(300); r.resumedStopHidden = await p.isHidden('#stop');
  // screen off/on while playing with the limit on: picker appears, player closes
  await p.evaluate(() => localStorage.setItem('limitOn', '1'));
  const wake = () => p.evaluate(() => { Object.defineProperty(document, 'visibilityState', { value: 'visible', configurable: true }); document.dispatchEvent(new Event('visibilitychange')); });
  await wake(); await p.waitForTimeout(400);
  r.wake = { askShown: await p.isVisible('#ask'), playerHidden: await p.isHidden('#player') };
  await p.screenshot({ path: path.join(shots, 'ask.png') });
  await p.click('.pie[data-min="45"]'); await p.waitForTimeout(200);
  r.after45 = { askHidden: await p.isHidden('#ask'), mins: await p.evaluate(() => Math.round((+localStorage.getItem('limitEnd') - Date.now()) / 60000)) };
  // limit ends in 2s while playing
  await p.locator('#videos .book:not(.filler)').first().click(); await p.waitForTimeout(800);
  const endBefore = await p.evaluate(() => localStorage.getItem('limitEnd'));
  await wake(); await p.waitForTimeout(300);
  r.wakeWithTimeLeft = { askHidden: await p.isHidden('#ask'), stillPlaying: await p.isVisible('#player'), sameEnd: endBefore === await p.evaluate(() => localStorage.getItem('limitEnd')) };
  await p.evaluate(() => { window.backs = 0; const ob = history.back.bind(history); history.back = () => { backs++; ob(); }; localStorage.setItem('limitEnd', Date.now() + 2000); }); await p.waitForTimeout(3500); r.backs = await p.evaluate(() => backs);
  await wake(); await p.waitForTimeout(300); r.wakeWhileLockedStaysLocked = await p.isVisible('#lock') && await p.isHidden('#ask');
  r.whenUp = { backOnceToFolder: await p.evaluate(() => !$('folder').hidden && $('home').hidden), playerHidden: await p.isHidden('#player'), lockShown: await p.isVisible('#lock'), paused: await p.evaluate(() => $('pv').paused) };
  await p.screenshot({ path: path.join(shots, 'lock.png') });
  await p.reload(); await p.waitForTimeout(500); r.lockAfterReload = await p.isVisible('#lock');
  r.tapBookUnderLock = await p.evaluate(() => document.elementFromPoint(300, 400)?.closest('#lock') !== null);
  const hold = async sel => { const bx = await p.locator(sel).boundingBox(); await p.mouse.move(bx.x + 20, bx.y + 20); await p.mouse.down(); await p.waitForTimeout(2200); await p.mouse.up(); };
  const solve = async () => { const [a, b] = (await p.textContent('#gateQ')).match(/\d+/g); await p.fill('#gateA', String(a * b)); await p.click('#gateForm [type=submit]'); };
  await hold('#lock .gear'); r.gateFirst = await p.isVisible('#gate') && await p.isHidden('#admin');
  await p.screenshot({ path: path.join(shots, 'gate.png') });
  await p.fill('#gateA', '1'); await p.click('#gateForm [type=submit]');
  r.wrongStaysShut = await p.isVisible('#gate') && await p.isHidden('#admin') && await p.inputValue('#gateA') === '';
  await p.click('#gateCancel'); r.cancelKeepsLock = await p.isHidden('#gate') && await p.isHidden('#admin') && await p.isVisible('#lock');
  await hold('#lock .gear'); await solve();
  r.adminOpen = await p.isVisible('#admin'); r.upText = await p.textContent('#limitNow');
  await p.click('#limitOn'); r.onText = await p.textContent('#limitNow');
  await p.click('#close'); await p.waitForTimeout(300); r.afterOnClose = { lock: await p.isVisible('#lock'), ask: await p.isVisible('#ask') };
  await hold('#ask .gear'); await solve(); r.askGearOpensAdmin = await p.isVisible('#admin'); await p.click('#close'); await p.waitForTimeout(200);
  await p.click('.pie[data-min="15"]'); r.homeAfterPick = await p.isVisible('#folders');
  await p.evaluate(() => openAdmin()); await p.click('#limitOff'); r.offStored = await p.evaluate(() => [localStorage.getItem('limitOn'), localStorage.getItem('limitEnd')]);
  await p.screenshot({ path: path.join(shots, 'limit-admin.png') });
  await p.click('#close'); await wake(); await p.waitForTimeout(300); r.offNoAsk = await p.isHidden('#ask');
  await b.close(); srv.close();
  const want = { playing: { paused: false, stopHidden: true }, afterTap: { paused: true, stopHidden: false }, resumedStopHidden: true,
    wake: { askShown: true, playerHidden: true }, after45: { askHidden: true, mins: 45 }, wakeWithTimeLeft: { askHidden: true, stillPlaying: true, sameEnd: true },
    backs: 1, wakeWhileLockedStaysLocked: true, whenUp: { backOnceToFolder: true, playerHidden: true, lockShown: true, paused: true }, lockAfterReload: true, tapBookUnderLock: true,
    gateFirst: true, wrongStaysShut: true, cancelKeepsLock: true, adminOpen: true, afterOnClose: { lock: false, ask: true }, askGearOpensAdmin: true, homeAfterPick: true, offStored: [null, null], offNoAsk: true };
  const bad = Object.keys(want).filter(k => JSON.stringify(r[k]) !== JSON.stringify(want[k])).map(k => `${k}: got ${JSON.stringify(r[k])}`);
  if (errs.length || bad.length) { console.error('FAIL', [...bad, ...errs].join('\n')); process.exit(1); }
  console.log('PASS limit.js');
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
