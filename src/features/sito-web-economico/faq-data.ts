import { packagePrices } from '../../config/commercial';
import { deliveryTimes, managedHostingPrice, packages } from './offer';

const [singlePage] = packages;

export const conditions = {
  prices: `La realizzazione costa ${packagePrices}. Paghi una sola volta, IVA esclusa. Se vuoi affidare a noi hosting e dominio, il servizio annuale è facoltativo e si paga a parte.`,
  hosting: `Hosting e dominio gestiti costano ${managedHostingPrice} + IVA all’anno per tutti e tre i pacchetti. Il dominio resta intestato a te e l’assistenza per i problemi tecnici legati al funzionamento del sito è inclusa. Puoi anche gestire hosting e dominio in autonomia con il tuo fornitore, senza il nostro servizio di gestione tecnica.`,
  delivery: `I tempi di consegna sono ${deliveryTimes}. Per partire ci servono informazioni sulla tua attività. Puoi fornire testi e immagini oppure affidarci la preparazione con un supplemento. Tutti i pacchetti includono una revisione prima del lancio.`,
};

export const groups = [
  {
    title: 'Prezzi, rinnovi e tempi',
    items: [
      {
        question: 'Quanto costa un sito web semplice?',
        answer: conditions.prices,
      },
      {
        question: 'Quanto costa mantenere un sito web all’anno?',
        answer: conditions.hosting,
      },
      {
        question: 'Quanto tempo ci vuole per fare un sito web?',
        answer: conditions.delivery,
      },
      {
        question: 'Quanto costa un sito web per un ristorante?',
        answer: `Se ti serve un sito vetrina con menu, orari e contatti, puoi partire dal pacchetto da 1 pagina a ${singlePage.price} € + IVA. Con 3 o 5 pagine puoi dedicare più spazio al menu, alla storia del locale o agli eventi.`,
      },
      {
        question: 'Quanto costa un sito ecommerce?',
        answer: 'Dipende dal catalogo, dai pagamenti e dalle integrazioni. I prezzi di questa pagina riguardano siti vetrina. Se vuoi vendere online, possiamo valutare un progetto dedicato.',
      },
    ],
  },
  {
    title: 'Creazione e contenuti',
    items: [
      {
        question: 'Come posso fare un sito web con IA partendo da zero?',
        answer: 'Ci racconti cosa fai e ci mandi i materiali che hai. Usiamo l’intelligenza artificiale per velocizzare bozze e sviluppo, poi curiamo i contenuti, testiamo le pagine e ci occupiamo di pubblicarle.',
      },
      {
        question: 'Si può fare un sito web gratis con l’IA?',
        answer: 'Esistono strumenti con un piano gratuito per preparare una prima versione. Prima di scegliere, verifica i limiti del piano, il prezzo del dominio e le condizioni per pubblicare e mantenere il sito online.',
      },
      {
        question: 'Che cos’è un sito web vetrina?',
        answer: 'È un sito che presenta l’attività, i servizi e i recapiti. Può essere una pagina unica o avere pagine separate per attività, servizi e contatti.',
      },
      {
        question: 'Cosa include un sito web per professionisti?',
        answer: 'I tre pacchetti includono pagine ottimizzate per cellulari e tablet, SEO e GEO. Organizziamo i contenuti per spiegare cosa offri, valorizzare il tuo lavoro e rendere facili da trovare i recapiti.',
      },
      {
        question: 'Si può fare un sito web da soli e chiedervi aiuto in seguito?',
        answer: 'Sì. Se hai già una bozza o un sito, mandaci il link. Vediamo quali testi e immagini possiamo riutilizzare e quale pacchetto è più adatto.',
      },
      {
        question: 'Posso fare un sito web con Canva e mandarvi la bozza?',
        answer: 'Sì, puoi condividerla come riferimento. Mandaci anche i file originali del logo, le foto e i testi, così possiamo prepararli per la pubblicazione.',
      },
    ],
  },
];

