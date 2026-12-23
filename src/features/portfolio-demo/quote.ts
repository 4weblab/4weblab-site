export const woods = [
  { name: 'Rovere', price: 135, tone: '#c88d51' },
  { name: 'Noce', price: 195, tone: '#865037' },
  { name: 'Frassino', price: 105, tone: '#e0bd88' },
];
export const sample = { wood: 0, length: 160, width: 80, qty: 2, oil: true, hole: false };
export type Config = typeof sample;
export const euro = (cents: number) =>
  (cents / 100).toLocaleString('it-IT', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    useGrouping: true,
  }) + ' €';

export function estimate(config: Config) {
  const { wood, length, width, qty, oil, hole } = config;
  const material = woods[wood];
  const area = (length * width * qty) / 10000;
  const surface = area.toLocaleString('it-IT', { maximumFractionDigits: 4 }) + ' m²';
  // Arrotondiamo ogni voce sul lotto completo, in centesimi.
  const items: [string, number][] = [
    [material.name + ' · ' + surface, Math.round((length * width * qty * material.price) / 100)],
    ['Taglio a misura · ' + qty + ' pz', qty * 1500],
  ];
  if (oil) items.push(['Finitura a olio', Math.round((length * width * qty * 18) / 100)]);
  if (hole) items.push(['Foro passacavi', qty * 1200]);
  const total = items.reduce((sum, [, cents]) => sum + cents, 0);
  return { material, surface, items, total };
}
