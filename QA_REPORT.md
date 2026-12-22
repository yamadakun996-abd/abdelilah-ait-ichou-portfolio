# QA V5 — Chromium headless (Playwright), serveur statique local
OK : ordre des 10 projets (FR/EN/AR) · dialogue INDUSTRIA + lien démo · filtre (1 résultat « 3D et interactif ») · RTL en arabe (dir=rtl) · aucun débordement horizontal à 1366 px et 390 px · CV (HTTP 200, bouton visible) · portrait affiché · aucune erreur console · reduced-motion (animations coupées, contenu visible) · fichiers référencés présents · syntaxe JS (node --check).
Non testé : Firefox, Safari, appareils réels, lecteurs d'écran, 3D de la démo INDUSTRIA (CDN inaccessible ici).
Bug trouvé et corrigé pendant les tests : portrait déplacé par une règle CSS V5 (corrigé).

## Lot 2 (Chromium headless)
OK : 10 cartes et aucun débordement horizontal à 1366, 820 et 390 px (FR/EN/AR) · toutes les images de projets chargent (lazy loading vérifié par défilement) · lien d'évitement focalisable au premier Tab · menu mobile (ouverture, navigation vers #projects, fermeture, Échap) · dialogue INDUSTRIA en arabe sans débordement, focus rendu à la carte à la fermeture · aucune erreur JS.
Bug trouvé et corrigé : coordonnées du hero placées à gauche en RTL (direction forcée) → remplacé par un <span dir="ltr">.
Toujours non testé : Firefox, Safari, appareils réels, lecteurs d'écran.
