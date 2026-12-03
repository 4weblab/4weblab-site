
type Zone = {
  name: string; territory: string; title: string; description: string; heroTitle: string; heroLead: string;
  territoryHeading: string; detail: string; benefitIntro: string;
  benefits: { title: string; text: string }[]; audience: string[]; faqs: readonly [string, string][];
  continuity?: { eyebrow: string; title: string; emphasis: string; lead: string; steps: { title: string; text: string }[]; support: string; proofs: (LocalLink & { href: string })[] };
};

const localPreposition = (place: string) => place === 'Albignasego' || place === 'Abano Terme' ? 'ad' : 'a';
const projectFaq: readonly [string, string] = ['Come si definisce il progetto?', 'Partiamo dalla tua attività e dagli obiettivi del sito. Concordiamo quali pagine, contenuti e funzioni servono e li riportiamo nella proposta.'];
const timingFaq = (place: string): readonly [string, string] => [`Quanto tempo serve per realizzare un sito ${localPreposition(place)} ${place}?`, 'I tempi dipendono dalla struttura e dalla disponibilità dei contenuti. Dopo il primo confronto concordiamo in che ordine procedere e quando possiamo consegnare il sito.'];


export const areas = {
  padova: {
    name: 'Padova', territory: 'Padova e area urbana', title: 'Realizzazione siti web a Padova | 4 Web Lab', description: 'Realizziamo siti web per negozi, professionisti e aziende di Padova e provincia. Scopri come strutturiamo le pagine e cosa comprende il servizio.',
    heroTitle: 'Realizzazione siti web a Padova per attività, professionisti e PMI.', heroLead: 'Per negozi, studi e aziende di Padova e provincia curiamo struttura, testi, design e SEO tecnica fino alla pubblicazione.',
    territoryHeading: 'Prima di contattarti devono capire chi sei.', detail: 'Da Legnaro seguiamo la creazione e il rifacimento di siti web a Padova e in provincia, anche da remoto.',
    benefitIntro: 'Chi visita il sito deve trovare i servizi, capire dove lavori e sapere come contattarti.',
    benefits: [{ title: 'Presentare l’offerta', text: 'Ogni pagina di servizio spiega cosa offri, a chi si rivolge e quali richieste puoi seguire.' }, { title: 'Farsi comprendere', text: 'Prepariamo titoli, descrizioni e link tra le pagine per chiarire servizi e area di lavoro.' }, { title: 'Aprire il contatto', text: 'Da smartphone si può chiamare, scrivere o inviare una richiesta dal modulo.' }],
    audience: ['Artigiani e attività locali', 'Professionisti e studi', 'PMI e aziende B2B'],
    faqs: [
      projectFaq,
      ['Quanto tempo serve per realizzare un sito a Padova?', 'Dalla raccolta dei materiali, considera 7–15 giorni lavorativi per un negozio, 2–4 settimane per un professionista e 2–6 settimane per un’azienda. Concordiamo il calendario nel preventivo in base a pagine, funzioni e approvazioni.'],
      ['Offrite SEO locale per posizionarsi su Padova?', 'Sì. Prepariamo titoli, descrizioni, contenuti, link interni e dati strutturati. Nelle pagine indichiamo dove lavori e quali servizi offri. Le attività SEO continuative si valutano a parte.'],
      ['Quando basta un sito web di una sola pagina?', 'Una pagina può bastare per un negozio che vuole mostrare cosa vende, dove si trova, gli orari e i contatti. Se offri servizi diversi o hai bisogno di spiegare lavorazioni e mostrare progetti, conviene dare a ciascun argomento lo spazio di una pagina dedicata.'],
      ['Chi si occupa di testi e foto per il sito?', 'Per i negozi rivediamo e organizziamo i testi che ci dai. Per professionisti e aziende li scriviamo a partire dalle informazioni che raccogliamo con te. Per le foto partiamo dal tuo materiale. Se servono nuovi scatti, possiamo valutare un servizio fotografico a parte.'],
      ['Conviene rifare il sito o sistemare quello che ho già?', 'Se da telefono è difficile inviare il modulo o il problema riguarda poche pagine, spesso possiamo correggerle e tenere il resto. Valutiamo un rifacimento quando le informazioni sono sparse, i servizi non si trovano o aggiornare una pagina richiede di rimettere mano a tutto il sito. Se la causa non è chiara, la perizia tecnica aiuta a capire da dove partire.'],
      ['Cosa succede a dominio, email e vecchie pagine se rifaccio il sito?', 'Di solito puoi tenere dominio e indirizzi email. Prima del passaggio controlliamo dove è gestita la posta e quali pagine conviene conservare. Nel frattempo prepariamo il nuovo sito mentre quello attuale è ancora online. Se cambiano gli indirizzi delle pagine, impostiamo i reindirizzamenti verso quelle corrispondenti per aiutare utenti e motori di ricerca a ritrovarle.'],
      ['Potrò aggiornare il sito in autonomia dopo il lancio?', 'Se vuoi aggiornare spesso contenuti come articoli o novità, possiamo prevedere un pannello nel preventivo e mostrarti come usarlo. L’assistenza dopo la pubblicazione è inclusa. Se preferisci affidare a noi gli aggiornamenti, concordiamo di volta in volta il lavoro.'],
      ['Sito e dominio restano miei se cambio fornitore?', 'Sì. Il dominio è intestato a te e il sito resta tuo. Se decidi di passare a un altro fornitore, ti consegniamo i sorgenti e i materiali necessari per trasferirlo.'],
      ['Come capisco se il sito mi porta visite e richieste?', 'Con Google Search Console possiamo vedere per quali ricerche il sito compare e quanti clic riceve da Google. Se vuoi misurare anche le visite da altri canali, gli invii del modulo o i clic su WhatsApp, definiamo insieme cosa tracciare e con quali strumenti.'],
    ],
    continuity: {
      eyebrow: 'Un progetto che continua', title: 'Dall’analisi alla gestione.', emphasis: 'Senza lasciare il sito da solo.',
      lead: 'Prima definiamo pagine, materiali e tempi. Poi prepariamo il sito, lo rivediamo insieme e lo pubblichiamo.',
      steps: [
        { title: 'Analisi e direzione', text: 'Definiamo quali servizi presentare, quali pagine servono e come raccogliere le richieste.' },
        { title: 'Sito e contenuti', text: 'Prepariamo design, testi e pagine a partire dai tuoi materiali. Li rivediamo con te prima di andare online.' },
        { title: 'SEO tecnica', text: 'Configuriamo metadati e sitemap e controlliamo la navigazione e la leggibilità da smartphone.' },
        { title: 'Dopo la pubblicazione', text: 'L’assistenza è inclusa. Per nuovi contenuti e ampliamenti concordiamo l’intervento.' },
      ],
      support: 'Il dominio è intestato a te. Se cambi fornitore, ti consegniamo i sorgenti e i materiali per il trasferimento.',
      proofs: [
        { before: 'Per ', anchor: 'Elisa Piovan', href: '/realizzazioni/realizzazione-sito-web-personal-trainer-elisa-piovan/', after: ', attiva a Padova e online, abbiamo realizzato un sito con quiz e contatto via WhatsApp. ' },
        { before: 'Per ', anchor: 'R.B. s.n.c. di Cittadella', href: '/realizzazioni/realizzazione-sito-web-edilizia-rb-snc-veneto/', after: ' abbiamo rifatto il sito con pagine di servizio e un percorso più diretto verso il preventivo.' },
      ],
    },
  },
  legnaro: {
    name: 'Legnaro', territory: 'Legnaro e Saccisica', title: 'Realizzazione siti web a Legnaro | 4 Web Lab', description: 'Realizzazione siti web a Legnaro e nella Saccisica per attività, professionisti e PMI: confronto diretto, struttura chiara e SEO tecnica.',
    heroTitle: 'Realizzazione siti web a Legnaro per attività, professionisti e PMI.', heroLead: 'Per attività agricole, artigianali, professionali e di ricerca: costruiamo un sito che spiega il lavoro reale, l’area servita e il modo più semplice per iniziare un confronto.',
    territoryHeading: 'Spiegare un lavoro che chi legge conosce poco', detail: 'A Legnaro convivono attività agricole, artigianali, imprese e realtà legate alla ricerca. Per un’azienda agricola può essere utile presentare le produzioni. Per un artigiano può servire spiegare quali lavorazioni accetta e come chiedere un preventivo.',
    benefitIntro: 'Partiamo da quello che un cliente deve sapere sul tuo lavoro, compresa la zona in cui operi.',
    benefits: [{ title: 'Raccontare il lavoro', text: 'Produzioni, servizi e competenze vengono presentati con parole comprensibili anche a chi non conosce il settore.' }, { title: 'Ordinare il percorso', text: 'Una struttura essenziale evita complessità inutili e porta il visitatore dalle informazioni al contatto.' }, { title: 'Rendere visibile il contesto', text: 'Area servita, contenuti e base SEO aiutano Google e le persone a capire dove operate e per chi.' }],
    audience: ['Attività locali e servizi', 'Professionisti della Saccisica', 'Aziende agricole, artigianali e PMI'],
    faqs: [projectFaq, timingFaq('Legnaro'), ['Lavorate anche con aziende agricole o legate alla ricerca di Legnaro?', 'Sì. Seguiamo siti per aziende agricole e artigianali, attività scientifiche e formative: il progetto parte dalla specificità del lavoro e dalle informazioni che un potenziale cliente deve trovare.']],
  },
  'piove-di-sacco': {
    name: 'Piove di Sacco', territory: 'Piove di Sacco e Saccisica', title: 'Realizzazione siti web a Piove di Sacco | 4 Web Lab', description: 'Realizzazione siti web a Piove di Sacco e nella Saccisica per negozi, professionisti e PMI: struttura chiara e SEO tecnica.',
    heroTitle: 'Realizzazione siti web a Piove di Sacco per attività, professionisti e PMI.', heroLead: 'Realizziamo siti per attività, studi e aziende della Saccisica. A seconda del progetto, diamo spazio ai prodotti, alle informazioni per una visita o alla richiesta di preventivo.',
    territoryHeading: 'Prima della visita devono trovare le informazioni giuste.', detail: 'A Piove di Sacco il sito completa la presenza fisica di negozi, servizi e professionisti. Prodotti, prestazioni, posizione e contatti devono essere immediati per chi sta confrontando alternative nella Saccisica.',
    benefitIntro: 'Chi cerca da telefono dovrebbe poter controllare gli orari, trovare il negozio o inviare una richiesta senza cercare in più posti.',
    benefits: [{ title: 'Mostrare cosa offri', text: 'Prodotti, servizi e differenze diventano chiari prima che il visitatore debba chiamare o passare in negozio.' }, { title: 'Ridurre i dubbi', text: 'Orari, posizione, modalità di accesso e contatti restano facili da trovare da mobile.' }, { title: 'Aprire una richiesta', text: 'SEO locale, CTA e form accompagnano il percorso senza confondere interesse e azione.' }],
    audience: ['Negozi e attività commerciali', 'Servizi alla persona', 'PMI della Saccisica'],
    faqs: [projectFaq, timingFaq('Piove di Sacco'), ['Realizzate siti per negozi del centro storico di Piove di Sacco?', 'Sì. Un sito ben strutturato è il naturale completamento della presenza fisica: aiuta a valorizzare botteghe, prodotti, servizi e contatti anche prima della visita in negozio.']],
  },
  'ponte-san-nicolo': {
    name: 'Ponte San Nicolò', territory: 'Ponte San Nicolò e Piovese', title: 'Realizzazione siti web a Ponte San Nicolò | 4 Web Lab', description: 'Realizzazione siti web a Ponte San Nicolò per attività, artigiani e imprese della Piovese: struttura chiara e SEO tecnica.',
    heroTitle: 'Realizzazione siti web a Ponte San Nicolò per attività, artigiani e imprese.', heroLead: 'Per realtà della Piovese che devono presentare servizi, competenze e area di lavoro in modo leggibile prima di una richiesta locale o B2B.',
    territoryHeading: 'Devono capire subito se siete il fornitore giusto.', detail: 'Tra Padova, la Piovese e la Saccisica lavorano negozi, artigiani e imprese. A chi cerca un fornitore interessa sapere quali lavori seguite, dove intervenite e come descrivervi la richiesta.',
    benefitIntro: 'Prima di chiedere un preventivo, un cliente vuole capire quali lavori seguite e in quali zone intervenite.',
    benefits: [{ title: 'Dimostrare competenza', text: 'Lavorazioni, servizi e casi concreti aiutano clienti e buyer a capire se l’impresa è adatta alla richiesta.' }, { title: 'Semplificare il percorso', text: 'Pagine, navigazione e contenuti fanno trovare ciò che serve senza costringere il visitatore a cercare troppo.' }, { title: 'Aprire il confronto', text: 'La base SEO e i canali di contatto sostengono sia la ricerca locale sia una valutazione B2B più ragionata.' }],
    audience: ['Aziende e artigiani', 'Commercio e servizi', 'Professionisti della Piovese'],
    faqs: [projectFaq, timingFaq('Ponte San Nicolò'), ['Realizzate siti per aziende della zona industriale di Ponte San Nicolò?', 'Sì. Per realtà artigianali e industriali progettiamo siti che chiariscono competenze, servizi, referenze e canali di contatto: gli elementi che precedono una richiesta B2B.']],
  },
  albignasego: {
    name: 'Albignasego', territory: 'Albignasego e cintura sud di Padova', title: 'Realizzazione siti web ad Albignasego | 4 Web Lab', description: 'Realizzazione siti web ad Albignasego e nella zona sud di Padova per negozi, professionisti e PMI.',
    heroTitle: 'Realizzazione siti web ad Albignasego per attività e professionisti.', heroLead: 'Per negozi, studi e aziende della cintura sud di Padova, prepariamo un sito che spiega quali servizi offrite e come raggiungervi o contattarvi.',
    territoryHeading: 'Cosa cerca chi confronta servizi nella zona sud di Padova', detail: 'Chi cerca un servizio ad Albignasego può confrontare attività del comune e di Padova. Sul sito deve trovare abbastanza informazioni per capire se ti occupi del suo caso.',
    benefitIntro: 'Sul sito diamo spazio a quello che una persona può verificare prima di contattarti, dai servizi offerti al modo in cui lavori.',
    benefits: [{ title: 'Dichiarare l’offerta', text: 'Chi cerca capisce senza deviazioni cosa fai, per chi lavori e quale problema puoi aiutare a risolvere.' }, { title: 'Costruire fiducia', text: 'Servizi, metodo e prove vengono organizzati in una base tecnica ordinata e facile da consultare.' }, { title: 'Aprire il contatto', text: 'Contenuti, segnali SEO e CTA aiutano il sito a competere in un’area con molte offerte simili.' }],
    audience: ['Attività locali', 'Studi professionali', 'Imprese della cintura sud'],
    faqs: [projectFaq, timingFaq('Albignasego'), ['Coprite anche i quartieri di Albignasego?', 'Sì, lavoriamo con attività del centro e delle aree più periferiche verso la cintura sud di Padova. Il progetto non cambia per il quartiere, ma per obiettivo, pubblico e tipo di servizio.']],
  },
  vigonza: {
    name: 'Vigonza', territory: 'Vigonza e Padova nord-est', title: 'Realizzazione siti web a Vigonza | 4 Web Lab', description: 'Realizzazione siti web a Vigonza e nella zona nord-est di Padova per attività, professionisti e PMI.',
    heroTitle: 'Realizzazione siti web a Vigonza per attività, professionisti e PMI.', heroLead: 'Realizziamo siti per attività, professionisti e imprese a Vigonza e nel nord-est padovano. Organizziamo servizi, indicazioni sulla zona coperta e contatti in pagine che puoi ampliare se il lavoro cresce.',
    territoryHeading: 'Dove lavori e come raggiungerti', detail: 'Vigonza comprende frazioni e direttrici diverse verso Padova, Venezia e Treviso. Chi cerca da una frazione vicina deve poter capire se ricevi in sede, se lavori nella sua zona e come fare una prima richiesta.',
    benefitIntro: 'Per chi arriva da una frazione vicina o cerca un servizio tra Padova e Treviso, è utile sapere subito dove ti trovi e dove lavori.',
    benefits: [{ title: 'Chiarire l’area coperta', text: 'Prodotti, disponibilità, posizione e contatti aiutano chi cerca da Vigonza e dalle frazioni vicine.' }, { title: 'Crescere senza confusione', text: 'Pagine e contenuti possono evolvere quando cambiano servizi o priorità, mantenendo un percorso leggibile.' }, { title: 'Sostenere la scelta', text: 'Una base semantica e tecnica aiuta Google e le persone a capire competenze, destinatari e modalità di lavoro.' }],
    audience: ['Commercio e retail', 'Servizi professionali', 'PMI del nord-est padovano'],
    faqs: [projectFaq, timingFaq('Vigonza'), ['Lavorate con attività della frazione di Busa o delle altre frazioni di Vigonza?', 'Sì, seguiamo attività della frazione di Busa e delle altre realtà del comune, come Codiverno, Pionca, Peraga e San Vito.']],
  },
  'abano-terme': {
    name: 'Abano Terme', territory: 'Abano Terme e Bacino Euganeo', title: 'Realizzazione siti web ad Abano Terme | 4 Web Lab', description: 'Realizzazione siti web ad Abano Terme per hotel, attività termali, commercio e servizi del Bacino Euganeo.',
    heroTitle: 'Realizzazione siti web ad Abano Terme per hotel e attività locali.', heroLead: 'Per hotel, benessere, commercio e servizi del Bacino Euganeo: un sito chiaro per presentare l’offerta e accompagnare il visitatore verso una richiesta o una prenotazione.',
    territoryHeading: 'Prima di arrivare devono sapere cosa trovano.', detail: 'Ad Abano Terme il sito parla sia a chi vive nel territorio sia a chi organizza un soggiorno da un’altra città o dall’estero. Servizi, posizione, disponibilità e contatti devono essere chiari prima della visita.',
    benefitIntro: 'Chi sta organizzando un soggiorno può consultare servizi, posizione e recapiti prima di chiedere informazioni o prenotare.',
    benefits: [{ title: 'Presentare l’esperienza', text: 'Camere, servizi, trattamenti e attività vengono ordinati per aiutare la scelta prima dell’arrivo.' }, { title: 'Ridurre le incertezze', text: 'Posizione, contatti e modalità di richiesta restano facili da trovare anche da mobile.' }, { title: 'Sostenere la ricerca', text: 'Contenuti e struttura aiutano il sito a rispondere alle ricerche per ospitalità, benessere e servizi locali.' }],
    audience: ['Hotel e strutture ricettive', 'Benessere e salute', 'Commercio e professionisti'],
    faqs: [projectFaq, timingFaq('Abano Terme'), ['Realizzate siti per hotel e strutture termali di Abano Terme?', 'Sì. Un sito chiaro e veloce è spesso il primo contatto con chi pianifica un soggiorno: per questo curiamo con particolare attenzione presentazione dei servizi, richieste e percorsi verso la prenotazione.']],
  },
  cittadella: {
    name: 'Cittadella', territory: 'Cittadella e Alta Padovana', title: 'Realizzazione siti web a Cittadella | 4 Web Lab', description: 'Realizzazione siti web a Cittadella e nell’Alta Padovana per negozi, artigiani e PMI.',
    heroTitle: 'Realizzazione siti web a Cittadella per negozi, artigiani e PMI.', heroLead: 'Per attività dell’Alta Padovana che devono rendere visibili competenze, servizi e contatti senza perdere identità nel confronto online.',
    territoryHeading: 'Mostrare quali lavori può seguire l’azienda', detail: 'A Cittadella negozi, artigiani e imprese lavorano in un bacino che supera il centro storico e raggiunge l’Alta Padovana. Per aiutare chi deve chiedere un preventivo, puoi indicare le lavorazioni che svolgi, i materiali che tratti e quali informazioni ti servono per valutare la richiesta.',
    benefitIntro: 'Per chi cerca un fornitore nell’Alta Padovana, lavorazioni, materiali e recapiti sono le prime informazioni da trovare.',
    benefits: [{ title: 'Dimostrare cosa sapete fare', text: 'Lavorazioni, materiali, servizi e casi d’uso rendono concreta la competenza dell’impresa.' }, { title: 'Semplificare la scelta', text: 'Una navigazione ordinata fa trovare ciò che interessa senza richiedere tempo a chi deve decidere.' }, { title: 'Collegare attività e territorio', text: 'SEO locale e contenuti chiariscono il rapporto fra offerta, area di lavoro e contatto.' }],
    audience: ['Artigiani e imprese tecniche', 'Attività commerciali', 'PMI dell’Alta Padovana'],
    faqs: [projectFaq, timingFaq('Cittadella'), ['Realizzate siti per negozi e attività del centro storico di Cittadella?', 'Sì. Un sito professionale aiuta a valorizzare attività, prodotti e contatti per chi scopre il centro, prepara una visita o cerca un servizio nell’area.']],
  },
} satisfies Record<string, Zone>;

