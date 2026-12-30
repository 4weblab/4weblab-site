import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { load } from 'cheerio';
import handle from '../netlify/functions/agent-search.mjs';
import artifact from '../search/generated/index.mjs';

const previewUrl = process.env.AGENT_SEARCH_PREVIEW_URL;
const preview = previewUrl ? new URL(previewUrl).origin : '';
const canonicalOrigin = 'https://4weblab.it';
const cases = [
  {
    path: '/',
    query: 'Quali servizi offre 4 Web Lab alle aziende e PMI di Padova e provincia?',
    expected: 'Realizziamo siti per aziende e PMI, studi professionali e negozi.',
  },
  {
    path: '/chi-siamo/',
    query: 'Chi ha fondato 4 Web Lab?',
    expected: 'Ho fondato 4 Web Lab a Legnaro, in provincia di Padova.',
  },
  {
    path: '/preventivo-sito-web/',
    query: 'preventivo sito web online',
    expected: 'Calcola il preventivo del tuo sito web online',
  },
  {
    path: '/software-su-misura/',
    query: 'Software su misura per gestire le commesse tra ufficio e reparto come Clarity',
    expected: 'Clarity, un gestionale per collegare ufficio e produzione',
  },
  {
    path: '/creazione-siti-web-padova/',
    query: 'Creazione siti web a Padova per aziende e professionisti',
    expected: 'Creazione siti web a Padova per aziende e professionisti',
  },
];

async function getHtml(path) {
  if (!preview) return readFile('dist' + path + 'index.html', 'utf8');
  const response = await fetch(new URL(path, preview));
  assert.equal(response.status, 200);
  return response.text();
}

function request(url, options) {
  return preview ? fetch(url, options) : handle(new Request(url, options));
}

function searchUrl(query) {
  const url = new URL('/.well-known/search', preview || canonicalOrigin);
  url.searchParams.set('q', query);
  return url;
}

for (const { path, query, expected } of cases) {
  test('Discovery, ranking and source for ' + path, async () => {
    const $ = load(await getHtml(path));
    const discovery = $('head meta[name="agent:endpoint"]').attr('content');
    const doc = $('head meta[name="agent:documentation"]').attr('content');
    assert.equal(discovery, (preview || canonicalOrigin) + '/.well-known/search?q={query}');
    assert.equal(doc, (preview || canonicalOrigin) + '/.well-known/search-help');
    assert.equal($('head meta[name="agent:method"]').attr('content'), 'GET');
    assert.ok($('head meta[name="agent:instructions"]').attr('content'));

    const response = await request(discovery.replace('{query}', encodeURIComponent(query)));
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /^text\/markdown\b/);
    assert.match(response.headers.get('x-robots-tag'), /\bnoindex\b/);
    const text = await response.text();
    const [firstResult] = text.split(/^## /m).slice(1);
    assert.ok(firstResult, text);
    const firstUrl = firstResult.match(/\]\(([^)]+)\)/)?.[1];
    const source = new URL(firstUrl);
    assert.equal(source.origin + source.pathname, canonicalOrigin + path);
    if (source.hash) {
      const fragment = decodeURIComponent(source.hash.slice(1));
      assert.ok($('[id]').toArray().some((element) => $(element).attr('id') === fragment), firstUrl);
    }
    assert.ok(firstResult.includes(expected), firstResult);
    assert.ok($('main').text().replace(/\s+/g, ' ').includes(expected), expected);
    assert.doesNotMatch(text, /\]\(https:\/\/4weblab\.it\/(?:blog\/|faq(?:[-/]))/);
  });
}

