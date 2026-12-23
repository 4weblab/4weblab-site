/**
 * Perimetro e vocabolario revisionati rispetto al testo delle pagine.
 * Le landing territoriali sono ricavate dall'HTML generato sotto local.path.
 */
export const pages = [
  {
    path: '/',
    kind: 'home',
    aliases: ['4 Web Lab', '4WebLab', 'studio web indipendente', 'servizi di 4 Web Lab', 'offerta di 4 Web Lab'],
    exclude: ['.home-news', '.test-trust', '.laboratory-devices', '.hero-logos'],
    cards: '.home-start-list a > .home-start-copy',
    extraBlocks: '.board-top strong, .test-perizia-notes > span, .local-strip a',
  },
  {
    path: '/creazione-siti-web/',
    kind: 'service',
    aliases: ['creazione siti web', 'realizzazione siti web', 'sviluppo siti web', 'siti web aziendali', 'sito web per aziende', 'sito web per PMI', 'siti web per negozi', 'sito web per negozi', 'sito per attività locale', 'sito per negozio fisico', 'siti web per professionisti', 'sito web per professionisti', 'sito per libero professionista', 'sito per studio professionale'],
  },
  {
    path: '/sito-web-economico/',
    kind: 'service',
    aliases: ['sito web economico', 'sito economico', 'sito con IA', 'sito web con IA', 'sito low cost', 'sito vetrina economico'],
    exclude: ['#altri-servizi'],
  },
  {
    path: '/realizzazioni-portfolio/',
    kind: 'portfolio',
    aliases: ['portfolio', 'progetti', 'esempi di siti', 'demo applicazioni', 'applicazioni dimostrative'],
  },
  {
    path: '/realizzazione-landing-page/',
    kind: 'service',
    aliases: ['realizzazione landing page', 'pagina di atterraggio', 'landing page per campagne'],
  },
  {
    path: '/pubblicita-su-google/',
    kind: 'service',
    aliases: ['pubblicità su Google', 'Google Ads', 'gestione campagne Google Ads'],
  },
  {
    path: '/software-su-misura/',
    kind: 'service',
    aliases: ['software su misura', 'gestionale su misura', 'web app su misura', 'applicazioni web su misura'],
  },
];

export const local = {
  path: '/creazione-siti-web-',
  kind: 'local',
  exclude: ['.studio-demo'],
};

export const excludedSelectors = [
  'nav', 'footer', 'form', 'script', 'style', 'svg', 'noscript', 'template', 'button',
  '[hidden]', '[aria-hidden=true]', '[role=navigation]', '.breadcrumb-strip',
  '.sr-only', '.actions', '.eyebrow', '.form-status',
];
