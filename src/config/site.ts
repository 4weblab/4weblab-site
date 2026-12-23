import { source as googleBusinessProfile } from '../data/home-reviews.json';

export const SITE = {
  name: '4 Web Lab',
  legalName: '4 Web Lab di Fullin Carlo',
  foundingDate: '2026',
  url: 'https://4weblab.it',
  description:
    '4 Web Lab è uno studio di soluzioni digitali con sede a Legnaro (Padova). Realizza siti web e software su misura per aziende, PMI, professionisti e negozi di Padova e Provincia.',
  email: 'info@4weblab.it',
  telephone: '+393514656042',
  web3FormsFormId: '2afa7184-7e7d-4881-9472-d10ca4e3c6c3',
  logo: '/4weblab-logo-header.svg',
} as const;

/** Build an internal canonical URL using the project's trailing-slash rule. */
export const sitePath = (path = '/') => {
  const [pathname, suffix = ''] = path.split(/([?#].*)/, 2);
  const cleanPath = pathname.replace(/^\/+|\/+$/g, '');
  const normalizedPath = pathname === '/' ? '/' : /\.[^/]+$/.test(pathname) ? `/${cleanPath}` : `/${cleanPath}/`;
  return `${SITE.url}${normalizedPath}${suffix}`;
};

export const founder = {
  '@type': 'Person',
  '@id': sitePath('/chi-siamo/#carlo'),
  name: 'Carlo Fullin',
  jobTitle: 'Fondatore',
  url: sitePath('/chi-siamo/'),
  image: sitePath('/images/chi-siamo/carlo.webp'),
  sameAs: 'https://www.linkedin.com/in/carlo-fullin-6aa6b73b7/',
  worksFor: { '@id': sitePath('/#business') },
  knowsAbout: ['Sviluppo di siti web', 'Software su misura', 'Programmazione CNC', 'Visual Basic'],
};

export const organizationStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${sitePath('/')}#business`,
  name: SITE.name,
  legalName: SITE.legalName,
  foundingDate: SITE.foundingDate,
  url: sitePath('/'),
  logo: {
    '@type': 'ImageObject',
    url: sitePath('/4weblab-logo-schema.webp'),
    width: 240,
    height: 240,
  },
  email: SITE.email,
  telephone: SITE.telephone,
  vatID: '05765760284',
  description: SITE.description,
  sameAs: [googleBusinessProfile],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Legnaro',
    addressRegion: 'PD',
    addressCountry: 'IT',
  },
  founder,
  areaServed: [
    { '@type': 'City', name: 'Padova' },
    { '@type': 'AdministrativeArea', name: 'Provincia di Padova' },
  ],
};

export const websiteStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${sitePath('/')}#website`,
  name: SITE.name,
  url: sitePath('/'),
  inLanguage: 'it-IT',
  publisher: { '@id': `${sitePath('/')}#business` },
};


