// Langues, chemins des pages et libellés communs (menu, pied de page).
export type Lang = 'fr' | 'en';
export const LANGS: Lang[] = ['fr', 'en'];

export const routes = {
  home: { fr: '/', en: '/en/' },
  board: { fr: '/board/', en: '/en/board/' },
  parcours: { fr: '/parcours/', en: '/en/career/' },
  conseil: { fr: '/conseil/', en: '/en/advisory/' },
  conferences: { fr: '/conseil/conferences/', en: '/en/advisory/speaking/' },
  interventions: { fr: '/interventions/', en: '/en/speaking-press/' },
  faq: { fr: '/faq/', en: '/en/faq/' },
  contact: { fr: '/contact/', en: '/en/contact/' },
  legal: { fr: '/mentions-legales/', en: '/en/legal-notice/' },
  privacy: { fr: '/confidentialite/', en: '/en/privacy/' },
} as const;
export type RouteKey = keyof typeof routes;

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Chemin d'une page, avec le préfixe de déploiement (ex. /skalers-site sur GitHub Pages). */
export const href = (key: RouteKey, lang: Lang, suffix = '') => `${BASE}${routes[key][lang]}${suffix}`;
/** Chemin d'un fichier de public/. */
export const asset = (path: string) => `${BASE}/${path.replace(/^\//, '')}`;

export const LINKEDIN = 'https://www.linkedin.com/in/laurencebret/';
export const EMAIL = 'contact@skalers.co';

export const ui = {
  fr: {
    skip: 'Aller au contenu',
    homeLabel: 'Skalers, accueil',
    navLabel: 'Navigation principale',
    menu: 'Menu',
    nav: { board: "Conseil d'administration", conseil: 'Accompagnement', parcours: 'Parcours', interventions: 'Interventions', contact: 'Contact' },
    switchTo: 'Switch to English',
    footer: { faq: 'FAQ', cv: 'CV (PDF)', legal: 'Mentions légales', privacy: 'Confidentialité' },
    cv: 'cv/laurence-bret-stern-cv-fr.pdf',
    ogLocale: 'fr_FR',
  },
  en: {
    skip: 'Skip to content',
    homeLabel: 'Skalers, home',
    navLabel: 'Main navigation',
    menu: 'Menu',
    nav: { board: 'Board', conseil: 'Advisory', parcours: 'Career', interventions: 'Speaking & press', contact: 'Contact' },
    switchTo: 'Passer en français',
    footer: { faq: 'FAQ', cv: 'CV (PDF)', legal: 'Legal notice', privacy: 'Privacy' },
    cv: 'cv/laurence-bret-stern-cv-en.pdf',
    ogLocale: 'en_GB',
  },
} as const;
