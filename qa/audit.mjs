import puppeteer from 'puppeteer';
const BASE = process.env.BASE || 'http://127.0.0.1:4173';
const SLUGS = ['age-of-spectacle','inside-is-not-an-exit','a-jazz-bar-inside-a-spaceship','to-pimp-a-butterfly','can-we-get-much-higher'];
const ASINS = ['B0HT8GY43G','B0HPP9L1Q6','B0HSQQ56G2','B0HPPPSFNN','B0HSV2CLTV'];
const profiles = {
  'hardware-OFF (--disable-gpu)': ['--disable-gpu', '--use-gl=swiftshader'],
  'default headless': [],
  'GPU requested (angle/metal)': ['--enable-gpu', '--use-gl=angle', '--use-angle=metal', '--ignore-gpu-blocklist', '--enable-webgl'],
};
let fails = 0;
const ok = (c, m) => { console.log((c ? '  PASS ' : '  FAIL ') + m); if (!c) fails++; };
for (const [name, args] of Object.entries(profiles)) {
  console.log('\n== ' + name);
  const b = await puppeteer.launch({ headless: 'new', args });
  const p = await b.newPage(); await p.setViewport({ width: 1366, height: 800 });
  const errs = [], reqs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  p.on('request', r => reqs.push(r.url()));
  await p.goto(BASE, { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 2500));
  const state = await p.evaluate(() => ({ mode: document.querySelector('.viewer-stage')?.dataset.mode, canvas: !!document.querySelector('canvas.stage-canvas'),
    note: document.querySelector('.mode .sr')?.textContent, cards: document.querySelectorAll('.card').length,
    buy: [...document.querySelectorAll('.card .btn')].map(a => a.textContent + '>' + a.getAttribute('href')) }));
  console.log('  mode=' + state.mode + ' canvas=' + state.canvas + ' | ' + state.note);
  ok(state.cards === 5, '5 book cards'); ok(state.buy.every(x => x.startsWith('Buy Now>/books/')), 'every card has Buy Now -> /books/:slug');
  if (name.startsWith('hardware-OFF')) ok(state.mode === 'lite' && !state.canvas, 'Lite fallback active, no WebGL canvas');
  if (name.startsWith('GPU')) console.log('  (info) 3D mounted: ' + state.canvas);
  // frame timing in the current mode
  const fps = await p.evaluate(() => new Promise(res => { let n = 0, t0 = performance.now(); const f = () => { n++; performance.now() - t0 < 1000 ? requestAnimationFrame(f) : res(n); }; requestAnimationFrame(f); }));
  console.log('  rAF fps on home: ' + fps);
  // manual Lite toggle -> no canvas
  await p.click('.seg button:nth-child(2)'); await new Promise(r => setTimeout(r, 500));
  ok(!(await p.$('canvas.stage-canvas')), 'Lite toggle removes canvas');
  await p.click('.seg button:nth-child(1)'); await new Promise(r => setTimeout(r, 2500));
  for (let i = 0; i < 5; i++) {
    await p.goto(`${BASE}/books/${SLUGS[i]}`, { waitUntil: 'networkidle0' }); await new Promise(r => setTimeout(r, 300));
    const d = await p.evaluate(() => ({ h1: document.querySelector('h1')?.textContent, desc: document.querySelector('.desc')?.textContent.length,
      amz: document.querySelector('.btn-amz')?.getAttribute('href'), amzTxt: document.querySelector('.btn-amz strong')?.textContent,
      pothi: document.querySelector('.btn-pothi')?.textContent, pothiDisabled: document.querySelector('.btn-pothi')?.getAttribute('aria-disabled') }));
    ok(d.amz === 'https://www.amazon.com/dp/' + ASINS[i] && d.amzTxt === 'Amazon (International)' && d.desc > 300 && /Pothi/.test(d.pothi) && d.pothiDisabled === 'true', `/books/${SLUGS[i]}: "${d.h1}" amazon ok, summary ok, Pothi visible (disabled placeholder)`);
  }
  // mobile overflow
  await p.setViewport({ width: 390, height: 800 });
  for (const u of ['/', '/books/' + SLUGS[2]]) { await p.goto(BASE + u, { waitUntil: 'networkidle0' });
    const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(ov <= 1, `no horizontal overflow @390px ${u}`); }
  await p.screenshot({ path: `qa/${name.replace(/\W+/g, '_')}_mobile.png` });
  ok(errs.length === 0, 'no console/page errors' + (errs.length ? ': ' + errs.slice(0, 3).join(' | ') : ''));
  if (name.startsWith('hardware-OFF')) ok(!reqs.some(u => /three-.*\.js|Book3D/.test(u)) , 'three.js chunk never downloaded while Lite');
  await p.setViewport({ width: 1366, height: 800 }); await p.goto(BASE, { waitUntil: 'networkidle0' }); await new Promise(r => setTimeout(r, 2500));
  await p.screenshot({ path: `qa/${name.replace(/\W+/g, '_')}_home.png` });
  await b.close();
}
console.log('\nFAILS:', fails); process.exit(fails ? 1 : 0);
