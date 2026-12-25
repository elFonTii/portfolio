// Copies dist/ to preview/ with relative links, so the site can be opened from
// any folder instead of a domain root.
import { cpSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, posix, relative } from 'node:path';
rmSync('preview', { recursive: true, force: true });
cpSync('dist', 'preview', { recursive: true });
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
for (const file of walk('preview').filter((f) => /\.(html|css|js)$/.test(f))) {
  const here = dirname(relative('preview', file));
  const rel = (path) => { const r = posix.relative(here, path); return r.startsWith('.') ? r : `./${r}`; };
  let s = readFileSync(file, 'utf8');
  s = s.replaceAll('"/docs/resume.pdf"', '"https://www.ffontana.dev/docs/resume.pdf"');
  if (file.endsWith('.html'))
    s = s.replace(/(href|src)="\/([^"#]*)(#[^"]*)?"/g, (_, a, path, hash = '') => `${a}="${rel(/\.\w+$/.test(path) ? path : `${path}.html`)}${hash}"`);
  s = s.replace(/url\(\/(assets\/[^)]+)\)/g, (_, path) => `url(${rel(path)})`);
  writeFileSync(file, s);
}
// The language choice is the site's own redirect; here, open on Spanish.
writeFileSync('preview/index.html', readFileSync('preview/es.html', 'utf8'));
