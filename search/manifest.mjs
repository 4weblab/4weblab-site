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
    cards: '.home-start-list a > span',
    extraBlocks: '.board-top strong, .test-perizia-notes > span, .local-strip a',
  },
  {
    path: '/sito-web-aziendale/',
    kind: 'service',
    aliases: ['siti web aziendali', 'sito web per aziende', 'sito web per PMI'],
  },
  {
    path: '/sito-web-per-negozio/',
    kind: 'service',
    aliases: ['siti web per negozi', 'sito per attività locale', 'sito per negozio fisico'],
  },
  {
    path: '/sito-web-per-professionisti/',
    kind: 'service',
    aliases: ['siti web per professionisti', 'sito per libero professionista', 'sito per studio professionale', 'studio professionale'],
  },
  {
    path: '/perizia-sito-web/',
    kind: 'service',
    aliases: ['perizia tecnica sito web', 'verifica tecnica del sito', 'audit tecnico sito web', 'analisi tecnica del sito'],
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
    path: '/pubblicita-su-chatgpt/',
    kind: 'service',
    aliases: ['pubblicità su ChatGPT', 'annunci su ChatGPT', 'OpenAI Ads Manager'],
  },
  {
    path: '/software-su-misura/',
    kind: 'service',
    aliases: ['software su misura', 'gestionale su misura', 'web app su misura', 'applicazioni web su misura'],
  },
];

export const local = {
  path: '/servizi-digitali/',
  kind: 'local',
  exclude: ['#servizi', '.digital-services-all'],
};

export const excludedSelectors = [
  'nav', 'footer', 'form', 'script', 'style', 'svg', 'noscript', 'template', 'button',
  '[hidden]', '[aria-hidden=true]', '[role=navigation]', '.breadcrumb-strip',
  '.sr-only', '.actions', '.eyebrow', '.form-status',
];
