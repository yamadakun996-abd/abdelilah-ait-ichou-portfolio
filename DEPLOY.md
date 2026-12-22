# Déploiement (à faire seulement après ton approbation)
URL de production inchangée : https://abdelilah.yamadakun996.workers.dev

## Avant
1. Ouvrir le site en local (`python3 -m http.server` dans ce dossier) et valider FR/EN/AR sur ton téléphone via le réseau local.
2. Garder `BACKUP_original_portfolio.zip` : c'est la version actuellement en ligne.

## Déployer
Même procédure que celle utilisée pour la version actuelle (Cloudflare Workers, ressources statiques) : publier le contenu de ce dossier tel quel.
Le fichier `_headers` ajoute le cache (assets 1 jour, css/js 1 heure) et des en-têtes de sécurité de base ; `404.html` sert de page d'erreur si ta configuration Workers utilise `not_found_handling = "404-page"`.

## Après
- Vérifier : accueil, changement de langue, ouverture d'un projet, lecture de la vidéo Galactic, téléchargement du CV, bouton mail, lien LinkedIn.
- Vider le cache si une ancienne version s'affiche.

## Retour arrière
Republier le contenu de `BACKUP_original_portfolio.zip` avec la même procédure.

## Non vérifié ici
Le comportement réel de `404.html` et des en-têtes sur ton Worker (aucun accès à ton compte Cloudflare).
