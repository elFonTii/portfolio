import './track';

// Copy email
document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((b) => {
  const label = b.querySelector('span')!, idle = label.textContent!;
  b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy!); } catch { return; }
    label.textContent = b.dataset.done!; b.classList.add('done');
    setTimeout(() => { label.textContent = idle; b.classList.remove('done'); }, 1800);
  });
});

// Local time in Uruguay, next to the visitor's own
const clock = document.querySelector<HTMLElement>('[data-clock]');
if (clock) {
  const d = clock.dataset, lang = document.documentElement.lang;
  const tick = () => {
    const now = new Date();
    const t = now.toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'America/Montevideo' });
    const diff = -3 + now.getTimezoneOffset() / 60;
    const h = `${Math.abs(diff).toLocaleString(lang)} h`;
    clock.textContent = `${d.time!.replace('{t}', t)}, ${diff === 0 ? d.same : (diff > 0 ? d.ahead! : d.behind!).replace('{h}', h)}.`;
  };
  tick(); setInterval(tick, 20_000);
}

// Dock: the pill slides to the section in view
const dock = document.querySelector<HTMLElement>('.dock ul');
if (dock) {
  const links = [...dock.querySelectorAll<HTMLAnchorElement>('a[data-spy]')];
  const targets = links.map((a) => document.getElementById(a.dataset.spy!));
  const pill = dock.querySelector<HTMLElement>('.pill')!;
  let current = -2;
  const spy = () => {
    let on = -1;
    targets.forEach((t, i) => { if (t && t.getBoundingClientRect().top < innerHeight * 0.5) on = i; });
    if (on === current) return;
    current = on;
    links.forEach((a, i) => (i === on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    if (on < 0) { pill.style.opacity = '0'; return; }
    const a = links[on];
    if (pill.style.opacity !== '1') { pill.style.transition = 'none'; requestAnimationFrame(() => (pill.style.transition = '')); }
    pill.style.opacity = '1'; pill.style.width = `${a.offsetWidth}px`; pill.style.transform = `translateX(${a.offsetLeft}px)`;
  };
  addEventListener('scroll', spy, { passive: true });
  addEventListener('resize', () => { current = -2; spy(); });
  document.fonts?.ready.then(() => { current = -2; spy(); });
  spy();
}
