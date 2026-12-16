# Rapport QA — version 2

Tests automatisés exécutés (Playwright + Chromium, serveur HTTP local) ; script de test non inclus dans le ZIP.
Résultat final : **29/29 contrôles réussis** après correction de 4 défauts trouvés (srcset HUMAN ATLAS, noms accessibles langue/marque, attente des images différées dans le test).

Contrôles : chargement sans erreur console ni requête échouée ; 9 cartes ; SAHAR/GHINA absents ; images chargées ; CV servi en PDF ; 9 dialogues (miniatures, alt, Échap, retour du focus) ; filtres ; absence de l'ancienne formulation IDD dans le site ; texte du CV extrait avec pdftotext ; parité des 133 clés FR/EN/AR ; données projet complètes en 3 langues ; fichiers référencés présents ; `lang`/`dir` et persistance après rechargement (FR, EN, AR) ; absence de débordement horizontal à 320, 360, 375, 390, 414, 768, 1024, 1280, 1440, 1920 px en 3 langues (page et dialogue) ; menu mobile ; validation du formulaire ; axe-core WCAG 2.x A/AA (FR et AR) : 0 violation.

Note : un test axe lancé trop tôt a signalé un contraste pendant les animations d'apparition ; il n'est plus signalé une fois la page stabilisée.

Non réalisé : Firefox, WebKit, appareil mobile réel, Lighthouse, relecture arabe native, lecteur d'écran. Aucune certification d'accessibilité n'est revendiquée.
