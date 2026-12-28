import type { Prices } from './prices';

const euros = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' });
export const money = (value: number | null) => value === null ? 'Da definire' : euros.format(value).replace(',00', '');
export const independent = 'Nessun canone hosting da 4 Web Lab. Gestione di hosting e dominio a carico vostro.';

export function estimate(rates: Prices, type: keyof Prices, pages: number, prepare: boolean, managed: boolean, branding: boolean) {
  const offer = rates[type];
  const plan = offer.plans.find(p => p.pages === pages) ?? offer.plans[0];
  const brandCost = branding ? offer.brand.price : 0;
  const annual = managed ? offer.annual : 0;
  const total = plan.price === null || plan.materials === null
    ? null : plan.price + (prepare ? plan.materials : 0) + brandCost + annual;
  const site = offer.name + ' · ' + (plan.price === null ? 'più di 5 pagine' : plan.label);
  const materials = prepare ? 'Testi e immagini da preparare' : 'Testi e immagini forniti da te';
  const supplement = !prepare ? '0 €' : plan.materials === null ? 'Da definire' : 'Circa ' + money(plan.materials);
  const hosting = managed ? 'Hosting e dominio · 1° anno' : 'Hosting e dominio autonomi';
  const renewal = managed ? money(annual) + ' all’anno' : 'Nessun canone a 4 Web Lab';
  const lines = [
    [site, money(plan.price)],
    [materials, supplement],
    [offer.brand.name, branding ? money(brandCost) : 'No'],
    [hosting, money(annual)],
  ];
  const message = [
    ...lines.map(([label, price]) => label + ' — ' + price),
    ...(branding ? [offer.brand.description] : []),
    'Inclusi — ' + offer.included.join(', '),
    'Stima alla consegna — ' + money(total),
    'Dopo il primo anno — ' + (managed ? renewal + ' per hosting e dominio' : independent),
    'Importi IVA esclusa',
  ].join('\n');
  return { plan, lines, site, total: money(total), renewal, message };
}
