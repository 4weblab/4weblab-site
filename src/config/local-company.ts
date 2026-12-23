import { serviceCopy as copy, companyHostingPrice } from './commercial';

const base = copy.aziende;
const paragraphs = (...lines: string[]) => lines.map(line => '<p>' + line + '</p>').join('');
export function localCompanyData(slug: string, city: string, locality: string) {
  const content = {
    ...base,
    slug: 'creazione-siti-web-' + slug,
    h1: `Creazione siti web ${locality} per aziende e professionisti`,
    heroHtml: paragraphs(
      `Ci occupiamo della progettazione e dello sviluppo di siti web professionali per aziende, PMI, negozi e studi professionali di ${city}.`
    ),
    sections: [
      {
        ...base.sections[0],
        title: `Che sito web serve alla vostra azienda ${locality}?`,
        html: paragraphs(
          'Per alcune attività basta un sito essenziale che presenti l’azienda, i servizi e i contatti. Altre hanno bisogno di pagine dedicate alle singole lavorazioni, informazioni per settori diversi o un catalogo di prodotti da consultare.',
          'Se offrite tre lavorazioni diverse, chi ne cerca una deve poter trovare subito una pagina che spiega cosa fate, per chi lavorate e come chiedervi un preventivo.',
          `Se invece avete un negozio o uno studio professionale ${locality}, potrebbe essere importante mettere in evidenza i servizi disponibili, gli orari, la posizione e le modalità di prenotazione.`,
          'Definiamo la struttura insieme, partendo dalle domande dei vostri clienti e dalle informazioni che servono per scegliere un fornitore.'
        )
      },
      {
        ...base.sections[1],
        title: 'Avete già un sito web? Valutiamo se aggiornarlo o rifarlo',
        html: paragraphs(
          'I servizi pubblicati non sono più quelli che proponete. Da telefono è difficile trovare le informazioni. Oppure, per aggiornare una pagina, dovete rivolgervi ogni volta al precedente fornitore.',
          'Prima di proporre un rifacimento, esaminiamo il sito e valutiamo se un intervento mirato può risolvere il problema.',
          'Quando il sito è stato realizzato da altri, verifichiamo come è costruito e quali accessi sono disponibili prima di confermare la possibilità di modificarlo.',
          'Se serve un sito nuovo, decidiamo quali testi e immagini recuperare, quali pagine conservare e quali indirizzi reindirizzare.'
        )
      },
      {
        ...base.sections[2],
        title: 'Creazione di un sito professionale, dal primo incontro alla pubblicazione',
        html: paragraphs(`Per le aziende e i professionisti di ${city} iniziamo normalmente con una visita presso la loro sede. Conoscere da vicino l’attività ci aiuta a capire quali informazioni presentare sul sito e quali aspetti del vostro lavoro meritano maggiore attenzione.`)
      },
      { ...base.sections[3], title: `Quanto costa realizzare un sito web ${locality}?` }
    ],
    steps: [
      {
        title: 'Il primo confronto',
        html: paragraphs(
          'Parliamo della vostra attività, dei servizi che offrite, dei clienti che volete raggiungere e degli obiettivi del sito.',
          'Se ne avete già uno, raccogliamo anche le difficoltà che incontrate e ciò che vorreste mantenere. Definiamo quali materiali servono e chi seguirà il progetto dalla vostra parte.'
        )
      },
      {
        title: 'La struttura e la proposta grafica',
        html: paragraphs(
          'Organizziamo le pagine e prepariamo un mockup grafico, una proposta che mostra come sarà il sito.',
          'Ve la inviamo via email per raccogliere le vostre osservazioni e concordare gli aggiustamenti. Prima dello sviluppo avete quindi modo di valutarne l’aspetto e l’organizzazione.'
        )
      },
      {
        title: 'I testi e lo sviluppo del sito web',
        html: paragraphs(
          'Non dovete arrivare con un sito già scritto. Possiamo partire da brochure, fotografie, schede tecniche o da una conversazione con chi conosce bene il vostro lavoro.',
          'Preferiamo utilizzare i materiali che ci fornite. Se ne servono di nuovi, possiamo produrli direttamente, anche con l’aiuto dell’IA, oppure coinvolgere un professionista. Lo definiamo nel preventivo.',
          'Prepariamo i testi concordati e ve li sottoponiamo perché possiate verificare che descrivano correttamente l’attività.',
          'Durante lo sviluppo vi mostriamo una prima versione del sito, già navigabile in parte, che perfezioniamo fino alla pubblicazione.'
        )
      },
      {
        title: 'Le verifiche e la pubblicazione',
        html: paragraphs(
          'Prima di andare online controlliamo il sito da smartphone e computer, i collegamenti e il funzionamento dei moduli.',
          'Se sostituiamo un sito esistente, prepariamo i reindirizzamenti per gli indirizzi che cambiano.',
          'Pubblichiamo il sito dopo la vostra conferma. Quando serve, organizziamo una visita finale presso la vostra sede per la consegna e la formazione sugli strumenti concordati.'
        )
      }
    ],
    estimate: [
      {
        title: 'Cosa comprende il preventivo',
        html: paragraphs('Nel preventivo indichiamo le attività concordate per la realizzazione del sito.') +
          `<ul>
            <li>Analisi delle esigenze e progettazione della struttura.</li>
            <li>Progettazione grafica.</li>
            <li>Preparazione dei testi concordati.</li>
            <li>Sviluppo per computer, tablet e smartphone.</li>
            <li>Configurazione delle funzionalità richieste.</li>
            <li>Impostazioni SEO di base.</li>
            <li>Verifiche tecniche e pubblicazione.</li>
          </ul>` + paragraphs('Se volete aggiornare direttamente news, testi o immagini, lo concordiamo prima dello sviluppo. Possiamo così predisporre gli strumenti necessari e una breve formazione per utilizzarli.')
      },
      {
        title: 'Cosa fa variare il preventivo',
        html: paragraphs(
          'Consideriamo il numero di pagine, i materiali già disponibili e quelli da produrre, le eventuali lingue aggiuntive, le funzionalità particolari e il recupero dei contenuti del vecchio sito.',
          'Per un sito multilingua valutiamo in fase di preventivo anche la preparazione e la gestione delle traduzioni.'
        )
      }
    ],
    faqTitle: `Domande frequenti sulla creazione di siti web ${locality}`,
    faqs: [
      {
        question: `Possiamo incontrarci presso la nostra sede ${locality}?`,
        answer: 'Sì. Normalmente iniziamo il progetto con una visita presso la vostra sede per conoscere l’attività, raccogliere le esigenze e definire gli obiettivi del sito. Le successive proposte e revisioni possono essere gestite via email.'
      },
      base.faqs[0], base.faqs[1],
      {
        question: `Quanto costa la creazione di un sito professionale ${locality}?`,
        answer: 'Il preventivo dipende dalle pagine da realizzare, dai contenuti da preparare, dalle lingue e dalle funzionalità richieste. Se rifacciamo un sito, valutiamo anche il recupero dei materiali e i reindirizzamenti. Per chi ha esigenze più semplici e desidera contenere l’investimento, proponiamo anche un servizio dedicato alla realizzazione di siti web economici.'
      },
      {
        question: 'Come preparate il sito per essere trovato su Google?',
        answer: `Curiamo la struttura delle pagine, i titoli, i collegamenti interni e le impostazioni tecniche che aiutano Google a trovare e comprendere il sito. Se la vostra attività si rivolge a clienti di ${city} e dei comuni limitrofi, consideriamo anche le ricerche legate ai servizi che offrite e alle zone in cui operate. Un’attività continuativa di posizionamento su Google richiede un lavoro ulteriore, da valutare e concordare separatamente. Non garantiamo una posizione nei risultati di ricerca.`
      },
      {
        question: 'Come vengono gestiti dominio e hosting?',
        answer: `Il dominio resta intestato a voi. Potete affidarci l’acquisto, la configurazione e la gestione tecnica di dominio e hosting a ${companyHostingPrice} + IVA all’anno. Se avete già un dominio, possiamo collegarlo al sito. Potete anche scegliere il vostro fornitore e gestire tutto in autonomia.`
      },
      base.faqs[5], base.faqs[6]
    ],
    contactTitle: `Richiedete un preventivo per la creazione del vostro sito web ${locality}`,
    contactHtml: paragraphs(
      'Raccontateci di cosa si occupa la vostra azienda, quali servizi volete presentare e cosa vorreste ottenere dal sito.',
      'Se avete già un sito web, mandateci il link e indicateci cosa vorreste migliorare.'
    )
  };
  return {
    city, locality,
    title: `Creazione e sviluppo siti web ${locality} | 4 Web Lab`,
    description: `Creazione di siti web professionali ${locality} per aziende, PMI, negozi e professionisti. Progettazione, sviluppo, rifacimento e assistenza nel tempo.`,
    content,
    estimateIntro: paragraphs(
      'Il preventivo dipende dal tipo di sito, dai contenuti da preparare e dalle funzionalità richieste.',
      'Un sito che presenta un’attività professionale richiede un lavoro diverso rispetto a un sito aziendale multilingua con un catalogo di prodotti, schede tecniche e sezioni aggiornabili in autonomia.'
    )
  };
}

export type LocalCompany = ReturnType<typeof localCompanyData>;
