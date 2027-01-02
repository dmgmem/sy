// Run: node tests/cover.js — a photo the parent picks becomes a video's or a folder's cover; a photo folder gives covers to videos of the same name; a file that is not a picture changes nothing (needs the playwright package).
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const srv = http.createServer((q, r) => fs.readFile(path.join(__dirname, '..', q.url === '/' ? 'index.html' : q.url), (e, d) => {
  r.writeHead(e ? 404 : 200, { 'Content-Type': q.url === '/' ? 'text/html; charset=utf-8' : 'application/octet-stream' }); r.end(d); })).listen(8773);
(async () => {
  // UTF-8 locale: without it Chromium on Linux cannot open files with Korean names.
  const b = await chromium.launch({ env: { ...process.env, LC_ALL: 'C.UTF-8' } }), p = await b.newPage({ viewport: { width: 1280, height: 800 } }), errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8773/'); await p.waitForTimeout(300);
  await p.evaluate(() => openAdmin());
  await p.fill('#nfName', '테스트'); await p.click('#newFolder button[type=submit]'); await p.waitForTimeout(400);
  await p.locator('#adminFolders .card input[accept^=video]').setInputFiles(path.join(__dirname, 'fixtures/long.mp4'));
  const said = re => p.waitForFunction(s => new RegExp(s).test(document.getElementById('status').textContent), re, { timeout: 60000 });
  await said('넣었어요');
  const row = p.locator('.vrow'), photo = row.locator('input[type=file]');
  // Cover size in the store: the icon is square, the clip is not.
  const cover = () => p.evaluate(async () => { const [v] = await tx('videos', 'readonly', t => req(t.objectStore('videos').getAll())); const i = await createImageBitmap(v.thumb); return `${i.width}x${i.height}`; });
  const r = { before: await cover(), pickStays: await row.getByText('장면 고르기').isVisible() };
  await photo.setInputFiles(path.join(__dirname, '../icon-512.png')); await said('표지를 바꿨어요'); r.after = await cover();
  await photo.setInputFiles({ name: 'x.jpg', mimeType: 'image/jpeg', buffer: Buffer.from('not a picture') }); await said('열 수 없어요'); r.afterBad = await cover();
  await p.waitForTimeout(300);
  // A photo folder: matched by title (ignoring case and spaces) or by the original file name; everything else keeps its cover.
  const clip = fs.readFileSync(path.join(__dirname, 'fixtures/long.mp4')), icon = fs.readFileSync(path.join(__dirname, '../icon-512.png'));
  await p.locator('#adminFolders .card input[data-any]').setInputFiles(['Song A.mp4', '원래이름.mp4', 'nomatch.mp4', 'broken.mp4'].map(name => ({ name, mimeType: 'video/mp4', buffer: clip }))); await said('4개를 넣었어요');
  await p.evaluate(async () => { const v = (await tx('videos', 'readonly', t => req(t.objectStore('videos').getAll()))).find(v => v.name === '원래이름'); await tx('videos', 'readwrite', t => req(t.objectStore('videos').put({ ...v, name: '새 제목' }))); });
  const dir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'covers-')); fs.mkdirSync(path.join(dir, 'sub'));
  fs.writeFileSync(path.join(dir, 'songa.PNG'), icon); fs.writeFileSync(path.join(dir, 'sub', '원래이름.png'.normalize('NFD')), icon); // Macs write Korean names decomposed
  fs.writeFileSync(path.join(dir, 'broken.jpg'), 'not a picture'); fs.writeFileSync(path.join(dir, 'nomatch.txt'), 'x');
  await p.locator('[data-covers]').setInputFiles(dir); await said('표지 2개를 넣었어요. 2개는 .*넣지 못한 사진 1개: broken.jpg'); fs.rmSync(dir, { recursive: true });
  r.folder = await p.evaluate(async () => { const vs = await tx('videos', 'readonly', t => req(t.objectStore('videos').getAll())); const o = {}; for (const v of vs) { const i = await createImageBitmap(v.thumb); o[v.name] = i.width === i.height; } return ['Song A', '새 제목', 'nomatch', 'broken'].map(n => o[n]).join(); });
  r.titleWidth = await row.first().locator('input[type=text]').evaluate(i => i.offsetWidth); // the buttons must not squeeze the title
  // The folder's own cover: a photo replaces the pictogram, survives a rename, and can be taken off again.
  const shelf = async () => { await p.click('#close'); await p.waitForTimeout(300); const c = await p.locator('#folders .book .face').evaluate(e => e.firstElementChild.tagName.toLowerCase() + (e.querySelector('img')?.naturalWidth || '')); await p.evaluate(() => openAdmin()); await p.waitForTimeout(300); return c; };
  const own = [await shelf()];
  await p.locator('[data-cover]').setInputFiles(path.join(__dirname, '../icon-512.png')); await said('폴더의 표지를 바꿨어요');
  await p.fill('.fhead input[type=text]', '새 폴더'); await p.keyboard.press('Tab'); await said('폴더 이름을 바꿨어요'); own.push(await shelf());
  await p.click('[data-uncover]'); await said('그림으로 되돌렸어요'); own.push(await shelf()); r.own = own.join();
  await p.click('#close'); await p.waitForTimeout(300); await p.locator('#folders .book').first().click(); await p.waitForTimeout(500);
  r.onShelf = await p.locator('#videos .book[aria-label=long] img').evaluate(i => `${i.naturalWidth}x${i.naturalHeight}`);
  await b.close(); srv.close();
  if (errs.length || r.before === '480x480' || !r.pickStays || r.titleWidth < 200 || r.folder !== 'true,true,false,false' || r.own !== 'svg,img480,svg' || [r.after, r.afterBad, r.onShelf].some(x => x !== '480x480')) { console.error('FAIL', JSON.stringify(r), errs.join('\n')); process.exit(1); }
  console.log('PASS cover.js');
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
