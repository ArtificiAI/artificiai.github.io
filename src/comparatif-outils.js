// Comparatif multi-outils de la plateforme (page /plateforme/comparatif-outils/, en français seulement).
// Repris de la branche feature/argumently-pages (grille du 18 octobre 2026) et généré par scripts/lib/site.js.
// Données : sources (références citées), products (colonnes, la plateforme en premier), rows (critères, une cellule
// par produit dans l’ordre de products), statuses. Textes de la page : export page, en bas du fichier.
// Avant de modifier une cellule, vérifiez la source citée et mettez à jour page.sourcesDate.
export const sources = {
 a:{name:'Plateforme collaborative d’aide à la décision · documentation d’Artifici',url:null,kind:'Documentation interne',note:'Fonctionnalités décrites par Artifici au 11 décembre 2026. Elles se vérifient lors d’une démonstration.'},
 k:{name:'Kialo · centre d’aide',url:'https://support.kialo.com/en/',kind:'Éditeur'},
 kt:{name:'Kialo · arbre de discussion',url:'https://support.kialo.com/en/hc/discussion-tree/',kind:'Éditeur'},
 kv:{name:'Kialo · votes sur les arguments',url:'https://support.kialo.com/en/hc/about-voting/',kind:'Éditeur'},
 kr:{name:'Kialo · rôles et permissions',url:'https://support.kialo.com/en/hc/participant-roles-and-permissions/',kind:'Éditeur'},
 ks:{name:'Kialo · sources des arguments',url:'https://support.kialo.com/en/hc/viewing-sources-in-discussions/',kind:'Éditeur'},
 ke:{name:'Kialo · fonction « Extracting Claims »',url:'https://support.kialo.com/en/hc/extracting-claims/',kind:'Éditeur'},
 l:{name:'Loomio · types de scrutin',url:'https://www.loomio.com/docs/en/user_manual/polls/proposal_types',kind:'Éditeur'},
 lg:{name:'Loomio · gouvernance et décisions',url:'https://www.loomio.com/boards-and-governance/',kind:'Éditeur'},
 la:{name:'Loomio · tâches et échéances',url:'https://www.loomio.com/docs/en/user_manual/discussions/tasks',kind:'Éditeur'},
 lr:{name:'Loomio · conservation des dossiers',url:'https://www.loomio.com/docs/en/guides/board_processes/admin',kind:'Éditeur'},
 p:{name:'Polis · fonctionnement',url:'https://compdemocracy.org/polis/',kind:'Mainteneur'},
 pa:{name:'Polis · algorithmes du socle',url:'https://compdemocracy.org/algorithms/',kind:'Mainteneur'},
 pm:{name:'Polis · modération',url:'https://compdemocracy.org/moderation/',kind:'Mainteneur'},
 pe:{name:'Polis · export des données',url:'https://compdemocracy.org/export/',kind:'Mainteneur'},
 d:{name:'Decidim · fonctionnalités',url:'https://decidim.org/features/',kind:'Éditeur'},
 dp:{name:'Decidim · composant propositions',url:'https://docs.decidim.org/en/develop/admin/components/proposals.html',kind:'Documentation de développement'},
 c:{name:'Consider.it · dépôt officiel',url:'https://github.com/Considerit/ConsiderIt',kind:'Mainteneur'},
 cu:{name:'Consider.it · observation d’usage, Auckland',url:'https://bpb-ap-se2.wpmucdn.com/blogs.auckland.ac.nz/dist/2/799/files/2024/06/Supplementary-material-Consider.it-data-NIF-final.pdf',kind:'Étude d’usage · 2024',note:'Document de l’Université d’Auckland / Koi Tū, page 1. Décrit un usage observé; la disponibilité actuelle des fonctions doit être confirmée.'}
};
export const products = [
 {id:'plateforme',name:'Notre plateforme',tag:'Argumentation & décision',summary:'Seule à intégrer nativement argument mining et argument mapping, jusqu’à la décision justifiée.',scope:'Disponible · souveraine dès la conception',good:'Préparer une décision collective en structurant les contributions et les options.',limit:'Les fonctionnalités se présentent en démonstration, sur un sujet propre à votre organisation.',refs:['a']},
 {id:'kialo',name:'Kialo',tag:'Débat structuré',summary:'Construire et explorer un débat en arguments pour et contre.',scope:'Kialo.com · hors Kialo Edu',good:'Examiner les raisons qui soutiennent ou contestent une thèse.',limit:'Le vote d’impact sur les arguments est distinct d’un scrutin de gouvernance.',refs:['kt','kv']},
 {id:'loomio',name:'Loomio',tag:'Délibération & scrutins',summary:'Discuter, voter et consigner les décisions d’un groupe.',scope:'Documentation du service',good:'Faire fonctionner un comité avec plusieurs méthodes de décision.',limit:'La cartographie argumentative et l’extraction automatique ne sont pas établies dans les sources retenues.',refs:['l','lg']},
 {id:'polis',name:'Pol.is',tag:'Groupes d’opinion',summary:'Repérer les groupes d’opinion et les accords qui les traversent.',scope:'Socle Polis documenté',good:'Explorer les convergences et divergences d’une consultation.',limit:'La cartographie des opinions représente les réponses des personnes, pas les liens logiques entre arguments.',refs:['p','pa']},
 {id:'decidim',name:'Decidim',tag:'Participation démocratique',summary:'Organiser des processus participatifs et suivre leurs résultats.',scope:'Socle & composants documentés',good:'Combiner propositions, débats, budgets participatifs et suivi de réalisation.',limit:'Les capacités varient selon les composants activés; les extensions tierces ne sont pas évaluées.',refs:['d','dp']},
 {id:'considerit',name:'Consider.it',tag:'Positions & raisons',summary:'Visualiser les positions exprimées et leurs arguments pour ou contre.',scope:'Dépôt officiel & usage 2024',good:'Recueillir des positions nuancées et les raisons qui les accompagnent.',limit:'La source fonctionnelle détaillée décrit un usage de 2024; les offres actuelles restent à confirmer.',refs:['c','cu']}
];
const cell=(status,title,detail,refs)=>({status,title,detail,refs});
const yes=(title,detail,refs)=>cell('documented',title,detail,refs);
const diff=(title,detail,refs)=>cell('different',title,detail,refs);
const nd=(refs,detail='Cette capacité n’est pas établie dans les sources consultées. Cela ne prouve pas son absence.')=>cell('unknown','Non établi',detail,refs);
export const categories={understand:'Comprendre les contributions',decide:'Délibérer et décider',preserve:'Conserver et agir'};
export const rows=[
 {id:'structure',cat:'understand',name:'Structuration des contributions',why:'Comment une intervention devient-elle un élément exploitable?',cells:[
 yes('Contributions qualifiées par option','Chaque contribution est qualifiée selon son rôle dans le débat et rattachée à une option.',['a']),
 yes('Arguments pour / contre','Les contributions sont organisées autour de thèses et de branches argumentatives.',['k','kt']),
 diff('Discussions et propositions','La discussion prépare des propositions soumises au groupe.',['lg']),
 diff('Énoncés et réactions','Les participants soumettent des énoncés et réagissent par accord, désaccord ou passage.',['p']),
 diff('Propositions et commentaires','Les composants organisent les propositions et les commentaires favorables, défavorables ou neutres.',['d']),
 yes('Pour / contre par proposition','L’étude d’usage décrit des raisons pour et contre, associées aux positions exprimées.',['cu'])]},
 {id:'mining',cat:'understand',name:'Extraction automatique d’arguments',why:'Transformer un texte libre en éléments distincts, puis les vérifier.',cells:[
 yes('Structuration assistée et validée','L’assistant propose une structuration de la contribution; la personne la vérifie avant publication.',['a']),
 nd(['k','ke'],'La fonction « Extracting Claims » déplace une branche vers une discussion distincte; elle ne documente pas une extraction NLP.'),
 nd(['l','lg']),
 diff('Analyse des votes','Le socle décrit des algorithmes appliqués à la matrice d’opinions, et non une extraction linguistique des arguments.',['pa']),
 nd(['d','dp']),
 nd(['c','cu'])]},
 {id:'map',cat:'understand',name:'Cartographie du débat',why:'Distinguer une carte d’arguments d’une visualisation d’opinions.',cells:[
 yes('Options et contributions','Une cartographie relie la question, les options et les contributions.',['a']),
 yes('Arbre d’arguments','La vue montre la thèse, les arguments et leurs branches.',['kt']),
 nd(['lg','l']),
 diff('Carte des opinions','Les groupes sont établis à partir des réactions des participants. Ce n’est pas un arbre d’arguments.',['p','pa']),
 nd(['d'],'Les cartes géographiques et les espaces participatifs ne suffisent pas à établir une cartographie argumentative.'),
 diff('Distribution des positions','La visualisation expose les positions sur une échelle et les raisons associées.',['cu'])]},
 {id:'review',cat:'decide',name:'Révision et validation humaines',why:'Qui peut revoir une contribution avant ou après sa publication?',cells:[
 yes('Validation par l’auteur','Les propositions de l’assistant sont vérifiées par la personne avant publication.',['a']),
 yes('Suggestions et révision','Les contributions des « Suggesters » passent par l’approbation des administrateurs.',['kr']),
 diff('Délibération sur les propositions','Les participants examinent les propositions et se prononcent; ce n’est pas une validation d’extraction IA documentée.',['lg']),
 yes('Modération des énoncés','Le responsable peut approuver, rejeter ou laisser un énoncé non modéré.',['pm']),
 yes('Réponse et édition encadrées','Le composant propositions prévoit des règles d’édition et une réponse des administrateurs.',['dp']),
 diff('Positions révisables','Les participants peuvent revoir leur position après lecture des arguments.',['cu'])]},
 {id:'roles',cat:'decide',name:'Rôles et périmètre de décision',why:'Distinguer la contribution des actions réservées aux responsables.',cells:[
 yes('Décideurs et participants','Le scrutin et la finalisation sont réservés aux décideurs; les rôles sont cumulables, si bien qu’un auteur peut aussi devenir décideur ou co-responsable.',['a']),
 yes('Six rôles de discussion','Propriétaire, administrateur, éditeur, rédacteur, suggesteur et lecteur disposent de permissions distinctes.',['kr']),
 yes('Participation et poids de vote','Des personnes peuvent contribuer avec un poids de vote nul, selon la configuration de gouvernance.',['lg']),
 diff('Responsables et participants','Le responsable gère la consultation et la modération. Un rôle de décideur final n’est pas établi ici.',['p','pm']),
 yes('Permissions configurables','Les permissions et les étapes peuvent encadrer création, soutien, vote et réponse aux propositions.',['dp']),
 nd(['c','cu'])]},
 {id:'vote',cat:'decide',name:'Vote et modes de décision',why:'Les votes n’expriment pas tous la même chose.',cells:[
 yes('Scrutin des décideurs, majorité configurable','Le scrutin des décideurs, distinct des réactions aux arguments, admet des règles de majorité jusqu’aux deux tiers ou trois quarts, sur les voix exprimées ou sur tous les décisionnaires admissibles, avec second tour automatique.',['a']),
 diff('Impact des arguments','Les votes évaluent l’impact d’un argument sur son parent; ils ne constituent pas à eux seuls une décision organisationnelle.',['kv']),
 yes('Plusieurs types de scrutin','Choix, score, allocation de points, classement et élections STV sont documentés.',['l']),
 diff('Accord / désaccord / passage','Les réactions alimentent l’analyse de la consultation. La décision institutionnelle se prend dans la démarche qui l’entoure.',['p']),
 yes('Votes, budgets et élections','Ces capacités dépendent des composants et du paramétrage du processus.',['d']),
 diff('Degré d’accord','Les participants situent leur position sur une échelle d’accord.',['cu'])]},
 {id:'sources',cat:'preserve',name:'Accès aux raisons et aux sources',why:'Pouvoir examiner ce qui fonde une position.',cells:[
 yes('Références analysées et confirmées','Chaque référence (lien, fichier téléversé ou citation d’une autre décision) est analysée en passages avec résumé et score de pertinence; une citation ne compte qu’une fois confirmée par une personne.',['a']),
 yes('Références liées aux arguments','Une liste associe les sources aux arguments qui les citent, avec les citations éventuelles.',['ks']),
 diff('Raisons dans la discussion','Le dossier de gouvernance conserve les échanges et les raisons du choix.',['lg']),
 diff('Énoncés et données exportables','Les exports permettent d’examiner les réactions et l’appartenance aux groupes; ils ne vérifient pas la vérité des énoncés.',['pe']),
 yes('Propositions et pièces jointes','Les propositions peuvent être accompagnées de documents et de réponses officielles.',['dp']),
 diff('Raisons pour et contre','Les raisons et commentaires associés aux positions sont observés dans l’étude.',['cu'])]},
 {id:'record',cat:'preserve',name:'Décision finale documentée',why:'Retrouver le choix retenu et sa justification.',cells:[
 yes('Décision justifiée, motifs des bulletins','La décision finale est consignée dans un registre consultable; le motif facultatif de chaque décideur, scellé avec son bulletin, est publié comme contribution liée à la finalisation.',['a']),
 nd(['k','kv'],'Un débat et ses votes sont documentés; une finalisation avec justification obligatoire n’est pas établie.'),
 yes('Résultat et raisons conservés','Loomio présente un dossier consultable des décisions et de leur raisonnement.',['lg','lr']),
 diff('Rapport de consultation','Le rapport restitue les opinions; il nourrit une décision prise dans le processus de gouvernance.',['p']),
 yes('Réponses, conclusions, résultats','Les propositions peuvent recevoir une réponse et les débats une conclusion. La justification obligatoire n’est pas présumée.',['d','dp']),
 nd(['c','cu'],'Le rapport d’usage restitue des résultats; un registre natif de décisions formelles n’est pas établi.') ]}
];
export const statuses={documented:{label:'Documenté',symbol:'✓'},different:{label:'Autre approche',symbol:'↔'},unknown:{label:'À confirmer',symbol:'?'}};

