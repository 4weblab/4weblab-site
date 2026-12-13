import type { APIRoute } from 'astro';
import { groups } from '../faq-data';
import { managedHostingAnnualPrice, packages } from '../offer';
import { googleReviews, reviews } from '../reviews-data';
import { description, imageAlt, imagePath, title } from '../seo';

export const GET: APIRoute = ({ site }) => {
  const url = new URL('/', site).href;
  const data = {
    url,
    title,
    description,
    language: 'it',
    market: 'Italia',
    image: { url: new URL(imagePath, url).href, alt: imageAlt },
    sections: [
      '#titolo', '#promessa', '#chi-siamo', '#come-funziona', '#recensioni',
      '#pacchetti', '#hosting', '#materiali', '#contatti', '#altri-servizi', '#faq',
    ],
    packages: {
      currency: 'EUR',
      vatIncluded: false,
      billing: 'una tantum',
      revisionsBeforeLaunch: 1,
      options: packages,
    },
    hosting: {
      annualPrice: managedHostingAnnualPrice,
      currency: 'EUR',
      vatIncluded: false,
      optional: true,
      domainRegisteredToCustomer: true,
      technicalSupportIncluded: true,
    },
    reviews: {
      source: googleReviews,
      entries: reviews,
    },
    faq: groups,
  };
  return new Response(JSON.stringify(data, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
