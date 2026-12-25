// Regenerates the social preview images in public/og from the running preview.
import { chromium } from 'playwright-core';
import { readdirSync } from 'node:fs';
const slugs = readdirSync('dist/en/work').map((f) => f.replace('.html', ''));
const guide = { en: 'axis2-to-spring-boot-migration', es: 'migracion-axis2-a-spring-boot' };
const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const lang of ['en', 'es'])
  for (const [name, path] of [['home', ''], ['guide', `/${guide[lang]}`], ...slugs.map((s) => [s, `/work/${s}`])]) {
    await p.goto(`http://localhost:4321/${lang}${path}`);
    await p.addStyleTag({ content: `.dock,.lang,.note,.hero .actions,.case-head a{display:none!important}.hero{padding-block:0!important}.hero .lead{font-size:24px;font-weight:540}.hero>div{transform:translateY(24px)}
      .inner main{padding:0}.case-head{border-radius:0;height:630px;padding:64px}.case-head *,.case-head{animation:none!important}.inner .top{display:none}` });
    await p.evaluate(async () => { await document.fonts.ready; const s = window.__scene; if (s) { s.run(false); s.still(); } });
    await p.waitForTimeout(250);
    await p.screenshot({ path: `public/og/${name}-${lang}.jpg`, type: 'jpeg', quality: 86 });
  }
await browser.close();
