// English version of the multi-tool comparison (page /en/platform/decision-tools-comparison/).
// Translations only, keyed by the ids of src/comparatif-outils.js: URLs, statuses, references and the
// order of products and cells come from the French file. Keep both files in step: the tests check
// that every id and every cell has its translation.

export const sources = {
  a: { name: 'Collaborative decision-support platform · Artifici documentation', kind: 'Internal documentation', note: 'Features described by Artifici as of December 11, 2026. They can be verified during a demo.' },
  k: { name: 'Kialo · help center', kind: 'Publisher' },
  kt: { name: 'Kialo · discussion tree', kind: 'Publisher' },
  kv: { name: 'Kialo · voting on claims', kind: 'Publisher' },
  kr: { name: 'Kialo · roles and permissions', kind: 'Publisher' },
  ks: { name: 'Kialo · sources in discussions', kind: 'Publisher' },
  ke: { name: 'Kialo · “Extracting Claims” feature', kind: 'Publisher' },
  l: { name: 'Loomio · poll types', kind: 'Publisher' },
  lg: { name: 'Loomio · governance and decisions', kind: 'Publisher' },
  la: { name: 'Loomio · tasks and deadlines', kind: 'Publisher' },
  lr: { name: 'Loomio · record keeping', kind: 'Publisher' },
  p: { name: 'Polis · how it works', kind: 'Maintainer' },
  pa: { name: 'Polis · core algorithms', kind: 'Maintainer' },
  pm: { name: 'Polis · moderation', kind: 'Maintainer' },
  pe: { name: 'Polis · data export', kind: 'Maintainer' },
  d: { name: 'Decidim · features', kind: 'Publisher' },
  dp: { name: 'Decidim · proposals component', kind: 'Developer documentation' },
  c: { name: 'Consider.it · official repository', kind: 'Maintainer' },
  cu: { name: 'Consider.it · usage observation, Auckland', kind: 'Usage study · 2024', note: 'University of Auckland / Koi Tū document, page 1. Describes observed use; current availability of the features should be confirmed.' },
};

export const products = {
  plateforme: { name: 'Our platform', tag: 'Argumentation & decision', summary: 'The only one to natively integrate argument mining and argument mapping, all the way to a justified decision.', scope: 'Available · sovereign by design', good: 'Prepare a collective decision by structuring contributions and options.', limit: 'Features are presented in a demo, on a topic specific to your organization.' },
  kialo: { name: 'Kialo', tag: 'Structured debate', summary: 'Build and explore a debate as pro and con claims.', scope: 'Kialo.com · excluding Kialo Edu', good: 'Examine the reasons that support or challenge a thesis.', limit: 'Impact voting on claims is distinct from a governance vote.' },
  loomio: { name: 'Loomio', tag: 'Deliberation & polls', summary: 'Discuss, vote and record a group’s decisions.', scope: 'Service documentation', good: 'Run a committee with several decision methods.', limit: 'Argument mapping and automatic extraction are not established in the sources used.' },
  polis: { name: 'Pol.is', tag: 'Opinion groups', summary: 'Identify opinion groups and the agreements that cut across them.', scope: 'Documented Polis core', good: 'Explore convergence and divergence in a consultation.', limit: 'The opinion map represents people’s responses, not the logical links between arguments.' },
  decidim: { name: 'Decidim', tag: 'Democratic participation', summary: 'Organize participatory processes and track their results.', scope: 'Documented core & components', good: 'Combine proposals, debates, participatory budgets and implementation tracking.', limit: 'Capabilities vary with the components enabled; third-party modules are not assessed.' },
  considerit: { name: 'Consider.it', tag: 'Positions & reasons', summary: 'Visualize stated positions and their pro and con arguments.', scope: 'Official repository & 2024 usage', good: 'Gather nuanced positions and the reasons behind them.', limit: 'The detailed functional source describes 2024 usage; current offerings remain to be confirmed.' },
};

export const categories = { understand: 'Understanding contributions', decide: 'Deliberating and deciding', preserve: 'Recording and acting' };

export const statuses = { documented: 'Documented', different: 'Different approach', unknown: 'To be confirmed' };

// Cells of the unknown status without their own text use these defaults.
export const unknownTitle = 'Not established';
export const unknownDetail = 'This capability is not established in the sources consulted. This does not prove it is absent.';

