// Run: node tests/cover.js — a photo the parent picks becomes a video's cover; a file that is not a picture changes nothing (needs the playwright package).
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const srv = http.createServer((q, r) => fs.readFile(path.join(__dirname, '..', q.url === '/' ? 'index.html' : q.url), (e, d) => {
  r.writeHead(e ? 404 : 200, { 'Content-Type': q.url === '/' ? 'text/html; charset=utf-8' : 'application/octet-stream' }); r.end(d); })).listen(8773);
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 800 } }), errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8773/'); await p.waitForTimeout(300);
  await p.evaluate(() => openAdmin());
  await p.fill('#nfName', '테스트'); await p.click('#newFolder button[type=submit]'); await p.waitForTimeout(400);
  await p.locator('#adminFolders .card input[accept]').setInputFiles(path.join(__dirname, 'fixtures/long.mp4'));
  const said = re => p.waitForFunction(s => new RegExp(s).test(document.getElementById('status').textContent), re, { timeout: 60000 });
  await said('넣었어요');
  const row = p.locator('.vrow'), photo = row.locator('input[type=file]');
  // Cover size in the store: the icon is square, the clip is not.
  const cover = () => p.evaluate(async () => { const [v] = await tx('videos', 'readonly', t => req(t.objectStore('videos').getAll())); const i = await createImageBitmap(v.thumb); return `${i.width}x${i.height}`; });
  const r = { before: await cover(), pickStays: await row.getByText('장면 고르기').isVisible() };
  await photo.setInputFiles(path.join(__dirname, '../icon-512.png')); await said('표지를 바꿨어요'); r.after = await cover();
  await photo.setInputFiles({ name: 'x.jpg', mimeType: 'image/jpeg', buffer: Buffer.from('not a picture') }); await said('열 수 없어요'); r.afterBad = await cover();
  await p.waitForTimeout(300);
  r.titleWidth = await row.locator('input[type=text]').evaluate(i => i.offsetWidth); // the buttons must not squeeze the title
  await p.click('#close'); await p.waitForTimeout(300); await p.locator('#folders .book').first().click(); await p.waitForTimeout(500);
  r.onShelf = await p.locator('#videos .book img').evaluate(i => `${i.naturalWidth}x${i.naturalHeight}`);
  await b.close(); srv.close();
  if (errs.length || r.before === '480x480' || !r.pickStays || r.titleWidth < 200 || [r.after, r.afterBad, r.onShelf].some(x => x !== '480x480')) { console.error('FAIL', JSON.stringify(r), errs.join('\n')); process.exit(1); }
  console.log('PASS cover.js');
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
