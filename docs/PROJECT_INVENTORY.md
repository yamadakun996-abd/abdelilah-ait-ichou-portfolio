# Inventaire des 9 projets publics

Source : `Claude_Portfolio_Reference_Pack.zip`. « Lancé » = ouvert dans Chromium (Playwright) sans erreur JavaScript. « Fonctions vérifiées » = écrans parcourus et comparés aux descriptions.

| Projet | Source | Version | Lancé | Fonctions vérifiées | Captures | Intégrées | Technologies | Statut | Limites |
|---|---|---|---|---|---|---|---|---|---|
| VCF | Oui (présentation seule) | VCF_Presentation_Admin.html | Oui | Navigation et modules (achats, production, produits finis, livraisons, factures, clients, salaires, charges) ; tableaux vides | 3 | Oui | HTML, CSS, JavaScript (version présentation) ; Python/Flask/SQL d'après la documentation fournie, non vérifiés dans le code | Projet indépendant pour une entreprise réelle | Application de production non fournie (données et clé secrète) ; captures sans données |
| HUMAN ATLAS | Oui | 1.0 (HUMAN_ATLAS_1.0.html) | Oui (Three.js 0.164.1 servi localement pour le test car CDN bloqué) | Visualiseur 3D, 7 couches, inspecteur, recherche, encyclopédie de 112 entrées | 3 | Oui | HTML, JavaScript, Three.js, WebGL ; modèles Z-Anatomy | Projet interactif éducatif | Nécessite Internet (CDN) ; chevauchement visible dans le panneau droit à 1440×900 ; licence des reins (CC BY-NC) à confirmer ; capture « squelette » : inspecteur sur l'aorte masquée |
| CAFÉ FLOW PRO | Oui | CAFE_FLOW_PRO_Coffee_Shop_ERP.html | Oui | Tableau de bord, caisse, tables, barista, stock, recettes, rapports | 4 | Oui | HTML, CSS, JavaScript, localStorage | Prototype de démonstration | Données d'exemple |
| RESTO OS | Oui | RESTO_OS_Restaurant_ERP_Demo.html | Oui | Tableau de bord, caisse, tables, cuisine, stock, rapports | 4 | Oui | HTML, CSS, JavaScript, localStorage | Prototype de démonstration | Données d'exemple |
| FROST INDUSTRY | Oui | FROST_ICE_CREAM_MANUFACTURING_ERP_FIXED.html | Oui | Tableau de bord, production, produits, stock, camions, ventes, finance, rapports | 4 | Oui | HTML, CSS, JavaScript, localStorage | Prototype de démonstration | Données d'exemple |
| AZURA GRAND | Oui | AZURA_GRAND_FOUR_STAR_HOTEL_ERP.html | Oui | Tableau de bord, réservations, chambres, restauration, etc. | 4 | Oui | HTML, CSS, JavaScript, localStorage | Prototype de démonstration | Données d'exemple |
| AYA | Oui | AYA_AIT_ICHOU_3AC_BIOF_REAL_EXAM_BUILDER.html | Oui | Tableau de bord, 99 leçons, générateur d'examens (sujet généré) | 3 | Oui | HTML, CSS, JavaScript | Plateforme éducative | Mise en page étroite sur grand écran (comportement de l'application) |
| ILYASS | Oui | ILYASS_LEARNING_ACADEMY.html | Oui | Accueil, matières, laboratoire de français, générateur d'exercices | 4 | Oui | HTML, CSS, JavaScript | Plateforme éducative | Fonctions éducatives non toutes testées en profondeur |
| THE GALACTIC JOURNEY | Non (rapport phase 7 uniquement) | Rapport phase 7 | Non | Aucune (rapport seulement) | 0 | Non (repère graphique) | Non vérifiées | Projet interactif documenté | Source HTML absente : ni capture ni technologie affirmée |

SAHAR et GHINA : masqués (`hidden: true`), fichiers non supprimés.
