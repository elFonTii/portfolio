import { content, EMAIL, LINKS, SITE, type Lang } from './content';

export const person = (lang: Lang) => ({
  '@type': 'Person',
  '@id': `${SITE}/#felipe`,
  name: 'Felipe Fontana',
  url: SITE,
  email: `mailto:${EMAIL}`,
  jobTitle: lang === 'en' ? 'Backend Software Engineer' : 'Ingeniero de software backend',
  description: content[lang].home.description,
  address: { '@type': 'PostalAddress', addressLocality: 'Young', addressCountry: 'UY' },
  worksFor: { '@type': 'Organization', name: 'Magenta Innova' },
  knowsAbout: ['Java', 'Spring Boot', 'Apache Axis2', 'Legacy modernization', 'API testing', 'React Native', 'C++', 'OpenGL'],
  sameAs: [LINKS.linkedin, LINKS.github, 'https://github.com/elFonTii'],
});

export const crumbs = (lang: Lang, name: string, path: string) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Felipe Fontana', item: `${SITE}/${lang}` },
    { '@type': 'ListItem', position: 2, name, item: SITE + path },
  ],
});
