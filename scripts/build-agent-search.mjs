import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { load } from 'cheerio';
import { pages, local, excludedSelectors } from '../search/manifest.mjs';
import { buildSearchIndex, normalize, tokenize } from '../search/retrieval.mjs';
import { getForcedRedirectPaths } from './forced-redirect-paths.mjs';

const outputDir = 'dist';
const artifactDir = 'search/generated';
const maxPassageLength = 1000;
const sentences = new Intl.Segmenter('it', { granularity: 'sentence' });

function cleanText(text) {
  return text.replace(/\s+/g, ' ').trim();
}

function splitText(text) {
  if (text.length <= maxPassageLength) return [text];

  return Array.from(sentences.segment(text), ({ segment }) => segment.trim())
    .flatMap((sentence) => {
      if (sentence.length <= maxPassageLength) return [sentence];

      const sections = [];
      let rest = sentence;
      while (rest.length > maxPassageLength) {
        const space = rest.lastIndexOf(' ', maxPassageLength);
        const end = space > 0 ? space : maxPassageLength;
        sections.push(rest.slice(0, end));
        rest = rest.slice(end).trimStart();
      }
      if (rest) sections.push(rest);
      return sections;
    });
}

function collectPassages($, main, page) {
  const passages = [];
  const headings = [];
  let blocks = [];
  let length = 0;
  let sectionAnchor = '';

  function flush() {
    if (!blocks.length) return;
    passages.push({
      heading: headings.map(({ text }) => text).join(' › '),
      fragment: headings.at(-1)?.fragment || sectionAnchor,
      topic: page.kind === 'local' ? sectionAnchor : '',
      content: blocks.join('\n\n'),
    });
    blocks = [];
    length = 0;
  }

  function add(text) {
    for (const part of splitText(text)) {
      if (length + part.length + 2 > maxPassageLength) flush();
      blocks.push(part);
      length += part.length + 2;
    }
  }

  function visit(element) {
    const node = $(element);
    const tag = element.name;
    const id = node.attr('id');
    if (node.is('.section-context, .hero-location')) return;

    if (page.cards && node.is(page.cards)) {
      flush();
      const label = cleanText(node.children('strong').text());
      const text = cleanText(node.children('em').text());
      if (label && text) {
        headings.push({ text: label, fragment: sectionAnchor });
        add(text);
        flush();
        headings.pop();
      }
      return;
    }
    if (/^h[1-6]$/.test(tag)) {
      const text = cleanText(node.text());
      if (!text) return;
      flush();
      const depth = Number(tag[1]);
      while (headings.length && headings.at(-1).depth >= depth) headings.pop();
      headings.push({
        depth,
        text: [cleanText(node.prev('.section-context, .hero-location').text()), text].filter(Boolean).join(' › '),
        fragment: id || node.closest('[id]').attr('id') || '',
      });
      return;
    }

    if (node.is('p, dt, dd, figcaption, pre') || (page.extraBlocks && node.is(page.extraBlocks)) ||
      (tag === 'li' && !node.find('h2, h3, h4, h5, h6, p, ul, ol').length)) {
      const text = cleanText(node.text());
      if (text) add(text);
      return;
    }

    if (tag === 'details') {
      const label = cleanText(node.children('summary').first().text());
      if (label) {
        flush();
        const previous = headings.at(-1);
        headings.push({ text: label, fragment: id || previous?.fragment || sectionAnchor });
        node.children().not('summary').each((_, child) => visit(child));
        flush();
        headings.pop();
        return;
      }
    }

    if (tag === 'tr') {
      const cells = node.children('th, td').map((_, cell) => cleanText($(cell).text())).get();
      if (cells.length) add(cells.join(' | '));
      return;
    }

    if (tag === 'section' || tag === 'article') {
      flush();
      const previousHeadings = [...headings];
      const previousAnchor = sectionAnchor;
      sectionAnchor = id || sectionAnchor;
      node.children().each((_, child) => visit(child));
      flush();
      headings.splice(0, headings.length, ...previousHeadings);
      sectionAnchor = previousAnchor;
      return;
    }

    if (tag === 'li') {
      const ownText = cleanText(node.contents().filter((_, child) =>
        child.type === 'text' || ['a', 'em', 'span', 'strong', 'code'].includes(child.name)).text());
      if (ownText) add(ownText);
    }
    node.children().each((_, child) => visit(child));
  }

  main.children().each((_, child) => visit(child));
  flush();
  return passages;
}

