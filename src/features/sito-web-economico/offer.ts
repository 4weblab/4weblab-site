export const packages = [
  { pages: 1, label: '1 pagina', price: 149, days: 7, title: 'Tutto in una pagina', text: 'Una pagina con presentazione, servizi principali e contatti. Per chi vuole essere trovato e spiegare subito cosa fa.' },
  { pages: 3, label: '3 pagine', price: 199, days: 14, title: 'Spazio per i tuoi servizi', text: 'Per esempio, una pagina iniziale, una dedicata ai servizi e una per i contatti.' },
  { pages: 5, label: '5 pagine', price: 299, days: 28, title: 'Più spazio per raccontarti', text: 'Pagine dedicate a servizi diversi, al tuo lavoro o alle domande che ti fanno più spesso.' },
] as const;

export const deliveryTimes = new Intl.ListFormat('it', { type: 'conjunction' })
  .format(packages.map(plan => `${plan.days} giorni per ${plan.label}`));
export const managedHostingAnnualPrice = 49.90;
export const managedHostingPrice = new Intl.NumberFormat('it', {
  style: 'currency',
  currency: 'EUR',
}).format(managedHostingAnnualPrice);

