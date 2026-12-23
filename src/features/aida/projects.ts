export const base = '/portfolio/aida-interiors/';
export const photo = (name: string) => base + name + '.webp';
export const number = (n: number) => String(n).padStart(2, '0');

export const projects = [
  {
    id: 'corte', name: 'Casa Corte', type: 'Residenza', place: 'Milano', year: 2025, size: 165,
    story: 'In fondo a un cortile milanese cresce un acero. Abbiamo aperto verso di lui il soggiorno, la cucina e la camera. Così, in ogni stanza, si vede cambiare la stagione.',
    detail: 'Le ante scorrono su guide incassate nel rovere. Quando si chiudono, la sagoma delle foglie resta sulla carta.',
    materials: ['Rovere naturale', 'Carta washi', 'Travertino'],
    views: ['Il soggiorno affacciato sull’acero', 'La cucina in rovere e pietra', 'La luce tra i listelli dei pannelli scorrevoli', 'La camera aperta sulla corte']
  },
  {
    id: 'arco', name: 'Due Archi', type: 'Residenza', place: 'Milano', year: 2024, size: 128,
    story: 'Due archi gemelli dividono il salotto dalla sala da pranzo. Nelle prime tavole avevamo disegnato anche una porta. Dopo un pomeriggio in casa abbiamo deciso di lasciar passare la luce.',
    detail: 'La falegnameria si ferma appena sotto gli stucchi. Due semicerchi in ottone diventano una sola maniglia quando le ante si incontrano.',
    materials: ['Noce canaletto', 'Ottone brunito', 'Marmo di Carrara'],
    views: ['La sala da pranzo oltre i due archi', 'Le finestre del salotto', 'La maniglia in ottone sulle ante in noce', 'L’isola di marmo della cucina']
  },
  {
    id: 'bosco', name: 'Casa nel Bosco', type: 'Residenza', place: 'Varese', year: 2026, size: 215,
    story: 'Il terreno scende verso una radura. La casa segue la pendenza con due solai sottili. Seduti sul divano si guarda il bosco all’altezza delle felci.',
    detail: 'Sul soffitto il cemento conserva la traccia delle assi di legno. Una scala a sbalzo sale lungo la parete che regge la casa.',
    materials: ['Calcestruzzo', 'Rovere affumicato', 'Lana bouclé'],
    views: ['La vetrata del soggiorno tra gli alberi', 'I gradini a sbalzo sul cemento', 'La poltrona in lana verde', 'La casa vista dal sentiero']
  },
  {
    id: 'duna', name: 'Casa Duna', type: 'Residenza', place: 'Lerici', year: 2023, size: 142,
    story: 'Un grande pino fa ombra alla terrazza. Abbiamo allargato le aperture e portato la stessa pietra dalla zona giorno fino al parapetto, dove la casa incontra il mare.',
    detail: 'Il canniccio sulla pergola disegna righe sottili sul tavolo. All’interno, le tende di lino si gonfiano alla brezza del golfo.',
    materials: ['Calce', 'Pietra di Trani', 'Lino grezzo'],
    views: ['Il soggiorno aperto sul golfo', 'Il tavolo sotto la pergola', 'Le tende di lino nella brezza', 'La vista dalla camera attraverso l’arco']
  },
  {
    id: 'argilla', name: 'Argilla', type: 'Spazio commerciale', place: 'Bologna', year: 2025, size: 86,
    story: 'Una bottega di ceramiche sotto i portici. Al centro della sala un unico vaso, all’altezza delle mani. Lungo il perimetro, nicchie profonde raccolgono le piccole serie.',
    detail: 'Sulle pareti abbiamo steso una terra rossa, vicina al colore dei vasi prima della cottura. Il bordo sottile della mensola resta in ombra.',
    materials: ['Terra cruda', 'Noce', 'Ceramica'],
    views: ['Il vaso sul piedistallo circolare', 'Le ciotole nella nicchia in terra cruda', 'Il banco in noce sotto la lampada di carta', 'Le mensole tra gli archi della bottega']
  },
  {
    id: 'filo', name: 'Filo', type: 'Spazio commerciale', place: 'Milano', year: 2024, size: 110,
    story: 'Dalla strada si vedono pochi abiti chiari, appesi lungo la vetrina. All’interno un tavolo ovale invita a distendere i tessuti e a sentirne il peso.',
    detail: 'Una tenda circolare scende dal soffitto e disegna il camerino. Basta una mano per cambiare la forma della stanza.',
    materials: ['Lino lavato', 'Acciaio satinato', 'Gesso'],
    views: ['Il tavolo ovale al centro della boutique', 'I capi in lino appesi alla barra', 'Il camerino circolare', 'La vetrina vista dalla strada']
  },
  {
    id: 'sumi', name: 'Sumi', type: 'Spazio commerciale', place: 'Torino', year: 2025, size: 78,
    story: 'La cerimonia del tè comincia sulla soglia, dietro un telo di cotone. All’interno, otto posti a sedere di fronte alle mani di chi prepara il matcha.',
    detail: 'Sotto ogni lampada abbiamo lasciato sul banco lo spazio per un vassoio. Tra un posto e l’altro, un intervallo di penombra.',
    materials: ['Frassino tinto', 'Rovere massello', 'Carta di riso'],
    views: ['Il banco della sala da tè', 'La ciotola per il matcha e il frustino di bambù', 'La sala dietro il divisorio a listelli', 'L’ingresso con la tenda di cotone']
  },
  {
    id: 'riva', name: 'Riva', type: 'Boutique hotel', place: 'Lago di Como', year: 2026, size: 780,
    story: 'In una villa sulla riva del lago, la prima linea del progetto è stata l’orizzonte. L’abbiamo presa a riferimento per disegnare la testata dei letti e i davanzali delle suite.',
    detail: 'La pietra del banco d’ingresso ritorna nei bagni. Vicino alla finestra, una vasca scavata in un blocco solo si affaccia sull’acqua.',
    materials: ['Travertino', 'Rovere chiaro', 'Lino'],
    views: ['La suite con vista sul lago', 'Il banco in travertino della reception', 'La vasca in pietra davanti alla vetrata', 'La loggia sul lago']
  },
  {
    id: 'nido', name: 'Nido Alpino', type: 'Boutique hotel', place: 'Val Badia', year: 2024, size: 960,
    story: 'Dopo una giornata sui sentieri, ci si ritrova davanti al camino. Una seduta bassa disegna un angolo raccolto tra il fuoco e le vetrate rivolte alle cime.',
    detail: 'Abbiamo recuperato le tavole scure del vecchio fienile per rivestire le camere. Nella sauna il legno è chiaro, levigato e caldo al tatto.',
    materials: ['Larice recuperato', 'Pietra locale', 'Cuoio'],
    views: ['Il salone intorno al camino', 'La camera con il tetto a falde', 'La seduta in cuoio accanto al fuoco', 'La sauna sulle montagne']
  }
];
