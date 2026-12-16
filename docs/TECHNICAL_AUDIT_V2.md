# Audit technique — version 2

## Constats de départ
- `assets/projects/` vide et `shots: []` partout ; CV avec « Ingénierie de Développement Digital » ; réseaux sociaux non configurés.
- Le code de galerie existait déjà (`main.js`) : il a été conservé et alimenté, pas remplacé.

## Corrections
Voir `CHANGELOG.md` (version 2).

## Constat important sur le test
- Un défaut réel a été trouvé et corrigé pendant les tests : les `srcset` de HUMAN ATLAS pointaient vers des fichiers `-720` qui avaient été nommés `-800`.

## Limites et points ouverts
- Pas de contrôle natif de l'arabe : relecture non faite par un locuteur natif.
- Firefox et WebKit indisponibles dans l'environnement ; test réel sur mobile non effectué.
- Aucune URL de production : canonical, og:url, og:image absolu et sitemap non générés (`tools/apply-site-url.mjs` prêt).
- Aucun profil GitHub/LinkedIn réel fourni : `social` reste vide, aucun lien affiché.
- HUMAN ATLAS : chevauchement visuel dans le panneau droit de l'application à 1440×900 (défaut de l'application, non corrigé dans le portfolio).
- Pré-rendu non introduit (pas de système de build) ; compensé par un `noscript` rédigé.
