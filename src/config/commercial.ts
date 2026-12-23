import data from '../data/service-copy.json';
import { managedHostingPrice, packages } from '../features/sito-web-economico/offer';

export const companyHostingPrice = data.aziende.hosting.annualEur.toLocaleString('it-IT', {
  style: 'currency', currency: 'EUR',
});
export const landingDays = { min: 14, max: 28 };
export const landingDelivery = `Per realizzare una landing page occorrono indicativamente dai ${landingDays.min} ai ${landingDays.max} giorni.`;
export const landingHosting = `Se servono un dominio e un hosting gestiti da noi, il costo è di ${managedHostingPrice} + IVA all’anno.`;
export const adsBudget = 'Il preventivo distingue il costo del nostro servizio dal budget destinato agli annunci. La spesa pubblicitaria viene concordata con te e pagata direttamente a Google attraverso il tuo account.';
export const packagePrices = new Intl.ListFormat('it').format(
  packages.map(plan => `${plan.price} € per ${plan.label}`)
);

export const serviceCopy = {
  ...data,
  aziende: {
    ...data.aziende,
    faqs: data.aziende.faqs.map(item => ({
      ...item, answer: item.answer.replace('{companyHostingPrice}', companyHostingPrice),
    })),
  },
};
