import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { load } from 'cheerio';
import handle from '../netlify/functions/agent-search.mjs';
import artifact from '../search/generated/index.mjs';

const preview = process.argv[2] ? new URL(process.argv[2]).origin : '';
const canonicalOrigin = 'https://4weblab.it';
const cases = [
  {
    path: '/',
    query: 'Quali servizi offre 4 Web Lab e lavorate anche da remoto?',
    expected: 'Per i siti web lavoriamo anche da remoto in tutta Italia.',
  },
  {
    path: '/software-su-misura/',
    query: 'Software su misura per gestire le commesse tra ufficio e reparto come Clarity',
    expected: 'Clarity, un esempio di gestione delle commesse tra ufficio e reparto',
  },
  {
    path: '/servizi-digitali/padova/',
    query: 'Gestione campagne Google Ads a Padova e misurazione delle richieste',
    expected: 'Partiamo dal servizio che vuoi promuovere e dalla zona in cui puoi offrirlo.',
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

test('Corpus, documentation and HTTP boundaries', async () => {
  const stored = Object.values(artifact.serialized.storedFields);
  assert.deepEqual(new Set(stored.map(({ kind }) => kind)), new Set(['home', 'service', 'local']));
  assert.ok(stored.every(({ url }) => !/\/(?:blog\/|faq(?:[-/]))/.test(new URL(url).pathname)));

  for (const path of ['/blog/', '/faq-realizzazione-siti-web/']) {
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

  const accents = await request(searchUrl('Google Ads a Ponte San Nicolò'));
  assert.match(await accents.text(), /\]\(https:\/\/4weblab\.it\/servizi-digitali\/ponte-san-nicolo\//);

  const post = await request(searchUrl('Google Ads'), { method: 'POST' });
  assert.equal(post.status, 405);
  assert.match(post.headers.get('allow'), /\bGET\b/);
});

test('QUERY handler accepts bounded plain-text and JSON UTF-8 bodies', async () => {
  const url = canonicalOrigin + '/.well-known/search';
  const query = 'Gestione campagne Google Ads a Padova';
  for (const [type, body] of [
    ['text/plain', query],
    ['application/json', JSON.stringify({ q: query })],
  ]) {
    const response = await handle(new Request(url, { method: 'QUERY', headers: { 'Content-Type': type }, body }));
    assert.equal(response.status, 200);
    assert.match(await response.text(), /\]\(https:\/\/4weblab\.it\/servizi-digitali\/padova\//);
  }

  for (const [status, type, body] of [
    [415, 'text/html', 'Google Ads'],
    [400, 'application/json', '{'],
    [413, 'text/plain', 'x'.repeat(2049)],
  ]) {
    const response = await handle(new Request(url, { method: 'QUERY', headers: { 'Content-Type': type }, body }));
    assert.equal(response.status, status);
  }
});
