// Prints scripts/resume.html to public/docs/resume.pdf.
import { chromium } from 'playwright-core';
const browser = await chromium.launch({ channel: 'chrome' });
const p = await browser.newPage();
await p.goto(new URL('./resume.html', import.meta.url).href);
await p.evaluate(() => document.fonts.ready);
await p.pdf({ path: 'public/docs/resume.pdf', preferCSSPageSize: true, printBackground: true });
await browser.close();
