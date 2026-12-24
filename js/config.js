// Configuration centralisée — modifiez ici les coordonnées, le CV et les liens réels.
// Aucune valeur ici n'est inventée : laissez vide / null ce qui n'existe pas encore.
window.SITE = {
  email: "aitichouabdelilah86@gmail.com",
  phone: "+212 621 777 129",
  location: "Tétouan, Morocco",

  // CV : déposez le PDF réel à l'emplacement `file`, rien d'autre à changer.
  //  enabled: "auto" → le bouton n'apparaît que si le fichier existe (vérifié en http/https)
  //           true   → toujours afficher (à utiliser en ouverture locale file://, où la vérification est impossible)
  //           false  → toujours masquer
  cv: { file: "assets/cv/Abdelilah_Ait_Ichou_CV.pdf", enabled: "auto" },

  // Portrait : déposez la photo réelle ici ; sinon les initiales s'affichent. null = pas de photo.
  portrait: "assets/images/portrait.jpg",

  social: { github: "https://github.com/yamadakun996-abd", linkedin: "https://www.linkedin.com/in/abdelilah-ait-ichou-580791456" } // ex: { github: "https://github.com/..." } — uniquement des URLs réelles
};
