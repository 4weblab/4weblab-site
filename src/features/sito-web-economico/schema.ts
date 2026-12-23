import { SITE, sitePath } from '../../config/site';
import { affordableWebsitePath } from '../../config/home-services';
import { packages, managedHostingAnnualPrice } from './offer';
import { groups } from './faq-data';

export const canonical = sitePath(affordableWebsitePath);
export const description = 'Siti web economici per aziende, negozi e professionisti da ' + packages[0].price + ' € + IVA, con SEO e verifica tecnica finale. Dominio e hosting su richiesta.';
const provider = { '@id': SITE.url + '/#business', '@type': 'Organization', name: SITE.name, url: SITE.url + '/' };
const areaServed = { '@type': 'Country', name: 'Italia' };
const page = { '@id': canonical + '#webpage' };
const service = { '@id': canonical + '#service' };
const hosting = { '@id': canonical + '#hosting' };
const breadcrumb = { '@id': canonical + '#breadcrumb' };
const faq = { '@id': canonical + '#faq' };

export const structuredData = [{
  '@context': 'https://schema.org',
  '@graph': [
    {
      ...page, '@type': 'WebPage', url: canonical, name: 'Sito web economico', description, inLanguage: 'it-IT',
      isPartOf: { '@id': SITE.url + '/#website' }, publisher: provider,
      breadcrumb, mainEntity: service, hasPart: faq,
    },
    {
      ...breadcrumb, '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url + '/' },
        { '@type': 'ListItem', position: 2, name: 'Sito web economico', item: canonical },
      ],
    },
    {
      ...service, '@type': 'Service', name: 'Realizzazione di siti web vetrina con intelligenza artificiale',
      description, url: canonical, mainEntityOfPage: page, provider, areaServed, isRelatedTo: hosting,
      offers: packages.map(plan => ({
        '@type': 'Offer', '@id': canonical + '#pacchetto-' + plan.pages,
        name: 'Sito web di ' + plan.label,
        description: plan.text + ' Consegna in ' + plan.days + ' giorni e una revisione prima del lancio.',
        seller: provider, url: canonical + '#pacchetto-' + plan.pages,
        priceSpecification: {
          '@type': 'PriceSpecification', price: plan.price, priceCurrency: 'EUR', valueAddedTaxIncluded: false,
        },
      })),
    },
    {
      ...hosting, '@type': 'Service', name: 'Hosting e dominio gestiti',
      description: 'Servizio facoltativo di hosting e dominio registrato a nome del cliente, con gestione tecnica e risoluzione dei problemi tecnici inclusa.',
      url: hosting['@id'], subjectOf: page, provider, areaServed,
      offers: {
        '@type': 'Offer', seller: provider, url: hosting['@id'],
        priceSpecification: {
          '@type': 'UnitPriceSpecification', price: managedHostingAnnualPrice, priceCurrency: 'EUR',
          valueAddedTaxIncluded: false, unitCode: 'ANN', unitText: 'anno', billingDuration: 'P1Y',
        },
      },
    },
    {
      ...faq, '@type': 'FAQPage', url: faq['@id'], name: 'Domande frequenti sui siti web con IA', isPartOf: page, about: service, inLanguage: 'it-IT',
      mainEntity: groups.flatMap(group => group.items.map(({ question, answer }) => ({
        '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer },
      }))),
    },
  ],
}];
