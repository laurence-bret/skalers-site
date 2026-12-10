# Site skalers.co (Astro) : notes de reprise

Site bilingue complet : 10 pages en français et leur version anglaise, plus une page 404.

| Page | FR | EN |
| --- | --- | --- |
| Accueil | / | /en/ |
| Conseil d'administration | /board/ | /en/board/ |
| Accompagnement | /conseil/ | /en/advisory/ |
| Conférences | /conseil/conferences/ | /en/advisory/speaking/ |
| Parcours (frise, CV, LinkedIn) | /parcours/ | /en/career/ |
| Interventions et presse | /interventions/ | /en/speaking-press/ |
| FAQ | /faq/ | /en/faq/ |
| Contact (e-mail contact@skalers.co) | /contact/ | /en/contact/ |
| Mentions légales | /mentions-legales/ | /en/legal-notice/ |
| Confidentialité | /confidentialite/ | /en/privacy/ |

## Modifier les textes
- Tous les textes sont dans `src/content/fr/*.json` et `src/content/en/*.json` (un fichier par page).
- Sans code : **Pages CMS** (https://app.pagescms.org), connecté au dépôt GitHub. La configuration est dans `.pages.yml` (régénérée par un script à partir des JSON). Chaque enregistrement crée un commit, puis le site se republie tout seul.
- CV : `public/cv/laurence-bret-stern-cv-fr.pdf` et `-en.pdf` (remplaçables dans Pages CMS, onglet Media).

## Lancer et publier
```
npm install
npm run dev      # http://localhost:4321
npm run build    # site statique dans dist/
```
- Hébergement : GitHub Pages, via `.github/workflows/deploy.yml` (à chaque modification de main).
- Tant que le domaine n'est pas branché, le site est servi sous `https://<compte>.github.io/<dépôt>/` : le préfixe est géré par `SITE_BASE`.
- Domaine skalers.co : **rien n'est fait côté DNS**. Au lancement (avec l'accord de Laurence) : déclarer le domaine dans GitHub Pages, modifier les DNS chez Squarespace, puis Google Search Console.

## SEO et moteurs IA
- Balises title et description par page et par langue, canonical, hreflang FR/EN/x-default, Open Graph, sitemap, robots.txt.
- schema.org : Person, Organization, WebSite (accueil), Person (Board, Parcours), FAQPage (FAQ).
- `public/llms.txt` : résumé du site pour les moteurs IA.
- Polices hébergées sur le site, aucun cookie, aucune mesure d'audience.

## Décisions de Laurence (10/12/2026)
- Menu hamburger sur mobile.
- Parcours : page avec frise, CV à télécharger et lien LinkedIn.
- Accompagnement et « Accompagnement et conférences » mènent à /conseil/.
- Board : texte de la section /board du doc des textes FR.
- Contact : adresse contact@skalers.co (lien e-mail, boutons par objet qui préremplissent le sujet), plus de formulaire.
- Références en texte (la version en logos a été écartée ; logos testés dans logos-test-ecartes/).
- Citations sans crochets.
- Plus de Londres comme localisation actuelle (Chamonix, Paris).
- Laurence est directrice générale (MD) de Mountain Path : repris sur Accompagnement, Parcours, FAQ, schema.org.
- Interventions : Les Sommets avril 2023, Les Echos juillet 2026, Women's Forum novembre 2019 (dates et sujets du doc « éléments à fournir »).
- Interventions ajoutées depuis le Drive : Women in Tech (février 2020) et Ascension Ventures (décembre 2018), sans lien public.

## Hypothèses à valider
- EN : formulations marquées [supposition] dans le doc des textes EN (« What they say », « hands-on », traduction de la citation de la grande banque, « Explore my career »).
- Sujets EN des interventions : traduits par moi.
- Accompagnement : nouvel appel final « Un séminaire de direction ou une formation à organiser ? » ; FAQ : « Une autre question ? ».
- Mobile : la maquette ne couvre que le bureau ; version mobile déduite.
