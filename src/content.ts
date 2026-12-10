// Charge les textes des pages (src/content/<langue>/<page>.json), modifiables dans le CMS.
import type { Lang } from './i18n';
const files = import.meta.glob('./content/*/*.json', { eager: true, import: 'default' });
export function getContent<T = any>(lang: Lang, page: string): T {
  const data = files[`./content/${lang}/${page}.json`];
  if (!data) throw new Error(`Contenu manquant : src/content/${lang}/${page}.json`);
  return data as T;
}
