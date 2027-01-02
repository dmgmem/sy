// Run: node tests/count.js — checks the "how many videos" limit (needs the playwright package).
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const shots = require('os').tmpdir();
const srv = http.createServer((q, r) => { r.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); r.end(fs.readFileSync(path.join(__dirname, '..', 'index.html'))); }).listen(8783);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1340, height: 840 } });
  const bad = []; p.on('pageerror', e => bad.push(e.message));
  const is = async (name, got, want) => { got = await got; if (got !== want) bad.push(`${name}: got ${got}, want ${want}`); };
  const left = () => p.evaluate(() => localStorage.getItem('limitLeft'));
  // currentTime is faked: the fixture is short, and headless Chromium need not play for 30 real seconds.
  const open = async () => { await p.locator('#videos .book:not(.filler)').first().click(); await p.waitForFunction(() => !$('player').hidden); await p.waitForTimeout(300); };
  const at = s => p.evaluate(s => { Object.defineProperty($('pv'), 'currentTime', { value: s, configurable: true }); $('pv').dispatchEvent(new Event('timeupdate')); delete $('pv').currentTime; }, s);
  const back = async () => { await p.evaluate(() => leavePlayer()); await p.waitForFunction(() => $('player').hidden); };
  const end = () => p.evaluate(() => $('pv').dispatchEvent(new Event('ended')));
  const pick = async n => { await p.evaluate(() => $('limitOn').click()); await p.click(`.pie[data-count="${n}"]`); };

  await p.goto('http://localhost:8783/'); await p.waitForTimeout(300); await p.evaluate(() => openAdmin());
  await p.fill('#nfName', 'T'); await p.click('#newFolder button[type=submit]'); await p.waitForTimeout(300);
  await p.locator('#adminFolders .card input[data-any]').setInputFiles([path.join(__dirname, 'fixtures', 'long.mp4')]);
  await p.waitForFunction(() => /넣었어요/.test($('status').textContent), null, { timeout: 60000 });
  await p.click('#limitOn'); await p.click('#close'); await p.waitForTimeout(300);
  for (const [n, w, h] of [['tablet', 1340, 840], ['tablet-tall', 800, 1280], ['phone', 360, 740], ['phone-wide', 740, 360]]) {
    await p.setViewportSize({ width: w, height: h }); await p.screenshot({ path: path.join(shots, `count-ask-${n}.png`) }); }
  await p.setViewportSize({ width: 1340, height: 840 });
  await p.click('.pie[data-count="3"]'); await is('ask closes', p.isHidden('#ask'), true); await is('3 chosen', left(), '3');
  await p.locator('#folders .book').first().click(); await p.waitForTimeout(400);

  await open(); await at(29); await back(); await is('short look is free', left(), '3');
  await open(); await at(31); await at(32); await is('30s counts once', left(), '2'); await end(); await p.waitForFunction(() => $('player').hidden);
  await is('end after 30s does not count twice', left(), '2'); await is('still open', p.isHidden('#lock'), true);
  await open(); await end(); await p.waitForFunction(() => $('player').hidden); await is('short video counts at its end', left(), '1');
  await p.reload(); await p.waitForTimeout(500); await is('restart keeps the count', left(), '1'); await is('restart does not ask', p.isHidden('#ask'), true);
  await p.locator('#folders .book').first().click(); await p.waitForTimeout(400);
  await open(); await at(31); await p.evaluate(() => checkLimit()); await is('last counted', left(), '0');
  await is('last video plays on', p.evaluate(() => !$('player').hidden && $('lock').hidden && !$('pv').paused), true);
  await end(); await p.waitForFunction(() => $('player').hidden); await is('locks after the last', p.isVisible('#lock'), true);
  await p.reload(); await p.waitForTimeout(500); await is('lock after restart', p.isVisible('#lock'), true);

  // music: the queue stops when the count is used up
  await pick(1); await is('re-pick unlocks', p.isHidden('#lock'), true);
  await p.locator('#folders .book').first().click(); await p.waitForTimeout(400); await open();
  await p.evaluate(() => { queue = [queue[0], queue[0]]; qi = 0; }); await end(); await p.waitForFunction(() => $('player').hidden);
  await is('next song does not start', p.isVisible('#lock'), true);

  // time and count replace each other; off clears both
  await p.evaluate(() => $('limitOn').click()); await p.click('.pie[data-min="15"]'); await is('time clears count', left(), null);
  await pick(2); await is('count clears time', p.evaluate(() => localStorage.getItem('limitEnd')), null);
  await p.evaluate(() => openAdmin()); await is('parent sees what is left', p.evaluate(() => $('limitNow').textContent.includes('영상 2개')), true);
  await p.screenshot({ path: path.join(shots, 'count-admin.png') });
  await p.click('#limitOff'); await is('off clears count', left(), null);
  await b.close(); srv.close();
  if (bad.length) { console.error('FAIL', bad.join('\n')); process.exit(1); }
  console.log('PASS count.js');
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