// One entry per row; cells in the order of products. null = default “Not established” text.
export const rows = {
  structure: {
    name: 'Structuring contributions',
    why: 'How does an input become a usable element?',
    cells: [
      ['Contributions qualified by option', 'Each contribution is qualified by its role in the debate and linked to an option.'],
      ['Pro / con claims', 'Contributions are organized around theses and argument branches.'],
      ['Discussions and proposals', 'Discussion prepares proposals put to the group.'],
      ['Statements and reactions', 'Participants submit statements and react by agreeing, disagreeing or passing.'],
      ['Proposals and comments', 'Components organize proposals and favourable, unfavourable or neutral comments.'],
      ['Pro / con per proposal', 'The usage study describes pro and con reasons attached to stated positions.'],
    ],
  },
  mining: {
    name: 'Automatic argument extraction',
    why: 'Turn free text into distinct elements, then review them.',
    cells: [
      ['Assisted, validated structuring', 'The assistant suggests a structure for the contribution; the person reviews it before publishing.'],
      [null, 'The “Extracting Claims” feature moves a branch into a separate discussion; it does not document NLP extraction.'],
      null,
      ['Vote analysis', 'The core describes algorithms applied to the opinion matrix, not linguistic extraction of arguments.'],
      null,
      null,
    ],
  },
  map: {
    name: 'Debate mapping',
    why: 'Tell an argument map apart from an opinion visualization.',
    cells: [
      ['Options and contributions', 'A map links the question, the options and the contributions.'],
      ['Argument tree', 'The view shows the thesis, the claims and their branches.'],
      null,
      ['Opinion map', 'Groups are formed from participants’ reactions. This is not an argument tree.'],
      [null, 'Geographic maps and participatory spaces are not enough to establish argument mapping.'],
      ['Distribution of positions', 'The visualization shows positions on a scale and the associated reasons.'],
    ],
  },
  review: {
    name: 'Human review and validation',
    why: 'Who can review a contribution before or after it is published?',
    cells: [
      ['Validation by the author', 'The assistant’s suggestions are reviewed by the person before publishing.'],
      ['Suggestions and review', 'Contributions from “Suggesters” go through administrator approval.'],
      ['Deliberation on proposals', 'Participants examine proposals and take a position; this is not a documented validation of AI extraction.'],
      ['Statement moderation', 'The owner can approve, reject or leave a statement unmoderated.'],
      ['Framed answers and editing', 'The proposals component provides editing rules and an answer from administrators.'],
      ['Revisable positions', 'Participants can revise their position after reading the arguments.'],
    ],
  },
  roles: {
    name: 'Roles and decision scope',
    why: 'Separate contributing from the actions reserved for decision-makers.',
    cells: [
      ['Decision-makers and participants', 'The vote and finalization are reserved for decision-makers; roles are cumulative, so an author can also become a decision-maker or a co-responsible.'],
      ['Six discussion roles', 'Owner, admin, editor, writer, suggester and viewer have distinct permissions.'],
      ['Participation and vote weight', 'People can contribute with zero vote weight, depending on the governance setup.'],
      ['Owners and participants', 'The owner manages the consultation and moderation. A final decision-maker role is not established here.'],
      ['Configurable permissions', 'Permissions and phases can govern creating, supporting, voting on and answering proposals.'],
      null,
    ],
  },
  vote: {
    name: 'Voting and decision methods',
    why: 'Not all votes express the same thing.',
    cells: [
      ['Decision-makers’ vote, configurable majority', 'The decision-makers’ vote, distinct from reactions to arguments, supports majority rules up to two-thirds or three-quarters, on votes cast or on all eligible decision-makers, with an automatic runoff round.'],
      ['Claim impact', 'Votes assess a claim’s impact on its parent; on their own they are not an organizational decision.'],
      ['Several poll types', 'Choice, score, dot vote, ranked choice and STV elections are documented.'],
      ['Agree / disagree / pass', 'Reactions feed the analysis of the consultation. The institutional decision is made in the surrounding process.'],
      ['Votes, budgets and elections', 'These capabilities depend on the components and how the process is configured.'],
      ['Degree of agreement', 'Participants place their position on an agreement scale.'],
    ],
  },
  sources: {
    name: 'Access to reasons and sources',
    why: 'Being able to examine what a position rests on.',
    cells: [
      ['Analyzed, confirmed references', 'Each reference (a link, an uploaded file or a citation from another decision) is analyzed into passages with a summary and a relevance score; a citation only counts once a person confirms it.'],
      ['References linked to claims', 'A list links sources to the claims that cite them, with any quotations.'],
      ['Reasons in the discussion', 'The governance record keeps the exchanges and the reasons for the choice.'],
      ['Exportable statements and data', 'Exports let you examine reactions and group membership; they do not verify whether statements are true.'],
      ['Proposals and attachments', 'Proposals can come with documents and official answers.'],
      ['Pro and con reasons', 'Reasons and comments attached to positions are observed in the study.'],
    ],
  },
  record: {
    name: 'Documented final decision',
    why: 'Find the chosen option and its rationale.',
    cells: [
      ['Justified decision, reasons from ballots', 'The final decision is recorded in a consultable register; each decision-maker’s optional reason, sealed with their ballot, is published as a linked contribution once the decision is finalized.'],
      [null, 'A debate and its votes are documented; finalization with a mandatory rationale is not established.'],
      ['Outcome and reasons kept', 'Loomio provides a searchable record of decisions and their reasoning.'],
      ['Consultation report', 'The report presents opinions; it informs a decision made in the governance process.'],
      ['Answers, conclusions, results', 'Proposals can receive an answer and debates a conclusion. A mandatory rationale is not assumed.'],
      [null, 'The usage report presents results; a native register of formal decisions is not established.'],
    ],
  },
};

