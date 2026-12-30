// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';
import { blogArticles } from './src/config/blog.ts';
import { getForcedRedirectPaths } from './scripts/forced-redirect-paths.mjs';

const november23UpdatedPages = new Set([
  '/contatti/',
  '/privacy/',
  '/realizzazioni/realizzazione-sito-web-edilizia-rb-snc-veneto/',
  '/realizzazioni/realizzazione-sito-web-personal-trainer-elisa-piovan/',
]);
const pageDates = new Map([
  ['/', '2026-12-23'],
  ['/chi-siamo/', '2026-12-23'],
  ['/preventivo-sito-web/', '2026-12-30'],
  ...[
    '/sito-web-economico/',
    '/creazione-siti-web/',
    '/creazione-siti-web-padova/',
    '/creazione-siti-web-abano-terme/',
    '/creazione-siti-web-albignasego/',
    '/creazione-siti-web-cittadella/',
    '/creazione-siti-web-legnaro/',
    '/creazione-siti-web-piove-di-sacco/',
    '/creazione-siti-web-ponte-san-nicolo/',
    '/creazione-siti-web-vigonza/',
    '/creazione-siti-web-vicenza/',
    '/creazione-siti-web-verona/',
    '/creazione-siti-web-udine/',
    '/creazione-siti-web-milano/',
    '/creazione-siti-web-modena/',
    '/creazione-siti-web-bologna/',
    '/creazione-siti-web-firenze/',
    '/creazione-siti-web-brescia/',
    '/creazione-siti-web-perugia/',
  ].map(path => /** @type {const} */ ([path, '2026-12-29'])),
  ['/realizzazioni-portfolio/', '2026-12-23'],
  ['/blog/', '2026-12-02'],
  ['/cookie/', '2026-10-02'],
  ...[
    '/faq/',
    '/pubblicita-su-google/',
    '/realizzazione-landing-page/',
    '/software-su-misura/',
  ].map(path => /** @type {const} */ ([path, '2026-12-03'])),
]);
const excludedPages = new Set(['/portfolio/garda-robotics/','/promo-elitrainer/', '/black-friday-2026-completa/', '/privacy/', '/cookie/']);
const forcedRedirectPaths = getForcedRedirectPaths(readFileSync(new URL('./public/_redirects', import.meta.url), 'utf8'));
const articleDates = new Map(blogArticles.map(({ slug, modified }) => [`/blog/${slug}/`, modified]));

// https://astro.build/config
export default defineConfig({
  site: 'https://4weblab.it',
  trailingSlash: 'always',
  redirects: {
    '/realizzazioni': { status: 301, destination: '/realizzazioni-portfolio/' },
    '/faq-realizzazione-siti-web': { status: 301, destination: '/faq/' },
    '/realizzazione-siti-web': { status: 301, destination: '/creazione-siti-web/' },
    '/perizia-sito-web': { status: 301, destination: '/creazione-siti-web/' },
    '/posizionamento-google-e-ai': { status: 301, destination: '/creazione-siti-web/' },
    '/pubblicita-su-chatgpt': { status: 301, destination: '/pubblicita-su-google/' },
    '/pubblicita-chatgpt-ads': { status: 301, destination: '/pubblicita-su-google/' },
    '/chatgpt-ads': { status: 301, destination: '/pubblicita-su-google/' },
    '/sito-web-aziendale': { status: 301, destination: '/creazione-siti-web/' },
    '/sito-web-per-negozio': { status: 301, destination: '/creazione-siti-web/' },
    '/sito-web-per-professionisti': { status: 301, destination: '/creazione-siti-web/' },
    '/siti-web-aziendali': { status: 301, destination: '/creazione-siti-web/' },
    '/siti-web-per-negozi': { status: 301, destination: '/creazione-siti-web/' },
    '/siti-web-per-professionisti': { status: 301, destination: '/creazione-siti-web/' },
    '/zone-servite': { status: 301, destination: '/' },
    '/zoneservite': { status: 301, destination: '/' },
    '/realizzazione-siti-web-abano-terme': { status: 301, destination: '/creazione-siti-web-abano-terme/' },
    '/servizi-digitali/abano-terme': { status: 301, destination: '/creazione-siti-web-abano-terme/' },
    '/realizzazione-siti-web-albignasego': { status: 301, destination: '/creazione-siti-web-albignasego/' },
    '/servizi-digitali/albignasego': { status: 301, destination: '/creazione-siti-web-albignasego/' },
    '/realizzazione-siti-web-cittadella': { status: 301, destination: '/creazione-siti-web-cittadella/' },
    '/servizi-digitali/cittadella': { status: 301, destination: '/creazione-siti-web-cittadella/' },
    '/realizzazione-siti-web-legnaro': { status: 301, destination: '/creazione-siti-web-legnaro/' },
    '/servizi-digitali/legnaro': { status: 301, destination: '/creazione-siti-web-legnaro/' },
    '/realizzazione-siti-web-padova': { status: 301, destination: '/creazione-siti-web-padova/' },
    '/servizi-digitali/padova': { status: 301, destination: '/creazione-siti-web-padova/' },
    '/realizzazione-siti-web-piove-di-sacco': { status: 301, destination: '/creazione-siti-web-piove-di-sacco/' },
    '/servizi-digitali/piove-di-sacco': { status: 301, destination: '/creazione-siti-web-piove-di-sacco/' },
    '/realizzazione-siti-web-ponte-san-nicolo': { status: 301, destination: '/creazione-siti-web-ponte-san-nicolo/' },
    '/servizi-digitali/ponte-san-nicolo': { status: 301, destination: '/creazione-siti-web-ponte-san-nicolo/' },
    '/realizzazione-siti-web-vigonza': { status: 301, destination: '/creazione-siti-web-vigonza/' },
    '/servizi-digitali/vigonza': { status: 301, destination: '/creazione-siti-web-vigonza/' },
  },
  integrations: [sitemap({
    filter(page) {
      const pathname = new URL(page).pathname;
      return !pathname.startsWith('/portfolio/aida-interiors/') &&
        !pathname.startsWith('/portfolio/fuori-di-luppolo/') &&
        !pathname.startsWith('/portfolio/nerva-precision/') &&
        !pathname.startsWith('/portfolio/ritmo/') &&
        !pathname.startsWith('/portfolio/quadro/') &&
        !excludedPages.has(pathname) && !forcedRedirectPaths.has(pathname);
    },
    serialize(item) {
      const pathname = new URL(item.url).pathname;
      const date = articleDates.get(pathname) ?? pageDates.get(pathname)
        ?? (november23UpdatedPages.has(pathname) ? '2026-11-23' : undefined);
      if (date) item.lastmod = `${date}T00:00:00.000Z`;
      return item;
    },
  })],
});
