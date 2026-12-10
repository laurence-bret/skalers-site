// Données structurées schema.org (SEO et moteurs IA).
import type { Lang } from './i18n';
const SITE = 'https://skalers.co';
export const person = (lang: Lang, image?: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE}/#laurence`,
  name: 'Laurence Bret-Stern',
  jobTitle: lang === 'fr'
    ? ['Administratrice indépendante et Non-Executive Director', 'Directrice générale de Mountain Path']
    : ['Independent Non-Executive Director', 'Managing Director, Mountain Path'],
  description: lang === 'fr'
    ? 'Administratrice indépendante et Non-Executive Director, spécialiste de la croissance internationale. Ancienne dirigeante de LinkedIn EMEA et Chief Revenue Officer de Pipedrive, directrice générale de Mountain Path.'
    : 'Independent Non-Executive Director specialising in international growth. Former LinkedIn EMEA marketing leader and Chief Revenue Officer of Pipedrive, Managing Director of Mountain Path.',
  url: `${SITE}/`,
  ...(image ? { image: `${SITE}${image}` } : {}),
  sameAs: ['https://www.linkedin.com/in/laurencebret/'],
  knowsLanguage: ['fr', 'en'],
  homeLocation: [{ '@type': 'Place', name: 'Chamonix' }, { '@type': 'Place', name: 'Paris' }],
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Université Paris Dauphine' },
    { '@type': 'CollegeOrUniversity', name: 'emlyon business school' },
  ],
  worksFor: [{ '@type': 'Organization', name: 'Mountain Path' }, { '@id': `${SITE}/#skalers` }],
});
export const organization = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE}/#skalers`,
  name: 'Skalers',
  legalName: 'Skalers SASU',
  slogan: 'Skills + Scale = SKALE',
  url: `${SITE}/`,
  logo: `${SITE}/favicon.svg`,
  email: 'contact@skalers.co',
  founder: { '@id': `${SITE}/#laurence` },
  foundingDate: '2018',
  address: { '@type': 'PostalAddress', streetAddress: '14 rue Jean-Baptiste Pigalle', postalCode: '75009', addressLocality: 'Paris', addressCountry: 'FR' },
});
export const website = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  url: `${SITE}/`,
  name: 'Skalers · Laurence Bret-Stern',
  inLanguage: ['fr-FR', 'en-GB'],
});
export const faqPage = (items: { q: string; a: string }[], lang: Lang) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  inLanguage: lang === 'fr' ? 'fr-FR' : 'en-GB',
  mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
});
