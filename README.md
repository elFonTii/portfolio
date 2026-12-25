# ffontana.dev

Portfolio of Felipe Fontana, in English (`/en`) and Spanish (`/es`). Static Astro site; the 3D scene is a small WebGL2 renderer with no dependencies.

```sh
npm install
npm run dev      # http://localhost:4321/en
npm run build    # dist/
npm run check    # types
```

## Where things are

- `src/data/content.ts`: every word on the site, in both languages, plus links.
- `src/scripts/layouts.ts`: where the 4,600 blocks sit in each chapter.
- `src/scripts/scene.ts`: the renderer (instancing, shadow map, springs, sky by hour).
- `src/components/Figure.astro`: one drawing per project.
- `vercel.json`: `/` goes to `/en`; old URLs are redirected here.

To add a project, add an entry with the same `slug` to both languages in `content.ts`, a drawing in `Figure.astro` and a `.c-<slug>` colour in `global.css`. Page, sitemap, hreflang and structured data follow.

## Social images

With `npm run build && npm run preview` running, `node scripts/og.mjs` rewrites `public/og`. Build again afterwards.

## Analytics

Links and buttons carry `data-track`. `src/scripts/track.ts` sends `book_call`, `email`, `copy_email` and `resume` to Vercel Analytics, Plausible or a `dataLayer`, whichever is installed. None is installed yet.

## Before going live

`resume.pdf` is linked at `/docs/resume.pdf` on the live domain and is not in this repository. Copy it to `public/docs/resume.pdf` before pointing the domain here.
