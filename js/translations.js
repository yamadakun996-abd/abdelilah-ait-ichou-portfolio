// Toutes les traductions de l'interface (FR / EN / AR). Modifiez ici le texte du site.
// Les trois langues doivent garder exactement la même structure de clés.
window.I18N = {
fr: {
  meta: { title: "Abdelilah Ait Ichou — Développeur web Full-Stack", desc: "Portfolio d'Abdelilah Ait Ichou, développeur web Full-Stack à Tétouan : applications métier, plateformes éducatives et expériences 3D interactives." },
  skip: "Aller au contenu",
  cv: { title: "Télécharger mon CV", meta: "PDF · en français", alt: "Aperçu de la première page du CV" },
  aria: { menu: "Menu", mainNav: "Navigation principale", skip: "Aller au contenu", lang: "Langue", footNav: "Navigation du pied de page", close: "Fermer", filters: "Filtrer les projets", portrait: "Portrait d'Abdelilah Ait Ichou", gallery: "Captures d'écran du projet" },
  nav: { menu: "Menu", home: "Accueil", about: "À propos", skills: "Compétences", exp: "Expérience", projects: "Projets", edu: "Formation", contact: "Contact" },
  hero: {
    role: "Développeur web Full-Stack",
    tagline: "Construire des solutions numériques avec du code, de la créativité et de la technologie.",
    intro: "Étudiant en Informatique et Développement Digital (IDD) et développeur Full-Stack indépendant, je crée des applications web pratiques, fonctionnelles et soignées : outils métier, plateformes éducatives et expériences 3D.",
    meta: "Tétouan, Maroc · Étudiant en IDD à l'EST Tétouan",
    cta1: "Découvrir mes projets", cta2: "Télécharger le CV", cta3: "Me contacter"
  },
  stats: { projects: "Projets réalisés", techs: "Technologies", langs: "Langues du site" },
  about: {
    title: "À propos",
    p1: "Je suis étudiant en première année d'Informatique et Développement Digital (IDD) à l'EST Tétouan et développeur web Full-Stack indépendant. Je conçois des produits complets, de l'interface à la base de données.",
    p2: "Mon approche : comprendre le besoin réel, structurer les modules, puis implémenter une solution claire, fiable et agréable à utiliser.",
    interests: ["Technologie", "Créativité numérique", "Photographie", "Expériences 3D interactives", "Développement logiciel", "Produits numériques utiles"]
  },
  skills: { title: "Compétences", groups: [
    { n: "Front-End", d: "Interfaces responsives et interactives.", t: ["HTML5", "CSS3", "JavaScript"] },
    { n: "Back-End", d: "Logique applicative et intégration avec l'interface.", t: ["Python", "Flask"] },
    { n: "Langages", d: "Les langages que j'utilise au quotidien.", t: ["JavaScript", "Python", "SQL"] },
    { n: "3D et interactif", d: "Expériences 3D interactives dans le navigateur.", t: ["Three.js", "WebGL"] },
    { n: "Bases de données", d: "Applications pilotées par les données.", t: ["SQL"] },
    { n: "Outils bureautiques", d: "Très bonne maîtrise.", t: ["Microsoft Excel", "Microsoft Word", "Microsoft PowerPoint"] }
  ] },
  exp: {
    title: "Expérience",
    role: "Développeur web Full-Stack indépendant",
    period: "Début juillet 2026 – début novembre 2026",
    desc: "Conception et développement indépendants d'un système de gestion multi-modules pour une entreprise réelle.",
    list: ["Conception des interfaces de l'application métier", "Développement des fonctionnalités front-end", "Logique applicative et composants back-end", "Travail avec les bases de données", "Mise en œuvre des workflows métier", "Organisation des modules et des rôles utilisateurs", "Rapports et fonctionnalités de gestion"],
    caveat: "Intitulé : développeur indépendant. Cette mention décrit un travail de développement réalisé pour l'entreprise ; elle n'affirme ni un emploi salarié ni la mise en production de chaque module."
  },
  projects: {
    title: "Projets",
    lead: "Chaque projet a sa fiche détaillée. Le travail réalisé pour une entreprise réelle, les prototypes de démonstration et les projets personnels sont clairement distingués.",
    all: "Tous",
    prev: "Projet précédent", next: "Projet suivant",
    cats: { biz: "Application métier", proto: "Prototypes ERP", edu: "Éducation", td: "3D et interactif" },
    status: { real: "Projet indépendant — entreprise réelle", proto: "Prototype de démonstration", edu: "Plateforme éducative", interactive: "Projet interactif" },
    count: { one: "{n} projet affiché", many: "{n} projets affichés" },
    open: "Voir le détail",
    statusLabel: "Statut", purpose: "Objectif", tech: "Aperçu technique", feat: "Fonctionnalités", contrib: "Contribution", tools: "Technologies",
    demo: "Démo en ligne", source: "Code source", video: "Vidéo de démonstration",
    noShots: "Aucune capture d'écran n'est publiée pour ce projet : le visuel ci-dessus n'est qu'un repère graphique.",
    shotOf: "Capture {i} sur {n}"
  },
  edu: { title: "Formation", items: [
    { n: "EST Tétouan", d: "Informatique et Développement Digital (IDD) — 1re année, en cours" },
    { n: "Baccalauréat", d: "Sciences Physiques — 2025" }
  ] },
  lang: { title: "Langues", items: [["Arabe", "Excellent"], ["Français", "Bon"], ["Anglais", "Intermédiaire"]] },
  contact: {
    title: "Contact",
    lead: "Un projet, une question ou une opportunité ? Écrivez-moi.",
    email: "E-mail", phone: "Téléphone", loc: "Localisation", place: "Tétouan, Maroc",
    name: "Nom", mail: "Votre e-mail", msg: "Message",
    send: "Envoyer", copy: "Copier le message",
    note: "Votre message m'est transmis via Formspree.",
    err: { required: "Ce champ est obligatoire.", email: "Saisissez une adresse e-mail valide, par exemple nom@exemple.com." },
    st: {
      sending: "Envoi en cours…", sent: "Message envoyé. Merci !", failed: "L'envoi a échoué. Copiez le message et écrivez à {email}.",
      opened: "Votre application e-mail devrait s'ouvrir avec le message prérempli. Le message n'est pas encore envoyé : vérifiez-le puis envoyez-le depuis votre application. Rien ne s'est ouvert ? Utilisez « Copier le message » ou écrivez à {email}.",
      tooLong: "Ce message est trop long pour être prérempli dans un e-mail. Il n'a pas été effacé : utilisez « Copier le message » puis envoyez-le à {email}.",
      copied: "Message copié. Collez-le dans un e-mail adressé à {email}.",
      copyFail: "Copie impossible automatiquement. Sélectionnez le texte du message, copiez-le, puis écrivez à {email}.",
      invalid: "Veuillez corriger les champs signalés."
    },
    copyHeader: "Message de {name} <{mail}>"
  }
},
en: {
  meta: { title: "Abdelilah Ait Ichou — Full-Stack Web Developer", desc: "Portfolio of Abdelilah Ait Ichou, Full-Stack web developer in Tétouan, Morocco: business applications, educational platforms and interactive 3D experiences." },
  skip: "Skip to content",
  cv: { title: "Download my CV", meta: "PDF · in French", alt: "Preview of the CV first page" },
  aria: { menu: "Menu", mainNav: "Main navigation", skip: "Skip to content", lang: "Language", footNav: "Footer navigation", close: "Close", filters: "Filter projects", portrait: "Portrait of Abdelilah Ait Ichou", gallery: "Project screenshots" },
  nav: { menu: "Menu", home: "Home", about: "About", skills: "Skills", exp: "Experience", projects: "Projects", edu: "Education", contact: "Contact" },
  hero: {
    role: "Full-Stack Web Developer",
    tagline: "Building Digital Solutions Through Code, Creativity & Technology.",
    intro: "Student in Informatique et Développement Digital (IDD, Computer Science and Digital Development) and independent Full-Stack developer. I build practical, functional and refined web applications: business tools, educational platforms and 3D experiences.",
    meta: "Tétouan, Morocco · IDD student at EST Tétouan",
    cta1: "Explore My Work", cta2: "Download CV", cta3: "Get in touch"
  },
  stats: { projects: "Projects built", techs: "Technologies", langs: "Site languages" },
  about: {
    title: "About",
    p1: "I am a first-year student in Informatique et Développement Digital (IDD, Computer Science and Digital Development) at EST Tétouan and an independent Full-Stack web developer. I build complete products, from the interface to the database.",
    p2: "My approach: understand the real need, structure the modules, then implement a solution that is clear, reliable and pleasant to use.",
    interests: ["Technology", "Digital creativity", "Photography", "Interactive 3D experiences", "Software development", "Useful digital products"]
  },
  skills: { title: "Skills", groups: [
    { n: "Front-End", d: "Responsive and interactive interfaces.", t: ["HTML5", "CSS3", "JavaScript"] },
    { n: "Back-End", d: "Application logic and integration with the interface.", t: ["Python", "Flask"] },
    { n: "Languages", d: "The languages I use day to day.", t: ["JavaScript", "Python", "SQL"] },
    { n: "3D and interactive", d: "Interactive 3D experiences in the browser.", t: ["Three.js", "WebGL"] },
    { n: "Databases", d: "Database-driven applications.", t: ["SQL"] },
    { n: "Productivity tools", d: "Very good proficiency.", t: ["Microsoft Excel", "Microsoft Word", "Microsoft PowerPoint"] }
  ] },
  exp: {
    title: "Experience",
    role: "Independent Full-Stack Web Developer",
    period: "Early July 2026 – Early November 2026",
    desc: "Independently designed and developed a multi-module business management system for a real company.",
    list: ["Designing business application interfaces", "Developing front-end functionality", "Application logic and backend components", "Working with databases", "Implementing business workflows", "Organizing modules and user roles", "Reporting and management features"],
    caveat: "Title: independent developer. This entry describes development work carried out for the company; it does not claim salaried employment or that every module is in production."
  },
  projects: {
    title: "Projects",
    lead: "Each project has its own detail view. Work done for a real company, demonstration prototypes and personal projects are clearly separated.",
    all: "All",
    prev: "Previous project", next: "Next project",
    cats: { biz: "Business application", proto: "ERP prototypes", edu: "Education", td: "3D and interactive" },
    status: { real: "Independent project — real company", proto: "Demonstration prototype", edu: "Educational platform", interactive: "Interactive project" },
    count: { one: "{n} project shown", many: "{n} projects shown" },
    open: "View details",
    statusLabel: "Status", purpose: "Purpose", tech: "Technical overview", feat: "Main features", contrib: "My contribution", tools: "Technologies",
    demo: "Live demo", source: "Source code", video: "Demo video",
    noShots: "No screenshot is published for this project: the visual above is only a graphic placeholder.",
    shotOf: "Screenshot {i} of {n}"
  },
  edu: { title: "Education", items: [
    { n: "EST Tétouan", d: "Informatique et Développement Digital (IDD) — first year, ongoing" },
    { n: "Baccalaureate", d: "Physical Sciences — 2025" }
  ] },
  lang: { title: "Languages", items: [["Arabic", "Excellent"], ["French", "Good"], ["English", "Intermediate"]] },
  contact: {
    title: "Contact",
    lead: "A project, a question or an opportunity? Get in touch.",
    email: "Email", phone: "Phone", loc: "Location", place: "Tétouan, Morocco",
    name: "Name", mail: "Your email", msg: "Message",
    send: "Send", copy: "Copy message",
    note: "Your message is delivered to me through Formspree.",
    err: { required: "This field is required.", email: "Enter a valid email address, for example name@example.com." },
    st: {
      sending: "Sending…", sent: "Message sent. Thank you!", failed: "Sending failed. Copy the message and write to {email}.",
      opened: "Your email app should open with the message prefilled. The message has not been sent yet: review it, then send it from your email app. Nothing opened? Use “Copy message” or write to {email}.",
      tooLong: "This message is too long to be prefilled in an email. It has not been erased: use “Copy message”, then send it to {email}.",
      copied: "Message copied. Paste it into an email addressed to {email}.",
      copyFail: "Automatic copy is not possible. Select the message text, copy it, then write to {email}.",
      invalid: "Please correct the highlighted fields."
    },
    copyHeader: "Message from {name} <{mail}>"
  }
},
ar: {
  meta: { title: "Abdelilah Ait Ichou — مطوّر ويب Full-Stack", desc: "الموقع الشخصي لـ Abdelilah Ait Ichou، مطوّر ويب Full-Stack في تطوان بالمغرب: تطبيقات مهنية، ومنصات تعليمية، وتجارب ثلاثية الأبعاد تفاعلية." },
  skip: "انتقل إلى المحتوى",
  cv: { title: "تحميل سيرتي الذاتية", meta: "PDF · بالفرنسية", alt: "معاينة الصفحة الأولى من السيرة الذاتية" },
  aria: { menu: "القائمة", mainNav: "التنقل الرئيسي", skip: "انتقل إلى المحتوى", lang: "اللغة", footNav: "التنقل في أسفل الصفحة", close: "إغلاق", filters: "تصفية المشاريع", portrait: "صورة شخصية لـ Abdelilah Ait Ichou", gallery: "لقطات شاشة المشروع" },
  nav: { menu: "القائمة", home: "الرئيسية", about: "نبذة", skills: "المهارات", exp: "الخبرة", projects: "المشاريع", edu: "التكوين", contact: "التواصل" },
  hero: {
    role: "مطوّر ويب متكامل (Full-Stack)",
    tagline: "أبني حلولاً رقمية بالبرمجة والإبداع والتقنية.",
    intro: "طالب في تخصص المعلوميات والتطوير الرقمي (IDD) ومطوّر Full-Stack مستقل. أصمّم تطبيقات ويب عملية ومتقنة: أدوات تسيير للشركات، ومنصات تعليمية، وتجارب ثلاثية الأبعاد.",
    meta: "تطوان، المغرب · طالب في تخصص المعلوميات والتطوير الرقمي (IDD) بالمدرسة العليا للتكنولوجيا بتطوان",
    cta1: "استكشف أعمالي", cta2: "تحميل السيرة الذاتية", cta3: "تواصل معي"
  },
  stats: { projects: "مشروعاً منجزاً", techs: "تقنية", langs: "لغات الموقع" },
  about: {
    title: "نبذة عني",
    p1: "أنا طالب في السنة الأولى بتخصص المعلوميات والتطوير الرقمي (IDD) في المدرسة العليا للتكنولوجيا بتطوان، ومطوّر ويب Full-Stack مستقل. أبني منتجات متكاملة من الواجهة إلى قاعدة البيانات.",
    p2: "منهجي: فهم الحاجة الحقيقية، تنظيم الوحدات، ثم تنفيذ حل واضح وموثوق وممتع في الاستعمال.",
    interests: ["التكنولوجيا", "الإبداع الرقمي", "التصوير الفوتوغرافي", "التجارب ثلاثية الأبعاد التفاعلية", "تطوير البرمجيات", "منتجات رقمية مفيدة"]
  },
  skills: { title: "المهارات", groups: [
    { n: "الواجهة الأمامية", d: "واجهات متجاوبة وتفاعلية.", t: ["HTML5", "CSS3", "JavaScript"] },
    { n: "الخلفية", d: "منطق التطبيق والربط مع الواجهة.", t: ["Python", "Flask"] },
    { n: "لغات البرمجة", d: "اللغات التي أستعملها يومياً.", t: ["JavaScript", "Python", "SQL"] },
    { n: "ثلاثي الأبعاد والتفاعل", d: "تجارب ثلاثية الأبعاد تفاعلية داخل المتصفح.", t: ["Three.js", "WebGL"] },
    { n: "قواعد البيانات", d: "تطبيقات مبنية على البيانات.", t: ["SQL"] },
    { n: "أدوات المكتب", d: "إتقان جيد جداً.", t: ["Microsoft Excel", "Microsoft Word", "Microsoft PowerPoint"] }
  ] },
  exp: {
    title: "الخبرة",
    role: "مطوّر ويب Full-Stack مستقل",
    period: "بداية يوليوز 2026 – بداية نونبر 2026",
    desc: "صمّمت وطوّرت بشكل مستقل نظام تسيير متعدد الوحدات لشركة حقيقية.",
    list: ["تصميم واجهات تطبيق التسيير", "تطوير وظائف الواجهة الأمامية", "منطق التطبيق ومكوّنات الخلفية", "العمل مع قواعد البيانات", "تنفيذ مسارات العمل المهنية", "تنظيم الوحدات وأدوار المستخدمين", "التقارير وميزات التسيير"],
    caveat: "الصفة: مطوّر مستقل. يصف هذا البند عمل تطوير أُنجز لفائدة الشركة؛ ولا يدّعي وظيفة بأجر ولا وضع كل وحدة قيد الإنتاج."
  },
  projects: {
    title: "المشاريع",
    lead: "لكل مشروع صفحة تفاصيل خاصة. العمل المنجز لشركة حقيقية، والنماذج التجريبية، والمشاريع الشخصية مفصولة بوضوح.",
    all: "الكل",
    prev: "المشروع السابق", next: "المشروع التالي",
    cats: { biz: "تطبيق مهني", proto: "نماذج ERP", edu: "التعليم", td: "ثلاثي الأبعاد وتفاعلي" },
    status: { real: "مشروع مستقل — شركة حقيقية", proto: "نموذج تجريبي للعرض", edu: "منصة تعليمية", interactive: "مشروع تفاعلي" },
    count: { one: "عُرض {n} مشروع", many: "عُرض {n} مشاريع" },
    open: "عرض التفاصيل",
    statusLabel: "الحالة", purpose: "الهدف", tech: "نظرة تقنية", feat: "الميزات الرئيسية", contrib: "مساهمتي", tools: "التقنيات",
    demo: "عرض مباشر", source: "الكود المصدري", video: "فيديو توضيحي",
    noShots: "لا تُنشر أي لقطة شاشة لهذا المشروع: الشكل أعلاه مجرد علامة بصرية.",
    shotOf: "لقطة {i} من {n}"
  },
  edu: { title: "التكوين", items: [
    { n: "المدرسة العليا للتكنولوجيا بتطوان", d: "المعلوميات والتطوير الرقمي (IDD) — السنة الأولى، جارية" },
    { n: "الباكالوريا", d: "العلوم الفيزيائية — 2025" }
  ] },
  lang: { title: "اللغات", items: [["العربية", "ممتاز"], ["الفرنسية", "جيد"], ["الإنجليزية", "متوسط"]] },
  contact: {
    title: "التواصل",
    lead: "مشروع، سؤال أو فرصة؟ راسلني.",
    email: "البريد الإلكتروني", phone: "الهاتف", loc: "الموقع", place: "تطوان، المغرب",
    name: "الاسم", mail: "بريدك الإلكتروني", msg: "الرسالة",
    send: "إرسال", copy: "نسخ الرسالة",
    note: "تصلني رسالتك عبر Formspree.",
    err: { required: "هذا الحقل إجباري.", email: "أدخل عنوان بريد إلكتروني صالحاً، مثل name@example.com." },
    st: {
      sending: "جارٍ الإرسال…", sent: "تم إرسال رسالتك. شكراً!", failed: "تعذر الإرسال. انسخ الرسالة وراسلني على {email}",
      opened: "من المفترض أن يفتح تطبيق البريد لديك والرسالة جاهزة. لم تُرسل الرسالة بعد: راجعها ثم أرسلها من تطبيق البريد. لم يُفتح شيء؟ استعمل «نسخ الرسالة» أو راسل {email}.",
      tooLong: "هذه الرسالة طويلة جداً بحيث لا يمكن تعبئتها مسبقاً في بريد إلكتروني. لم تُمحَ: استعمل «نسخ الرسالة» ثم أرسلها إلى {email}.",
      copied: "تم نسخ الرسالة. الصقها في بريد موجّه إلى {email}.",
      copyFail: "تعذّر النسخ تلقائياً. حدّد نص الرسالة وانسخه ثم راسل {email}.",
      invalid: "المرجو تصحيح الحقول المشار إليها."
    },
    copyHeader: "رسالة من {name} <{mail}>"
  }
}
};
