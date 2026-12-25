// Reports conversions to whichever analytics is installed (Vercel Analytics,
// Plausible or a GTM dataLayer). With none of them present it does nothing.
const w = window as any;
document.addEventListener('click', (e) => {
  const el = (e.target as Element).closest<HTMLElement>('[data-track]');
  if (!el) return;
  const name = el.dataset.track!;
  const props = { from: el.dataset.from ?? location.pathname, lang: document.documentElement.lang };
  w.va?.('event', { name, data: props });
  w.plausible?.(name, { props });
  w.dataLayer?.push({ event: name, ...props });
});
export {};
