export const base = '/portfolio/nerva-precision/';
export const photo = (slug: string) => base + slug + '.webp';
export const menu = [
  { title: 'Home', path: '' },
  { title: 'Lavorazioni', path: 'lavorazioni/' },
  { title: 'Settori', path: 'settori/' },
  { title: 'Qualità', path: 'qualita/' },
  { title: 'Contatti', path: 'contatti/' },
] as const;
export type Page = (typeof menu)[number]['path'];

export const parts = [
  {
    id: 'girante', name: 'Girante centrifuga', industry: 'Aerospazio',
    material: 'Alluminio 7075', size: '86', process: 'Fresatura a 5 assi',
    feature: 'Profilo delle pale',
    detail: 'Con la fresa inclinata seguiamo la curvatura di ogni pala fino al raccordo con il disco.',
    intro: 'La forma dei canali tra le pale cambia lungo tutta la girante. È proprio sul fondo, dove lo spazio si restringe, che la fresa deve passare senza sfiorare la parete vicina.',
    work: 'Ricaviamo disco e pale da un unico blocco. Prima di iniziare simuliamo sul modello 3D il movimento del portautensile tra le pareti.',
    test: 'Confrontiamo il profilo delle pale con le sezioni del modello di riferimento e registriamo gli scostamenti.',
    examples: 'Giranti per banchi prova, supporti alleggeriti e corpi valvola.',
  },
  {
    id: 'mozzo', name: 'Mozzo ruota', industry: 'Motorsport',
    material: 'Titanio grado 5', size: '128', process: 'Tornitura e fresatura',
    feature: 'Tasche di alleggerimento',
    detail: 'Asportiamo il materiale tra i fori di fissaggio seguendo il profilo di ogni tasca.',
    intro: 'Il progettista ha previsto sei tasche per togliere peso alla flangia. Dopo la fresatura, il piano di appoggio della ruota deve rimanere perpendicolare all’asse del mozzo.',
    work: 'Al tornio creiamo i riferimenti per il fissaggio. Fresiamo poi le tasche su lati opposti, alternando le passate per distribuire le sollecitazioni.',
    test: 'Dopo aver liberato il pezzo dal serraggio, misuriamo la sede del cuscinetto e l’oscillazione della flangia.',
    examples: 'Mozzi, portamozzi e distanziali per assetti da competizione.',
  },
  {
    id: 'pignone', name: 'Albero pignone', industry: 'Automotive',
    material: 'Acciaio 18NiCrMo5', size: '64', process: 'Tornitura e rettifica',
    feature: 'Sede del cuscinetto',
    detail: 'Rettifichiamo la superficie cilindrica dopo il trattamento termico per portarla alla quota finale.',
    intro: 'Nel cambio di un veicolo, le sedi dei cuscinetti determinano come gira l’albero. Il trattamento termico può deformarle di pochi centesimi di millimetro.',
    work: 'Lasciamo sulle sedi un piccolo sovrametallo. Dopo dentatura e trattamento presso fornitori specializzati, riportiamo i diametri a misura in rettifica.',
    test: 'Verifichiamo i diametri in più sezioni e misuriamo l’oscillazione delle sedi rispetto all’asse di riferimento.',
    examples: 'Alberi di trasmissione, flange di accoppiamento e boccole.',
  },
];
