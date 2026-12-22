# Portfolio — Abdelilah Ait Ichou

Site statique (HTML5, CSS3, JavaScript vanilla) en français (langue par défaut), anglais et arabe (RTL).
Aucune dépendance, aucun serveur, aucune API externe, aucune étape de build.

## Structure

```
index.html            page unique (7 sections), métadonnées SEO
css/style.css         tous les styles (responsive et RTL inclus)
js/config.js          coordonnées, CV, portrait, liens sociaux
js/translations.js    tous les textes de l'interface (FR / EN / AR)
js/projects.js        fiches projets trilingues (10 projets), captures, liens
demos/industria/      démo autonome INDUSTRIA (index.html, couleurs alignées sur la palette du portfolio)
js/fx.js              bandeau, compteurs, état de la navigation
js/main.js            logique (langue, projets, dialogue, menu, formulaire)
assets/               icons/, images/ (portrait), projects/ (captures), cv/
docs/                 
CHANGELOG.md          modifications et raisons
```

## Exécution locale

Ouvrez `index.html` dans un navigateur, ou, pour un comportement identique à l'hébergement :

```
python3 -m http.server 8000     # puis http://localhost:8000
```

## Ajouter les éléments manquants (aucun code à modifier)

**Portrait** — déposez `assets/images/portrait.jpg` (format conseillé 4:5, ex. 640×800). Tant qu'il est absent, les initiales « AAI » s'affichent.

**CV** — déposez `assets/cv/Abdelilah_Ait_Ichou_CV.pdf`. Le bouton « Télécharger le CV » n'apparaît que si le fichier existe (vérifié en http/https). En ouverture locale `file://` la vérification est impossible : mettez `cv.enabled: true` dans `js/config.js`. Pour le masquer définitivement : `enabled: false`.

**Captures d'écran** — copiez les images dans `assets/projects/<id>/` (ex. `assets/projects/atlas/01.jpg`, JPG/WebP, ~1600×1000, 16:10 conseillé), puis dans `js/projects.js` renseignez le champ `shots` du projet :

```js
shots: [{ src: "assets/projects/atlas/01.jpg", w: 1600, h: 1000,
          alt: { fr: "Vue 3D du squelette", en: "3D view of the skeleton", ar: "عرض ثلاثي الأبعاد للهيكل العظمي" } }]
```
Plusieurs captures → une galerie avec miniatures apparaît. Champ optionnel `srcset` pour des variantes plus légères. Sans capture, un visuel générique aux couleurs du projet est affiché, avec une mention honnête. **VCF : ne publiez que des captures anonymisées** (aucun client, salarié, prix ou chiffre réel).
Vidéo : `video: { src: "assets/projects/atlas/demo.mp4", poster: "assets/projects/atlas/poster.jpg" }`.

**Liens** — `demo` / `source` dans `js/projects.js` et `social` dans `js/config.js` : uniquement des URL `https://` réelles. Un lien vide n'est jamais affiché.

**Traductions** — modifiez `js/translations.js`. Les trois langues doivent garder les mêmes clés. Les textes des projets sont dans `js/projects.js` (blocs `fr`, `en`, `ar`).


**SEO** — quand l'URL de production est connue, ajoutez dans `<head>` : `<link rel="canonical" href="…">`, `og:url`, et une `og:image` authentique (ex. votre portrait). Ajoutez `Sitemap:` dans `robots.txt` si besoin.

## Déploiement

