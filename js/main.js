(() => {
  "use strict";

  const translations = {
    en: {
      skip: "Skip to content",
      location: "Byumba · Gicumbi District · Rwanda",
      navHome: "Home", navIdentity: "Our identity", navProgrammes: "Programmes",
      navValues: "Values", navGallery: "School life", navAdmissions: "Admissions", navContact: "Contact",
      heroEyebrow: "Groupe Scolaire · Byumba",
      heroTitle: "Knowledge, education and purpose.",
      heroLead: "A school identity rooted in learning, character and contribution to the country.",
      heroPrimary: "Discover our identity", heroSecondary: "Explore programmes",
      photoCaption: "A glimpse of school life in Byumba",
      identityEyebrow: "Who we are", identityTitle: "The identity of our school",
      identityText: "Located in Byumba, Gicumbi District, Rwanda, the school’s identity is expressed through its educational purpose, its values and the community it serves.",
      identityPlaceLabel: "Our location",
      purposeEyebrow: "Our direction", purposeTitle: "Vision and mission",
      purposeIntro: "The school’s stated direction, presented first in its Kinyarwanda wording.",
      visionHeading: "Vision", missionHeading: "Mission",
      translationLabel: "Proposed English translation",
      visionTranslation: "To excel in knowledge and stand out in education and character formation, striving for the highest standards of achievement.",
      missionTranslation: "To nurture well-educated, confident and respectful girls who value themselves and contribute meaningfully to the development of their country.",
      translationCaveat: "English and French wording is provided as a proposed translation; the school should approve it before publication.",
      programmesEyebrow: "Learning pathways", programmesTitle: "Academic programmes",
      programmesIntro: "Programmes listed for the school. Confirm current availability and official programme names with the administration.",
      ordinaryLevel: "Ordinary Level", ordinaryDesc: "Ordinary Level programme.",
      scienceDesc: "Mathematics, Physics, Chemistry and Biology combination.",
      humanitiesDesc: "Mathematics, Physics, Economics and Geography combination.",
      nursingDesc: "Associate Nursing Program.",
      valuesEyebrow: "What guides us", valuesTitle: "Values and school motto",
      valueRespect: "Respect and self-respect", valuePatriotism: "Love for one's country",
      valueGod: "Respect for God", valuePurpose: "Working towards goals",
      mottoLabel: "Our motto",
      mottoTranslation: "Strive to become a capable and empowered individual, well educated, growing well and doing well.",
      galleryEyebrow: "Moments and memories", galleryTitle: "Life at Notre Dame du Bon Conseil",
      galleryIntro: "Photographs supplied by the school community.",
      admissionsEyebrow: "Joining the school", admissionsTitle: "Admissions information",
      admissionsText: "For current admission requirements, available places, documents and dates, please contact the school administration directly.",
      admissionsButton: "School contact information",
      contactEyebrow: "Get in touch", contactTitle: "Contact the school",
      contactNote: "Contact details and the precise school location will be added after confirmation by the administration.",
      footerStatement: "Knowledge, education and purpose in Byumba.", backToTop: "Back to top ↑"
    },
    fr: {
      skip: "Aller au contenu",
      location: "Byumba · District de Gicumbi · Rwanda",
      navHome: "Accueil", navIdentity: "Notre identité", navProgrammes: "Programmes",
      navValues: "Valeurs", navGallery: "Vie scolaire", navAdmissions: "Admissions", navContact: "Contact",
      heroEyebrow: "Groupe Scolaire · Byumba",
      heroTitle: "Savoir, éducation et engagement.",
      heroLead: "Une identité scolaire fondée sur l’apprentissage, le caractère et la contribution au pays.",
      heroPrimary: "Découvrir notre identité", heroSecondary: "Voir les programmes",
      photoCaption: "Un aperçu de la vie scolaire à Byumba",
      identityEyebrow: "Qui sommes-nous", identityTitle: "L’identité de notre école",
      identityText: "Située à Byumba, dans le district de Gicumbi au Rwanda, l’identité de l’école s’exprime à travers sa vocation éducative, ses valeurs et la communauté qu’elle sert.",
      identityPlaceLabel: "Notre emplacement",
      purposeEyebrow: "Notre orientation", purposeTitle: "Vision et mission",
      purposeIntro: "L’orientation déclarée de l’école, présentée d’abord dans sa formulation en kinyarwanda.",
      visionHeading: "Vision", missionHeading: "Mission",
      translationLabel: "Traduction française proposée",
      visionTranslation: "Exceller dans le savoir et se distinguer dans l’éducation et la formation du caractère, en visant les plus hauts niveaux de réussite.",
      missionTranslation: "Former des jeunes filles instruites, confiantes et respectueuses, conscientes de leur valeur et capables de contribuer de manière significative au développement de leur pays.",
      translationCaveat: "Les formulations en anglais et en français sont des traductions proposées. Elles doivent être approuvées par l’école avant publication.",
      programmesEyebrow: "Parcours d’apprentissage", programmesTitle: "Programmes académiques",
      programmesIntro: "Programmes répertoriés pour l’école. L’administration doit confirmer leur disponibilité actuelle et leurs appellations officielles.",
      ordinaryLevel: "Tronc commun (Ordinary Level)", ordinaryDesc: "Programme du niveau Ordinary Level.",
      scienceDesc: "Combinaison Mathématiques, Physique, Chimie et Biologie.",
      humanitiesDesc: "Combinaison Mathématiques, Physique, Économie et Géographie.",
      nursingDesc: "Programme de soins infirmiers associés (ANP).",
      valuesEyebrow: "Nos repères", valuesTitle: "Valeurs et devise de l’école",
      valueRespect: "Respect et estime de soi", valuePatriotism: "Amour de la patrie",
      valueGod: "Respect de Dieu", valuePurpose: "Agir en fonction d’objectifs",
      mottoLabel: "Notre devise",
      mottoTranslation: "S’efforcer de devenir une personne capable et épanouie, bien éduquée, qui grandit bien et agit bien.",
      galleryEyebrow: "Instants et souvenirs", galleryTitle: "La vie à Notre Dame du Bon Conseil",
      galleryIntro: "Photographies fournies par la communauté scolaire.",
      admissionsEyebrow: "Rejoindre l’école", admissionsTitle: "Informations sur les admissions",
      admissionsText: "Pour connaître les conditions d’admission, les places disponibles, les documents requis et les dates, veuillez contacter directement l’administration de l’école.",
      admissionsButton: "Coordonnées de l’école",
      contactEyebrow: "Restons en contact", contactTitle: "Contacter l’école",
      contactNote: "Les coordonnées et l’emplacement précis de l’école seront ajoutés après confirmation par l’administration.",
      footerStatement: "Savoir, éducation et engagement à Byumba.", backToTop: "Retour en haut ↑"
    }
  };

  const extraTranslations = {
    en: {
      schoolTag: "A community shaped by learning", programmeFeatureLabel: "Learning and discovery", programmeFeatureTitle: "Building knowledge for the future.", navLife: "School life", navGallery: "Gallery",
      heroEyebrow: "Groupe Scolaire · Byumba, Rwanda", heroOverline: "WELCOME TO",
      heroLead: "A school community committed to knowledge, strong character and meaningful contribution to society.",
      heroPrimary: "Discover our school", heroSecondary: "Explore school life", heroFootnote: "Learning · Character · Service",
      photoCaption: "A glimpse of the NDBC school community", scrollLabel: "SCROLL TO DISCOVER",
      identityEyebrow: "The school behind the name", identityTitle: "An identity guided by purpose.",
      identityLink: "Explore our vision and mission", introPhotoLabel: "A place to learn and grow",
      introPhotoText: "Discover the people, learning and shared experiences that make up the school community.",
      purposeIntro: "The school’s stated direction, presented first in its original Kinyarwanda wording.",
      programmesIntro: "Programmes listed for the school. Current availability and official programme names should be confirmed with the administration.",
      programmesTitle: "Academic programmes", valuesTitle: "Values that shape character.",
      lifeEyebrow: "Beyond the classroom", lifeTitle: "Learning is lived together.",
      lifeIntro: "Explore moments from the school community through photographs shared by the school.",
      activity01Label: "01 / SCHOOL COMMUNITY", activity01Title: "Shared experiences",
      activity02Label: "02 / SCHOOL EVENTS", activity02Title: "Coming together",
      activity03Label: "03 / LEARNING", activity03Title: "Learning spaces",
      activity04Label: "04 / COMMUNITY", activity04Title: "Moments that connect us",
      activityNote: "Activity names and descriptions will be expanded as the school confirms its extracurricular programme.",
      communityEyebrow: "Learning beyond lessons", communityTitle: "Growing through shared experience.",
      communityText: "School life is also shaped by the moments when students learn with one another, take part and contribute to their wider community.",
      communityLink: "See moments from school life", filterAll: "All moments", filterSchool: "School life",
      filterActivities: "Activities", filterEvents: "Events", filterLearning: "Learning",
      galleryPhoto1: "School community", galleryPhoto2: "School moments", galleryPhoto3: "Learning spaces",
      galleryPhoto4: "School activities", galleryPhoto5: "Together at school",
      galleryNote: "The gallery will grow as more school photographs are selected and published.",
      leadershipEyebrow: "School leadership", leadershipTitle: "A welcome from our leadership.",
      leadershipText: "A leadership profile and welcome message will be published here once the headmistress’s portrait, name and approved message are provided.",
      portraitPending: "Headmistress portrait to be added", leadershipNamePending: "Headmistress · Name and message to be confirmed",
      headmistressLabel: "Headmistress", contactNote: "For school enquiries, contact the headmistress using the number above. Further official contact details will be added when confirmed."
    },
    fr: {
      schoolTag: "Une communauté façonnée par l’apprentissage", programmeFeatureLabel: "Apprendre et découvrir", programmeFeatureTitle: "Construire les savoirs pour l’avenir.", navLife: "Vie scolaire", navGallery: "Galerie",
      heroEyebrow: "Groupe Scolaire · Byumba, Rwanda", heroOverline: "BIENVENUE À",
      heroLead: "Une communauté scolaire engagée envers le savoir, le développement du caractère et la contribution à la société.",
      heroPrimary: "Découvrir notre école", heroSecondary: "Explorer la vie scolaire", heroFootnote: "Apprentissage · Caractère · Service",
      photoCaption: "Un aperçu de la communauté scolaire de NDBC", scrollLabel: "FAITES DÉFILER POUR DÉCOUVRIR",
      identityEyebrow: "L’école derrière le nom", identityTitle: "Une identité guidée par une vocation.",
      identityLink: "Découvrir notre vision et notre mission", introPhotoLabel: "Un lieu pour apprendre et grandir",
      introPhotoText: "Découvrez les personnes, les apprentissages et les expériences partagées qui composent la communauté scolaire.",
      purposeIntro: "L’orientation déclarée de l’école, présentée d’abord dans sa formulation originale en kinyarwanda.",
      programmesIntro: "Programmes répertoriés pour l’école. Leur disponibilité actuelle et leurs appellations officielles doivent être confirmées par l’administration.",
      programmesTitle: "Programmes académiques", valuesTitle: "Des valeurs qui façonnent le caractère.",
      lifeEyebrow: "Au-delà de la salle de classe", lifeTitle: "L’apprentissage se vit ensemble.",
      lifeIntro: "Découvrez des moments de la communauté scolaire à travers les photographies fournies par l’école.",
      activity01Label: "01 / COMMUNAUTÉ SCOLAIRE", activity01Title: "Des expériences partagées",
      activity02Label: "02 / ÉVÉNEMENTS SCOLAIRES", activity02Title: "Se retrouver ensemble",
      activity03Label: "03 / APPRENTISSAGE", activity03Title: "Espaces d’apprentissage",
      activity04Label: "04 / COMMUNAUTÉ", activity04Title: "Des moments qui nous rapprochent",
      activityNote: "Les noms et descriptions des activités seront complétés lorsque l’école aura confirmé son programme extrascolaire.",
      communityEyebrow: "Apprendre au-delà des cours", communityTitle: "Grandir grâce aux expériences partagées.",
      communityText: "La vie scolaire se construit aussi dans les moments où les élèves apprennent ensemble, participent et contribuent à leur communauté.",
      communityLink: "Voir des moments de la vie scolaire", filterAll: "Tous les moments", filterSchool: "Vie scolaire",
      filterActivities: "Activités", filterEvents: "Événements", filterLearning: "Apprentissage",
      galleryPhoto1: "Communauté scolaire", galleryPhoto2: "Moments à l’école", galleryPhoto3: "Espaces d’apprentissage",
      galleryPhoto4: "Activités scolaires", galleryPhoto5: "Ensemble à l’école",
      galleryNote: "La galerie s’enrichira au fur et à mesure de la sélection et de la publication de nouvelles photographies.",
      leadershipEyebrow: "Direction de l’école", leadershipTitle: "Un mot de bienvenue de notre direction.",
      leadershipText: "Le profil de la direction et son message de bienvenue seront publiés ici après réception du portrait, du nom et du message approuvé de la directrice.",
      portraitPending: "Portrait de la directrice à ajouter", leadershipNamePending: "Directrice · Nom et message à confirmer",
      headmistressLabel: "Directrice", contactNote: "Pour toute demande concernant l’école, veuillez contacter la directrice au numéro indiqué. Les autres coordonnées officielles seront ajoutées après confirmation."
    }
  };

  const refinedTranslations = {
    en: {
      metaDescription: "Groupe Scolaire Notre Dame du Bon Conseil in Byumba, Rwanda: a school community committed to knowledge, strong character and service. Explore our programmes, values and school life.",
      identityTitle: "An identity guided<br>by <em>purpose.</em>",
      identityText: "Groupe Scolaire Notre Dame du Bon Conseil is a school in Byumba, Gicumbi District, Rwanda. Our identity is expressed through our educational purpose, the values we teach and the community we serve.",
      purposeIntro: "Our direction, presented first in its original Kinyarwanda wording.",
      translationLabel: "English translation",
      translationCaveat: "Translations are provided for convenience. The original Kinyarwanda wording is the school’s own.",
      pillar1T: "Knowledge", pillar1D: "Learning that builds real understanding and prepares students for what comes next.",
      pillar2T: "Character", pillar2D: "Respect for oneself, for others and for God shapes how we learn and how we live.",
      pillar3T: "Service", pillar3D: "Education with a purpose: to contribute meaningfully to the country.",
      programmesIntro: "Four pathways, each designed to help students build knowledge and prepare for what comes next.",
      ordinaryDesc: "A broad foundation across core subjects, building the skills every student needs to keep learning.",
      scienceDesc: "Mathematics, Physics, Chemistry and Biology, for students drawn to the natural sciences.",
      humanitiesDesc: "Mathematics, Physics, Economics and Geography, combining quantitative reasoning with the study of society and place.",
      nursingDesc: "The Associate Nursing Program (ANP): a pathway into the caring professions.",
      programmeFeatureTitle: "Building knowledge<br>for the future.",
      valuesTitle: "Values that shape<br><em>character.</em>", lifeTitle: "Learning is lived<br><em>together.</em>",
      activityNote: "More moments from school life are shared here throughout the year.",
      communityTitle: "Growing through<br><em>shared experience.</em>",
      galleryTitle: "Life at Notre Dame<br>du Bon Conseil",
      galleryNote: "New photographs published by the school appear in this gallery automatically.",
      leadershipTitle: "A welcome from our <em>leadership.</em>", portraitPending: "Headmistress",
      welcomeQuote: "Well educated, growing well, doing well.",
      welcomeP1: "Welcome to Notre Dame du Bon Conseil. Our school exists to help every girl grow in knowledge, in character and in confidence. Here, learning goes hand in hand with respect: for ourselves, for one another, for God and for our country.",
      welcomeP2: "We invite you to explore our programmes, meet our community through the gallery and reach out with any question. Whether you are a parent, a future student or a partner, you are welcome here.",
      welcomeSign: "— The Headmistress",
      admissionsText: "Families are warmly invited to get in touch. The administration will gladly explain available places, requirements, documents and dates.",
      step1T: "Get in touch", step1D: "Call the school administration to ask about available places.",
      step2T: "Learn the requirements", step2D: "The administration will explain the documents, dates and next steps.",
      step3T: "Prepare to join", step3D: "Complete the steps the school confirms with you.",
      contactTitle: "Start a conversation.",
      contactNote: "For enquiries about admissions or programmes, please call the headmistress using the number above. We will be glad to help.",
      mapLink: "View on map", footerExplore: "Explore", footerContact: "Contact"
    },
    fr: {
      metaDescription: "Groupe Scolaire Notre Dame du Bon Conseil à Byumba, Rwanda : une communauté scolaire engagée envers le savoir, la force de caractère et le service. Découvrez nos programmes, nos valeurs et la vie scolaire.",
      identityTitle: "Une identité guidée<br>par une <em>vocation.</em>",
      identityText: "Le Groupe Scolaire Notre Dame du Bon Conseil est une école de Byumba, dans le district de Gicumbi au Rwanda. Son identité s’exprime à travers sa vocation éducative, les valeurs qu’elle transmet et la communauté qu’elle sert.",
      purposeIntro: "Notre orientation, présentée d’abord dans sa formulation originale en kinyarwanda.",
      translationLabel: "Traduction française",
      translationCaveat: "Les traductions sont fournies à titre indicatif. La formulation originale en kinyarwanda est celle de l’école.",
      pillar1T: "Savoir", pillar1D: "Un apprentissage qui construit une vraie compréhension et prépare la suite.",
      pillar2T: "Caractère", pillar2D: "Le respect de soi, des autres et de Dieu façonne notre manière d’apprendre et de vivre.",
      pillar3T: "Service", pillar3D: "Une éducation tournée vers un but : contribuer de façon significative au pays.",
      programmesIntro: "Quatre parcours conçus pour aider les élèves à construire leurs savoirs et à préparer la suite.",
      ordinaryDesc: "Une base solide dans les matières fondamentales, pour acquérir les compétences nécessaires à la poursuite des études.",
      scienceDesc: "Mathématiques, Physique, Chimie et Biologie, pour les élèves attirés par les sciences de la nature.",
      humanitiesDesc: "Mathématiques, Physique, Économie et Géographie, alliant raisonnement quantitatif et étude de la société et de l’espace.",
      nursingDesc: "Le programme de soins infirmiers associés (ANP) : une voie vers les métiers du soin.",
      programmeFeatureTitle: "Construire les savoirs<br>pour l’avenir.",
      valuesTitle: "Des valeurs qui façonnent<br>le <em>caractère.</em>", lifeTitle: "L’apprentissage se vit<br><em>ensemble.</em>",
      activityNote: "D’autres moments de la vie scolaire seront partagés ici tout au long de l’année.",
      communityTitle: "Grandir grâce aux<br><em>expériences partagées.</em>",
      galleryTitle: "La vie à Notre Dame<br>du Bon Conseil",
      galleryNote: "Les nouvelles photographies publiées par l’école apparaissent automatiquement dans cette galerie.",
      leadershipTitle: "Un mot de bienvenue de notre <em>direction.</em>", portraitPending: "Directrice",
      welcomeQuote: "Bien éduqué, bien grandir, bien agir.",
      welcomeP1: "Bienvenue à Notre Dame du Bon Conseil. Notre école existe pour aider chaque jeune fille à grandir dans le savoir, le caractère et la confiance en soi. Ici, l’apprentissage va de pair avec le respect : de soi, des autres, de Dieu et de notre pays.",
      welcomeP2: "Nous vous invitons à découvrir nos programmes, à rencontrer notre communauté à travers la galerie et à nous contacter pour toute question. Parent, futur élève ou partenaire, vous êtes les bienvenus.",
      welcomeSign: "— La Directrice",
      admissionsText: "Les familles sont chaleureusement invitées à nous contacter. L’administration expliquera volontiers les places disponibles, les conditions, les documents et les dates.",
      step1T: "Prendre contact", step1D: "Appelez l’administration de l’école pour vous renseigner sur les places disponibles.",
      step2T: "Connaître les conditions", step2D: "L’administration vous expliquera les documents, les dates et les prochaines étapes.",
      step3T: "Préparer l’inscription", step3D: "Réalisez les démarches que l’école vous aura confirmées.",
      contactTitle: "Engageons la conversation.",
      contactNote: "Pour toute demande sur les admissions ou les programmes, veuillez appeler la directrice au numéro indiqué. Nous serons heureux de vous aider.",
      mapLink: "Voir sur la carte", footerExplore: "Explorer", footerContact: "Contact"
    }
  };

  let currentDictionary = {};
  const contentTranslations = {
    en: {
      navEvents: "Events", navStaff: "Our team",
      eventsEyebrow: "News & events", eventsTitle: "What’s happening<br>at <em>NDBC.</em>",
      eventsIntro: "Announcements, events and news from the school community.",
      eventsEmpty: "No announcements right now. Please check back soon.", eventsMore: "Show more",
      typeEvent: "Event", typeAnnouncement: "Announcement", typeNews: "News",
      staffEyebrow: "Our people", staffTitle: "The team behind<br>the <em>school.</em>",
      staffIntro: "Meet the people who guide and support our students.", headmistressLabel: "Headmistress"
    },
    fr: {
      navEvents: "Événements", navStaff: "Notre équipe",
      eventsEyebrow: "Actualités et événements", eventsTitle: "Ce qui se passe<br>à <em>NDBC.</em>",
      eventsIntro: "Annonces, événements et actualités de la communauté scolaire.",
      eventsEmpty: "Aucune annonce pour le moment. Revenez bientôt.", eventsMore: "Voir plus",
      typeEvent: "Événement", typeAnnouncement: "Annonce", typeNews: "Actualité",
      staffEyebrow: "Notre équipe", staffTitle: "L’équipe qui fait<br>vivre l’<em>école.</em>",
      staffIntro: "Faites connaissance avec les personnes qui guident et soutiennent nos élèves.", headmistressLabel: "Directrice"
    }
  };

  function setLanguage(language) {
    const selected = translations[language] ? language : "en";
    document.documentElement.lang = selected;
    // Later layers intentionally override earlier ones. Strings are authored here (trusted), so HTML is allowed where marked.
    const dictionary = { ...translations[selected], ...extraTranslations[selected], ...refinedTranslations[selected], ...contentTranslations[selected] };
    currentDictionary = dictionary;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const value = dictionary[element.dataset.i18n];
      if (typeof value !== "string") return;
      if (element.hasAttribute("data-i18n-html")) element.innerHTML = value;
      else element.textContent = value;
    });

    document.querySelector('meta[name="description"]')?.setAttribute("content", dictionary.metaDescription);

    document.querySelectorAll("[data-language]").forEach((button) => {
      const active = button.dataset.language === selected;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    try { localStorage.setItem("ndbc-language", selected); } catch (_) { /* Storage may be unavailable. */ }
    document.dispatchEvent(new CustomEvent("ndbc:language", { detail: selected }));
  }

  function initNavigation() {
    const toggle = document.querySelector(".mobile-toggle");
    const menu = document.querySelector("#primary-navigation");
    if (!toggle || !menu) return;

    const closeMenu = () => {
      menu.classList.remove("is-open");
      document.body.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
    };

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      menu.classList.toggle("is-open", !isOpen);
      document.body.classList.toggle("menu-open", !isOpen);
      toggle.setAttribute("aria-expanded", String(!isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    });

    menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", () => {
      if (window.matchMedia("(min-width: 1041px)").matches) closeMenu();
    });
  }


  function initScrollEffects() {
    const navbar = document.querySelector(".navbar");
    const revealItems = document.querySelectorAll(".reveal");
    revealItems.forEach((item) => {
      const siblings = [...item.parentElement.children].filter((child) => child.classList.contains("reveal"));
      item.style.setProperty("--d", `${Math.min(siblings.indexOf(item), 5) * 90}ms`);
    });
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    } else {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            setTimeout(() => entry.target.style.removeProperty("--d"), 1600);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
      revealItems.forEach((item) => revealObserver.observe(item));
    }
    const navLinks = [...document.querySelectorAll("#primary-navigation a[href^='#']")];
    const sections = navLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
    if ("IntersectionObserver" in window) {
      const activeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => link.classList.toggle("is-current", link.getAttribute("href") === `#${entry.target.id}`));
        });
      }, { rootMargin: "-30% 0px -60% 0px" });
      sections.forEach((section) => activeObserver.observe(section));
    }
    const updateHeader = () => navbar?.classList.toggle("is-scrolled", window.scrollY > 20);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  function initGallery() {
    const gallery = document.querySelector("#school-gallery");
    const dialog = document.querySelector(".lightbox");
    if (!gallery || !dialog) return;

    const filters = [...document.querySelectorAll(".filter-button")];
    const modalImage = dialog.querySelector(".lightbox-image");
    const modalCaption = dialog.querySelector(".lightbox-caption");
    let activeFilter = "all";
    let visibleItems = [];
    let activeIndex = 0;
    let lastTrigger = null;

    const allItems = () => [...gallery.querySelectorAll(".gallery-item")];
    const applyFilter = (filter = activeFilter) => {
      activeFilter = filter;
      const items = allItems();
      visibleItems = items.filter((item) => filter === "all" || item.dataset.category === filter);
      items.forEach((item) => { item.hidden = !visibleItems.includes(item); });
      filters.forEach((button) => {
        const active = button.dataset.filter === filter;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
    };

    const showImage = (index) => {
      if (!visibleItems.length) return;
      activeIndex = (index + visibleItems.length) % visibleItems.length;
      const trigger = visibleItems[activeIndex];
      const img = trigger.querySelector("img");
      if (!img || !modalImage) return;
      modalImage.src = trigger.dataset.full || img.currentSrc || img.src;
      modalImage.alt = img.alt;
      if (modalCaption) modalCaption.textContent = `${trigger.querySelector(".gallery-caption")?.textContent || img.alt}  ·  ${activeIndex + 1} / ${visibleItems.length}`;
    };

    const bindGalleryItems = () => {
      allItems().forEach((button) => {
        if (button.dataset.lightboxBound === "true") return;
        button.dataset.lightboxBound = "true";
        button.addEventListener("click", () => {
          applyFilter(activeFilter);
          visibleItems = visibleItems.length ? visibleItems : allItems();
          lastTrigger = button;
          showImage(visibleItems.indexOf(button));
          if (typeof dialog.showModal === "function") dialog.showModal();
          else dialog.setAttribute("open", "");
        });
      });
    };

    filters.forEach((button) => button.addEventListener("click", () => applyFilter(button.dataset.filter)));
    dialog.querySelector(".lightbox-close")?.addEventListener("click", () => dialog.close());
    dialog.querySelector(".lightbox-prev")?.addEventListener("click", () => showImage(activeIndex - 1));
    dialog.querySelector(".lightbox-next")?.addEventListener("click", () => showImage(activeIndex + 1));
    dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") { event.preventDefault(); showImage(activeIndex - 1); }
      if (event.key === "ArrowRight") { event.preventDefault(); showImage(activeIndex + 1); }
    });
    dialog.addEventListener("close", () => lastTrigger?.focus());
    let touchX = null;
    dialog.addEventListener("touchstart", (event) => { touchX = event.changedTouches[0].clientX; }, { passive: true });
    dialog.addEventListener("touchend", (event) => {
      if (touchX === null) return;
      const dx = event.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) > 50) showImage(activeIndex + (dx < 0 ? 1 : -1));
    }, { passive: true });

    bindGalleryItems();
    applyFilter("all");

    // The build script converts Decap's JSON folder collection into this static manifest.
    // The site remains usable with the curated gallery if the manifest is absent or empty.
    fetch("assets/data/cms-gallery.json", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : [])
      .then((entries) => {
        if (!Array.isArray(entries)) return;
        entries.forEach((entry) => {
          const title = String(entry.title || "School photograph").trim().slice(0, 140);
          const caption = String(entry.caption || title).trim().slice(0, 240);
          const category = ["school", "activities", "events", "learning"].includes(entry.category) ? entry.category : "school";
          const rawImage = String(entry.image || "").trim().replace(/^\/+/, "");
          if (!/^images\/gallery\/[A-Za-z0-9._/-]+$/.test(rawImage) || rawImage.includes("..")) return;
          const imagePath = `/${rawImage}`;
          const button = document.createElement("button");
          button.type = "button";
          button.className = "gallery-item cms-gallery-item";
          button.dataset.category = category;
          button.dataset.full = imagePath;
          button.setAttribute("aria-label", `Open photograph: ${title}`);
          const image = document.createElement("img");
          image.src = imagePath;
          image.alt = title;
          image.loading = "lazy";
          image.decoding = "async";
          const label = document.createElement("span");
          label.className = "gallery-caption";
          label.textContent = caption;
          const open = document.createElement("span");
          open.className = "gallery-open";
          open.setAttribute("aria-hidden", "true");
          open.textContent = "↗";
          button.append(image, label, open);
          gallery.append(button);
        });
        bindGalleryItems();
        applyFilter(activeFilter);
      })
      .catch(() => { /* Curated gallery remains available when CMS data is unavailable. */ });
  }

  function initSmoothScroll() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = null;
    const stop = () => { if (frame) { cancelAnimationFrame(frame); frame = null; } };
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const scrollToY = (targetY) => {
      stop();
      const start = window.scrollY;
      const distance = targetY - start;
      if (reduce || Math.abs(distance) < 4) { window.scrollTo(0, targetY); return; }
      const duration = Math.min(1100, Math.max(550, Math.abs(distance) * 0.45));
      const t0 = performance.now();
      const step = (now) => {
        const progress = Math.min((now - t0) / duration, 1);
        window.scrollTo(0, start + distance * ease(progress));
        frame = progress < 1 ? requestAnimationFrame(step) : null;
      };
      frame = requestAnimationFrame(step);
    };
    ["wheel", "touchstart", "keydown"].forEach((type) => window.addEventListener(type, stop, { passive: true }));
    document.addEventListener("click", (event) => {
      const link = event.target.closest && event.target.closest('a[href^="#"]');
      if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const hash = link.getAttribute("href");
      if (hash === "#top" || hash === "#home") {
        event.preventDefault();
        scrollToY(0);
        history.replaceState(null, "", hash === "#home" ? "#home" : location.pathname + location.search);
        return;
      }
      let target = null;
      try { target = hash.length > 1 ? document.querySelector(hash) : null; } catch (_) { /* Invalid selector. */ }
      if (!target) return;
      event.preventDefault();
      const navHeight = document.querySelector(".navbar")?.offsetHeight || 78;
      scrollToY(Math.max(0, target.getBoundingClientRect().top + window.scrollY - navHeight + 1));
      history.replaceState(null, "", hash);
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  }

  function initScrollFX() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bar = document.querySelector(".scroll-progress span");
    const toTop = document.querySelector(".to-top");
    const layers = [...document.querySelectorAll("[data-parallax]")];
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      if (toTop) toTop.classList.toggle("is-shown", y > 700);
      if (reduce || window.innerWidth < 900) return;
      layers.forEach((layer) => {
        const rect = layer.parentElement.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        const limit = rect.height * 0.08;
        const raw = (rect.top + rect.height / 2 - window.innerHeight / 2) * (parseFloat(layer.dataset.parallax) || 0);
        const offset = Math.max(-limit, Math.min(limit, raw));
        layer.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(${layer.dataset.scale || 1})`;
      });
    };
    const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    update();
  }

  function initContent() {
    const state = { site: {}, events: [], staff: [] };
    let shown = 6;
    const $ = (selector) => document.querySelector(selector);
    const lang = () => (document.documentElement.lang === "fr" ? "fr" : "en");
    const text = (key) => currentDictionary[key] || "";
    const pick = (record, field) => (lang() === "fr" && record[`${field}_fr`]) || record[field] || "";
    const imageUrl = (value) => {
      const p = String(value || "").trim().replace(/^\/+/, "");
      return /^images\/(gallery|events|staff|site)\/[A-Za-z0-9._/-]+$/.test(p) && !p.includes("..") ? `/${p}` : "";
    };
    const el = (tag, className, content) => {
      const node = document.createElement(tag);
      if (className) node.className = className;
      if (content) node.textContent = content;
      return node;
    };
    const mono = (label) => { const m = el("span", "portrait-monogram", label); m.setAttribute("aria-hidden", "true"); return m; };
    const picture = (src, alt) => { const img = el("img"); img.src = src; img.alt = alt; img.loading = "lazy"; img.decoding = "async"; return img; };
    const time = (event) => Date.parse(event.date) || 0;
    const formatDate = (iso, withTime) => {
      if (!iso) return "";
      try {
        return new Intl.DateTimeFormat(lang() === "fr" ? "fr-FR" : "en-GB",
          { dateStyle: "long", ...(withTime ? { timeStyle: "short" } : {}), timeZone: "Africa/Kigali" }).format(new Date(iso));
      } catch (_) { return ""; }
    };
    const typeLabel = (type) => text(type === "event" ? "typeEvent" : type === "announcement" ? "typeAnnouncement" : "typeNews");

    const meta = (event) => {
      const row = el("div", "event-meta");
      row.append(el("span", `event-badge${event.type === "event" ? " is-event" : ""}`, typeLabel(event.type)));
      const when = formatDate(event.date, event.type === "event");
      if (when) row.append(el("span", "", when));
      return row;
    };

    const dialog = $(".event-dialog");
    const openEvent = (event) => {
      if (!dialog) return;
      const media = dialog.querySelector(".event-dialog-media");
      const cover = imageUrl(event.image);
      media.replaceChildren(...(cover ? [picture(cover, pick(event, "title"))] : []));
      dialog.querySelector(".event-meta").replaceWith(meta(event));
      dialog.querySelector("h3").textContent = pick(event, "title");
      const where = dialog.querySelector(".event-where");
      where.textContent = event.location ? `📍 ${event.location}` : "";
      where.hidden = !event.location;
      const body = pick(event, "body") || pick(event, "summary");
      dialog.querySelector(".event-dialog-text").replaceChildren(
        ...body.split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean).map((part) => el("p", "", part)));
      if (typeof dialog.showModal === "function") dialog.showModal(); else dialog.setAttribute("open", "");
    };
    dialog?.querySelector(".event-dialog-close")?.addEventListener("click", () => dialog.close());
    dialog?.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });

    const renderEvents = () => {
      const list = $("#events-list"), empty = $("#events-empty"), more = $("#events-more");
      if (!list) return;
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const upcoming = state.events.filter((e) => e.type === "event" && time(e) >= today.getTime()).sort((a, b) => time(a) - time(b));
      const rest = state.events.filter((e) => !upcoming.includes(e)).sort((a, b) => time(b) - time(a));
      const ordered = [...upcoming, ...rest];
      list.replaceChildren(...ordered.slice(0, shown).map((event) => {
        const card = el("button", "event-card");
        card.type = "button";
        const media = el("div", "event-media");
        const cover = imageUrl(event.image);
        media.append(cover ? picture(cover, "") : mono("NDBC"));
        const body = el("div", "event-body");
        body.append(meta(event), el("h3", "", pick(event, "title")));
        const summary = pick(event, "summary");
        if (summary) body.append(el("p", "", summary));
        if (event.location) body.append(el("p", "event-where", `📍 ${event.location}`));
        card.append(media, body);
        card.addEventListener("click", () => openEvent(event));
        return card;
      }));
      empty.hidden = ordered.length > 0;
      more.hidden = ordered.length <= shown;
    };
    $("#events-more")?.addEventListener("click", () => { shown += 6; renderEvents(); });

    const renderStaff = () => {
      const section = $("#staff"), grid = $("#staff-grid"), link = $("#footer-staff");
      if (!section || !grid) return;
      const people = [...state.staff].sort((a, b) => (a.order ?? 100) - (b.order ?? 100) || String(a.name).localeCompare(String(b.name)));
      section.hidden = people.length === 0;
      if (link) link.hidden = people.length === 0;
      grid.replaceChildren(...people.map((person) => {
        const card = el("article", "staff-card");
        const figure = el("figure", "staff-photo");
        const photo = imageUrl(person.photo);
        figure.append(photo ? picture(photo, person.name) : mono(String(person.name).split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase()));
        const info = el("div", "staff-info");
        info.append(el("h3", "", person.name));
        const role = pick(person, "role"); if (role) info.append(el("p", "staff-role", role));
        const bio = pick(person, "bio"); if (bio) info.append(el("p", "staff-bio", bio));
        card.append(figure, info);
        return card;
      }));
    };

    const applySite = () => {
      const s = state.site;
      const set = (key, field) => { const value = pick(s, field); const node = $(`[data-i18n="${key}"]`); if (value && node) node.textContent = value; };
      set("heroLead", "hero_lead"); set("welcomeQuote", "welcome_quote"); set("admissionsText", "admissions_text"); set("contactNote", "contact_note");
      const message = pick(s, "welcome_message");
      const body = $(".welcome-body");
      if (message && body) body.replaceChildren(...message.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean).map((p) => el("p", "", p)));
      if (s.headmistress_name) {
        $("#leader-name").textContent = s.headmistress_name;
        $("#leader-role").textContent = `${text("headmistressLabel")} · Groupe Scolaire Notre Dame du Bon Conseil`;
        const sign = $('[data-i18n="welcomeSign"]'); if (sign) sign.textContent = `— ${s.headmistress_name}`;
      }
      const bar = $("#notice-bar"), notice = pick(s, "notice");
      let dismissed = false;
      try { dismissed = sessionStorage.getItem("ndbc-notice") === (s.notice || ""); } catch (_) { /* ignore */ }
      if (bar) { $("#notice-text").textContent = notice; bar.hidden = !notice || dismissed; }
    };
    $("#notice-close")?.addEventListener("click", () => {
      $("#notice-bar").hidden = true;
      try { sessionStorage.setItem("ndbc-notice", state.site.notice || ""); } catch (_) { /* ignore */ }
    });

    const applyMedia = () => {
      const s = state.site;
      const hero = imageUrl(s.hero_image), heroImg = $(".hero-visual img");
      if (hero && heroImg) { heroImg.src = hero; if (s.hero_image_alt) heroImg.alt = s.hero_image_alt; }
      const portrait = imageUrl(s.headmistress_photo), placeholder = $(".leadership-image-placeholder");
      if (portrait && placeholder) { const img = picture(portrait, s.headmistress_name || "Headmistress"); img.className = "leader-photo"; img.loading = "eager"; placeholder.replaceWith(img); }
      if (/^\+?[0-9 ()-]{7,24}$/.test(s.phone || "")) {
        const digits = s.phone.replace(/[^\d+]/g, "");
        document.querySelectorAll("[data-phone]").forEach((a) => a.setAttribute("href", `tel:${digits}`));
        document.querySelectorAll("[data-phone-text]").forEach((a) => { a.textContent = s.phone; });
      }
      if (/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(s.email || "")) {
        const row = $("#contact-email"), link = el("a", "contact-phone", s.email);
        link.href = `mailto:${s.email}`; row.replaceChildren(link); row.hidden = false;
      }
      if (s.address) $("#contact-address").textContent = s.address;
    };

    const renderAll = () => { applySite(); renderEvents(); renderStaff(); };
    const load = (file, fallback) => fetch(`assets/data/${file}`, { cache: "no-store" }).then((r) => (r.ok ? r.json() : fallback)).catch(() => fallback);
    document.addEventListener("ndbc:language", renderAll);
    Promise.all([load("site.json", {}), load("events.json", []), load("staff.json", [])]).then(([site, events, staff]) => {
      state.site = site && typeof site === "object" && !Array.isArray(site) ? site : {};
      state.events = Array.isArray(events) ? events.filter((e) => e && e.title) : [];
      state.staff = Array.isArray(staff) ? staff.filter((p) => p && p.name) : [];
      applyMedia();
      renderAll();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    let preferredLanguage = "en";
    try {
      const saved = localStorage.getItem("ndbc-language");
      if (saved && translations[saved]) preferredLanguage = saved;
    } catch (_) { /* Use English when storage is unavailable. */ }

    document.querySelectorAll("[data-language]").forEach((button) => {
      button.addEventListener("click", () => setLanguage(button.dataset.language));
    });

    setLanguage(preferredLanguage);
    initNavigation();
    initScrollEffects();
    initGallery();
    initSmoothScroll();
    initScrollFX();
    initContent();

    const year = document.querySelector("#current-year");
    if (year) year.textContent = String(new Date().getFullYear());
  });
})();