type LocalLink = { before: string; anchor: string; after: string };

export const localEditorial = {
  padova: {
    statement: 'Al primo sito diamo una struttura per presentare servizi e contatti. Se ne hai già uno, partiamo da ciò che va aggiornato.',
    audit: { before: 'Se il sito è già online, la ', anchor: 'perizia tecnica', after: ' aiuta a capire quali problemi correggere prima di decidere se rifarlo.' },
    audienceDescriptions: [
      { before: 'Un ', anchor: 'sito per negozi e attività locali', href: '/sito-web-per-negozio/', after: ' raccoglie in una pagina prodotti, servizi, orari e indicazioni per raggiungerti.' },
      { before: 'Un ', anchor: 'sito per professionisti e studi', href: '/sito-web-per-professionisti/', after: ' include fino a cinque pagine per presentare competenze, servizi e modalità di contatto.' },
      { before: 'Un ', anchor: 'sito web aziendale', href: '/sito-web-aziendale/', after: ' include fino a dieci pagine per servizi, settori e progetti, con un modulo per le richieste.' },
    ],
  },
  legnaro: { statement: 'Chi cerca un’attività vicino a Legnaro deve poter capire quali servizi offri e se lavori anche nel suo comune.', audit: { before: 'Per un’attività di Legnaro che ha già un sito ma riceve poche richieste, la ', anchor: 'perizia tecnica del sito', after: ' permette di distinguere problemi tecnici, contenuti deboli e ostacoli al contatto prima di investire in un nuovo progetto.' }, audienceDescriptions: ['Orari, zona servita, prestazioni e contatti devono essere facili da trovare per chi cerca una soluzione vicino a Legnaro.', 'Il sito deve rendere leggibili competenze, approccio e modalità di lavoro a chi sceglie un professionista nella Saccisica.', 'Produzioni, lavorazioni, capacità e mercati serviti vanno spiegati con una struttura utile sia ai clienti locali sia ai contatti B2B.'] },
  'piove-di-sacco': { statement: 'A Piove di Sacco il sito deve servire prima di tutto a chi cerca un’attività nella Saccisica: offerta, posizione e prossimo passo devono essere evidenti.', audit: { before: 'Se il sito della tua attività nella Saccisica è già online ma non sostiene visite o richieste, la ', anchor: 'perizia tecnica del sito', after: ' aiuta a capire se intervenire su visibilità, contenuti o conversione.' }, audienceDescriptions: ['Prodotti, servizi, orari e contatti devono accompagnare chi scopre l’attività online verso la visita o la richiesta.', 'Prestazioni, modalità di accesso e informazioni pratiche devono ridurre i dubbi prima di una prenotazione o di un primo contatto.', 'Offerta, competenze e referenze devono essere organizzate per chi valuta un fornitore nell’area della Saccisica.'] },
  'ponte-san-nicolo': { statement: 'A Ponte San Nicolò il sito deve chiarire se lavorate sul territorio, verso Padova o in ambito B2B: il nome del comune da solo non crea rilevanza.', audit: { before: 'Quando un sito esistente non genera richieste, la ', anchor: 'perizia tecnica del sito', after: ' permette di capire se il problema nasce da indicizzazione, chiarezza dell’offerta o percorso di contatto, prima di decidere un rifacimento.' }, audienceDescriptions: ['Lavorazioni, competenze e casi concreti devono aiutare un cliente o un buyer a capire rapidamente se l’impresa è adatta alla richiesta.', 'Servizi, area coperta e contatti devono restare immediati per chi cerca lungo l’asse tra Padova e la Piovese.', 'Metodo, specializzazione e canali di contatto devono costruire fiducia prima del confronto diretto.'] },
  albignasego: { statement: 'Ad Albignasego la concorrenza di prossimità rende importante distinguere subito offerta, differenze e contatti, non ripetere semplicemente il nome della località.', audit: { before: 'Se il sito è già online ma fatica a distinguere l’attività dalle alternative della cintura sud, la ', anchor: 'perizia tecnica del sito', after: ' aiuta a individuare ciò che sta frenando visibilità e contatti.' }, audienceDescriptions: ['Offerta, posizione e contatti devono distinguersi in un’area dove il cliente può confrontare molte alternative in pochi minuti.', 'Competenze, servizi e metodo devono essere presentati con precisione per sostenere reputazione e richieste qualificate.', 'Servizi, capacità operative e casi devono rendere l’impresa comprensibile anche a chi la valuta come fornitore fuori dal comune.'] },
  vigonza: { statement: 'Indicare dove ricevi e in quali frazioni intervieni aiuta chi cerca un servizio a Vigonza a capire se può rivolgersi a te.', audit: { before: 'Se hai già un sito e non sai perché non intercetta richieste nell’area di Vigonza, la ', anchor: 'perizia tecnica del sito', after: ' mette in ordine problemi di struttura, visibilità e conversione prima di aggiungere nuove pagine.' }, audienceDescriptions: ['Prodotti, disponibilità, posizione e contatti devono funzionare bene soprattutto da mobile, dove iniziano molte ricerche locali.', 'Il sito deve chiarire competenze, destinatari e modalità di lavoro a chi confronta più professionisti prima di scegliere.', 'Offerta, settori e capacità devono sostenere una valutazione B2B che può arrivare da Padova, Venezia o Treviso.'] },
  'abano-terme': { statement: 'Ad Abano Terme la ricerca locale comprende residenti e persone che arrivano da fuori: il sito deve chiarire servizi, posizione e modalità di contatto prima della visita.', audit: { before: 'Per hotel, professionisti e attività già online, la ', anchor: 'perizia tecnica del sito', after: ' permette di verificare se struttura, prestazioni e percorso di contatto stanno ostacolando richieste e prenotazioni prima di pensare a un rifacimento.' }, audienceDescriptions: ['Camere, servizi, posizione e percorso verso la richiesta o prenotazione devono essere chiari anche per chi organizza il soggiorno da lontano.', 'Trattamenti, competenze, limiti e modalità di contatto devono essere spiegati con attenzione, senza promesse generiche.', 'Prodotti, servizi e disponibilità devono essere facili da capire per residenti, visitatori e clienti del Bacino Euganeo.'] },
  cittadella: { statement: 'Per chi arriva da fuori Cittadella, è utile sapere se può venire in sede o se l’impresa interviene anche nel suo comune.', audit: { before: 'Se il sito esistente non valorizza competenze o non porta richieste, la ', anchor: 'perizia tecnica del sito', after: ' aiuta a capire se correggere l’attuale presenza o se conviene riprogettarla.' }, audienceDescriptions: ['Lavorazioni, materiali, capacità e casi d’uso devono trasformare competenze tecniche in informazioni comprensibili per chi chiede un preventivo.', 'Prodotti, servizi, posizione e contatti devono aiutare chi scopre l’attività prima di arrivare nel centro o dall’area circostante.', 'Settori serviti, processi e referenze devono sostenere valutazioni commerciali anche fuori dall’Alta Padovana.'] },
} satisfies Record<string, { statement: string; audit: LocalLink; audienceDescriptions: (string | (LocalLink & { href: string }))[] }>;
