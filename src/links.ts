// Ajoute automatiquement un lien vers Mountain Path et Pollen quand ils sont cités dans un texte (demande de Laurence, 10/12/2026).
const LINKS: [RegExp, string][] = [
  [/Mountain Path( SAS)?/g, 'https://mountain-path.com/'],
  [/\bPollen\b/g, 'https://pollen.fr/'],
];
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** Texte brut → HTML sûr, avec les noms de partenaires transformés en liens (nouvel onglet). */
export function withLinks(text: string): string {
  let html = esc(text);
  for (const [re, url] of LINKS) {
    html = html.replace(re, (m) => `<a href="${url}" target="_blank" rel="noopener" class="ext">${m}</a>`);
  }
  return html;
}
