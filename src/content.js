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

const shared = {
  formUrl: FORM_URL,
  // Sententiae : moteur d’intelligence argumentative d’Artifici, sur lequel repose la plateforme
  sententiaeUrl: 'https://sententiae.ai/',
  linkedinUrl: 'https://www.linkedin.com/company/artifici',
  githubUrl: 'https://github.com/ArtificiAI',
};

export default {
  fr: {
    ...shared,
    argumentlyUrl: ARGUMENTLY_URLS.fr,
    metaTitle: 'Artifici | Intelligence collective, IA et aide à la décision',
    metaDescription:
      'Artifici développe des technologies d’IA qui aident les organisations à mobiliser leurs expertises, à rapprocher les points de vue et à décider de façon traçable.',
    ogLocale: 'fr_CA',
    ogImage: 'https://artifici.ai/img/og-cover.jpg',
    ogImageAlt: 'Artifici — Transformez vos conversations numériques en décisions éclairées.',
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
    // Ancres des sections de l’accueil, dans la langue de la page.
    anchorCompany: 'entreprise',
    anchorPlatform: 'plateforme',
    anchorServices: 'services',
    anchorTeam: 'equipe',
    anchorContact: 'contact',
    anchorSovereignty: 'souverainete',

    // Mots-clés au-dessus du titre (termes anglais conservés : ce sont ceux reconnus dans le domaine).
    heroTags: ['IA appliquée', 'NLP', 'Argument mining', 'Argument mapping', 'Aide à la décision'],
    // Orange foncé sur fond clair (contraste WCAG AA), orange d’accent sur fond sombre.
    heroTitleHtml:
      'Mettez l’<span class="text-accent-text dark:text-accent">intelligence collective</span> au service de vos <span class="underline decoration-amber-500 decoration-4 underline-offset-8">décisions</span>.',
    heroSubtitle:
      'Artifici développe des technologies d’intelligence artificielle qui permettent aux organisations de mobiliser leurs expertises, de rapprocher les points de vue et de prendre des décisions éclairées, cohérentes et traçables.',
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
    // Exemple illustratif d’analyse argumentative (section plateforme de l’accueil).
    exampleTitle: 'Exemple illustratif\u00a0: plus qu’un avis positif ou négatif',
    exampleContributionLabel: 'Contribution',
    exampleContribution:
      'Je suis favorable à la modernisation de notre système, mais je crois que nous devrions attendre la fin de l’année financière pour éviter de compromettre les opérations.',
    exampleResultLabel: 'Ce que l’analyse argumentative fait ressortir',
    exampleRows: [
      ['Position', 'Favorable sous condition'],
      ['Proposition', 'Moderniser le système'],
      ['Réserve', 'Risque pour les opérations'],
      ['Condition', 'Attendre la fin de l’année financière'],
      ['Validation', 'Soumise à l’auteur de la contribution'],
    ],
    exampleNote: 'Une analyse de sentiments n’y verrait qu’un avis «\u00a0positif\u00a0». Exemple fictif, à titre d’illustration.',
    // Sécurité et souveraineté (accueil). Faits confirmés le 2026-12-11 : hébergement au Canada chez OVHcloud OU
    // Microsoft Azure selon le client; Zero Data Retention seulement dans le forfait Entreprise dédié (Azure),
    // pas dans le forfait de base mutualisé.
    sovereigntyTitle: 'Sécurité et souveraineté numérique',
    sovereigntyBody:
      'La souveraineté numérique fait partie de la conception de la plateforme dès le départ. Voici ce qui encadre vos données.',
    sovereignty1: 'Hébergement au Canada',
    sovereignty1d: 'La plateforme est hébergée au Canada, chez OVHcloud ou Microsoft Azure (régions canadiennes) selon le déploiement retenu.',
    sovereignty2: 'Option sans conservation des données',
    sovereignty2d:
      'Le forfait Entreprise dédié, sur Microsoft Azure, offre des services d’IA avec une politique Zero Data Retention\u00a0: les contenus transmis aux modèles ne sont pas conservés par leurs fournisseurs. Le forfait de base, mutualisé, n’inclut pas cette option.',
    sovereignty3: 'La décision reste humaine',
    sovereignty3d:
      'L’IA aide à structurer les contributions, et chacun valide ses propositions. Les personnes habilitées prennent la décision et en consignent la justification.',
    sovereigntyNote: 'Vos exigences propres (sécurité, conformité, intégration) se précisent avec vous lors de la démonstration.',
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
    metaTitle: 'Artifici | Collective intelligence, AI and decision support',
    metaDescription:
      'Artifici develops AI technologies that help organizations draw on their expertise, bring viewpoints together and make traceable decisions.',
    ogLocale: 'en_CA',
    ogImage: 'https://artifici.ai/img/og-cover-en.jpg',
    ogImageAlt: 'Artifici — Turn digital conversations into better decisions.',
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
      'Put <span class="text-accent-text dark:text-accent">collective intelligence</span> to work for your <span class="underline decoration-amber-500 decoration-4 underline-offset-8">decisions</span>.',
    heroSubtitle:
      'Artifici develops artificial intelligence technologies that help organizations draw on their expertise, bring viewpoints together and make informed, consistent and traceable decisions.',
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
    exampleTitle: 'Illustrative example: more than a positive or negative opinion',
    exampleContributionLabel: 'Contribution',
    exampleContribution:
      'I support modernizing our system, but I think we should wait until the end of the fiscal year so we don’t jeopardize operations.',
    exampleResultLabel: 'What argument analysis brings out',
    exampleRows: [
      ['Position', 'In favour, with a condition'],
      ['Proposal', 'Modernize the system'],
      ['Reservation', 'Risk to operations'],
      ['Condition', 'Wait until the end of the fiscal year'],
      ['Validation', 'Submitted to the contribution’s author'],
    ],
    exampleNote: 'Sentiment analysis would only see a “positive” opinion. Fictional example, for illustration only.',
    sovereigntyTitle: 'Security and digital sovereignty',
    sovereigntyBody:
      'Digital sovereignty has been part of the platform’s design from the start. Here is what governs your data.',
    sovereignty1: 'Hosted in Canada',
    sovereignty1d: 'The platform is hosted in Canada, on OVHcloud or Microsoft Azure (Canadian regions) depending on the deployment chosen.',
    sovereignty2: 'Zero data retention option',
    sovereignty2d:
      'The dedicated Enterprise plan, on Microsoft Azure, provides AI services under a Zero Data Retention policy: content sent to the models is not retained by their providers. The base multi-tenant plan does not include this option.',
    sovereignty3: 'Humans make the decision',
    sovereignty3d:
      'AI helps structure contributions, and each person reviews its suggestions. Authorized people make the decision and record its rationale.',
    sovereigntyNote: 'Your specific requirements (security, compliance, integration) are discussed with you during the demo.',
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
