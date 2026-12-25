import { createScene, type Scene } from './scene';

const canvas = document.querySelector<HTMLCanvasElement>('#sky')!;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const chapters = [...document.querySelectorAll<HTMLElement>('[data-chapter]')];
const covers = [...document.querySelectorAll<HTMLElement>('[data-cover]')];
const figure = document.querySelector<HTMLElement>('[data-coverage]');
let scene: Scene | null = null;
try { scene = createScene(canvas, reduced); } catch (e) { console.warn('WebGL scene unavailable', e); }

const clamp = (v: number) => Math.min(1, Math.max(0, v));

function measure() {
  const vh = innerHeight;
  // A chapter starts to form when its section enters and is whole a little later.
  let f = 0;
  for (let i = 1; i < chapters.length; i++) f += clamp((vh * 1.0 - chapters[i].getBoundingClientRect().top) / (vh * 0.85));
  const box = chapters[2].getBoundingClientRect();
  const cov = 0.2 + 0.65 * clamp((vh * 0.1 - box.top) / Math.max(1, box.height - vh * 1.25));
  if (figure) figure.textContent = `${Math.round(cov * 100)}%`;
  const night = f > 2.5 && f < 3.5;
  document.body.classList.toggle('night', night);
  // No need to draw what a solid section is hiding.
  const hidden = document.hidden || covers.some((c) => { const r = c.getBoundingClientRect(); return r.top <= 0 && r.bottom >= vh; });
  if (scene) {
    scene.progress = f; scene.coverage = cov; scene.run(!hidden);
    if (reduced && !hidden) scene.still();
  }
}

if (scene) document.documentElement.classList.add('gl');
measure();
let queued = false;
const queue = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; measure(); }); } };
addEventListener('scroll', queue, { passive: true });
addEventListener('resize', queue);
document.addEventListener('visibilitychange', measure);
document.addEventListener('click', (e) => {
  if (!(e.target as Element).closest('a,button,[data-cover]')) scene?.pulse(e.clientX, e.clientY);
});
// Used by scripts/shots.mjs, where waiting for springs would be slow.
(window as any).__scene = scene;
