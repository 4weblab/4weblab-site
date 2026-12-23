export const root = '/portfolio/fuori-di-luppolo/';
export const image = (name:string) => root + name + '.webp';

export const beers = [
  {
    id:'svampita', name:'La Svampita', style:'Lager', color:'#ffce20', abv:'4,8', ibu:18, temp:'5–7', tone:'Biondo dorato',
    mascot:'Gallina con occhiali da sole', quote:'Ho perso il filo. E anche il pollaio.',
    taste:'Profuma di pane appena sfornato e di fiori di campo. Il finale è secco, con un amaro leggero che arriva in punta di piedi.',
    ingredients:'Acqua, malto d’orzo, luppoli Hallertau e Saaz, lievito.',
    pairing:'Pizza margherita, verdure in pastella e il primo tramezzino del vassoio.'
  },
  {
    id:'amara', name:'Amara Verità', style:'American IPA', color:'#ff812e', abv:'6,4', ibu:55, temp:'7–9', tone:'Oro intenso',
    mascot:'Pompelmo pugile', quote:'Un destro di pompelmo, un sinistro di resina.',
    taste:'La scorza di agrumi si sente già al naso. Poi arrivano mango e resina di pino. Il malto tiene testa a un amaro deciso e persistente.',
    ingredients:'Acqua, malto d’orzo, luppoli Citra, Cascade e Chinook, lievito.',
    pairing:'Hamburger alla griglia, tacos piccanti o un buon cheddar stagionato.'
  },
  {
    id:'bianca', name:'Bianca Follia', style:'Belgian Blanche', color:'#77d5fa', abv:'4,9', ibu:13, temp:'5–7', tone:'Paglierino velato',
    mascot:'Fantasma con baffi e cappello', quote:'Mi hai visto? Sono già sparito.',
    taste:'Una nuvola di frumento con una punta di coriandolo. Sotto la schiuma morbida si fa largo l’arancia amara, fresca e leggermente acidula.',
    ingredients:'Acqua, malto d’orzo, frumento, scorza d’arancia amara, coriandolo, luppolo e lievito.',
    pairing:'Frittura di pesce, caprino fresco e risotto agli asparagi.'
  },
  {
    id:'rissosa', name:'La Rissosa', style:'Amber Ale', color:'#ff5143', abv:'5,6', ibu:29, temp:'8–10', tone:'Rosso ramato',
    mascot:'Gatto tatuato con fazzoletto rosso', quote:'Soffio forte, ma sotto sotto sono di caramello.',
    taste:'Biscotto tostato e caramello aprono la strada a un sorso pieno. La chiusura è asciutta, con una nota di nocciola.',
    ingredients:'Acqua, malti d’orzo Pale, Crystal e Monaco, luppolo Centennial, lievito.',
    pairing:'Costine al forno, radicchio grigliato e formaggi di malga.'
  },
  {
    id:'esaurita', name:'L’Esaurita', style:'Black IPA', color:'#b18afa', abv:'6,8', ibu:48, temp:'8–10', tone:'Bruno profondo',
    mascot:'Candelotto di dinamite con la miccia accesa', quote:'Ho la miccia corta e il lotto ancora più corto.',
    taste:'La nostra stagionale mette insieme due estremi. I malti scuri portano caffè e cacao, i luppoli rispondono con un profumo di mandarino e pino.',
    ingredients:'Acqua, malti d’orzo Pale e Carafa, luppoli Simcoe e Amarillo, lievito.',
    pairing:'Funghi alla piastra, carne affumicata e torta al cioccolato fondente.'
  }
];
