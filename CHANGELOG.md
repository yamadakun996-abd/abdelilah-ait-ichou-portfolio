# Changelog

## Version 2 — correction CV, captures authentiques, contenu vérifié
- **IDD** : « Informatique et Développement Digital » partout (CV, FR, EN, AR). Ancienne formulation « Ingénierie… » supprimée. Arabe : « المعلوميات والتطوير الرقمي (IDD) ».
- **CV** : PDF régénéré (même design, photo conservée, 1 page, texte sélectionnable), expérience VCF désignée « Projet professionnel indépendant », mention explicite qu'il ne s'agit pas d'un emploi salarié. Fichier : `assets/cv/Abdelilah_Ait_Ichou_CV.pdf`.
- **Captures** : 29 captures authentiques (WebP + variante réduite pour `srcset`) dans `assets/projects/`, issues des projets lancés dans Chromium. `shots[]` renseigné pour 8 projets sur 9 (THE GALACTIC JOURNEY : aucune, source absente). Alt trilingue pour chaque capture.
- **HUMAN ATLAS** : contribution séparée des ressources tierces (Three.js, Z-Anatomy CC BY-SA 4.0 / BodyParts3D CC BY-SA 2.1 Japon, Anatomy Explorer) ; fonctionnalités vérifiées ; licence des reins (CC BY-NC) signalée comme non confirmée ; aucun modèle redistribué.
- **VCF** : note précisant que les captures viennent de la version de présentation, sans données.
- **Statuts** : « Projet indépendant — entreprise réelle » (VCF).
- **SEO** : `noscript` enrichi, `twitter:title/description`, `knowsAbout`, image de partage `assets/images/og-image.png` (portrait + identité, sans capture de projet), bloc `SITE-URL` et script `tools/apply-site-url.mjs` pour injecter canonical/og:url/og:image/sitemap une fois le domaine connu (aucune URL inventée).
- **Accessibilité** : noms accessibles des boutons de langue et de la marque alignés sur leur texte visible (axe `label-content-name-mismatch`).
- Rapports : `docs/TECHNICAL_AUDIT_V2.md`, `docs/QA_REPORT_V2.md`, `docs/PROJECT_INVENTORY.md` ; anciens rapports conservés (`*_V1.md`).

## Version 1 (reprise de l'original)
Version livrée = reprise du portfolio d'origine (conservé tel quel dans le ZIP d'origine). Architecture inchangée : HTML/CSS/JS vanilla, mêmes fichiers, mêmes sections, même palette.

## Corrections de bugs
- **Dialogue projet** : `aria-labelledby="mTitle"` pointait vers un élément inexistant. Le titre `<h2 id="mTitle">` est maintenant dans le squelette HTML et rempli à l'ouverture. Focus rendu au bouton du projet à la fermeture (retrouvé par `data-project` même si la grille a été reconstruite), Échap natif, clic sur le fond, défilement de la page bloqué, repli sans `showModal`. Le contenu est reconstruit à chaque changement de langue.
- **Cartes projet** : `<button>` contenant `<h3>/<p>/<div>` (HTML invalide). Remplacé par `<article>` + `<h3><button>` dont le lien étendu rend toute la carte cliquable.
- **Portrait** : image masquée jusqu'à son chargement ; initiales conservées sinon ; texte alternatif traduit ; aucune fausse photo.
- **CV** : le bouton pointait vers un fichier absent. Il est masqué sauf si le fichier existe (mode `auto`) ; configurable (`cv.enabled`).
- **Formulaire** : validation personnalisée (champs requis, e-mail), messages liés aux champs (`aria-describedby`, `aria-invalid`), zone d'état `role="status"`, retours à la ligne supprimés de l'objet, saut de ligne `CRLF` dans le corps, seuil de longueur du lien `mailto:`, bouton « Copier le message », données conservées, message « ouvert » et non « envoyé ».
- **Menu mobile** : fermeture sur Échap (focus rendu au bouton), clic extérieur et passage en desktop ; libellé du bouton traduit ; icône en croix.
- **Langue** : `localStorage` accepté seulement pour `fr|en|ar` (avant : `"constructor"`, `"__proto__"` passaient le test). Titre de page et description mis à jour selon la langue.
- **Filtres** : boutons non reconstruits au clic (le focus clavier était perdu) ; annonce du nombre de projets affichés.
- **Contraste** : accent RESTO OS éclairci (4,4 → 5,5:1) ; focus visible sur les champs ; cibles tactiles ≥ 44 px en mobile.

## Contenu (exactitude)
- Projets : les groupes « ERP » et « Éducation » sont séparés en fiches individuelles, d'après les fichiers de référence (fonctionnalités réelles de chaque démo, langue de l'interface, stockage local, mention « données d'exemple »). Ajout de **THE GALACTIC JOURNEY** (d'après son rapport de phase 7 uniquement).
- Catégories : `Applications métier` (VCF seul), `Prototypes ERP`, `Éducation`, `3D et interactif`. Badge de statut sur chaque fiche.
- HUMAN ATLAS : seuls les modèles 3D de base sont crédités à Z-Anatomy (CC BY-SA 4.0) ; le reste de l’application est présenté comme travail personnel (précisé par le propriétaire). Mention que Three.js est chargé via CDN.
- VCF : fonctionnalités alignées sur les modules de la présentation ; mention qu'aucune capture/donnée n'est publiée (confidentialité).
- Formation : « en cours » conservé (confirmé par le CV fourni).
- Expérience : phrase précisant « développeur indépendant », sans emploi salarié ni mise en production affirmés.
- Compétences : ajout du groupe « Outils bureautiques » (Excel, Word, PowerPoint — très bonne maîtrise) ; « accessibles » retiré de la description Front-End (non démontré pour les projets).
- Arabe : correction « طالب في تطوير الرقمي » → « طالب في التطوير الرقمي ».
- **SAHAR et GHINA** : retirés de l'affichage (voir `docs/TECHNICAL_AUDIT.md`), conservés en `hidden: true`.

## Améliorations
- Hero : ligne de contexte (lieu, formation), 2e bouton « Me contacter ».
- Galerie de captures (une ou plusieurs, miniatures, ratio 16:10 fixe, `alt` trilingue, `srcset` optionnel, repli sur visuel générique), vidéo optionnelle.
- Liens démo/source traduits, rendus seulement pour de vraies URL https.
- Puces techniques en `dir="auto"` (noms latins corrects dans la page arabe).
- Propriétés CSS logiques ; `100svh`; `overflow-x: clip`.
- SEO : méta robots, Open Graph (sans `og:url`/`og:image` inventés), JSON-LD `Person` (données vérifiées), `robots.txt`, `<noscript>`.
- Code JS réécrit lisible (l'original était compact sur peu de lignes), CSS réparti dans les 3 fichiers prévus.

## Supprimé
- Champ `subs` des projets groupés et son CSS (remplacés par des fiches individuelles).
- Note visiteur « Captures d'écran à ajouter dans assets/projects/ » (message de développeur), remplacée par une mention honnête.