const sitemap = load(await readFile(join(outputDir, 'sitemap.xml'), 'utf8'), { xml: true });
const canonicalUrls = new Set(sitemap('loc').map((_, element) => cleanText(sitemap(element).text())).get());
const localDir = join(outputDir, local.path.slice(1));
const localPages = [];
for (const entry of await readdir(localDir, { withFileTypes: true })) {
  if (!entry.isDirectory() || !/^[a-z0-9-]+$/.test(entry.name)) continue;

  const html = await readFile(join(localDir, entry.name, 'index.html'), 'utf8').catch((error) => {
    if (error.code === 'ENOENT') return null;
    throw error;
  });
  if (html !== null) {
    localPages.push({
      ...local,
      path: local.path + entry.name + '/',
      location: entry.name.replaceAll('-', ' '),
      html,
    });
  }
}
const redirects = getForcedRedirectPaths(await readFile(join(outputDir, '_redirects'), 'utf8'));
const observedPaths = new Set();
const documents = [];
const indexedLocations = [];
for (const page of [...pages, ...localPages]) {
  if (observedPaths.has(page.path) || !/^\/(?:[a-z0-9-]+\/)*$/.test(page.path) ||
    page.path.startsWith('/blog/') || /^\/faq(?:[-/]|$)/.test(page.path)) {
    throw new Error('Agent search: unexpected path or duplicate: ' + page.path);
  }
  observedPaths.add(page.path);
  const html = page.html ?? await readFile(join(outputDir, page.path.slice(1), 'index.html'), 'utf8');
  const $ = load(html);
  const canonical = $('head link[rel="canonical"]');
  const url = canonical.attr('href');
  const noindex = $('head meta[name]').toArray().some((element) => {
    const name = $(element).attr('name')?.toLowerCase();
    return ['robots', 'googlebot', 'bingbot'].includes(name) &&
      /(?:^|[\s,])(?:noindex|none)(?:$|[\s,])/i.test($(element).attr('content') ?? '');
  });

  if (noindex || redirects.has(page.path) || redirects.has(page.path.replace(/\/$/, '')) ||
    $('head meta[http-equiv]').toArray().some((element) => $(element).attr('http-equiv')?.toLowerCase() === 'refresh')) {
    console.log('Agent search: excluded by indexing policy: ' + page.path);
    continue;
  }

  if (canonical.length !== 1 || !url || !canonicalUrls.has(url) || new URL(url).pathname !== page.path) {
    throw new Error('Agent search: invalid canonical URL for ' + page.path);
  }

  const main = $('main');
  if (main.length !== 1) throw new Error('Agent search: expected one main element in ' + page.path);
  main.find([...excludedSelectors, ...(page.exclude ?? [])].join(',')).remove();
  main.find('br').replaceWith(' ');
  const title = cleanText($('head title').text());
  const description = cleanText($('head meta[name="description"]').attr('content') ?? '');
  const passages = collectPassages($, main, page);
  if (!title || !passages.length) throw new Error('Agent search: missing title or passages in ' + page.path);

  const observedContent = new Set();
  for (const [position, passage] of passages.entries()) {
    const signature = normalize(passage.content).replace(/\s+/g, ' ');
    if (observedContent.has(signature)) continue;
    observedContent.add(signature);
    const fragment = passage.fragment && passage.fragment !== main.attr('id') &&
      $('[id]').toArray().filter((element) => $(element).attr('id') === passage.fragment).length === 1
      ? passage.fragment
      : '';
    documents.push({
      id: documents.length,
      url,
      title,
      fragment,
      kind: page.kind,
      position,
      location: page.location ?? '',
      aliases: [...(page.aliases ?? []), page.location ?? ''].filter(Boolean).join(' | '),
      description: position === 0 ? description : '',
      heading: passage.heading,
      topic: passage.topic,
      content: passage.content,
    });
  }
  if (page.location) indexedLocations.push(tokenize(page.location));
}

const indexedUrls = new Set(documents.map(({ url }) => url));
if (!documents.some(({ kind }) => kind === 'home') || !indexedLocations.length ||
  !documents.some(({ kind }) => kind === 'service')) {
  throw new Error('Agent search: at least one content family is missing.');
}

const index = JSON.stringify({ serialized: buildSearchIndex(documents), locations: indexedLocations });
await mkdir(artifactDir, { recursive: true });
await writeFile(join(artifactDir, 'index.mjs'), 'export default ' + index + ';\n');
console.log('Agent search: ' + indexedUrls.size + ' pages, ' + documents.length +
  ' excerpts, ' + Buffer.byteLength(index) + ' bytes.');