### GitHub Pages
1. Créez un dépôt, copiez-y le **contenu** du dossier (`index.html` à la racine) et poussez sur `main`.
2. Settings → Pages → *Build and deployment* : Source *Deploy from a branch* ; branche `main`, dossier `/ (root)` ; Save.
3. Attendez la fin de l'action « pages build and deployment », puis ouvrez `https://<utilisateur>.github.io/<dépôt>/`.
4. Vérifiez : les 3 langues, un projet ouvert, la console sans erreur (hors 404 des fichiers optionnels tant qu'ils sont absents).
`.nojekyll` est déjà fourni. Tous les chemins sont relatifs : un site de projet (sous-dossier) fonctionne.

### Cloudflare Pages
1. Workers & Pages → Create → Pages → *Connect to Git*, choisissez le dépôt (ou *Direct Upload* du dossier / du ZIP).
2. Framework preset : *None*. Build command : *(vide)*. Build output directory : `/` (racine).
3. Save and Deploy, puis ouvrez l'URL `*.pages.dev` fournie et faites les mêmes vérifications.

> Ces déploiements n'ont pas été exécutés par l'auteur de cette livraison : les procédures sont standard mais non vérifiées ici.

## Formulaire de contact
Le formulaire valide les champs puis ouvre l'application e-mail du visiteur (`mailto:`). Il **n'envoie rien** : le visiteur doit envoyer l'e-mail lui-même. Si rien ne s'ouvre, les données restent dans le formulaire et un bouton « Copier le message » est proposé.

## Version 2 — notes
- Ouvrir `index.html` via un serveur statique local (ex. `python3 -m http.server`).
- Production : une fois le domaine connu, `node tools/apply-site-url.mjs https://votre-domaine` injecte canonical, og:url, og:image, sitemap.xml et la ligne Sitemap de robots.txt.
- Les captures (`assets/projects/`) viennent des projets réellement lancés ; VCF : version de présentation sans données ; HUMAN ATLAS : modèles tiers non redistribués.
- Rapports : dossier `docs/` ().


## V5 — ce qui a changé
- **Palette** : retour à la palette du brief (#0D1420, #121D2B, #182638, #F3F5F7, #AAB5C2, #6BA6D9, #79C5D5). Le CSS V4 utilisait un orange/anthracite ; la favicon et les accents des projets suivaient déjà la palette du brief. Les cartes alternent désormais les deux accents.
- **Projets** : 10 projets dans l'ordre Galactic, VCF, Human Atlas, **INDUSTRIA**, Café Flow Pro, Resto OS, Frost Industry, Azura Grand, AYA, Ilyass (ordre défini par `ORDER` dans `js/main.js`). SAHAR et GHINA : aucune trace dans le code V4 fourni ni dans V5.
- **INDUSTRIA** : fiche trilingue décrite d'après le code réel (prototype, données d'exemple, mesures simulées, connexion de démonstration côté navigateur). Démo incluse dans `demos/industria/index.html` (Three.js et Chart.js chargés depuis un CDN : Internet requis). Aucune capture n'a été inventée : la carte utilise un visuel « plan technique ».
- **Mouvement** : grille technique lente dans le hero, entrée échelonnée des cartes (re-jouée au filtrage). Tout est désactivé avec `prefers-reduced-motion`. La barre de progression, les révélations au scroll et le lien actif existaient déjà en V4 et sont conservés.

## V5 lot 2 — interface et accessibilité
- **Hero** : ligne de coordonnées technique (Tétouan, décorative), titre en dégradé de la palette, grille dont l'éclairage suit la souris (souris uniquement, désactivé en mouvement réduit).
- **Projets** : composition variée sur ordinateur (Galactic en bandeau horizontal pleine largeur, puis rangées 7/5, 5/7, 4/4/4, 6/6 définies par `data-id` dans `css/style.css`) ; tablette : Galactic pleine largeur ; mobile : filtres défilables horizontalement.
- **Cartes** : halo lumineux suivant le pointeur, flèche et numéro animés au survol.
- **Accessibilité** : lien « Aller au contenu » (traduit FR/EN/AR, clé `aria.skip`).
- **SEO** : l'URL canonique et les balises Open Graph/Twitter existaient déjà en V4 (https://abdelilah.yamadakun996.workers.dev/) ; titre et description changent avec la langue.

## Limites connues (V5)
- Pas de capture d'écran INDUSTRIA (le CDN n'était pas joignable dans l'environnement de travail).
- Tests réalisés : Chromium headless (Playwright) uniquement ; pas de Firefox/Safari ni d'appareils réels.
- Les liens « Démo en ligne » relatifs (`demos/...`) sont acceptés par `main.js` ; les autres démos restent des URL https réelles.
