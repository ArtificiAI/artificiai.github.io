// Pages comparatives de la plateforme (nom de code : Argumently), une par produit, en français et en anglais.
// Chaque entrée génère /plateforme/vs-<slug>/ (fr) et /en/platform/vs-<slug>/ (en)
// à partir du gabarit src/pages/comparatif.html.
// Les textes sont échappés à l’insertion ; seuls les champs se terminant par « Html » acceptent du balisage.
// faq : questions-réponses affichées dans la page et reprises, avec « Faut-il remplacer… », en données structurées FAQPage.
// metaTitle et metaDescription : environ 60 et 155 caractères au plus, sinon Google les tronque.

const nb = ' ';

export default [
  {
    slug: 'microsoft-365',
    competitor: 'Microsoft 365 + Copilot',
    fr: {
      metaTitle: 'Aide à la décision collaborative vs Microsoft 365 + Copilot',
      metaDescription:
        'Microsoft 365 vous aide à travailler ensemble ; notre plateforme d’aide à la décision, à décider ensemble. Un complément, pas un remplacement.',
      breadcrumb: `Plateforme collaborative d’aide à la décision ou Microsoft 365 + Copilot${nb}?`,
      title: 'Plateforme collaborative d’aide à la décision ou',
      titleHighlight: `Microsoft 365 + Copilot${nb}?`,
      lead: 'Collecter des opinions et produire une synthèse, c’est utile. Construire une décision collective, c’est aller plus loin.',
      introHtml: [
        '<p>Microsoft 365 et Copilot permettent de recueillir des contributions, de les analyser et de documenter une décision.</p>',
        '<p>Notre plateforme collaborative d’aide à la décision va plus loin en proposant un environnement conçu spécifiquement pour faire évoluer les idées, rapprocher les points de vue et faciliter les décisions collectives.</p>',
        '<p>Elle se distingue par l’intégration native de l’argument mining, qui extrait les arguments des contributions, et de l’argument mapping, qui les représente et les relie aux options, au sein d’un même environnement collaboratif. La souveraineté numérique fait partie de sa conception dès le départ.</p>',
      ].join('\n'),
      tableTitle: 'Deux approches, deux objectifs',
      // Mention sous le nom de la plateforme, en tête de sa colonne.
      oursNote: 'Peut s’intégrer à Microsoft 365 et à Teams',
      rows: [
        ['Objectif principal', 'Collaborer et analyser l’information', 'Faciliter la prise de décision collective'],
        ['Collecte des contributions', 'Oui', 'Oui'],
        ['Synthèse des opinions', 'Oui', 'Oui'],
        ['Argument mining (extraction des arguments)', 'Pas de fonction native', 'Intégré nativement'],
        ['Argument mapping (cartographie des arguments)', 'Pas de fonction native', 'Intégré nativement'],
        ['Échanges entre participants', 'Avec Teams et autres outils', 'Directement autour des décisions'],
        ['Exploration des points de vue', 'Configuration et analyses supplémentaires', 'Expérience spécialisée'],
        ['Identification des convergences', 'Possible avec Copilot', 'Au cœur de l’approche'],
        ['Processus décisionnel', 'À organiser et configurer', 'Intégré'],
        ['Registre des décisions', 'Configurable', 'Intégré'],
      ],
      tableNote:
        'Microsoft 365 peut être adapté à des processus décisionnels avancés grâce à ses outils de personnalisation et d’automatisation.',
      reasonsTitle: `Pourquoi choisir notre plateforme collaborative d’aide à la décision${nb}?`,
      reasons: [
        ['Moins de réunions, plus de collaboration', 'Permettez aux participants de contribuer et d’échanger à leur rythme, sans multiplier les rencontres.'],
        ['Des points de vue qui s’enrichissent', 'Ne vous limitez pas à recueillir des réponses individuelles. Favorisez les échanges qui permettent aux idées d’évoluer.'],
        ['Une meilleure compréhension collective', 'Faites ressortir les éléments importants, les préoccupations et les points de convergence pour éclairer les décisions.'],
        ['Des décisions compréhensibles et traçables', 'Conservez non seulement les décisions, mais aussi les contributions et les justifications qui les ont alimentées.'],
      ],
      replaceTitle: `Faut-il remplacer Microsoft 365${nb}?`,
      replaceAnswer: 'Non. Notre plateforme collaborative d’aide à la décision complète vos outils existants. Elle fonctionne de façon autonome et peut s’intégrer à Microsoft 365 et à Teams.',
      replaceBody:
        'Microsoft 365 facilite le travail collaboratif au quotidien. Notre plateforme apporte un environnement spécialisé pour les situations où plusieurs personnes doivent réfléchir et décider ensemble.',
      faq: [
        [`Quelle est la différence entre Copilot et une plateforme d’aide à la décision${nb}?`, 'Copilot aide à rédiger, à résumer et à analyser l’information dans les outils Microsoft 365. Notre plateforme organise le débat autour d’une décision : options, arguments, objections, scrutin et justification sont réunis dans un même dossier. Elle intègre nativement l’argument mining et l’argument mapping, que Copilot n’offre pas comme fonctions dédiées.'],
        [`La souveraineté numérique est-elle prise en compte${nb}?`, 'Oui. La souveraineté numérique fait partie de la conception de la plateforme dès le départ. Elle est hébergée au Canada, chez OVHcloud ou Microsoft Azure (régions canadiennes) selon le déploiement retenu. Le forfait Entreprise dédié, sur Microsoft Azure, offre des services d’IA avec une politique Zero Data Retention : les contenus transmis aux modèles ne sont pas conservés par leurs fournisseurs. Le forfait de base, mutualisé, n’inclut pas cette option. Présentez-nous vos autres exigences lors de la démonstration.'],
        [`L’IA prend-elle la décision${nb}?`, 'Non. L’assistance IA aide à clarifier et à structurer les contributions, et chacun valide ses propositions. Les personnes habilitées prennent la décision et en consignent la justification.'],
        [`Sur quelle technologie repose la plateforme${nb}?`, 'Sur Sententiae, le moteur d’intelligence argumentative développé par Artifici, qui transforme les contributions en structures de raisonnement claires et traçables.'],
        [`Sententiae se résume-t-il à un appel à un grand modèle de langage${nb}?`, 'Non. Depuis 2017, l’équipe d’Artifici développe des modèles de traitement du langage naturel : analyse de sentiments, extraction d’entités nommées, argument mining et argument mapping. Sententiae combine plusieurs de ces modèles spécialisés avec des modèles de langage. Résultat : une analyse stable, où chaque élément reste relié au passage dont il provient et où chacun valide les propositions qui le concernent.'],
        [`La plateforme est-elle disponible${nb}?`, 'Oui. Utilisez le bouton « Demander une démonstration » de cette page pour la découvrir sur un sujet propre à votre organisation.'],
      ],
      closingTitle: 'L’intelligence collective au service de vos décisions',
      closingTagline: 'Microsoft 365 vous aide à travailler ensemble. Notre plateforme collaborative d’aide à la décision vous aide à décider ensemble.',
      closingBody: 'Transformez les contributions individuelles en une compréhension collective qui favorise des décisions éclairées.',
      legal:
        'Microsoft 365, Microsoft Teams et Copilot sont des marques de commerce de Microsoft Corporation. Artifici n’est pas affiliée à Microsoft. Cette comparaison porte sur les usages généraux des produits et est fournie à titre indicatif.',
    },
    en: {
      metaTitle: 'Collaborative decision support vs Microsoft 365 + Copilot',
      metaDescription:
        'Microsoft 365 helps you work together; our decision-support platform helps you decide together. A complement, not a replacement.',
      breadcrumb: 'Collaborative decision-support platform or Microsoft 365 + Copilot?',
      title: 'Collaborative decision-support platform or',
      titleHighlight: 'Microsoft 365 + Copilot?',
      lead: 'Gathering opinions and producing a summary is useful. Building a collective decision goes further.',
      introHtml: [
        '<p>Microsoft 365 and Copilot let you gather input, analyze it and document a decision.</p>',
        '<p>Our collaborative decision-support platform goes further, with an environment designed specifically to help ideas evolve, bring viewpoints closer together and support collective decisions.</p>',
        '<p>It stands out by natively integrating argument mining, which extracts the arguments from contributions, and argument mapping, which represents them and links them to the options, in a single collaborative environment. Digital sovereignty has been part of its design from the start.</p>',
      ].join('\n'),
      tableTitle: 'Two approaches, two goals',
      oursNote: 'Can integrate with Microsoft 365 and Teams',
      rows: [
        ['Main goal', 'Collaborate and analyze information', 'Support collective decision-making'],
        ['Gathering input', 'Yes', 'Yes'],
        ['Summarizing opinions', 'Yes', 'Yes'],
        ['Argument mining (extracting arguments)', 'No native feature', 'Natively integrated'],
        ['Argument mapping (mapping arguments)', 'No native feature', 'Natively integrated'],
        ['Discussion between participants', 'With Teams and other tools', 'Directly around decisions'],
        ['Exploring viewpoints', 'Additional setup and analysis', 'Purpose-built experience'],
        ['Identifying common ground', 'Possible with Copilot', 'Central to the approach'],
        ['Decision process', 'To be organized and configured', 'Built in'],
        ['Decision record', 'Configurable', 'Built in'],
      ],
      tableNote:
        'Microsoft 365 can be adapted to advanced decision processes with its customization and automation tools.',
      reasonsTitle: 'Why choose our collaborative decision-support platform?',
      reasons: [
        ['Fewer meetings, more collaboration', 'Let participants contribute and exchange at their own pace, without adding more meetings.'],
        ['Viewpoints that grow richer', 'Go beyond collecting individual answers. Encourage exchanges that let ideas evolve.'],
        ['A better shared understanding', 'Bring out what matters, the concerns and the common ground to inform decisions.'],
        ['Decisions that are clear and traceable', 'Keep not only the decisions, but also the contributions and the reasoning behind them.'],
      ],
      replaceTitle: 'Should you replace Microsoft 365?',
      replaceAnswer: 'No. Our collaborative decision-support platform complements the tools you already use. It works on its own and can integrate with Microsoft 365 and Teams.',
      replaceBody:
        'Microsoft 365 makes everyday teamwork easier. Our platform provides a specialized environment for situations where several people need to think and decide together.',
      faq: [
        ['What is the difference between Copilot and a decision-support platform?', 'Copilot helps you write, summarize and analyze information in Microsoft 365 tools. Our platform organizes the debate around a decision: options, arguments, objections, voting and rationale are gathered in a single record. It natively integrates argument mining and argument mapping, which Copilot does not offer as dedicated features.'],
        ['Is digital sovereignty taken into account?', 'Yes. Digital sovereignty has been part of the platform’s design from the start. It is hosted in Canada, on OVHcloud or Microsoft Azure (Canadian regions) depending on the deployment chosen. The dedicated Enterprise plan, on Microsoft Azure, provides AI services under a Zero Data Retention policy: content sent to the models is not retained by their providers. The base multi-tenant plan does not include this option. Tell us about your other requirements during the demo.'],
        ['Does the AI make the decision?', 'No. AI assistance helps clarify and structure contributions, and each person reviews its suggestions. Authorized people make the decision and record its rationale.'],
        ['What technology is the platform built on?', 'Sententiae, the argument intelligence engine developed by Artifici, which turns contributions into clear, traceable reasoning structures.'],
        ['Is Sententiae just a call to a large language model?', 'No. Since 2017, the Artifici team has been developing natural language processing models: sentiment analysis, named entity recognition, argument mining and argument mapping. Sententiae combines several of these specialized models with language models. The result: a stable analysis, where each element stays linked to the passage it comes from and each person validates the suggestions that concern them.'],
        ['Is the platform available?', 'Yes. Use the “Request a demo” button on this page to see it on a topic specific to your organization.'],
      ],
      closingTitle: 'Collective intelligence for better decisions',
      closingTagline: 'Microsoft 365 helps you work together. Our collaborative decision-support platform helps you decide together.',
      closingBody: 'Turn individual contributions into a shared understanding that leads to informed decisions.',
      legal:
        'Microsoft 365, Microsoft Teams and Copilot are trademarks of Microsoft Corporation. Artifici is not affiliated with Microsoft. This comparison covers the general use of each product and is provided for information only.',
    },
  },
];
