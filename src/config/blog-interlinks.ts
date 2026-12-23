export type ArticleInterlink = { before: string; anchor: string; href: string; after: string };

export const articleInterlinks: Record<string, ArticleInterlink[]> = {
  'aruba-supersite-conviene-davvero-limiti-e-cosa-sapere': [],
  'creare-sito-web-da-soli-conviene': [{ before: 'Se sei un libero professionista e vuoi evitare di partire da un template generico, guarda come impostiamo un ', anchor: 'sito web per professionisti', href: '/creazione-siti-web/', after: '.' }, { before: 'Se invece il progetto deve sostenere una PMI, più servizi o un percorso commerciale strutturato, approfondisci il ', anchor: 'sito web aziendale', href: '/creazione-siti-web/', after: '.' }],
  'siti-web-piattaforme-preventivi-online-conviene': [{ before: 'Per chiarire proprietà, hosting, revisioni e passaggio di consegne, consulta le ', anchor: 'FAQ sui servizi di 4 Web Lab', href: '/faq/', after: '.' }, { before: 'Prima di confrontare le offerte, guarda ', anchor: 'due siti web che abbiamo realizzato', href: '/creazione-siti-web/#progetti-online', after: '.' }],
  'quanto-costa-un-sito-web-nel-2026': [{ before: 'Se hai già deciso di rifarlo, scopri che cosa ci serve per valutare il ', anchor: 'rifacimento del tuo sito web', href: '/creazione-siti-web/#rifacimento-sito-web', after: '.' }],
  'sito-web-o-social-cosa-conviene-davvero-nel-2026': [{ before: 'Per un negozio o un’attività locale, il sito può diventare la base stabile a cui far arrivare i contenuti social: vedi la soluzione per ', anchor: 'siti web per negozi e attività locali', href: '/creazione-siti-web/', after: '.' }, { before: 'Se vuoi intercettare anche persone che stanno già cercando un servizio, approfondisci come lavoriamo con la ', anchor: 'pubblicità su Google', href: '/pubblicita-su-google/', after: '.' }],
  'sito-web-obsoleto-5-segnali-che-ti-stanno-facendo-perdere-clienti-nel-2026': [{ before: 'Se la diagnosi mostra che struttura e tecnologia non sono più sostenibili, approfondisci come impostiamo un ', anchor: 'sito web aziendale', href: '/creazione-siti-web/', after: '.' }],
  'siti-web-creati-con-intelligenza-artificiale': [{ before: 'Se vuoi usare l’IA dentro un progetto guidato da obiettivi, contenuti verificati e controllo umano, guarda come impostiamo un ', anchor: 'sito web aziendale', href: '/creazione-siti-web/', after: '.' }],
  'siti-web-fatti-con-ia-limiti-tecnici-seo': [
    { before: 'Se ti serve un sito vetrina e preferisci delegare lo sviluppo e la pubblicazione, consulta i ', anchor: 'pacchetti per un sito web con IA', href: '/sito-web-economico/', after: ' per confrontare prezzi, tempi e servizi inclusi.' },
    { before: 'Se invece il progetto deve sostenere visibilità, reputazione e richieste commerciali, approfondisci come impostiamo un ', anchor: 'sito web aziendale', href: '/creazione-siti-web/', after: '.' },
  ],
  'gdpr-siti-web-2026-obblighi-cookie-e-privacy': [{ before: 'Se stai progettando un nuovo sito, la pagina dedicata ai ', anchor: 'siti web aziendali', href: '/creazione-siti-web/', after: ' mostra come impostiamo struttura, form e tracciamenti fin dall’inizio.' }],
  'perche-il-tuo-sito-non-si-trova-su-google': [{ before: 'Solo dopo, se la destinazione è solida e vuoi intercettare domanda già attiva, valuta la ', anchor: 'pubblicità su Google', href: '/pubblicita-su-google/', after: '.' }],
};

export const updatedArticleSlugs = new Set(Object.keys(articleInterlinks));
export const getArticleModified = (slug: string, fallback: string) => updatedArticleSlugs.has(slug) && fallback < '2026-10-05' ? '2026-10-05' : fallback;
