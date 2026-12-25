import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// /en/foo and /es/foo are translations of each other, except the migration
// guide, whose slug is written in each language's own search terms.
const GUIDE = { en: 'axis2-to-spring-boot-migration', es: 'migracion-axis2-a-spring-boot' };
const SITE = 'https://www.ffontana.dev';

export default defineConfig({
  site: SITE,
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'auto' },
  integrations: [
    sitemap({
      filter: (page) => page.replace(/\/$/, '') !== SITE,
      serialize(item) {
        const path = new URL(item.url).pathname.replace(/\/$/, '').replace(/\.html$/, '');
        const alt = (lang) => {
          const rest = path.slice(3);
          const guide = Object.values(GUIDE).some((slug) => rest === `/${slug}`);
          return `${SITE}/${lang}${guide ? `/${GUIDE[lang]}` : rest}`;
        };
        item.url = SITE + path;
        item.links = [
          { lang: 'en', url: alt('en') },
          { lang: 'es', url: alt('es') },
          { lang: 'x-default', url: alt('en') },
        ];
        return item;
      },
    }),
  ],
});
