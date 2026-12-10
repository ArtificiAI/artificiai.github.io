// Pages comparatives de la plateforme (nom de code : Argumently), une par produit, en français et en anglais.
// Chaque entrée génère /plateforme/vs-<slug>/ (fr) et /en/platform/vs-<slug>/ (en)
// à partir du gabarit src/pages/comparatif.html.
// Les textes sont échappés à l’insertion ; seuls les champs se terminant par « Html » acceptent du balisage.

const nb = ' ';

export default [
  {
    slug: 'microsoft-365',
    competitor: 'Microsoft 365 + Copilot',
    fr: {
      metaTitle: 'Plateforme collaborative d’aide à la décision ou Microsoft 365 + Copilot | Artifici',
      metaDescription:
        'Microsoft 365 et Copilot aident à collaborer et à analyser l’information. Notre plateforme collaborative d’aide à la décision est conçue pour faire évoluer les idées et faciliter les décisions collectives.',
      breadcrumb: `Plateforme collaborative d’aide à la décision ou Microsoft 365 + Copilot${nb}?`,
      title: 'Plateforme collaborative d’aide à la décision ou',
      titleHighlight: `Microsoft 365 + Copilot${nb}?`,
      lead: 'Collecter des opinions et produire une synthèse, c’est utile. Construire une décision collective, c’est aller plus loin.',
      introHtml: [
        '<p>Microsoft 365 et Copilot permettent de recueillir des contributions, de les analyser et de documenter une décision.</p>',
        '<p>Notre plateforme collaborative d’aide à la décision va plus loin en proposant un environnement conçu spécifiquement pour faire évoluer les idées, rapprocher les points de vue et faciliter les décisions collectives.</p>',
      ].join('\n'),
      tableTitle: 'Deux approches, deux objectifs',
      rows: [
        ['Objectif principal', 'Collaborer et analyser l’information', 'Faciliter la prise de décision collective'],
        ['Collecte des contributions', 'Oui', 'Oui'],
        ['Synthèse des opinions', 'Oui', 'Oui'],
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
      replaceAnswer: 'Non. Notre plateforme collaborative d’aide à la décision est complémentaire à vos outils existants.',
      replaceBody:
        'Microsoft 365 facilite le travail collaboratif au quotidien. Notre plateforme apporte un environnement spécialisé pour les situations où plusieurs personnes doivent réfléchir et décider ensemble.',
      closingTitle: 'L’intelligence collective au service de vos décisions',
      closingTagline: 'Microsoft 365 vous aide à travailler ensemble. Notre plateforme collaborative d’aide à la décision vous aide à décider ensemble.',
      closingBody: 'Transformez les contributions individuelles en une compréhension collective qui favorise des décisions éclairées.',
      legal:
        'Microsoft 365, Microsoft Teams et Copilot sont des marques de commerce de Microsoft Corporation. Artifici n’est pas affiliée à Microsoft. Cette comparaison porte sur les usages généraux des produits et est fournie à titre indicatif.',
    },
    en: {
      metaTitle: 'Collaborative decision-support platform or Microsoft 365 + Copilot | Artifici',
      metaDescription:
        'Microsoft 365 and Copilot help you collaborate and analyze information. Our collaborative decision-support platform is built to help ideas evolve and to support collective decisions.',
      breadcrumb: 'Collaborative decision-support platform or Microsoft 365 + Copilot?',
      title: 'Collaborative decision-support platform or',
      titleHighlight: 'Microsoft 365 + Copilot?',
      lead: 'Gathering opinions and producing a summary is useful. Building a collective decision goes further.',
      introHtml: [
        '<p>Microsoft 365 and Copilot let you gather input, analyze it and document a decision.</p>',
        '<p>Our collaborative decision-support platform goes further, with an environment designed specifically to help ideas evolve, bring viewpoints closer together and support collective decisions.</p>',
      ].join('\n'),
      tableTitle: 'Two approaches, two goals',
      rows: [
        ['Main goal', 'Collaborate and analyze information', 'Support collective decision-making'],
        ['Gathering input', 'Yes', 'Yes'],
        ['Summarizing opinions', 'Yes', 'Yes'],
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
      replaceAnswer: 'No. Our collaborative decision-support platform complements the tools you already use.',
      replaceBody:
        'Microsoft 365 makes everyday teamwork easier. Our platform provides a specialized environment for situations where several people need to think and decide together.',
      closingTitle: 'Collective intelligence for better decisions',
      closingTagline: 'Microsoft 365 helps you work together. Our collaborative decision-support platform helps you decide together.',
      closingBody: 'Turn individual contributions into a shared understanding that leads to informed decisions.',
      legal:
        'Microsoft 365, Microsoft Teams and Copilot are trademarks of Microsoft Corporation. Artifici is not affiliated with Microsoft. This comparison covers the general use of each product and is provided for information only.',
    },
  },
];
