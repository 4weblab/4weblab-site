// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';
import { blogArticles } from './src/config/blog.ts';
import { getForcedRedirectPaths } from './scripts/forced-redirect-paths.mjs';

const november23UpdatedPages = new Set([
  '/contatti/',
  '/privacy/',
  '/realizzazioni/',
  '/realizzazioni/realizzazione-sito-web-edilizia-rb-snc-veneto/',
  '/realizzazioni/realizzazione-sito-web-personal-trainer-elisa-piovan/',
]);
const pageDates = new Map([
  ['/', '2026-12-09'],
  ['/realizzazione-siti-web/', '2026-12-09'],
  ['/blog/', '2026-12-02'],
  ['/cookie/', '2026-10-02'],
  ...[
    '/faq-realizzazione-siti-web/',
    '/perizia-sito-web/',
    '/pubblicita-su-chatgpt/',
    '/pubblicita-su-google/',
    '/realizzazione-landing-page/',
    '/software-su-misura/',
    '/servizi-digitali/abano-terme/',
    '/servizi-digitali/albignasego/',
    '/servizi-digitali/cittadella/',
    '/servizi-digitali/legnaro/',
    '/servizi-digitali/padova/',
    '/servizi-digitali/piove-di-sacco/',
    '/servizi-digitali/ponte-san-nicolo/',
    '/servizi-digitali/vigonza/',
  ].map(path => /** @type {const} */ ([path, '2026-12-03'])),
]);
const excludedPages = new Set(['/promo-elitrainer/', '/black-friday-2026-completa/', '/privacy/', '/cookie/']);
const forcedRedirectPaths = getForcedRedirectPaths(readFileSync(new URL('./public/_redirects', import.meta.url), 'utf8'));
const articleDates = new Map(blogArticles.map(({ slug, modified }) => [`/blog/${slug}/`, modified]));

// https://astro.build/config
export default defineConfig({
  site: 'https://4weblab.it',
  trailingSlash: 'always',
  redirects: {
    '/sito-web-aziendale': { status: 301, destination: '/realizzazione-siti-web/' },
    '/sito-web-per-negozio': { status: 301, destination: '/realizzazione-siti-web/' },
    '/sito-web-per-professionisti': { status: 301, destination: '/realizzazione-siti-web/' },
    '/siti-web-aziendali': { status: 301, destination: '/realizzazione-siti-web/' },
    '/siti-web-per-negozi': { status: 301, destination: '/realizzazione-siti-web/' },
    '/siti-web-per-professionisti': { status: 301, destination: '/realizzazione-siti-web/' },
    '/zone-servite': { status: 301, destination: '/' },
    '/zoneservite': { status: 301, destination: '/' },
    '/realizzazione-siti-web-abano-terme': { status: 301, destination: '/servizi-digitali/abano-terme/' },
    '/realizzazione-siti-web-albignasego': { status: 301, destination: '/servizi-digitali/albignasego/' },
    '/realizzazione-siti-web-cittadella': { status: 301, destination: '/servizi-digitali/cittadella/' },
    '/realizzazione-siti-web-legnaro': { status: 301, destination: '/servizi-digitali/legnaro/' },
    '/realizzazione-siti-web-padova': { status: 301, destination: '/servizi-digitali/padova/' },
    '/realizzazione-siti-web-piove-di-sacco': { status: 301, destination: '/servizi-digitali/piove-di-sacco/' },
    '/realizzazione-siti-web-ponte-san-nicolo': { status: 301, destination: '/servizi-digitali/ponte-san-nicolo/' },
    '/realizzazione-siti-web-vigonza': { status: 301, destination: '/servizi-digitali/vigonza/' },
  },
  integrations: [sitemap({
    filter(page) {
      const pathname = new URL(page).pathname;
      return !excludedPages.has(pathname) && !forcedRedirectPaths.has(pathname);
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