const nb = ' ';

// Textes de la page. Les champs se terminant par « Html » acceptent du balisage ; les autres sont échappés.
export const page = {
  slug: 'comparatif-outils',
  sourcesDate: '2026-12-11',
  sourcesDateLabel: '11 décembre 2026',
  metaTitle: 'Outils de décision collective : Kialo, Loomio, Pol.is, Decidim, Consider.it',
  metaDescription:
    'Kialo, Loomio, Pol.is, Decidim, Consider.it et notre plateforme d’aide à la décision : capacités documentées, autres approches et sources vérifiables.',
  breadcrumb: 'Comparatif des outils de décision collective',
  // Libellés des liens vers cette page (pied de page, accueil et comparatif Microsoft 365, en français).
  navLabel: 'Comparatif des outils de décision',
  inlineLinkLabel: 'Comparer avec Kialo, Loomio, Pol.is, Decidim et Consider.it',
  eyebrow: 'Décision collective · Guide comparatif',
  title: 'Choisir comment',
  titleHighlight: 'décider ensemble.',
  lead: 'Comparez les approches et les capacités documentées de six outils de décision collective. Un seul intègre nativement l’argument mining et l’argument mapping : notre plateforme.',
  sourcesLabel: 'Sources consultées le',
  metaEditor: 'Comparatif édité par Artifici',
  methodLink: 'Lire le périmètre de comparaison',
  explore: 'Explorer la grille ↓',
  gridTitle: 'Des approches différentes. Des critères concrets.',
  gridIntro: 'Ouvrez une cellule pour consulter son explication et ses sources.',
  // Encadré affiché sous l’introduction de la grille : notre différenciateur, appuyé par les lignes « mining » et « map ».
  differentiator:
    'Parmi les six outils comparés, seule notre plateforme intègre nativement à la fois l’argument mining (extraction des arguments) et l’argument mapping (cartographie des arguments). Voyez les lignes « Extraction automatique d’arguments » et « Cartographie du débat ».',
  legendNote: 'Non documenté ne signifie pas absent.',
  tableCaption: 'Comparaison des capacités documentées des outils de décision collective',
  criterionHeading: 'Critère',
  scrollHint: 'Sur petit écran, faites défiler la grille horizontalement.',
  noScoreHtml:
    '<strong>Pas de note globale.</strong> Une différence de méthode n’est pas un défaut. Le choix dépend de la démarche à organiser.',
  approachEyebrow: 'Notre démarche',
  approachTitle: 'Plusieurs techniques. Une structure commune.',
  approachLead:
    'Notre plateforme combine des modèles et des techniques pour structurer les contributions, explorer les arguments et documenter la décision.',
  approachSpecialty:
    'Sa spécialisation : c’est le seul outil de cette comparaison à intégrer nativement l’argument mining et l’argument mapping, et à les relier à la décision, sous validation humaine.',
  approachSteps: [
    ['Identifier', 'Repérer ce qui appuie, conteste ou nuance chaque option.'],
    ['Représenter', 'Explorer les options et leurs contributions dans une cartographie commune.'],
    ['Valider et décider', 'Valider les contributions, puis consigner le choix et ses raisons.'],
  ],
  approachNote: 'La souveraineté numérique fait partie de sa conception dès le départ. La plateforme est disponible et s’intègre à vos plateformes de collaboration. Intégration disponible : Microsoft 365, Teams… Demandez une démonstration sur un sujet propre à votre organisation.',
  methodTitle: 'Une comparaison que vous pouvez vérifier.',
  methodIntro:
    'Cette page est proposée par Artifici, l’entreprise qui développe la plateforme collaborative d’aide à la décision. Elle décrit un périmètre documenté, sans prétendre constituer un audit indépendant.',
  // Questions de méthode : affichées dans la page et reprises en données structurées FAQPage.
  faq: [
    [
      `Que signifient les statuts de la grille${nb}?`,
      'Documenté : la source décrit la capacité, sans garantie sur chaque offre ou déploiement. Autre approche : le besoin est traité différemment. À confirmer : les sources retenues ne suffisent pas pour conclure, ce qui ne prouve pas l’absence de la capacité.',
    ],
    [
      `Quel est le périmètre de la comparaison${nb}?`,
      'Kialo.com est comparé, sans extrapoler les fonctions de Kialo Edu. Polis est évalué sur le socle décrit par son mainteneur, sans généraliser aux nouvelles variantes. Pour Decidim, les composants et versions activés comptent ; les extensions tierces ne sont pas évaluées. Consider.it est documenté par son dépôt officiel et une étude d’usage publiée en 2024 : les fonctions observées à cette date ne garantissent pas leur disponibilité actuelle. Aucun des services n’a fait l’objet d’un test fonctionnel connecté.',
    ],
    [
      `Pourquoi ces critères et ces outils${nb}?`,
      'Les critères suivent trois besoins : comprendre les contributions, organiser l’arbitrage et conserver les résultats. Ils mettent en évidence la spécialisation de notre plateforme, la seule à intégrer nativement l’argument mining et l’argument mapping, et à les relier à la décision. Cette sélection n’est pas exhaustive. Les prix, les garanties de sécurité, les certifications, les capacités maximales et la conformité juridique nécessitent des vérifications spécifiques et ne sont pas évalués ici.',
    ],
    [
      `Quelle différence entre argument mining, cartographie et IA${nb}?`,
      'L’argument mining analyse les composantes d’une argumentation. L’argument mapping les représente et, selon le modèle, explicite leurs relations. Une carte statistique d’opinions et un arbre d’arguments répondent à des questions différentes. Une mention d’IA ne suffit pas à établir une extraction d’arguments ; inversement, une technique statistique comme celle de Polis constitue une capacité d’analyse réelle.',
    ],
  ],
  sourcesTitle: 'Sources de la grille',
  sourcesIntro: 'Chaque cellule renvoie aux références pertinentes.',
  ctaTitle: `Une décision à préparer ensemble${nb}?`,
  ctaBody:
    'Voyez comment notre plateforme structure les contributions et documente la décision, sur un sujet propre à votre organisation.',
  ctaDemo: 'Demander une démonstration',
  legal:
    'Kialo, Loomio, Pol.is, Decidim et Consider.it sont des marques de leurs détenteurs respectifs. Artifici n’est affiliée à aucun de ces éditeurs. Comparaison documentaire fournie à titre indicatif.',
};