// Page copy. Fields ending in “Html” accept markup; the others are escaped.
export const page = {
  slug: 'decision-tools-comparison',
  sourcesDateLabel: 'December 11, 2026',
  metaTitle: 'Collective decision tools: Kialo, Loomio, Pol.is, Decidim, Consider.it',
  metaDescription:
    'Kialo, Loomio, Pol.is, Decidim, Consider.it and our decision-support platform: documented capabilities, other approaches and verifiable sources.',
  breadcrumb: 'Collective decision tools comparison',
  // Labels of the links to this page (footer, home page and Microsoft 365 comparison).
  navLabel: 'Decision tools comparison',
  inlineLinkLabel: 'Compare with Kialo, Loomio, Pol.is, Decidim and Consider.it',
  eyebrow: 'Collective decisions · Comparison guide',
  title: 'Choose how to',
  titleHighlight: 'decide together.',
  lead: 'Compare the approaches and documented capabilities of six collective decision tools. Only one natively integrates argument mining and argument mapping: our platform.',
  sourcesLabel: 'Sources consulted on',
  metaEditor: 'Comparison published by Artifici',
  methodLink: 'Read the comparison scope',
  explore: 'Explore the grid ↓',
  gridTitle: 'Different approaches. Concrete criteria.',
  gridIntro: 'Open a cell to see its explanation and sources.',
  differentiator:
    'Of the six tools compared, only our platform natively integrates both argument mining (extracting arguments) and argument mapping (mapping arguments). See the “Automatic argument extraction” and “Debate mapping” rows.',
  legendNote: 'Not documented does not mean absent.',
  tableCaption: 'Comparison of the documented capabilities of collective decision tools',
  criterionHeading: 'Criterion',
  scrollHint: 'On small screens, scroll the grid horizontally.',
  noScoreHtml:
    '<strong>No overall score.</strong> A different method is not a flaw. The right choice depends on the process you need to run.',
  approachEyebrow: 'Our approach',
  approachTitle: 'Several techniques. One shared structure.',
  approachLead:
    'Our platform combines models and techniques to structure contributions, explore arguments and document the decision.',
  approachSpecialty:
    'Its specialty: it is the only tool in this comparison to natively integrate argument mining and argument mapping, and to connect them to the decision, under human validation.',
  approachSteps: [
    ['Identify', 'Spot what supports, challenges or qualifies each option.'],
    ['Represent', 'Explore the options and their contributions in a shared map.'],
    ['Validate and decide', 'Validate contributions, then record the choice and its reasons.'],
  ],
  approachNote: 'Digital sovereignty has been part of its design from the start. The platform is available and integrates with your collaboration platforms. Available integration: Microsoft 365, Teams… Request a demo on a topic specific to your organization.',
  methodTitle: 'A comparison you can verify.',
  methodIntro:
    'This page is published by Artifici, the company that develops the collaborative decision-support platform. It describes a documented scope and does not claim to be an independent audit.',
  // Method questions: shown on the page and repeated as FAQPage structured data.
  faq: [
    [
      'What do the grid statuses mean?',
      'Documented: the source describes the capability, with no guarantee for every plan or deployment. Different approach: the need is met another way. To be confirmed: the sources used are not enough to conclude, which does not prove the capability is absent.',
    ],
    [
      'What is the scope of the comparison?',
      'Kialo.com is compared, without extrapolating Kialo Edu features. Polis is assessed on the core described by its maintainer, without generalizing to newer variants. For Decidim, the components and versions enabled matter; third-party modules are not assessed. Consider.it is documented through its official repository and a usage study published in 2024: features observed at that time do not guarantee their current availability. None of the services was tested hands-on.',
    ],
    [
      'Why these criteria and these tools?',
      'The criteria follow three needs: understanding contributions, organizing the decision and keeping the results. They highlight our platform’s specialty, the only one to natively integrate argument mining and argument mapping, and to connect them to the decision. This selection is not exhaustive. Pricing, security guarantees, certifications, maximum capacity and legal compliance require specific checks and are not assessed here.',
    ],
    [
      'What is the difference between argument mining, mapping and AI?',
      'Argument mining analyzes the components of an argument. Argument mapping represents them and, depending on the model, makes their relations explicit. A statistical opinion map and an argument tree answer different questions. A mention of AI is not enough to establish argument extraction; conversely, a statistical technique like the one in Polis is a genuine analysis capability.',
    ],
  ],
  sourcesTitle: 'Grid sources',
  sourcesIntro: 'Each cell links to the relevant references.',
  ctaTitle: 'A decision to prepare together?',
  ctaBody:
    'See how our platform structures contributions and documents the decision, on a topic specific to your organization.',
  ctaDemo: 'Request a demo',
  legal:
    'Kialo, Loomio, Pol.is, Decidim and Consider.it are trademarks of their respective owners. Artifici is not affiliated with any of these publishers. Documentary comparison provided for information only.',
};
