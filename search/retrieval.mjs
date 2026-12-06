import MiniSearch from 'minisearch';

const stopwords = new Set((
  'a ad al alla alle agli ai allo anche che chi ci con cosa come da dal dalla dalle dai de del della ' +
  'delle dei di dov dove e ed gli ha hai hanno ho i il in io la le lo loro mi ne nel nella nelle ' +
  'nei non o oppure per piu puoi puo quali quale quando quanto se si sia sono su sul sulla tra un una uno vi ' +
  'vostro vostra tuo tua nostri nostri noi voi vorrei cerco offre offrite fornisce fornite lavorate'
).split(' '));

export function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
}

export function tokenize(text) {
  return normalize(text).match(/[\p{L}\p{N}]+/gu) ?? [];
}

const equivalents = {
  creazione: 'realizzazione',
  gestionali: 'gestionale',
  siti: 'sito',
};

function processTerm(term) {
  return !stopwords.has(term) && term.length > 1 ? (Object.hasOwn(equivalents, term) ? equivalents[term] : term) : null;
}

const indexOptions = {
  fields: ['title', 'heading', 'content', 'aliases', 'description'],
  storeFields: ['url', 'fragment', 'title', 'heading', 'content', 'kind', 'location', 'position', 'topic', 'aliases'],
  tokenize,
  processTerm,
};

export function buildSearchIndex(documents) {
  const index = new MiniSearch(indexOptions);
  index.addAll(documents);
  return index;
}

function includesPhrase(terms, phrase) {
  return phrase.length > 0 && terms.some((_, i) => phrase.every((term, j) => terms[i + j] === term));
}

function localTopic(tokens) {
  const subject = tokens.join(' ');
  // These services are covered in the dedicated sections of each area page.
  if (/\b(?:perizia|chatgpt|openai|landing)\b/u.test(subject)) return '';
  if (/\b(?:google ads|annunci google|pubblicita (?:su )?google)\b/u.test(subject)) return 'google-ads';
  if (/\b(?:software|gestional[ei]|(?:web app|applicazion[ei] web) su misura)\b/u.test(subject)) {
    return 'software-gestionale';
  }
  if (/\bsit[oi] (?:web|internet)\b/u.test(subject)) return 'siti-web';
  return '';
}

export function loadSearch(serialized, locations) {
  const index = MiniSearch.loadJS(serialized, indexOptions);
  return (query) => {
    const tokens = tokenize(query);
    const mentionedLocations = locations.filter((location) => includesPhrase(tokens, location));
    const locationTokens = new Set(mentionedLocations.flat());
    const brandIntent = includesPhrase(tokens, ['4', 'web', 'lab']) || tokens.includes('4weblab');
    const withoutBrand = normalize(query)
      .replace(/(?<![\p{L}\p{N}])4[\s-]*web[\s-]*lab(?![\p{L}\p{N}])/gu, ' ');
    const requestedTopic = localTopic(tokenize(withoutBrand));
    const allTerms = [...new Set(tokenize(withoutBrand).map(processTerm).filter(Boolean))];
    const topicTerms = allTerms.filter((term) => !locationTokens.has(term));
    const searchTerms = topicTerms.length ? topicTerms : allTerms;
    if (!searchTerms.length && !brandIntent) return [];

    const brandOnly = searchTerms.length === 0;
    if (brandOnly) searchTerms.push('4weblab');

    const matches = index.search(searchTerms.join(' '), {
      boost: { heading: 3, title: 2, content: 1.5, aliases: 1.25, description: 1 },
      fuzzy: (term) => term.length >= 5 ? 0.18 : false,
    });
    const minimumMatches = Math.max(1, Math.ceil(searchTerms.length / 2));
    const ranked = matches.flatMap((hit) => {
      if (hit.queryTerms.length < minimumMatches || (brandOnly && hit.kind !== 'home')) return [];

      const localMatch = mentionedLocations.some((location) => includesPhrase(tokenize(hit.location ?? ''), location));
      if (mentionedLocations.length && hit.kind === 'local' && !localMatch) return [];
      if (mentionedLocations.length && !topicTerms.length && !localMatch) return [];

      const coverage = hit.queryTerms.length / searchTerms.length;
      const title = new Set(tokenize(hit.title).map(processTerm));
      const passage = new Set(tokenize(hit.heading + ' ' + hit.content).map(processTerm));
      const passageMatches = searchTerms.filter((term) => passage.has(term)).length;
      const passageCoverage = passageMatches / searchTerms.length;
      const titleMatches = searchTerms.filter((term) => title.has(term)).length / searchTerms.length;
      let rank = hit.score * coverage * (1 + passageCoverage * 0.85 + titleMatches * 0.12);

      const knownLocalTopic = localMatch && requestedTopic && hit.topic === requestedTopic;
      if (knownLocalTopic && passageMatches >= Math.min(2, searchTerms.length)) rank *= 5;
      if (hit.kind === 'service' && hit.aliases.split(' | ').some((alias) =>
        tokenize(alias).length > 1 && includesPhrase(tokens, tokenize(alias)))) {
        rank *= 1.3;
      }
      if (!mentionedLocations.length && hit.kind === 'local') rank *= 0.65;
      if (brandIntent && hit.kind === 'home') {
        const asksOverview = topicTerms.includes('servizi') || topicTerms.includes('offerta');
        rank *= asksOverview ? 3.2 : 1.15;
        if (brandOnly && hit.position === 0) rank *= 3;
      }
      if (!topicTerms.length && localMatch && hit.position === 0) rank *= 1.5;

      return [{ ...hit, rank }];
    }).sort((a, b) => b.rank - a.rank || a.position - b.position);

    const counts = new Map();
    const seenPassages = new Set();
    const results = [];
    for (const hit of ranked) {
      if (hit.rank < ranked[0].rank * 0.20 || results.length === 8) break;

      const key = normalize(hit.content).replace(/\s+/g, ' ');
      const count = counts.get(hit.url) ?? 0;
      if (count === 2 || seenPassages.has(key)) continue;

      counts.set(hit.url, count + 1);
      seenPassages.add(key);
      results.push({ ...hit, score: hit.rank / ranked[0].rank });
    }
    return results;
  };
}