test('Studio questions point to the relevant About section', async () => {
  const $ = load(await getHtml('/chi-siamo/'));
  for (const [query, fragment, excerpt] of [
    ['Chi è Carlo Fullin?', 'carlo', 'Ho fondato 4 Web Lab'],
    ['Storia di 4 Web Lab', 'storia', 'Visual Basic'],
    ['Quando è nata 4 Web Lab?', 'nome', 'All’inizio del 2026 ho aperto 4 Web Lab.'],
    ['Cosa significa il nome 4 Web Lab?', 'nome', 'Siamo noi quattro.'],
    ['Come lavora 4 Web Lab?', 'con-chi-lavoro', 'coinvolgo professionisti esterni'],
    ['Chi è Bob?', 'con-chi-lavoro', 'un’intelligenza artificiale'],
  ]) {
    const response = await request(searchUrl(query));
    const first = (await response.text()).split(/^## /m)[1] ?? '';
    assert.ok(first.includes(canonicalOrigin + '/chi-siamo/#' + fragment + ')'), query);
    assert.ok(first.includes(excerpt) && $('#' + fragment).text().includes(excerpt), query);
  }
});

test('Corpus, documentation and HTTP boundaries', async () => {
  const stored = Object.values(artifact.serialized.storedFields);
  assert.deepEqual(new Set(stored.map(({ kind }) => kind)), new Set(['home', 'service', 'portfolio', 'local', 'about']));
  assert.ok(stored.every(({ url }) => !/\/(?:blog\/|faq(?:[-/]))/.test(new URL(url).pathname)));

  for (const path of ['/blog/', '/faq/']) {
    const $ = load(await getHtml(path));
    assert.equal($('head meta[name^="agent:"]').length, 0);
  }

  const docs = await request(new URL('/.well-known/search-help', preview || canonicalOrigin));
  assert.equal(docs.status, 200);
  assert.match(await docs.text(), /GET \/.well-known\/search\?q=\{query\}/);

  const repeated = searchUrl('Google Ads');
  repeated.searchParams.append('q', 'siti web');
  for (const url of [searchUrl(''), searchUrl('x'.repeat(241)), repeated]) {
    const response = await request(url);
    assert.equal(response.status, 400);
    assert.equal(response.headers.get('cache-control'), 'no-store');
  }

  const noMatch = await request(searchUrl('4 Web Lab fornisce toelettatura cani?'));
  assert.equal(noMatch.status, 200);
  assert.match(await noMatch.text(), /Nessun risultato pertinente/);

  const typo = await request(searchUrl('gestinale su misura'));
  assert.match(await typo.text(), /\]\(https:\/\/4weblab\.it\/software-su-misura\//);

  const accents = await request(searchUrl('Creazione siti web a Ponte San Nicolò'));
  assert.match(await accents.text(), /\]\(https:\/\/4weblab\.it\/creazione-siti-web-ponte-san-nicolo\//);

  const post = await request(searchUrl('Google Ads'), { method: 'POST' });
  assert.equal(post.status, 405);
  assert.match(post.headers.get('allow'), /\bGET\b/);
});

test('The shared website service ranks first for each customer type', async () => {
  for (const query of ['siti web aziendali', 'sito web per negozi', 'sito web per professionisti']) {
    const response = await request(searchUrl(query));
    assert.equal(response.status, 200);
    const firstResult = (await response.text()).split(/^## /m)[1] ?? '';
    assert.match(firstResult, /\]\(https:\/\/4weblab\.it\/creazione-siti-web\/(?:#[^)]+)?\)/, query);
  }
});

test('Service searches return the matching offer and exclude unrelated cities and demo sites', async () => {
  for (const [query, expected] of [
    ['sito web economico', '/sito-web-economico/'],
    ['siti web economici a Padova', '/sito-web-economico/'],
    ['portfolio', '/realizzazioni-portfolio/'],
    ['applicazioni dimostrative', '/realizzazioni-portfolio/'],
    ['Ritmo', '/realizzazioni-portfolio/'],
    ['hosting sito web su misura', '/creazione-siti-web/'],
    ['hosting sito web economico', '/sito-web-economico/'],
    ['hosting landing page', '/realizzazione-landing-page/'],
    ['tempi di consegna landing page', '/realizzazione-landing-page/'],
    ['software gestionali su misura', '/software-su-misura/'],
    ['Google Ads', '/pubblicita-su-google/'],
  ]) {
    const text = await (await request(searchUrl(query))).text();
    const first = text.split(/^## /m)[1];
    assert.ok(first?.includes('](' + canonicalOrigin + expected), query + '\n' + first);
    if (query.startsWith('hosting')) assert.match(first, /€/, query);
    if (query.startsWith('tempi')) assert.match(first, /giorni/, query);
    if (!query.includes('Padova')) assert.doesNotMatch(text, /\/creazione-siti-web-[a-z-]+\//);
    assert.doesNotMatch(text, /\/portfolio\//);
  }
});

test('Quotes with optional services point to the full price table, not a base package', async () => {
  const file = preview ? await (await fetch(preview + '/llms.txt')).text() : await readFile('dist/llms.txt', 'utf8');
  assert.ok(file.includes('](' + canonicalOrigin + '/preventivo-sito-web/)'));
  const $ = load(await getHtml('/preventivo-sito-web/'));
  const schema = $('script[type="application/ld+json"]').toArray().map(node => $(node).text()).join(' ');
  for (const [query, price] of [
    ['preventivo sito web economico 3 pagine con logo', '49,90 €'],
    ['costo sito web economico 3 pagine testi e immagini', '125 € per 3 pagine'],
    ['quanto costa un sito web su misura 3 pagine', '990 €'],
    ['identità di brand', '299,90 €'],
  ]) {
    const first = (await (await request(searchUrl(query))).text()).split(/^## /m)[1] ?? '';
    assert.ok(first.includes(canonicalOrigin + '/preventivo-sito-web/#prezzi'), query + '\n' + first);
    for (const source of [file, schema, $('#prezzi').text(), first]) {
      assert.ok(source.replace(/\s+/g, ' ').includes(price), query + ' — ' + price);
    }
  }
});

test('llms.txt links and commercial details match the published HTML and search excerpts', async () => {
  const file = preview ? await (await fetch(preview + '/llms.txt')).text() : await readFile('dist/llms.txt', 'utf8');
  assert.match(file, /^# 4 Web Lab/);
  assert.ok(file.includes('[Chi siamo](' + canonicalOrigin + '/chi-siamo/)'));
  assert.doesNotMatch(file, /{{|undefined|NaN|rb-snc\.it|elitrainer\.it/);
  for (const [, href] of file.matchAll(/\]\(([^)]+)\)/g)) {
    const { origin, pathname, hash } = new URL(href);
    assert.equal(origin, canonicalOrigin);
    if (pathname === '/.well-known/search-help') continue;
    if (pathname.endsWith('.txt') || pathname.endsWith('.xml')) {
      if (!preview) await readFile('dist' + pathname);
      continue;
    }
    const $ = load(await getHtml(pathname));
    assert.equal($('link[rel=canonical]').attr('href'), origin + pathname);
    if (hash) assert.equal($(hash).length, 1, href);
  }
  const clean = text => text.replace(/\s+/g, ' ').trim();
  const eco = load(await getHtml('/sito-web-economico/'));
  const faq = load(await getHtml('/faq/'));
  const faqText = clean(faq('main').text());
  const packages = eco('.page-choice').toArray();
  assert.ok(packages.length);
  for (const option of packages) {
    const label = eco(option).find('.plan-size').text();
    const price = clean(eco(option).find('.choice-price').text());
    const days = eco(option).find('.plan-time').text().replace('Consegna in ', '');
    const query = 'quanto costa un sito web economico da ' + label;
    const first = (await (await request(searchUrl(query))).text()).split(/^## /m)[1];
    assert.ok(clean(first).includes(label + ' · ' + price + ' · Consegna in ' + days), first);
    const item = price.replace(',00', '') + ' per ' + label;
    assert.ok(clean(file).includes(item) && faqText.includes(item), item);
    assert.ok(clean(file).includes(days + ' per ' + label), days);
  }
  for (const [path, selector] of [['/creazione-siti-web/', '.hosting-rate strong'], ['/sito-web-economico/', '.eco-annual strong']]) {
    const $ = load(await getHtml(path));
    const rate = clean($(selector).first().text());
    assert.match(rate, /\d+,\d\d €/);
    assert.ok(clean(file).includes(rate) && faqText.includes(rate), rate);
  }
});
