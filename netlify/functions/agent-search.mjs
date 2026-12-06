import artifact from '../../search/generated/index.mjs';
import { loadSearch } from '../../search/retrieval.mjs';
import { documentationPath, maxQueryLength, searchPath } from '../../search/protocol.mjs';

const maxBodyBytes = 2048;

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

async function parseBody(request) {
  const type = request.headers.get('Content-Type')?.split(';', 1)[0].trim().toLowerCase();
  if (type !== 'text/plain' && type !== 'application/json') {
    return { error: problem(415, 'Use text/plain or application/json.') };
  }

  if (Number(request.headers.get('Content-Length')) > maxBodyBytes) {
    return { error: problem(413, 'The request body is too large.') };
  }

  if (!request.body) return { query: '' };
  const decoder = new TextDecoder('utf-8', { fatal: true });
  const reader = request.body.getReader();
  let length = 0;
  let text = '';

  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      length += value.byteLength;

      if (length > maxBodyBytes) {
        await reader.cancel();
        return { error: problem(413, 'The request body is too large.') };
      }

      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
    return { query: type === 'application/json' ? JSON.parse(text)?.q : text };
  } catch {
    return { error: problem(400, 'Send valid UTF-8 text or JSON with a string q field.') };
  } finally {
    reader.releaseLock();
  }
}

function documentation() {
  return [
    '# 4 Web Lab Agent Search',
    '',
    'Search covers the homepage, service pages, and service-area pages. It returns excerpts and links to the source pages.',
    '',
    '- GET ' + searchPath + '?q={query}',
    '- QUERY ' + searchPath + ' with a UTF-8 text/plain body or application/json with a string q field.',
    '',
    'Send a search phrase or question of up to ' + maxQueryLength + ' characters. A QUERY body can contain up to ' + maxBodyBytes + ' bytes.',
    'Successful responses are Markdown. A search with no relevant match returns 200 with a message and no sources.',
    '',
    '- 400: Missing or invalid query.',
    '- 405: Method unavailable.',
    '- 413: Request body too large.',
    '- 415: Unsupported QUERY body type.',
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

  let query;
  if (request.method === 'GET') {
    const values = url.searchParams.getAll('q');
    if (values.length > 1) return problem(400, 'Send exactly one q parameter.');
    query = values[0];
  } else if (request.method === 'QUERY') {
    const parsed = await parseBody(request);
    if (parsed.error) return parsed.error;
    query = parsed.query;
  } else {
    return problem(405, 'Use GET or QUERY.', { Allow: 'GET, QUERY' });
  }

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
