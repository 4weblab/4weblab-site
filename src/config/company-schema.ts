import type { LocalCompany } from './local-company';
import { serviceCopy as copy } from './commercial';
import { pageMetadata } from './service-metadata';
import { SITE } from './site';

export function companySchema(label: string, local?: LocalCompany) {
  const { slug, h1, hosting, faqs, faqTitle } = local?.content ?? copy.aziende;
  const { description } = local ?? pageMetadata.aziende;
  const url = SITE.url + '/' + slug + '/';
  const page = { '@id': url + '#webpage' };
  const provider = { '@id': SITE.url + '/#business' };
  const service = { '@id': url + '#service' };
  const areaServed = local ? { '@type': 'City', name: local.city, containedInPlace: { '@type': 'Country', name: 'Italia' } } : { '@type': 'Country', name: 'Italia' };
  const breadcrumb = { '@id': url + '#breadcrumb' };
  const faq = { '@id': url + '#faq' };
  const managedHosting = { '@id': url + '#hosting' };

  return [{
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...page, '@type': 'WebPage', url, name: local?.title ?? h1, ...(local && { headline: h1 }), description, inLanguage: 'it-IT',
        isPartOf: { '@id': SITE.url + '/#website' }, publisher: provider,
        breadcrumb, mainEntity: service, hasPart: faq,
        image: SITE.url + '/images/aziendali-hero-background.webp',
      },
      {
        ...breadcrumb, '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url + '/' },
          { '@type': 'ListItem', position: 2, name: label, item: url },
        ],
      },
      {
        ...service, '@type': 'Service', name: h1, url, description, provider, areaServed,
        serviceType: 'Creazione e rifacimento di siti web professionali',
        mainEntityOfPage: page, isRelatedTo: managedHosting,
      },
      {
        ...managedHosting, '@type': 'Service', name: hosting.title, provider, areaServed,
        url: managedHosting['@id'], description: hosting.description + ' ' + hosting.support,
        offers: {
          '@type': 'Offer', name: hosting.title, url: managedHosting['@id'], seller: provider,
          priceSpecification: {
            '@type': 'UnitPriceSpecification', price: hosting.annualEur, priceCurrency: 'EUR',
            valueAddedTaxIncluded: false, billingDuration: 'P1Y', unitText: 'anno',
          },
        },
      },
      {
        ...faq, '@type': 'FAQPage', url: faq['@id'], name: faqTitle, inLanguage: 'it-IT',
        isPartOf: page, about: service,
        mainEntity: faqs.map(({ question, answer }) => ({
          '@type': 'Question', name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
    ],
  }];
}
