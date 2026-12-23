export const models = [
  {
    name: 'One',
    area: 300,
    slope: 20,
    price: 899,
    zones: 1,
    navigation: 'RTK satellitare',
    sensor: 'Sensori di prossimità',
    width: 18,
    time: 60,
    copy: 'Per un prato raccolto e regolare. La guida satellitare disegna passate parallele, senza filo perimetrale.',
  },
  {
    name: 'Air',
    area: 800,
    slope: 30,
    price: 1499,
    zones: 2,
    navigation: 'RTK + visione',
    sensor: 'Telecamera frontale',
    width: 21,
    time: 90,
    copy: 'Per un giardino che gira intorno a casa. La telecamera affianca il satellite nei passaggi tra due zone.',
  },
  {
    name: 'Pro',
    area: 2000,
    slope: 40,
    price: 2499,
    zones: 3,
    navigation: 'RTK + LiDAR',
    sensor: 'Doppia camera con IA',
    width: 24,
    time: 150,
    copy: 'Per giardini articolati, con alberi e aiuole. Il LiDAR legge le distanze e le due telecamere aiutano a distinguere gli ostacoli.',
  },
  {
    name: 'Max',
    area: 5000,
    slope: 50,
    price: 3999,
    zones: 4,
    navigation: 'RTK + LiDAR 360°',
    sensor: 'Visione panoramica con IA',
    width: 30,
    time: 240,
    copy: 'Per grandi prati e terreni in pendenza. Le quattro ruote motrici e la visione panoramica accompagnano il taglio tra zone distanti.',
  },
];
export const number = (n) => new Intl.NumberFormat('it-IT', { useGrouping: 'always' }).format(n);
export const euros = (n) => number(n) + ' €';
export const specs = [
  ['Superficie massima', (m) => number(m.area) + ' m²'],
  ['Pendenza massima', (m) => m.slope + '%'],
  ['Zone di taglio', (m) => m.zones],
  ['Navigazione', (m) => m.navigation],
  ['Ostacoli', (m) => m.sensor],
  ['Larghezza di taglio', (m) => m.width + ' cm'],
  ['Autonomia indicativa', (m) => m.time + ' min'],
  ['Prezzo del robot', (m) => euros(m.price)],
];
export function estimate({ area, slope, trees, zones }) {
  const index = models.findIndex(
    (m) =>
      area <= m.area &&
      slope <= m.slope &&
      zones <= m.zones &&
      (trees === 0 || (trees <= 3 ? m.zones >= 2 : m.zones >= 3)),
  );
  const model = models[index];
  const base = [150, 220, 320, 480][index];
  const extra = (zones - 1) * 50 + trees * 10 + (slope > 20 ? 80 : 0);
  return { model, index, base, extra, total: model.price + base + extra };
}
