import { managedHostingAnnualPrice, packages } from '../sito-web-economico/offer';
import { serviceCopy } from '../../config/commercial';

const contentsByPages: Record<number, number> = { 1: 100, 3: 250, 5: 400 };

// Only this small price list is passed to the browser.
export const prices = {
  economy: {
    name: 'Sito economico',
    annual: managedHostingAnnualPrice,
    brand: { name: 'Logo ufficiale', price: 49.90, question: 'Ti serve un logo?', description: 'Creiamo il logo ufficiale della tua attività.' },
    plans: packages.map(({ pages, label, price, text }) => ({ pages, label, price, text, materials: contentsByPages[pages] / 2 })),
    included: ['SEO e GEO di base', 'Versione per smartphone e tablet', 'Una revisione e verifica tecnica'],
  },
  custom: {
    name: 'Sito su misura',
    annual: serviceCopy.aziende.hosting.annualEur,
    brand: { name: 'Identità di brand', price: 299.90, question: 'Ti serve un’identità di brand?', description: 'Progettiamo il logo aziendale e una palette di colori su misura.' },
    plans: [
      { pages: 1, label: '1 pagina', price: 399, materials: contentsByPages[1], text: 'Una pagina con sezioni progettate intorno alla tua attività, dai servizi alla richiesta di contatto.' },
      { pages: 3, label: '3 pagine', price: 990, materials: contentsByPages[3], text: 'Puoi dedicare una pagina ai servizi e una ai lavori realizzati, oltre alla pagina iniziale.' },
      { pages: 5, label: '5 pagine', price: 1790, materials: contentsByPages[5], text: 'Puoi presentare due servizi in pagine distinte, con una pagina iniziale, una per l’azienda e una per i contatti.' },
      { pages: 6, label: 'Più di 5', price: null, materials: null, text: 'Per più di cinque pagine definiamo insieme la struttura, i contenuti e il prezzo. Puoi già scegliere come gestire l’hosting.' },
    ],
    included: ['Impostazione SEO tecnica', 'Design personalizzato e versione mobile', 'Proposta grafica e anteprima navigabile'],
  },
};

export type Prices = typeof prices;
