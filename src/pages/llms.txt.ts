import type { APIRoute } from 'astro';
import { load } from 'cheerio';
import base from '../data/llms-base.txt?raw';
import { SITE, founder } from '../config/site';
import { getArticle, getArticleSeoTitle } from '../config/blog';
import { adsBudget, companyHostingPrice, landingDelivery, landingHosting, serviceCopy } from '../config/commercial';
import { conditions } from '../features/sito-web-economico/faq-data';
import { offerSummary } from '../features/preventivo/terms';
import { documentationPath } from '../../search/protocol.mjs';

export const prerender = true;

function adsParagraph(id: string, position: 'first' | 'last') {
  const section = serviceCopy.google.sections.find(section => section.id === id);
  if (!section) throw new Error('Sezione Google Ads mancante: ' + id);
  const paragraph = load(section.html)('p')[position]().text().trim();
  if (!paragraph) throw new Error('Testo Google Ads mancante: ' + id);
  return paragraph;
}

export const GET: APIRoute = () => {
  const articles = [
    'quanto-costa-un-sito-web-nel-2026',
    'siti-web-fatti-con-ia-limiti-tecnici-seo',
    'perche-il-tuo-sito-non-si-trova-su-google',
  ].map(slug => {
    const article = getArticle(slug);
    if (!article) throw new Error('Articolo mancante in llms.txt: ' + slug);
    return `- [${getArticleSeoTitle(article)}](${SITE.url}/blog/${slug}/)`;
  });
  const values: Record<string, string> = {
    name: SITE.name, description: SITE.description, origin: SITE.url,
    founder: founder.name, foundingDate: SITE.foundingDate,
    email: SITE.email, phone: SITE.telephone, help: documentationPath,
    companyHosting: companyHostingPrice, ownership: serviceCopy.aziende.ownership,
    plans: conditions.prices + ' ' + conditions.delivery, economyHosting: conditions.hosting,
    economyEstimate: offerSummary('economy'), customEstimate: offerSummary('custom'),
    delivery: landingDelivery, landingHosting, budget: adsBudget,
    setup: adsParagraph('avvio-google-ads', 'first'),
    report: adsParagraph('gestione-google-ads', 'last'),
    articles: articles.join('\n'),
  };
  const text = base.replace(/{{(\w+)}}/g, (_, key) => {
    if (!Object.hasOwn(values, key) || !values[key]) throw new Error('Dato mancante in llms.txt: ' + key);
    return values[key];
  });
  return new Response(text.trim() + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
