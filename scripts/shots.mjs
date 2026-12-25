// node scripts/shots.mjs <outDir> <page> <WxH> <spots...>
// Screenshots of the running preview; a spot is a selector, or ".ch1@0.6" for
// 0.6 screens past a section's top.
import { chromium } from 'playwright-core';
const [out, page, size, ...spots] = process.argv.slice(2);
const [width, height] = size.split('x').map(Number);
const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await browser.newPage({ viewport: { width, height }, hasTouch: width < 600, isMobile: width < 600 });
p.on('pageerror', (e) => console.log('ERROR', e.message));
p.on('console', (m) => ['error', 'warning'].includes(m.type()) && !/GPU stall/.test(m.text()) && console.log(m.type(), m.text()));
await p.goto(`${process.env.BASE ?? 'http://localhost:4321'}${page}`);
await p.evaluate(() => document.fonts.ready);
const overflow = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
if (overflow > 0) console.log('OVERFLOW', overflow, page, size);
let i = 0;
for (const s of spots) {
  const [sel, off = '0'] = s.split('@');
  await p.evaluate(([sel, off]) => {
    const y = document.querySelector(sel).getBoundingClientRect().top + scrollY + off * innerHeight;
    scrollTo({ top: y, behavior: 'instant' });
  }, [sel, Number(off)]);
  await p.waitForTimeout(150);
  await p.evaluate(() => { const s = window.__scene; if (s) { s.run(false); s.still(); } });
  await p.waitForTimeout(500);
  await p.evaluate(() => { const s = window.__scene; if (s) { s.run(false); s.still(); } });
  await p.screenshot({ path: `${out}/${page.replace(/\W+/g, '_')}_${size}_${i++}.jpg`, type: 'jpeg', quality: 85 });
}
await browser.close();
