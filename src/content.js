// Textes du site, par langue. scripts/build.js génère index.html (fr) et en/index.html (en)
// à partir de src/index.html. Chaque clé doit exister dans les deux langues.
// Les clés se terminant par « Html » sont insérées telles quelles (balisage permis).

const FORM_URL =
  'https://forms.office.com/Pages/ResponsePage.aspx?id=WnCDb8h7N0iDQf3lxLt-ZJmnwjJlQ-FKgwnmMO-pVm9UREtBUklOVjJONjFDWlQxVjNURUZFWDVPTS4u';

// Landing pages de la plateforme (nom de code : Argumently), hébergées sur HubSpot, une par langue.
const ARGUMENTLY_URLS = {
  fr: 'https://platform.artifici.ai/fr-ca/argumently',
  en: 'https://platform.artifici.ai/en-ca/platform',
};
// Section du formulaire de demande de démonstration sur ces pages : les boutons « Demander une démonstration » y mènent directement.
const DEMO_ANCHORS = { fr: '#demande', en: '#request' };

const shared = {
  formUrl: FORM_URL,
  linkedinUrl: 'https://www.linkedin.com/company/artifici',
  githubUrl: 'https://github.com/ArtificiAI',
};

export default {
  fr: {
    ...shared,
    argumentlyUrl: ARGUMENTLY_URLS.fr,
    demoUrl: ARGUMENTLY_URLS.fr + DEMO_ANCHORS.fr,
    // Sententiae : moteur d’intelligence argumentative d’Artifici (page du site; sententiae.ai y redirige).
    sententiaeUrl: '/fr/sententiae/',
    metaTitle: 'Artifici | Intelligence collective, IA et aide à la décision',
    metaDescription:
      'Artifici développe des technologies d’IA qui aident les organisations à mobiliser leurs expertises, à rapprocher les points de vue et à décider de façon traçable.',
    ogLocale: 'fr_CA',
    ogImage: 'https://artifici.ai/img/og-cover.jpg?v=2',
    ogImageAlt: 'Artifici — Transformez l’intelligence collective de vos équipes en décisions éclairées.',
    // Données structurées (schema.org) : description de l’organisation et domaines d’expertise.
    orgDescription:
      'Entreprise technologique québécoise qui met l’intelligence artificielle au service de l’intelligence collective et de la décision : plateforme collaborative d’aide à la décision et services-conseil en IA.',
    knowsAbout: [
      'Intelligence artificielle appliquée',
      'Traitement du langage naturel',
      'Argument mining',
      'Argument mapping',
      'Aide à la décision collaborative',
      'Intelligence collective',
    ],

    skipLink: 'Aller au contenu',
    homeLabel: 'Artifici — accueil',
    mainNavLabel: 'Navigation principale',
    langNavLabel: 'Langue',
    themeLabel: 'Thème sombre',
    menuLabel: 'Menu',
    newTab: '(s’ouvre dans un nouvel onglet)',

    navCompany: 'L’entreprise',
    navProduct: 'Plateforme',
    navServices: 'Services',
    navTeam: 'L’équipe',
    navContact: 'Contact',
    // Anciennes ancres de l’accueil (une page par section désormais) : redirigées vers la page correspondante.
    anchorCompany: 'entreprise',
    anchorPlatform: 'plateforme',
    anchorServices: 'services',
    anchorTeam: 'equipe',
    anchorContact: 'contact',
    anchorSovereignty: 'souverainete',

    // Mots-clés au-dessus du titre (termes anglais conservés : ce sont ceux reconnus dans le domaine).
    heroTags: ['IA appliquée', 'NLP', 'Argument mining', 'Argument mapping', 'Aide à la décision'],
    heroTitleHtml:
      'Transformez l’<span class="text-accent">intelligence collective</span> de vos équipes en décisions <span class="underline decoration-amber-500 decoration-4 underline-offset-8">éclairées</span>.',
    heroSubtitle:
      'Artifici aide les organisations à analyser leurs commentaires, leurs échanges et leurs données textuelles pour faire émerger les signaux utiles à la décision.',
    heroCtaPrimary: 'Découvrir la plateforme',
    heroCtaSecondary: 'Discuter de votre projet',

    companyTitle: 'L’entreprise',
    companyBody:
      'Artifici est une entreprise technologique québécoise. Elle met l’intelligence artificielle, le traitement du langage naturel et l’analyse argumentative au service de l’intelligence collective et des décisions des organisations.',
    whyTitle: 'Pourquoi Artifici\u00a0?',
    why1: 'Au-delà de l’analyse de sentiments',
    why1d: 'L’analyse argumentative fait ressortir les positions, les réserves et les conditions, pas seulement le ton.',
    why2: 'Décisions mieux informées',
    why2d: 'Tableaux clairs et priorisation des options selon les faits observés.',
    why3: 'Déploiement adapté aux réalités organisationnelles',
    why3d: 'Méthodes pragmatiques alignées sur vos processus, vos équipes et vos contraintes.',
    missionTitle: 'Notre mission',
    missionStatement: 'Mettre au premier plan ce que les gens ont en commun.',
    missionBody:
      'Depuis 2017, Artifici s’intéresse à la manière dont l’intelligence artificielle peut aider à mieux comprendre les points de vue et à valoriser l’intelligence collective. Nous croyons que les différences d’opinions sont une richesse lorsqu’elles peuvent être comprises, examinées et mises en perspective. Notre ambition\u00a0: permettre aux organisations de mobiliser cette richesse à grande échelle.',

    productTitle: 'Notre plateforme',
    productBody:
      'Une plateforme collaborative d’aide à la décision conçue pour valoriser l’intelligence collective, structurer les options, suivre les objections et conserver l’historique des décisions. Elle intègre nativement l’argument mining et l’argument mapping, et la souveraineté numérique fait partie de sa conception dès le départ.',
    benefit1: 'Performance décisionnelle accrue',
    benefit1a: 'Amélioration de la qualité et de l’efficience décisionnelle',
    benefit1b: 'Réduction du temps en réunion',
    benefit1c: 'Suivi des décisions en continu',
    benefit2: 'Intelligence collective valorisée',
    benefit2a: 'Mettre en valeur l’intelligence collaborative de vos équipes',
    benefit2b: 'Cohérence entre les paliers de décision',
    benefit2c: 'Transparence du processus décisionnel',
    benefit3: 'Décisions traçables et historiques',
    benefit3a: 'Traçabilité des décisions',
    benefit3b: 'Historisation des décisions',
    productEngineBefore: 'Propulsée par',
    productEngineAfter: ', le moteur d’intelligence argumentative d’Artifici.',
    // Sententiae : décrire ce qu’il fait et ses propriétés, jamais ses mécanismes internes (secret d’entreprise).
    productEngineDetail:
      'Il combine des modèles d’apprentissage machine spécialisés, développés par Artifici, et des modèles de langage, pour une analyse stable, reliée aux passages sources et validée par les personnes concernées.',
    productCta: 'Découvrir la plateforme',
    productName: 'Plateforme collaborative d’aide à la décision',
    productCompareLink: 'Comparer avec Microsoft 365 + Copilot',
    engineDescription:
      'Moteur d’intelligence argumentative d’Artifici : il combine des modèles d’apprentissage machine spécialisés et des modèles de langage pour transformer les contributions humaines en structures de raisonnement claires et traçables.',
    // Sécurité et souveraineté (accueil) : court, sans nommer de fournisseur. Zero Data Retention seulement
    // dans le forfait Entreprise dédié (pas dans le forfait de base mutualisé).
    sovereigntyTitle: 'Sécurité et souveraineté numérique',
    sovereigntyBody: 'Conçue dès le départ pour la souveraineté numérique.',
    sovereignty1: 'Hébergement au choix',
    sovereignty1d: 'Au Canada ou chez le fournisseur infonuagique de votre choix.',
    sovereignty2: 'Sans conservation des données',
    sovereignty2dHtml: `Forfait Entreprise dédié\u00a0: les contenus transmis à <a href="/fr/sententiae/" class="font-medium text-primary-600 underline decoration-amber-500 underline-offset-4 hover:text-primary-500 dark:text-amber-400 dark:hover:text-amber-300">Sententiae</a> ne sont pas conservés (Zero Data Retention).`,
    sovereignty3: 'La décision reste humaine',
    sovereignty3d: 'L’IA structure les contributions. Les personnes habilitées décident.',
    // Page Sententiae (/fr/sententiae/) : contenu repris de sententiae.ai, qui redirige ici.
    navSententiae: 'Sententiae',
    sententiaeMetaTitle: 'Sententiae, moteur d’intelligence argumentative | Artifici',
    sententiaeMetaDescription:
      'Sententiae, le moteur d’intelligence argumentative d’Artifici : structurez le raisonnement humain au cœur de vos plateformes.',
    sentEyebrow: 'Technologie',
    sentTitle: 'Le moteur',
    sentTitleHighlight: 'd’intelligence argumentative',
    sentTitleAfter: 'd’Artifici',
    sentLead:
      'Sententiae transforme les contributions humaines en structures de raisonnement claires et exploitables, prêtes à éclairer la décision.',
    sentIntro:
      'Développé par Artifici, Sententiae est le moteur de notre plateforme collaborative d’aide à la décision. Il alimente aussi nos plateformes d’intelligence collective et d’orchestration humain-IA, ainsi que certaines solutions de nos partenaires.',
    sentPartnerCta: 'Discuter d’un partenariat',
    sentWhatTitle: 'Ce que fait Sententiae',
    sentWhat1: 'Comprendre les échanges',
    sentWhat1d:
      'Sententiae analyse les discussions, commentaires, documents et contributions libres pour en extraire les idées, tensions et signaux de décision.',
    sentWhat2: 'Structurer le raisonnement',
    sentWhat2d:
      'Le moteur convertit le langage naturel en représentations structurées et traçables, utiles pour comprendre les positions, comparer les options et conserver la mémoire des décisions.',
    sentWhat3: 'Augmenter l’intelligence collective',
    sentWhat3d:
      'Sententiae aide les organisations à mieux capter, organiser et valoriser les contributions humaines dans leurs processus de décision.',
    sentWhyTitle: 'Pourquoi Sententiae',
    sentWhyQuote: 'Les outils d’IA génèrent du texte. Sententiae structure le raisonnement.',
    sentWhyBody:
      'Le moteur combine des modèles d’apprentissage machine spécialisés, développés par Artifici, et des modèles de langage pour produire une intelligence argumentative plus claire, plus explicable et plus réutilisable.',
    sentDomainsTitle: 'Domaines d’application',
    sentDomains: [
      'Aide à la décision collaborative',
      'Intelligence collective',
      'Consultation et délibération',
      'Gouvernance organisationnelle',
      'Analyse de commentaires',
      'Priorisation d’options',
      'Mémoire décisionnelle',
      'Orchestration humain-IA',
    ],
    sentTechTitle: 'Une technologie Artifici',
    sentTechBody:
      'Sententiae est une technologie propriétaire développée par Les Services en ligne Artifici inc., entreprise canadienne spécialisée en intelligence artificielle, orchestration IA, intelligence collective et systèmes d’aide à la décision.',
    sentTechZdr:
      'Avec le forfait Entreprise dédié de la plateforme collaborative d’aide à la décision, les contenus transmis à Sententiae ne sont pas conservés (Zero Data Retention).',
    sentClosingTitle: 'Structurez le raisonnement humain au cœur de vos plateformes.',
    sentClosingBody: 'Vous souhaitez intégrer Sententiae à vos plateformes ou explorer un partenariat ? Écrivez-nous.',

    // Une page par entrée du menu : titre et description de la page, titre de l’en-tête (« highlight » = souligné orange).
    companyMetaTitle: 'L’entreprise | Artifici',
    companyMetaDescription:
      'Artifici, entreprise technologique québécoise fondée en 2017 : IA, traitement du langage naturel et analyse argumentative au service de l’intelligence collective.',
    companyHeroHtml: 'Une entreprise québécoise d’<span class="highlight">IA appliquée</span>, depuis 2017.',
    companyTeamLink: 'Rencontrer l’équipe',
    platformMetaTitle: 'Plateforme collaborative d’aide à la décision | Artifici',
    platformMetaDescription:
      'Structurez les options, suivez les objections et conservez l’historique des décisions avec la plateforme collaborative d’aide à la décision d’Artifici.',
    platformHeroHtml: 'Une plateforme collaborative d’<span class="highlight">aide à la décision</span>.',
    platformBenefitsTitle: 'Ce que la plateforme apporte',
    platformEngineTitle: 'Propulsée par Sententiae',
    platformEngineLink: 'Découvrir Sententiae',
    platformCompareTitle: 'Comment se compare-t-elle ?',
    servicesMetaTitle: 'Services-conseil en IA et NLP | Artifici',
    servicesMetaDescription:
      'Audit, prototypes, fine-tuning, MLOps et formation : Artifici accompagne vos équipes pour transformer vos données textuelles en enseignements exploitables.',
    servicesHeroHtml: 'Services-conseil en <span class="highlight">IA et NLP</span>.',
    servicesStepsTitle: 'De l’audit au déploiement',
    teamMetaTitle: 'L’équipe | Artifici',
    teamMetaDescription: 'Les trois cofondateurs d’Artifici, passionnés par l’intelligence artificielle, les données et l’entrepreneuriat.',
    teamHeroHtml: 'Les personnes derrière <span class="highlight">Artifici</span>.',
    teamFoundersTitle: 'Les cofondateurs',
    contactMetaTitle: 'Nous contacter | Artifici',
    contactMetaDescription:
      'Demandez une démonstration de la plateforme collaborative d’aide à la décision ou écrivez-nous pour un projet de services-conseil en IA.',
    contactHeroHtml: 'Parlons de votre <span class="highlight">projet</span>.',
    contactDemoText: 'Voyez la plateforme à l’œuvre sur un sujet propre à votre organisation.',
    contactQuestionText: 'Une question, un projet de services-conseil ou un partenariat ? Écrivez-nous.',
    contactLinkedinText: 'Nos nouvelles, nos publications et nos occasions d’emploi.',
    // Accueil : aperçu qui renvoie vers chaque page.
    homeExploreTitle: 'Ce que nous faisons',
    homePlatformTeaser: 'Structurez les options, suivez les objections et conservez l’historique de vos décisions.',
    homeSententiaeTeaser: 'Le moteur d’intelligence argumentative qui transforme les contributions humaines en raisonnements clairs et traçables.',
    homeServicesTeaser: 'De l’audit au déploiement, nous accompagnons vos équipes en IA et en traitement du langage naturel.',
    homeCompanyLink: 'Découvrir l’entreprise',
    learnMore: 'En savoir plus',
    // Pages comparatives (src/comparatifs.js)
    compareEyebrow: 'Comparatif',
    compareSeeTable: 'Voir le comparatif',
    compareCriterion: 'Critère',
    compareFaqTitle: 'Questions fréquentes',
    compareSignature: 'Plateforme collaborative d’aide à la décision, par Artifici.',
    navCompare: 'Plateforme vs Microsoft 365',
    // Page 404 (bilingue)
    notFoundMetaTitle: 'Page introuvable | Artifici',
    notFoundTitle: 'Page introuvable',
    notFoundBody: 'Cette adresse ne mène à aucune page. Elle a peut-être changé ou été retirée.',
    notFoundLinksTitle: 'Vous cherchiez peut-être',
    notFoundHome: 'L’accueil d’Artifici',

    servicesTitle: 'Services-conseil en IA et NLP',
    servicesBody:
      'De l’audit au déploiement, nous accompagnons vos équipes pour transformer commentaires, conversations et données textuelles en enseignements exploitables.',
    service1: 'Audit et diagnostic',
    service1d: 'Évaluation de vos données, de vos usages et des opportunités prioritaires.',
    service2: 'Prototypes rapides',
    service2d: 'Validation rapide de cas d’usage à fort impact métier.',
    service3: 'Fine-tuning et MLOps',
    service3d: 'Adaptation de modèles, industrialisation et déploiement sécurisé.',
    service4: 'Formation et transfert',
    service4d: 'Montée en compétence de vos équipes techniques et métiers.',
    servicesCta: 'Discuter de votre projet',

    teamTitle: 'L’équipe',
    teamBody:
      'Trois cofondateurs passionnés par l’intelligence artificielle, les données et l’entrepreneuriat portent la vision d’Artifici.',
    role1: 'Cofondateur, PDG',
    role2: 'Cofondateur, Scientifique de données',
    role3: 'Cofondateur, Scientifique de données',
    teamJoin: 'Vous souhaitez vous joindre à l’équipe\u00a0?',
    teamJoinLink: 'Suivez nos occasions sur LinkedIn',

    contactTitle: 'Nous contacter',
    contactBody:
      'Pour voir la plateforme à l’œuvre sur un sujet propre à votre organisation, demandez une démonstration. Pour toute autre question ou un projet de services-conseil, écrivez-nous.',
    contactDemoCta: 'Demander une démonstration',
    contactCta: 'Poser une question',
    contactLinkedin: 'Suivez-nous sur LinkedIn',
    contactPrivacyNote: 'Vos renseignements sont traités conformément à notre',
    contactPrivacyLink: 'politique de confidentialité',

    footerTagline: 'Intelligence artificielle appliquée et aide à la décision collaborative.',
    footerLocation: 'Québec, Canada',
    footerNavTitle: 'Navigation',
    footerProductsTitle: 'Produits',
    footerPlatform: 'Plateforme collaborative d’aide à la décision',
    footerFollowTitle: 'Suivre Artifici',
    footerCookies: 'Gérer les cookies',
    footerPrivacy: 'Politique de confidentialité',
    footerRights: 'Tous droits réservés.',
    // Raison sociale : pied de page et données structurées.
    legalName: 'Les Services en ligne Artifici inc.',

    privacyMetaTitle: 'Politique de confidentialité | Artifici',
    privacyMetaDescription:
      'Comment Artifici recueille, utilise et protège vos renseignements personnels, et comment exercer vos droits.',
    backHome: 'Retour à l’accueil',

    // Blogue
    navBlog: 'Blogue',
    blogTitle: 'Blogue',
    blogMetaTitle: 'Blogue | Artifici',
    blogMetaDescription:
      'Nos travaux sur la plateforme collaborative d’aide à la décision, l’argument mining et l’IA locale.',
    blogIntro: 'Nos travaux sur la plateforme collaborative d’aide à la décision, l’argument mining et l’IA locale.',
    blogRssLink: 'S’abonner au flux RSS',
    rssTitle: 'Blogue Artifici',
    blogEmpty: 'Aucun article publié pour le moment. Revenez bientôt\u00a0!',
    blogBack: 'Tous les articles',
    blogReadingTime: 'min de lecture',
    blogUpdated: 'Mis à jour le',
    blogOtherLanguage: 'En anglais',
    readInThisLanguage: 'Lire cet article en français',
    blogDraftBadge: 'Brouillon',
    blogDraftBanner:
      'Brouillon\u00a0: cette page n’existe que dans l’aperçu local. Elle ne sera pas publiée tant que son statut n’est pas «\u00a0publié\u00a0».',
  },

  en: {
    ...shared,
    argumentlyUrl: ARGUMENTLY_URLS.en,
    demoUrl: ARGUMENTLY_URLS.en + DEMO_ANCHORS.en,
    sententiaeUrl: '/en/sententiae/',
    metaTitle: 'Artifici | Collective intelligence, AI and decision support',
    metaDescription:
      'Artifici develops AI technologies that help organizations draw on their expertise, bring viewpoints together and make traceable decisions.',
    ogLocale: 'en_CA',
    ogImage: 'https://artifici.ai/img/og-cover-en.jpg?v=2',
    ogImageAlt: 'Artifici — Turn your teams’ collective intelligence into better decisions.',
    orgDescription:
      'Québec-based technology company putting artificial intelligence to work for collective intelligence and decision-making: a collaborative decision-support platform and AI consulting services.',
    knowsAbout: [
      'Applied artificial intelligence',
      'Natural language processing',
      'Argument mining',
      'Argument mapping',
      'Collaborative decision support',
      'Collective intelligence',
    ],

    skipLink: 'Skip to content',
    homeLabel: 'Artifici — home',
    mainNavLabel: 'Main navigation',
    langNavLabel: 'Language',
    themeLabel: 'Dark theme',
    menuLabel: 'Menu',
    newTab: '(opens in a new tab)',

    navCompany: 'Company',
    navProduct: 'Platform',
    navServices: 'Services',
    navTeam: 'Team',
    navContact: 'Contact',
    anchorCompany: 'company',
    anchorPlatform: 'platform',
    anchorServices: 'services',
    anchorTeam: 'team',
    anchorContact: 'contact',
    anchorSovereignty: 'sovereignty',

    heroTags: ['Applied AI', 'NLP', 'Argument mining', 'Argument mapping', 'Decision support'],
    heroTitleHtml:
      'Turn your teams’ <span class="text-accent">collective intelligence</span> into <span class="underline decoration-amber-500 decoration-4 underline-offset-8">better decisions</span>.',
    heroSubtitle:
      'Artifici helps organizations analyze comments, discussions and textual data to surface the signals that matter for decision-making.',
    heroCtaPrimary: 'Discover the platform',
    heroCtaSecondary: 'Discuss your project',

    companyTitle: 'Company',
    companyBody:
      'Artifici is a technology company based in Québec. It puts artificial intelligence, natural language processing and argument analysis to work for collective intelligence and organizational decision-making.',
    whyTitle: 'Why Artifici?',
    why1: 'Beyond sentiment analysis',
    why1d: 'Argument analysis brings out positions, reservations and conditions, not just tone.',
    why2: 'Better-informed decisions',
    why2d: 'Clear dashboards and option prioritization based on observed evidence.',
    why3: 'Deployment aligned with organizational realities',
    why3d: 'Pragmatic methods aligned with your processes, teams and constraints.',
    missionTitle: 'Our mission',
    missionStatement: 'Bringing forward what people have in common.',
    missionBody:
      'Since 2017, Artifici has explored how artificial intelligence can help people better understand each other’s viewpoints and make the most of collective intelligence. We believe differences of opinion are an asset when they can be understood, examined and put into perspective. Our ambition: help organizations draw on that asset at scale.',

    productTitle: 'Our platform',
    productBody:
      'A collaborative decision-support platform designed to leverage collective intelligence, structure options, track objections and preserve decision history. It natively integrates argument mining and argument mapping, and digital sovereignty has been part of its design from the start.',
    benefit1: 'Improved decision performance',
    benefit1a: 'Higher decision quality and efficiency',
    benefit1b: 'Reduced meeting time',
    benefit1c: 'Continuous decision follow-up',
    benefit2: 'Collective intelligence made visible',
    benefit2a: 'Highlight your teams’ collaborative intelligence',
    benefit2b: 'Consistency across decision levels',
    benefit2c: 'Transparent decision process',
    benefit3: 'Traceable and documented decisions',
    benefit3a: 'Decision traceability',
    benefit3b: 'Decision history preserved',
    productEngineBefore: 'Powered by',
    productEngineAfter: ', Artifici’s argument intelligence engine.',
    productEngineDetail:
      'It combines specialized machine learning models developed by Artifici with language models, for a stable analysis that stays linked to its source passages and is validated by the people concerned.',
    productCta: 'Discover the platform',
    productName: 'Collaborative decision-support platform',
    productCompareLink: 'Compare with Microsoft 365 + Copilot',
    engineDescription:
      'Artifici’s argument intelligence engine: it combines specialized machine learning models with language models to turn human contributions into clear, traceable reasoning structures.',
    sovereigntyTitle: 'Security and digital sovereignty',
    sovereigntyBody: 'Designed for digital sovereignty from the start.',
    sovereignty1: 'Hosting of your choice',
    sovereignty1d: 'In Canada or with the cloud provider of your choice.',
    sovereignty2: 'No data retention',
    sovereignty2dHtml: `Dedicated Enterprise plan: content sent to <a href="/en/sententiae/" class="font-medium text-primary-600 underline decoration-amber-500 underline-offset-4 hover:text-primary-500 dark:text-amber-400 dark:hover:text-amber-300">Sententiae</a> is not retained (Zero Data Retention).`,
    sovereignty3: 'Humans make the decision',
    sovereignty3d: 'AI structures the contributions. Authorized people decide.',
    navSententiae: 'Sententiae',
    sententiaeMetaTitle: 'Sententiae, argument intelligence engine | Artifici',
    sententiaeMetaDescription:
      'Sententiae, Artifici’s argument intelligence engine: put structured human reasoning at the core of your platforms.',
    sentEyebrow: 'Technology',
    sentTitle: 'Artifici’s',
    sentTitleHighlight: 'argument intelligence',
    sentTitleAfter: 'engine',
    sentLead:
      'Sententiae transforms human contributions into clear, actionable reasoning structures ready to inform decision-making.',
    sentIntro:
      'Developed by Artifici, Sententiae is the engine behind our collaborative decision-support platform. It also powers our collective intelligence and human-AI orchestration platforms, as well as selected partner solutions.',
    sentPartnerCta: 'Discuss a partnership',
    sentWhatTitle: 'What Sententiae does',
    sentWhat1: 'Understand exchanges',
    sentWhat1d:
      'Sententiae analyzes discussions, comments, documents and free-form contributions to extract ideas, tensions and decision signals.',
    sentWhat2: 'Structure reasoning',
    sentWhat2d:
      'The engine turns natural language into traceable structured representations to understand positions, compare options and preserve decision memory.',
    sentWhat3: 'Boost collective intelligence',
    sentWhat3d:
      'Sententiae helps organizations better capture, organize and leverage human contributions in decision-making processes.',
    sentWhyTitle: 'Why Sententiae',
    sentWhyQuote: 'AI tools generate text. Sententiae structures reasoning.',
    sentWhyBody:
      'The engine combines specialized machine learning models developed by Artifici with language models to deliver argument intelligence that is clearer, more explainable and more reusable.',
    sentDomainsTitle: 'Application domains',
    sentDomains: [
      'Collaborative decision support',
      'Collective intelligence',
      'Consultation and deliberation',
      'Organizational governance',
      'Comment analysis',
      'Option prioritization',
      'Decision memory',
      'Human-AI orchestration',
    ],
    sentTechTitle: 'An Artifici technology',
    sentTechBody:
      'Sententiae is a proprietary technology developed by Artifici Online Services inc., a Canadian company specialized in artificial intelligence, AI orchestration, collective intelligence and decision support systems.',
    sentTechZdr:
      'With the dedicated Enterprise plan of the collaborative decision-support platform, content sent to Sententiae is not retained (Zero Data Retention).',
    sentClosingTitle: 'Put structured human reasoning at the core of your platforms.',
    sentClosingBody: 'Want to integrate Sententiae into your platforms or explore a partnership? Write to us.',

    companyMetaTitle: 'Company | Artifici',
    companyMetaDescription:
      'Artifici, a Québec-based technology company founded in 2017: AI, natural language processing and argument analysis for collective intelligence.',
    companyHeroHtml: 'A Québec-based <span class="highlight">applied AI</span> company since 2017.',
    companyTeamLink: 'Meet the team',
    platformMetaTitle: 'Collaborative decision-support platform | Artifici',
    platformMetaDescription:
      'Structure options, track objections and preserve decision history with Artifici’s collaborative decision-support platform.',
    platformHeroHtml: 'A collaborative <span class="highlight">decision-support</span> platform.',
    platformBenefitsTitle: 'What the platform delivers',
    platformEngineTitle: 'Powered by Sententiae',
    platformEngineLink: 'Discover Sententiae',
    platformCompareTitle: 'How does it compare?',
    servicesMetaTitle: 'AI and NLP consulting | Artifici',
    servicesMetaDescription:
      'Audit, prototypes, fine-tuning, MLOps and training: Artifici helps your teams turn textual data into actionable insights.',
    servicesHeroHtml: '<span class="highlight">AI and NLP</span> consulting.',
    servicesStepsTitle: 'From audit to deployment',
    teamMetaTitle: 'Team | Artifici',
    teamMetaDescription: 'Artifici’s three co-founders, passionate about artificial intelligence, data and entrepreneurship.',
    teamHeroHtml: 'The people behind <span class="highlight">Artifici</span>.',
    teamFoundersTitle: 'Co-founders',
    contactMetaTitle: 'Contact us | Artifici',
    contactMetaDescription:
      'Request a demo of the collaborative decision-support platform or write to us about an AI consulting project.',
    contactHeroHtml: 'Let’s talk about your <span class="highlight">project</span>.',
    contactDemoText: 'See the platform at work on a topic specific to your organization.',
    contactQuestionText: 'A question, a consulting project or a partnership? Write to us.',
    contactLinkedinText: 'Our news, publications and job openings.',
    homeExploreTitle: 'What we do',
    homePlatformTeaser: 'Structure options, track objections and preserve the history of your decisions.',
    homeSententiaeTeaser: 'The argument intelligence engine that turns human contributions into clear, traceable reasoning.',
    homeServicesTeaser: 'From audit to deployment, we support your teams in AI and natural language processing.',
    homeCompanyLink: 'Discover the company',
    learnMore: 'Learn more',
    compareEyebrow: 'Comparison',
    compareSeeTable: 'See the comparison',
    compareCriterion: 'Criterion',
    compareFaqTitle: 'Frequently asked questions',
    compareSignature: 'Collaborative decision-support platform, by Artifici.',
    navCompare: 'Platform vs Microsoft 365',
    notFoundMetaTitle: 'Page not found | Artifici',
    notFoundTitle: 'Page not found',
    notFoundBody: 'This address doesn’t lead to any page. It may have moved or been removed.',
    notFoundLinksTitle: 'You may be looking for',
    notFoundHome: 'Artifici’s home page',

    servicesTitle: 'AI and NLP consulting',
    servicesBody:
      'From audit to deployment, we help teams transform comments, discussions and textual data into actionable insights.',
    service1: 'Audit and diagnosis',
    service1d: 'Assessment of your data, workflows and high-priority opportunities.',
    service2: 'Rapid prototypes',
    service2d: 'Fast validation of high-impact business use cases.',
    service3: 'Fine-tuning and MLOps',
    service3d: 'Model adaptation, industrialization and secure deployment.',
    service4: 'Training and knowledge transfer',
    service4d: 'Practical enablement for technical and business teams.',
    servicesCta: 'Discuss your project',

    teamTitle: 'Team',
    teamBody:
      'Three co-founders passionate about artificial intelligence, data and entrepreneurship lead Artifici’s vision.',
    role1: 'Co-founder, CEO',
    role2: 'Co-founder, Data Scientist',
    role3: 'Co-founder, Data Scientist',
    teamJoin: 'Interested in joining the team?',
    teamJoinLink: 'Follow our openings on LinkedIn',

    contactTitle: 'Contact us',
    contactBody:
      'To see the platform at work on a topic specific to your organization, request a demo. For any other question or a consulting project, write to us.',
    contactDemoCta: 'Request a demo',
    contactCta: 'Ask a question',
    contactLinkedin: 'Follow us on LinkedIn',
    contactPrivacyNote: 'Your information is handled in accordance with our',
    contactPrivacyLink: 'privacy policy',

    footerTagline: 'Applied artificial intelligence and collaborative decision support.',
    footerLocation: 'Québec, Canada',
    footerNavTitle: 'Navigation',
    footerProductsTitle: 'Products',
    footerPlatform: 'Collaborative decision-support platform',
    footerFollowTitle: 'Follow Artifici',
    footerCookies: 'Manage cookies',
    footerPrivacy: 'Privacy policy',
    footerRights: 'All rights reserved.',
    legalName: 'Artifici Online Services inc.',

    privacyMetaTitle: 'Privacy policy | Artifici',
    privacyMetaDescription:
      'How Artifici collects, uses and protects your personal information, and how to exercise your rights.',
    backHome: 'Back to home',

    // Blog
    navBlog: 'Blog',
    blogTitle: 'Blog',
    blogMetaTitle: 'Blog | Artifici',
    blogMetaDescription:
      'Our work on our collaborative decision-support platform, argument mining and local AI.',
    blogIntro:
      'Our work on our collaborative decision-support platform, argument mining and local AI. Most articles are published in French.',
    blogRssLink: 'Subscribe to the RSS feed',
    rssTitle: 'Artifici blog',
    blogEmpty: 'No articles published yet. Check back soon!',
    blogBack: 'All articles',
    blogReadingTime: 'min read',
    blogUpdated: 'Updated',
    blogOtherLanguage: 'In French',
    readInThisLanguage: 'Read this article in English',
    blogDraftBadge: 'Draft',
    blogDraftBanner: 'Draft: this page only exists in the local preview. It will not be published until its status is “publié”.',
  },
};
