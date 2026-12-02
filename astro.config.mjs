// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';
import { blogArticles } from './src/config/blog.ts';
import { getForcedRedirectPaths } from './scripts/forced-redirect-paths.mjs';

const november23UpdatedPages = new Set([
  '/contatti/',
  '/faq-realizzazione-siti-web/',
  '/perizia-sito-web/',
  '/privacy/',
  '/pubblicita-su-chatgpt/',
  '/pubblicita-su-google/',
  '/realizzazione-landing-page/',
  '/realizzazione-siti-web-abano-terme/',
  '/realizzazione-siti-web-albignasego/',
  '/realizzazione-siti-web-cittadella/',
  '/realizzazione-siti-web-legnaro/',
  '/realizzazione-siti-web-padova/',
  '/realizzazione-siti-web-piove-di-sacco/',
  '/realizzazione-siti-web-ponte-san-nicolo/',
  '/realizzazione-siti-web-vigonza/',
  '/realizzazioni/',
  '/realizzazioni/realizzazione-sito-web-edilizia-rb-snc-veneto/',
  '/realizzazioni/realizzazione-sito-web-personal-trainer-elisa-piovan/',
  '/sito-web-per-negozio/',
  '/sito-web-per-professionisti/',
  '/zone-servite/',
]);
const pageDates = new Map([
  ['/blog/', '2026-12-02'],
  ['/', '2026-11-26'],
  ['/software-su-misura/', '2026-12-02'],
  ['/sito-web-aziendale/', '2026-11-26'],
]);
const excludedPages = new Set(['/promo-elitrainer/', '/black-friday-2026-completa/']);
const forcedRedirectPaths = getForcedRedirectPaths(readFileSync(new URL('./public/_redirects', import.meta.url), 'utf8'));
const articleDates = new Map(blogArticles.map(({ slug, modified }) => [`/blog/${slug}/`, modified]));

// https://astro.build/config
export default defineConfig({
  site: 'https://4weblab.it',
  trailingSlash: 'always',
  integrations: [sitemap({
    filter(page) {
      const pathname = new URL(page).pathname;
      return !excludedPages.has(pathname) && !forcedRedirectPaths.has(pathname);
    },
    lastmod: new Date('2026-10-12T00:00:00.000Z'),
    serialize(item) {
      const pathname = new URL(item.url).pathname;
      const date = articleDates.get(pathname) ?? pageDates.get(pathname)
        ?? (november23UpdatedPages.has(pathname) ? '2026-11-23' : undefined);
      if (date) item.lastmod = `${date}T00:00:00.000Z`;
      return item;
    },
  })],
});
