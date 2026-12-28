import artifact from '../../search/generated/index.mjs';
import { loadSearch } from '../../search/retrieval.mjs';
import { documentationPath, maxQueryLength, searchPath } from '../../search/protocol.mjs';

export const config = {
  path: ['/.well-known/search', '/.well-known/search-help'],
  rateLimit: {
    windowLimit: 60,
    windowSize: 60,
    aggregateBy: ['ip', 'domain'],
  },
};

const markdown = 'text/markdown; charset=utf-8';
const headers = {
  'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, nofollow',
  'X-Content-Type-Options': 'nosniff',
};

function reply(body, { status = 200, type = 'text/plain; charset=utf-8', extraHeaders = {} } = {}) {
  return new Response(body, {
    status,
    headers: { ...headers, 'Content-Type': type, ...extraHeaders },
  });
}

function problem(status, message, extraHeaders) {
  return reply(message + '\n', { status, extraHeaders });
}

function markdownText(value) {
  return value.replace(/[\\*_~<>\x60[\]#|]/g, '\\$&')
    .replace(/^(\s*)((?:-|\+)\s|\d+\.\s)/gm, '$1\\$2');
}

function documentation() {
  return [
    '# 4 Web Lab Agent Search',
    '',
    'Search covers the homepage, studio history, founder, services, website cost estimator, portfolio and service-area pages. It returns excerpts and links to the source pages. Portfolio projects are fictional demos.',
    '',
    '- GET ' + searchPath + '?q={query}',
    '',
    'Send a search phrase or question of up to ' + maxQueryLength + ' characters.',
    'Successful responses are Markdown. A search with no relevant match returns 200 with a message and no sources.',
    '',
    '- 400: Missing or invalid query.',
    '- 405: Method unavailable.',
    '- 429: Request rate exceeded.',
    '',
  ].join('\n');
}

let search;

export default async function handle(request) {
  const url = new URL(request.url);
  if (url.pathname === documentationPath) {
    return request.method === 'GET'
      ? reply(documentation(), { type: markdown })
      : problem(405, 'Use GET.', { Allow: 'GET' });
  }

  if (request.method !== 'GET') return problem(405, 'Use GET.', { Allow: 'GET' });
  const values = url.searchParams.getAll('q');
  if (values.length > 1) return problem(400, 'Send exactly one q parameter.');
  let query = values[0];

  if (typeof query !== 'string' || query.length > maxQueryLength * 2 || /[\p{Cc}\p{Cs}\uFFFD]/u.test(query)) {
    return problem(400, 'Send a valid query of up to ' + maxQueryLength + ' characters.');
  }
  query = query.trim();
  if (!query || Array.from(query).length > maxQueryLength) {
    return problem(400, 'Send a non-empty query of up to ' + maxQueryLength + ' characters.');
  }

  search ??= loadSearch(artifact.serialized, artifact.locations);
  const hits = search(query);
  if (!hits.length) return reply('# Risultati\n\nNessun risultato pertinente.\n', { type: markdown });

  const results = hits.map(({ url: canonical, title, fragment, heading, content, score }) => {
    const source = fragment ? canonical + '#' + encodeURIComponent(fragment) : canonical;
    return [
      '## [' + markdownText(title) + '](' + source + ')',
      '**Rilevanza relativa** ' + score.toFixed(2),
      heading && '**Sezione** ' + markdownText(heading),
      markdownText(content),
    ].filter(Boolean).join('\n\n');
  });
  return reply(['# Risultati', ...results].join('\n\n') + '\n', { type: markdown });
}
