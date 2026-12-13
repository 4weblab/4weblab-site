import { organizationStructuredData, SITE } from '../../src/config/site';
import { managedHostingAnnualPrice, packages } from './offer';

export const title = 'Sito Web con IA Economico Italia';
export const description = `Sito web vetrina con IA da ${packages[0].price} € + IVA, realizzato da 4 Web Lab. Pacchetti da 1, 3 o 5 pagine con SEO inclusa e hosting gestito su richiesta.`;
export const imagePath = '/images/sito-web-con-ia.webp';
export const imageAlt = 'Esempio di sito web vetrina su portatile e smartphone';

export function landingStructuredData(canonical: string) {
  const organization = {
    '@id': organizationStructuredData['@id'],
    '@type': organizationStructuredData['@type'],
    name: SITE.name,
    url: organizationStructuredData.url,
    logo: organizationStructuredData.logo,
    telephone: SITE.telephone,
    email: SITE.email,
  };
  const provider = { '@id': organization['@id'] };
  const page = { '@id': canonical + '#webpage' };
  const website = { '@id': canonical + '#website' };
  const service = { '@id': canonical + '#servizio' };
  const areaServed = { '@type': 'Country', name: 'Italia' };

  return {
    '@context': organizationStructuredData['@context'],
    '@graph': [
      organization,
      {
        '@type': 'WebSite',
        ...website,
        name: 'Sito Web con IA | ' + SITE.name,
        url: canonical,
        inLanguage: 'it',
        publisher: provider,
      },
      {
        '@type': 'WebPage',
        ...page,
        url: canonical,
        name: title,
        description,
        inLanguage: 'it',
        isPartOf: website,
        publisher: provider,
        primaryImageOfPage: {
          '@type': 'ImageObject',
          contentUrl: new URL(imagePath, canonical).href,
          caption: imageAlt,
        },
        mainEntity: service,
      },
      {
        '@type': 'Service',
        ...service,
        name: 'Realizzazione di siti web vetrina con intelligenza artificiale',
        description,
        url: canonical,
        mainEntityOfPage: page,
        provider,
        areaServed,
        offers: packages.map(plan => ({
          '@type': 'Offer',
          '@id': canonical + '#pacchetto-' + plan.pages,
          name: 'Sito web di ' + plan.label,
          description: `${plan.text} Consegna in ${plan.days} giorni e una revisione prima del lancio.`,
          seller: provider,
          priceSpecification: {
            '@type': 'PriceSpecification',
            price: plan.price,
            priceCurrency: 'EUR',
            valueAddedTaxIncluded: false,
          },
          url: canonical + '#pacchetto-' + plan.pages,
        })),
      },
      {
        '@type': 'Service',
        '@id': canonical + '#hosting',
        name: 'Hosting e dominio gestiti',
        description: 'Servizio facoltativo di hosting e dominio registrato a nome del cliente, con gestione tecnica e risoluzione dei problemi tecnici inclusa.',
        url: canonical + '#hosting',
        subjectOf: page,
        provider,
        areaServed,
        offers: {
          '@type': 'Offer',
          seller: provider,
          url: canonical + '#hosting',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: managedHostingAnnualPrice,
            priceCurrency: 'EUR',
            valueAddedTaxIncluded: false,
            unitCode: 'ANN',
            unitText: 'anno',
          },
        },
      },
    ],
  };
}
