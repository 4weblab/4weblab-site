import { prices } from './prices';
import { money } from './estimate';

export function offerSummary(type: keyof typeof prices, includeBase = true) {
  const { name, plans, brand } = prices[type];
  const known = plans.filter(plan => plan.price !== null);
  const bases = known.map(plan => money(plan.price) + ' per ' + plan.label).join(', ');
  const contents = known.map(plan => money(plan.materials) + ' per ' + plan.label).join(', ');
  const identity = type === 'economy' ? 'Il logo ufficiale' : 'Il pacchetto identità di brand con logo aziendale e palette su misura';
  return (includeBase ? name + ' con testi e immagini forniti dal cliente. Prezzi IVA esclusa, ' + bases + '. ' : '') +
    'Per un ' + name.toLowerCase() + ', se prepariamo noi testi e immagini, aggiungi circa ' + contents + '. ' +
    identity + ' è facoltativo e costa ' + money(brand.price) + ' una tantum.' +
    (type === 'custom' ? ' Oltre le 5 pagine, sito e contenuti sono da definire.' : '');
}

export const hostingTerms = 'Se ci affidi hosting e dominio, il primo anno è compreso nel totale alla consegna. ' +
  'A ogni rinnovo paghi solo questo servizio, ' + money(prices.economy.annual) + ' per il sito economico o ' +
  money(prices.custom.annual) + ' per quello su misura, IVA esclusa. Se scegli la gestione autonoma paghi direttamente il tuo fornitore.';
