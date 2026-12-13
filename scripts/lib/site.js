// Génération du site : pages fixes (fr/en), blogue, flux RSS et plan du site.

import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { authors, categories } from '../../src/blog-config.js';
import comparatifs from '../../src/comparatifs.js';
import * as outils from '../../src/comparatif-outils.js';
import * as outilsEn from '../../src/comparatif-outils.en.js';
import content from '../../src/content.js';
import { LANGS, articlePath, blogPaths, loadArticles } from './blog.js';
import { escapeHtml, render } from './template.js';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const SITE = 'https://artifici.ai';

const locales = { fr: 'fr-CA', en: 'en-CA' };
const otherLang = (lang) => LANGS.find((l) => l !== lang);
const ORG_ID = `${SITE}/#organization`;
const SITE_ID = `${SITE}/#website`;
const PLATFORM_ID = `${SITE}/#platform`;
// Sententiae a sa page sur artifici.ai (sententiae.ai y redirige).
const ENGINE_ID = `${SITE}/#sententiae`;

// Chaque langue a son préfixe (/fr/, /en/). La racine (/) choisit la langue du visiteur.
const home = { urls: { fr: '/fr/', en: '/en/' }, xDefault: '/' };
const privacy = { urls: { fr: '/fr/confidentialite/', en: '/en/privacy/' } };
// Une page par entrée du menu, dans l’ordre du menu. anchor : ancienne ancre de l’accueil, redirigée vers la page.
const sections = {
  company: { urls: { fr: '/fr/entreprise/', en: '/en/company/' }, nav: 'navCompany', anchor: 'anchorCompany' },
  platform: { urls: { fr: '/fr/plateforme/', en: '/en/platform/' }, nav: 'navProduct', anchor: 'anchorPlatform' },
  sententiae: { urls: { fr: '/fr/sententiae/', en: '/en/sententiae/' }, nav: 'navSententiae' },
  services: { urls: { fr: '/fr/services/', en: '/en/services/' }, nav: 'navServices', anchor: 'anchorServices' },
  contact: { urls: { fr: '/fr/contact/', en: '/en/contact/' }, nav: 'navContact', anchor: 'anchorContact' },
};
// L’équipe est une section de la page L’entreprise ; son ancienne page (et l’ancre #equipe / #team de l’accueil) y redirige.
const teamUrl = (lang) => `${sections.company.urls[lang]}#${content[lang].anchorTeam}`;
const oldTeamUrls = { fr: '/fr/equipe/', en: '/en/team/' };
const compareUrls = (cmp) => ({ fr: `/fr/plateforme/vs-${cmp.slug}/`, en: `/en/platform/vs-${cmp.slug}/` });
// Comparatif multi-outils : français seulement.
const toolsUrls = { fr: `/fr/plateforme/${outils.page.slug}/`, en: `/en/platform/${outilsEn.page.slug}/` };

// Comparatif multi-outils dans une langue : le français est la source (URL, statuts, références, ordre) ;
// l’anglais (src/comparatif-outils.en.js) n’apporte que les textes, par identifiant.
function outilsFor(lang) {
  if (lang === 'fr') return outils;
  const t = outilsEn;
  const need = (value, what) => {
    if (value == null) throw new Error(`Traduction anglaise manquante : ${what}`);
    return value;
  };
  return {
    sources: Object.fromEntries(Object.entries(outils.sources).map(([id, s]) => [id, { ...s, ...need(t.sources[id], `source ${id}`) }])),
    products: outils.products.map((p) => ({ ...p, ...need(t.products[p.id], `produit ${p.id}`) })),
    categories: Object.fromEntries(Object.keys(outils.categories).map((k) => [k, need(t.categories[k], `catégorie ${k}`)])),
    statuses: Object.fromEntries(Object.entries(outils.statuses).map(([k, s]) => [k, { ...s, label: need(t.statuses[k], `statut ${k}`) }])),
    rows: outils.rows.map((r) => {
      const tr = need(t.rows[r.id], `ligne ${r.id}`);
      if (tr.cells.length !== r.cells.length) throw new Error(`Traduction anglaise : nombre de cellules différent pour ${r.id}`);
      return {
        ...r,
        name: need(tr.name, `ligne ${r.id}`),
        why: need(tr.why, `ligne ${r.id}`),
        cells: r.cells.map((c, i) => {
          const [title, detail] = tr.cells[i] || [];
          const fallback = c.status === 'unknown';
          return {
            ...c,
            title: title ?? (fallback ? t.unknownTitle : need(null, `cellule ${r.id}[${i}]`)),
            detail: detail ?? (fallback ? t.unknownDetail : need(null, `cellule ${r.id}[${i}]`)),
          };
        }),
      };
    }),
    page: { ...outils.page, ...t.page },
  };
}
const outilsByLang = { fr: outilsFor('fr'), en: outilsFor('en') };
// Pages fixes : gabarit (commun ou par langue), titre et URL dans chaque langue,
// et fichiers sources dont la dernière modification (git) donne la date <lastmod> du plan du site.
const staticPages = [
  {
    ...home,
    body: { fr: 'src/pages/home.html', en: 'src/pages/home.html' },
    title: 'metaTitle',
    description: 'metaDescription',
    sources: ['src/pages/home.html', 'src/content.js'],
  },
  {
    ...privacy,
    body: { fr: 'src/pages/privacy.fr.html', en: 'src/pages/privacy.en.html' },
    title: 'privacyMetaTitle',
    description: 'privacyMetaDescription',
    breadcrumb: 'footerPrivacy',
    sources: ['src/pages/privacy.fr.html', 'src/pages/privacy.en.html'],
  },
  ...[
    ['company', 'entreprise', 'company'],
    ['platform', 'plateforme', 'platform'],
    ['sententiae', 'sententiae', 'sententiae', { ctaTitle: 'sentClosingTitle', ctaBody: 'sentClosingBody' }],
    ['services', 'services', 'services'],
    // La page Contact est elle-même le bloc de contact : pas de bloc en bas.
    ['contact', 'contact', 'contact', false],
  ].map(([section, file, meta, cta]) => ({
    ...sections[section],
    section,
    body: { fr: `src/pages/${file}.html`, en: `src/pages/${file}.html` },
    title: `${meta}MetaTitle`,
    description: `${meta}MetaDescription`,
    breadcrumb: sections[section].nav,
    cta,
    sources: [`src/pages/${file}.html`, 'src/content.js'],
  })),
];

// Ancien dossier du blogue français (avant le préfixe /fr/).
const LEGACY_BLOG = '/blogue/';

// Page de redirection d’une ancienne adresse (GitHub Pages ne permet pas de redirection 301).
// to : nouvelle adresse, ou { fr, en } pour choisir la langue comme la racine : choix mémorisé avec le bouton FR/EN,
// sinon langue du fureteur, anglais par défaut ; sans JavaScript, le français.
const redirectPage = (to) => {
  const byLang = typeof to === 'object';
  const fallback = byLang ? to.fr : to;
  const script = byLang
    ? `var urls = ${JSON.stringify(to)}, lang = null;
    try { lang = localStorage.langChoice || (localStorage.lang === 'en' ? 'en' : null); } catch (e) {}
    if (!urls[lang]) {
      var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
      for (var i = 0; i < list.length && !urls[lang]; i++) lang = String(list[i]).slice(0, 2).toLowerCase();
      if (!urls[lang]) lang = 'en';
    }
    location.replace(urls[lang] + location.hash);`
    : // L’ancre de l’ancienne adresse est conservée, sauf si la nouvelle adresse a déjà la sienne.
      `location.replace('${to}'${to.includes('#') ? '' : ' + location.hash'});`;
  return [
    '<!DOCTYPE html>',
    '<html lang="fr">',
    '<head>',
    '  <meta charset="UTF-8">',
    '  <title>Artifici</title>',
    `  <link rel="canonical" href="${SITE + fallback}">`,
    '  <meta name="robots" content="noindex">',
    `  <script>${script}</script>`,
    `  <meta http-equiv="refresh" content="0; url=${fallback}">`,
    '</head>',
    `<body><p><a href="${fallback}">${SITE + fallback}</a></p></body>`,
    '</html>',
    '',
  ].join('\n');
};

// Date (AAAA-MM-JJ) du dernier commit touchant ces fichiers ; rien si git n’est pas disponible.
function lastCommitDate(files) {
  try {
    return execFileSync('git', ['log', '-1', '--format=%cs', '--', ...files], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim() || undefined;
  } catch {
    return undefined;
  }
}

const templateFiles = {
  layout: 'src/layout.html',
  comparatif: 'src/pages/comparatif.html',
  blogIndex: 'src/pages/blog-index.html',
  article: 'src/pages/blog-article.html',
  card: 'src/partials/article-card.html',
  empty: 'src/partials/blog-empty.html',
  draftBanner: 'src/partials/draft-banner.html',
  notFound: 'src/pages/404.html',
  tools: 'src/pages/comparatif-outils.html',
  contactBlock: 'src/partials/contact-block.html',
  languageChoice: 'src/pages/langue.html',
};

const founders = [
  { name: 'Francis Couture', role: 'role1' },
  { name: 'Mikaël Gélinas', role: 'role2' },
  { name: 'Olivier Bloch', role: 'role3' },
];

const formatDate = (iso, lang) => {
  const label = new Intl.DateTimeFormat(locales[lang], { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso));
  // En français, le premier jour du mois s’écrit « 1er ».
  return lang === 'fr' ? label.replace(/^1 /, '1er ') : label;
};
const authorName = (article, lang) => {
  const { name } = authors[article.author];
  return typeof name === 'string' ? name : name[lang];
};
const absolute = (url) => (url.startsWith('https://') ? url : SITE + url);

function checkSameKeys() {
  const [first, ...others] = Object.keys(content);
  const reference = new Set(Object.keys(content[first]));
  for (const lang of others) {
    const keys = new Set(Object.keys(content[lang]));
    const missing = [...reference].filter((k) => !keys.has(k));
    const extra = [...keys].filter((k) => !reference.has(k));
    if (missing.length || extra.length) {
      throw new Error(`Clés différentes entre "${first}" et "${lang}" — manquantes : ${missing.join(', ') || 'aucune'} ; en trop : ${extra.join(', ') || 'aucune'}`);
    }
  }
}

// Données structurées schema.org (JSON-LD) : organisation, site, page courante, fil d’Ariane et nœuds propres à la page.
function structuredData({ lang, url, title, description, isHome = false, breadcrumb = [], extra = [] }) {
  const t = content[lang];
  const pageUrl = SITE + url;
  const webPage = {
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: title,
    description,
    inLanguage: locales[lang],
    isPartOf: { '@id': SITE_ID },
  };
  const graph = [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: 'Artifici',
      alternateName: 'Artifici.ai',
      legalName: t.legalName,
      url: `${SITE}/`,
      logo: { '@type': 'ImageObject', url: `${SITE}/android-chrome-512x512.png`, width: 512, height: 512 },
      description: t.orgDescription,
      foundingDate: '2017',
      address: { '@type': 'PostalAddress', addressLocality: 'Québec', addressRegion: 'QC', addressCountry: 'CA' },
      founder: founders.map((f) => ({ '@type': 'Person', name: f.name, jobTitle: t[f.role] })),
      knowsAbout: t.knowsAbout,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: t.servicesTitle,
        itemListElement: [1, 2, 3, 4].map((n) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: t[`service${n}`], description: t[`service${n}d`], provider: { '@id': ORG_ID } },
        })),
      },
      sameAs: [t.linkedinUrl, 'https://twitter.com/ArtificiAI', t.githubUrl],
    },
    // La plateforme et le moteur qui la propulse, pour que moteurs de recherche et IA relient produit, technologie et entreprise.
    {
      '@type': 'SoftwareApplication',
      '@id': PLATFORM_ID,
      name: t.productName,
      description: t.productBody,
      url: t.argumentlyUrl,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      inLanguage: 'fr-CA',
      creator: { '@id': ORG_ID },
      publisher: { '@id': ORG_ID },
      isBasedOn: { '@id': ENGINE_ID },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': ENGINE_ID,
      name: 'Sententiae',
      description: t.engineDescription,
      url: absolute(t.sententiaeUrl),
      sameAs: ['https://sententiae.ai/'],
      applicationCategory: 'BusinessApplication',
      creator: { '@id': ORG_ID },
    },
    {
      '@type': 'WebSite',
      '@id': SITE_ID,
      url: `${SITE}/`,
      name: 'Artifici',
      inLanguage: Object.values(locales),
      publisher: { '@id': ORG_ID },
    },
    webPage,
  ];
  if (isHome) webPage.about = { '@id': ORG_ID };
  if (breadcrumb.length) {
    webPage.breadcrumb = { '@id': `${pageUrl}#breadcrumb` };
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [{ name: 'Artifici', url: home.urls[lang] }, ...breadcrumb].map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        item: SITE + item.url,
      })),
    });
  }
  graph.push(...extra);
  // « < » échappé pour qu’aucun texte ne puisse fermer la balise <script>.
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2).replace(/</g, '\\u003c');
}

// Liens vers le blogue (menu, menu mobile, pied de page) : affichés seulement si la langue a au moins un article listé,
// pour ne jamais mener le visiteur vers une page vide. blogListed est fixé au début de buildSite.
let blogListed = {};
const blogLink = (lang, { className, current = false }) =>
  blogListed[lang]
    ? `<li><a href="${blogPaths[lang]}" aria-current="${current ? 'page' : 'false'}" class="${className}">${escapeHtml(content[lang].navBlog)}</a></li>`
    : '';

// Menus (principal, mobile, pied de page) : une page par entrée ; la page courante, ou sa section, est marquée.
function navItems(page, className, { footer = false } = {}) {
  const t = content[page.lang];
  const item = (key) => {
    const s = sections[key];
    return `<li><a href="${s.urls[page.lang]}" aria-current="${page.section === key ? 'page' : 'false'}" class="${className}">${escapeHtml(t[s.nav])}</a></li>`;
  };
  const plain = (url, label) => `<li><a href="${url}" class="${className}">${escapeHtml(label)}</a></li>`;
  const items = [item('company'), item('platform')];
  if (footer) items.push(plain(compareUrls(comparatifs[0])[page.lang], t.navCompare), plain(toolsUrls[page.lang], outilsByLang[page.lang].page.navLabel));
  items.push(item('sententiae'), item('services'), blogLink(page.lang, { current: page.blog, className }), item('contact'));
  const indent = footer ? '          ' : page.mobile ? '        ' : '          ';
  return items.filter(Boolean).map((li) => indent + li).join('\n');
}

// Anciennes ancres de l’accueil vers les pages qui les remplacent (accueil seulement).
function legacyAnchors(lang) {
  const t = content[lang];
  const map = Object.fromEntries(Object.values(sections).filter((s) => s.anchor).map((s) => [t[s.anchor], s.urls[lang]]));
  map[t.anchorSovereignty] = `${sections.platform.urls[lang]}#${t.anchorSovereignty}`;
  map[t.anchorTeam] = teamUrl(lang);
  if (lang === 'fr') map.produit = sections.platform.urls.fr;
  return JSON.stringify(map);
}

const NAV_CLASS = 'hover:text-primary-500 aria-[current=page]:text-primary-500 dark:hover:text-primary-200 dark:aria-[current=page]:text-amber-400';
const MOBILE_NAV_CLASS = 'block py-2.5 aria-[current=page]:text-primary-500 dark:aria-[current=page]:text-amber-400';
const FOOTER_NAV_CLASS = 'hover:text-primary-500 dark:hover:text-white';

// Variables communes au gabarit src/layout.html.
function layoutVars(page) {
  const t = content[page.lang];
  const pageUrl = SITE + page.url;
  const alternates = page.counterpart
    ? [
        ...LANGS.map((l) => `  <link rel="alternate" hreflang="${l}" href="${SITE + page.counterpart[l]}">`),
        `  <link rel="alternate" hreflang="x-default" href="${SITE + (page.counterpart['x-default'] ?? page.counterpart.fr)}">`,
        `  <meta property="og:locale:alternate" content="${content[otherLang(page.lang)].ogLocale}">`,
      ]
    : [];
  const image = page.image
    ? [
        `  <meta property="og:image" content="${escapeHtml(absolute(page.image.url))}">`,
        `  <meta property="og:image:alt" content="${escapeHtml(page.image.alt)}">`,
        `  <meta name="twitter:image" content="${escapeHtml(absolute(page.image.url))}">`,
        `  <meta name="twitter:image:alt" content="${escapeHtml(page.image.alt)}">`,
      ]
    : [
        `  <meta property="og:image" content="${t.ogImage}">`,
        '  <meta property="og:image:width" content="1200">',
        '  <meta property="og:image:height" content="630">',
        `  <meta property="og:image:alt" content="${escapeHtml(t.ogImageAlt)}">`,
        `  <meta name="twitter:image" content="${t.ogImage}">`,
        `  <meta name="twitter:image:alt" content="${escapeHtml(t.ogImageAlt)}">`,
      ];
  const extraHead = [...(page.articleMeta || []), ...(page.noindex ? ['  <meta name="robots" content="noindex">'] : [])];

  return {
    lang: page.lang,
    pageTitle: page.title,
    pageDescription: page.description,
    pageUrl,
    ogType: page.ogType || 'website',
    alternateLinks: alternates.join('\n'),
    ogImageTags: image.join('\n'),
    extraHead: extraHead.join('\n'),
    frUrl: page.switchUrls.fr,
    enUrl: page.switchUrls.en,
    frCurrent: page.lang === 'fr' ? 'page' : 'false',
    enCurrent: page.lang === 'en' ? 'page' : 'false',
    // Choix de langue mémorisé : redirection seulement vers un vrai équivalent de la page dans l’autre langue.
    counterpartUrls: JSON.stringify(page.counterpart ? Object.fromEntries(LANGS.map((l) => [l, page.counterpart[l]])) : {}),
    homeUrl: home.urls[page.lang],
    privacyUrl: privacy.urls[page.lang],
    ...Object.fromEntries(Object.entries(sections).map(([key, s]) => [`${key}Url`, s.urls[page.lang]])),
    teamUrl: teamUrl(page.lang),
    mainNavItems: navItems(page, NAV_CLASS),
    mobileNavItems: navItems({ ...page, mobile: true }, MOBILE_NAV_CLASS),
    footerNavItems: navItems(page, FOOTER_NAV_CLASS, { footer: true }),
    legacyAnchors: page.url === home.urls[page.lang] ? legacyAnchors(page.lang) : '{}',
    blogUrl: blogPaths[page.lang],
    rssUrl: `${blogPaths[page.lang]}rss.xml`,
    // Page comparative mise en avant (accueil et pied de page) : la première de src/comparatifs.js.
    compareUrl: compareUrls(comparatifs[0])[page.lang],
    // Comparatif multi-outils : pied de page, accueil et comparatif Microsoft 365.
    toolsNavItem: `<li><a href="${toolsUrls[page.lang]}" class="hover:text-primary-500 dark:hover:text-white">${escapeHtml(outilsByLang[page.lang].page.navLabel)}</a></li>`,
    toolsInlineLink: `<p class="mt-3"><a href="${toolsUrls[page.lang]}" class="text-link">${escapeHtml(outilsByLang[page.lang].page.inlineLinkLabel)}<span aria-hidden="true">→</span></a></p>`,
    jsonLd: page.jsonLd,
  };
}

// Mots-clés du haut de l’accueil : le « · » reste collé au terme qui le précède,
// pour qu’un séparateur ne commence jamais une ligne.
function heroTags(tags) {
  return tags
    .map((tag, i) => {
      const separator = i < tags.length - 1 ? '<span aria-hidden="true">·</span>' : '';
      return `            <li class="inline-flex items-center gap-2">${escapeHtml(tag)}${separator}</li>`;
    })
    .join('\n');
}

// Domaines d’application de Sententiae, en pastilles.
const sentDomainList = (domains) =>
  domains
    .map((d) => `          <li class="rounded-full bg-primary-50 px-4 py-2 font-medium text-primary-800 ring-1 ring-primary-100 dark:bg-primary-800 dark:text-primary-100 dark:ring-primary-700">${escapeHtml(d)}</li>`)
    .join('\n');

// Lignes du tableau comparatif : le libellé de chaque cellule sert d’intitulé sur téléphone.
function compareRows(c, productName) {
  return c.rows
    .map(([criterion, other, ours]) => [
      '            <tr>',
      `              <th scope="row">${escapeHtml(criterion)}</th>`,
      `              <td data-label="${escapeHtml(productName)}" class="compare-ours">${escapeHtml(ours)}</td>`,
      `              <td data-label="${escapeHtml(c.competitor)}">${escapeHtml(other)}</td>`,
      '            </tr>',
    ].join('\n'))
    .join('\n');
}

function compareReasons(reasons) {
  return reasons
    .map(([title, text]) => [
      '          <li class="card">',
      `            <h3 class="text-lg font-semibold">${escapeHtml(title)}</h3>`,
      `            <p class="card-text">${escapeHtml(text)}</p>`,
      '          </li>',
    ].join('\n'))
    .join('\n');
}

// Questions fréquentes d’une page comparative, reprises en FAQPage (JSON-LD) : la question
// « Faut-il remplacer… » suivie des questions du champ faq, toutes visibles dans la page.
const compareFaqItems = (c) => [[c.replaceTitle, `${c.replaceAnswer} ${c.replaceBody}`], ...c.faq];

// Les réponses sont du texte brut (aussi repris en JSON-LD) ; la première mention de Sententiae devient un lien.
const linkSententiae = (html, lang) =>
  html.replace('Sententiae', `<a href="${content[lang].sententiaeUrl}" class="font-medium underline underline-offset-4 hover:text-primary-500 dark:hover:text-white">Sententiae</a>`);

function compareFaq(faq, lang) {
  return faq
    .map(([question, answer]) => [
      '          <div class="py-6">',
      `            <dt class="text-lg font-semibold">${escapeHtml(question)}</dt>`,
      `            <dd class="mt-2 text-primary-700 dark:text-primary-200">${linkSententiae(escapeHtml(answer), lang)}</dd>`,
      '          </div>',
    ].join('\n'))
    .join('\n');
}

// --- Comparatif multi-outils (src/comparatif-outils.js) : tout est rendu côté serveur, lisible sans JavaScript. ---
const OURS = 'plateforme';
const sourceLink = (o) => (id) => `<a href="#source-${id}" class="underline underline-offset-2 hover:text-primary-500 dark:hover:text-white">${escapeHtml(o.sources[id].name)}</a>`;
const statusMark = (status) =>
  `<span class="grid-status grid-status-${status}" aria-hidden="true">${outils.statuses[status].symbol}</span>`;

function toolsLegend(o) {
  return Object.entries(o.statuses)
    .map(([status, s]) => `        <li class="inline-flex items-center gap-2">${statusMark(status)}${escapeHtml(s.label)}</li>`)
    .join('\n');
}

function toolsTableHead(o) {
  const cols = o.products
    .map((p) => [
      `              <th scope="col"${p.id === OURS ? ' class="grid-ours"' : ''}>`,
      `                <span class="block text-base font-bold normal-case tracking-normal">${escapeHtml(p.name)}</span>`,
      `                <span class="mt-1 block font-medium normal-case tracking-normal">${escapeHtml(p.tag)}</span>`,
      `                <span class="mt-1 block font-normal normal-case tracking-normal opacity-80">${escapeHtml(p.scope)}</span>`,
      '              </th>',
    ].join('\n'))
    .join('\n');
  return `            <tr>\n              <th scope="col">${escapeHtml(o.page.criterionHeading)}</th>\n${cols}\n            </tr>`;
}

function toolsTableBody(o) {
  let category = '';
  return o.rows
    .map((r) => {
      const group = r.cat !== category
        ? `            <tr class="grid-group"><th colspan="${o.products.length + 1}" scope="colgroup">${escapeHtml(o.categories[(category = r.cat)])}</th></tr>\n`
        : '';
      const cells = r.cells
        .map((c, i) => {
          const p = o.products[i];
          return [
            `              <td${p.id === OURS ? ' class="grid-ours"' : ''}>`,
            '                <details class="grid-cell">',
            `                  <summary>${statusMark(c.status)}<span><span class="sr-only">${escapeHtml(o.statuses[c.status].label)}${o === outils ? ' :' : ':'} </span>${escapeHtml(c.title)}</span></summary>`,
            `                  <p class="mt-2">${escapeHtml(c.detail)}</p>`,
            `                  <p class="mt-2 text-xs">${c.refs.map(sourceLink(o)).join(' · ')}</p>`,
            '                </details>',
            '              </td>',
          ].join('\n');
        })
        .join('\n');
      return `${group}            <tr>\n              <th scope="row">${escapeHtml(r.name)}<span class="mt-1 block text-xs font-normal text-primary-600 dark:text-primary-300">${escapeHtml(r.why)}</span></th>\n${cells}\n            </tr>`;
    })
    .join('\n');
}

function toolsApproachSteps(o) {
  return o.page.approachSteps
    .map(([title, text], i) => [
      '          <li class="card flex gap-5">',
      `            <span class="text-2xl font-extrabold text-accent-text dark:text-amber-400" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>`,
      `            <div><h3 class="text-lg font-semibold">${escapeHtml(title)}</h3><p class="mt-1 text-primary-700 dark:text-primary-200">${escapeHtml(text)}</p></div>`,
      '          </li>',
    ].join('\n'))
    .join('\n');
}


function toolsFaq(o) {
  return o.page.faq
    .map(([question, answer]) => [
      '          <details class="py-5">',
      `            <summary class="cursor-pointer text-lg font-semibold">${escapeHtml(question)}</summary>`,
      `            <p class="mt-3 text-primary-700 dark:text-primary-200">${escapeHtml(answer)}</p>`,
      '          </details>',
    ].join('\n'))
    .join('\n');
}

// Seules les sources citées dans la grille sont listées.
function toolsSources(o, lang) {
  const cited = new Set(o.rows.flatMap((r) => r.cells.flatMap((c) => c.refs)));
  return Object.entries(o.sources)
    .filter(([id]) => cited.has(id))
    .map(([id, s]) => {
      const name = s.url
        ? `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="underline underline-offset-2 hover:text-primary-500 dark:hover:text-white">${escapeHtml(s.name)}<span class="sr-only"> ${escapeHtml(content[lang].newTab)}</span></a>`
        : `<span>${escapeHtml(s.name)}</span>`;
      const note = s.note ? `<span class="block text-xs text-primary-600 dark:text-primary-300">${escapeHtml(s.note)}</span>` : '';
      return `          <li id="source-${id}" class="scroll-mt-24">${name} <span class="text-xs text-primary-600 dark:text-primary-300">· ${escapeHtml(s.kind)}</span>${note}</li>`;
    })
    .join('\n');
}

// Articles affichés dans une langue : ceux de cette langue, plus ceux de l’autre langue qui n’y sont pas traduits.
const listedIn = (articles, lang) => articles.filter((a) => a.lang === lang || !a.translation);

function sitemap(entries) {
  const lines = entries.flatMap(({ url, counterpart, lastmod }) => [
    '  <url>',
    `    <loc>${SITE + url}</loc>`,
    ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
    ...(counterpart
      ? [...LANGS, 'x-default'].map((l) => {
          const href = SITE + (l === 'x-default' ? counterpart['x-default'] ?? counterpart.fr : counterpart[l]);
          return `    <xhtml:link rel="alternate" hreflang="${l}" href="${href}"/>`;
        })
      : []),
    '  </url>',
  ]);
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...lines,
    '</urlset>',
    '',
  ].join('\n');
}

function rssFeed(lang, items) {
  const t = content[lang];
  const xml = (value) =>
    String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]);
  // Midi UTC : la date affichée par les lecteurs RSS reste la même quel que soit le fuseau horaire.
  const rfc822 = (iso) => new Date(`${iso}T12:00:00Z`).toUTCString();
  const blogUrl = SITE + blogPaths[lang];
  const latest = items.map((a) => a.updated || a.date).sort().at(-1);
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">',
    '  <channel>',
    `    <title>${xml(t.rssTitle)}</title>`,
    `    <link>${blogUrl}</link>`,
    `    <atom:link href="${blogUrl}rss.xml" rel="self" type="application/rss+xml"/>`,
    `    <description>${xml(t.blogMetaDescription)}</description>`,
    `    <language>${locales[lang]}</language>`,
    ...(latest ? [`    <lastBuildDate>${rfc822(latest)}</lastBuildDate>`] : []),
    ...items.flatMap((a) => [
      '    <item>',
      `      <title>${xml(a.title)}</title>`,
      `      <link>${SITE + articlePath(a)}</link>`,
      `      <guid isPermaLink="true">${SITE + articlePath(a)}</guid>`,
      `      <pubDate>${rfc822(a.date)}</pubDate>`,
      `      <dc:creator>${xml(authorName(a, a.lang))}</dc:creator>`,
      `      <category>${xml(categories[a.category][a.lang])}</category>`,
      `      <description>${xml(a.description)}</description>`,
      '    </item>',
    ]),
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
}

// Génère le site dans outDir. En production (includeDrafts faux), aucun brouillon n’est généré.
export async function buildSite({
  outDir = root,
  articlesDir = path.join(root, 'src/blogue'),
  includeDrafts = false,
  log = () => {},
} = {}) {
  checkSameKeys();
  const { articles, warnings } = await loadArticles(articlesDir, { includeDrafts, siteRoot: root });
  for (const warning of warnings) log(`⚠ ${warning}`);
  blogListed = Object.fromEntries(LANGS.map((l) => [l, listedIn(articles, l).length > 0]));

  const tpl = {};
  for (const [name, file] of Object.entries(templateFiles)) {
    tpl[name] = { source: file, text: await readFile(path.join(root, file), 'utf8') };
  }
  const css = await readFile(path.join(root, 'assets/site.css'));
  const shared = { cssVersion: createHash('sha256').update(css).digest('hex').slice(0, 10), year: new Date().getFullYear() };

  // Les dossiers du blogue sont entièrement générés : on les vide pour qu’aucun article retiré
  // ou repassé en brouillon ne reste en ligne.
  for (const dir of [...Object.values(blogPaths), LEGACY_BLOG]) await rm(path.join(outDir, dir), { recursive: true, force: true });

  const written = [];
  const sitemapEntries = [];
  const emit = async (page) => {
    const vars = { ...content[page.lang], ...shared, ...layoutVars(page) };
    const bodyTemplate = typeof page.body === 'string' ? tpl[page.body] : page.body;
    const main = render(bodyTemplate.text, { ...vars, ...page.bodyVars }, bodyTemplate.source);
    // Bloc de contact en bas de page : titre et texte propres à la page (page.cta) ou ceux de la page Contact.
    const contactBlock = page.cta === false
      ? ''
      : render(tpl.contactBlock.text, { ...vars, ctaTitle: page.cta?.title ?? vars.contactTitle, ctaBody: page.cta?.body ?? vars.contactBody }, tpl.contactBlock.source);
    const html = render(tpl.layout.text, { ...vars, main, contactBlock }, tpl.layout.source);
    const file = path.join(outDir, page.url, 'index.html');
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, html);
    written.push(page.url);
    if (!page.noindex) sitemapEntries.push({ url: page.url, counterpart: page.counterpart, lastmod: page.lastmod });
    log(`✓ ${path.relative(outDir, file).replaceAll('\\', '/')}`);
  };

  // Page d’erreur 404 servie par GitHub Pages pour toute adresse inconnue : bilingue, jamais indexée.
  {
    const html = render(tpl.layout.text, {
      ...content.fr,
      ...shared,
      ...layoutVars({ lang: 'fr', url: '/404.html', title: content.fr.notFoundMetaTitle, description: content.fr.notFoundBody, switchUrls: home.urls, noindex: true }),
      contactBlock: '',
      // Textes des deux langues, préfixés : {{fr_notFoundTitle}}, {{en_notFoundTitle}}…
      main: render(tpl.notFound.text, Object.fromEntries(LANGS.flatMap((l) => [
        ...Object.entries(content[l]).map(([k, v]) => [`${l}_${k}`, v]),
        [`${l}_homeUrl`, home.urls[l]],
        [`${l}_blogLinkItem`, blogLink(l, { className: 'font-medium text-primary-600 underline underline-offset-4 hover:text-primary-500 dark:text-primary-100 dark:hover:text-white' })],
        [`${l}_compareUrl`, compareUrls(comparatifs[0])[l]],
      ])), tpl.notFound.source),
      jsonLd: '{}',
    }, tpl.layout.source);
    await writeFile(path.join(outDir, '404.html'), html);
    log('✓ 404.html');
  }

  for (const page of staticPages) {
    const lastmod = lastCommitDate(page.sources);
    for (const lang of LANGS) {
      const t = content[lang];
      const url = page.urls[lang];
      await emit({
        lang,
        url,
        title: t[page.title],
        description: t[page.description],
        lastmod,
        counterpart: page.xDefault ? { ...page.urls, 'x-default': page.xDefault } : page.urls,
        switchUrls: page.urls,
        section: page.section,
        cta: page.cta ? { title: t[page.cta.ctaTitle], body: t[page.cta.ctaBody] } : page.cta,
        body: { source: page.body[lang], text: await readFile(path.join(root, page.body[lang]), 'utf8') },
        bodyVars: { heroTags: heroTags(t.heroTags), sentDomainList: sentDomainList(t.sentDomains) },
        jsonLd: structuredData({
          lang,
          url,
          title: t[page.title],
          description: t[page.description],
          isHome: page === staticPages[0],
          breadcrumb: page.breadcrumb ? [{ name: t[page.breadcrumb], url }] : [],
        }),
      });
    }
  }

  // Pages comparatives, en français et en anglais.
  const compareLastmod = lastCommitDate(['src/comparatifs.js', 'src/pages/comparatif.html']);
  for (const cmp of comparatifs) {
    const urls = compareUrls(cmp);
    for (const lang of LANGS) {
      const c = { ...cmp[lang], competitor: cmp.competitor };
      const url = urls[lang];
      const faq = compareFaqItems(c);
      await emit({
        lang,
        url,
        title: c.metaTitle,
        description: c.metaDescription,
        lastmod: compareLastmod,
        counterpart: urls,
        switchUrls: urls,
        section: 'platform',
        cta: { title: c.closingTitle, body: `${c.closingTagline} ${c.closingBody}` },
        body: 'comparatif',
        bodyVars: {
          cmpTitle: c.title,
          cmpTitleHighlight: c.titleHighlight,
          cmpLead: c.lead,
          cmpIntroHtml: c.introHtml,
          cmpTableTitle: c.tableTitle,
          cmpCompetitor: c.competitor,
          cmpOursNote: c.oursNote,
          cmpRows: compareRows(c, content[lang].productName),
          cmpTableNote: c.tableNote,
          cmpReasonsTitle: c.reasonsTitle,
          cmpReasons: compareReasons(c.reasons),
          cmpReplaceTitle: c.replaceTitle,
          cmpReplaceAnswer: c.replaceAnswer,
          cmpReplaceBody: c.replaceBody,
          cmpLegal: c.legal,
          // La question « Faut-il remplacer… » a déjà sa propre section : seules les autres sont listées ici.
          cmpFaq: compareFaq(c.faq, lang),
        },
        jsonLd: structuredData({
          lang,
          url,
          title: c.metaTitle,
          description: c.metaDescription,
          breadcrumb: [{ name: c.breadcrumb, url }],
          extra: [
            {
              '@type': 'FAQPage',
              '@id': `${SITE + url}#faq`,
              inLanguage: locales[lang],
              isPartOf: { '@id': `${SITE + url}#webpage` },
              about: { '@id': PLATFORM_ID },
              mainEntity: faq.map(([question, answer]) => ({
                '@type': 'Question',
                name: question,
                acceptedAnswer: { '@type': 'Answer', text: answer },
              })),
            },
          ],
        }),
      });
    }
  }

  // Comparatif multi-outils, en français et en anglais.
  const toolsLastmod = lastCommitDate(['src/comparatif-outils.js', 'src/comparatif-outils.en.js', 'src/pages/comparatif-outils.html']);
  for (const lang of LANGS) {
    const o = outilsByLang[lang];
    const p = o.page;
    const url = toolsUrls[lang];
    const toolsVars = Object.fromEntries(
      Object.entries(p)
        .filter(([, v]) => typeof v === 'string')
        .map(([k, v]) => [`tools${k[0].toUpperCase()}${k.slice(1)}`, v]),
    );
    await emit({
      lang,
      url,
      title: p.metaTitle,
      description: p.metaDescription,
      lastmod: toolsLastmod,
      counterpart: toolsUrls,
      switchUrls: toolsUrls,
      section: 'platform',
      cta: { title: p.ctaTitle, body: p.ctaBody },
      body: 'tools',
      bodyVars: {
        ...toolsVars,
        toolsLegend: toolsLegend(o),
        toolsTableHead: toolsTableHead(o),
        toolsTableBody: toolsTableBody(o),
        toolsApproachSteps: toolsApproachSteps(o),
        toolsFaq: toolsFaq(o),
        toolsSources: toolsSources(o, lang),
      },
      jsonLd: structuredData({
        lang,
        url,
        title: p.metaTitle,
        description: p.metaDescription,
        breadcrumb: [{ name: p.breadcrumb, url }],
        extra: [
          {
            '@type': 'FAQPage',
            '@id': `${SITE + url}#faq`,
            inLanguage: locales[lang],
            isPartOf: { '@id': `${SITE + url}#webpage` },
            mainEntity: p.faq.map(([question, answer]) => ({
              '@type': 'Question',
              name: question,
              acceptedAnswer: { '@type': 'Answer', text: answer },
            })),
          },
        ],
      }),
    });
  }

  for (const lang of LANGS) {
    const t = content[lang];
    const url = blogPaths[lang];
    const items = listedIn(articles, lang);
    const cards = items.map((a) => {
      const foreign = a.lang !== lang;
      return render(tpl.card.text, {
        cardUrl: articlePath(a),
        cardTitle: a.title,
        cardDescription: a.description,
        cardCategory: categories[a.category][lang],
        cardDate: a.date,
        cardDateLabel: formatDate(a.date, lang),
        cardAuthor: authorName(a, lang),
        cardLangAttr: foreign ? ` lang="${a.lang}"` : '',
        cardBadges: [
          foreign ? `<span class="rounded-full px-3 py-1 font-medium text-primary-700 ring-1 ring-primary-200 dark:text-primary-100 dark:ring-primary-600">${escapeHtml(t.blogOtherLanguage)}</span>` : '',
          a.draft ? `<span class="rounded-full bg-amber-100 px-3 py-1 font-semibold text-amber-900 dark:bg-amber-400/15 dark:text-amber-200">${escapeHtml(t.blogDraftBadge)}</span>` : '',
        ].join(''),
        cardImage: a.image
          ? `<img src="${escapeHtml(a.image)}" alt="" loading="lazy" decoding="async" class="mb-6 aspect-[1200/630] w-full rounded-xl object-cover ring-1 ring-primary-100 dark:ring-primary-700">`
          : '',
      }, tpl.card.source);
    });
    const published = items.filter((a) => !a.draft);
    await emit({
      lang,
      url,
      title: t.blogMetaTitle,
      description: t.blogMetaDescription,
      // Tant qu’aucun article n’est publié, la page reste hors de l’index (contenu trop mince).
      noindex: !published.length,
      lastmod: published.map((a) => a.updated || a.date).sort().at(-1),
      counterpart: blogPaths,
      switchUrls: blogPaths,
      blog: true,
      body: 'blogIndex',
      bodyVars: {
        articleList: items.length
          ? `<ul class="divide-y divide-primary-100 dark:divide-primary-800">\n${cards.join('')}</ul>`
          : render(tpl.empty.text, t, tpl.empty.source),
      },
      jsonLd: structuredData({
        lang,
        url,
        title: t.blogMetaTitle,
        description: t.blogMetaDescription,
        breadcrumb: [{ name: t.blogTitle, url }],
        extra: [
          {
            '@type': 'Blog',
            '@id': `${SITE + url}#blog`,
            url: SITE + url,
            name: t.rssTitle,
            description: t.blogMetaDescription,
            inLanguage: locales[lang],
            publisher: { '@id': ORG_ID },
            blogPost: items
              .filter((a) => !a.draft)
              .map((a) => ({ '@type': 'BlogPosting', headline: a.title, url: SITE + articlePath(a), datePublished: a.date, inLanguage: locales[a.lang] })),
          },
        ],
      }),
    });
    await mkdir(path.join(outDir, url), { recursive: true });
    await writeFile(path.join(outDir, url, 'rss.xml'), rssFeed(lang, items.filter((a) => !a.draft)));
    log(`✓ ${url.slice(1)}rss.xml`);
  }

  for (const a of articles) {
    const t = content[a.lang];
    const other = otherLang(a.lang);
    const url = articlePath(a);
    const translationUrl = a.translation ? articlePath(a.translation) : null;
    const author = authors[a.author];
    const categoryLabel = categories[a.category][a.lang];
    await emit({
      lang: a.lang,
      url,
      title: `${a.title} | ${t.rssTitle}`,
      description: a.description,
      counterpart: translationUrl ? { [a.lang]: url, [other]: translationUrl } : null,
      switchUrls: { [a.lang]: url, [other]: translationUrl || blogPaths[other] },
      ogType: 'article',
      image: a.image ? { url: a.image, alt: a.imageAlt } : null,
      articleMeta: [
        `  <meta property="article:published_time" content="${a.date}">`,
        ...(a.updated ? [`  <meta property="article:modified_time" content="${a.updated}">`] : []),
        `  <meta property="article:section" content="${escapeHtml(categoryLabel)}">`,
      ],
      noindex: a.draft,
      lastmod: a.updated || a.date,
      blog: true,
      body: 'article',
      bodyVars: {
        draftBanner: a.draft ? render(tpl.draftBanner.text, t, tpl.draftBanner.source) : '',
        articleTitle: a.title,
        articleDescription: a.description,
        articleCategory: categoryLabel,
        articleAuthor: authorName(a, a.lang),
        articleDate: a.date,
        articleDateLabel: formatDate(a.date, a.lang),
        articleUpdated: a.updated
          ? `<span aria-hidden="true">·</span><span>${escapeHtml(t.blogUpdated)} <time datetime="${a.updated}">${formatDate(a.updated, a.lang)}</time></span>`
          : '',
        articleReadingTime: `${a.readingMinutes} ${t.blogReadingTime}`,
        articleTranslationLink: translationUrl
          ? `<p class="mt-5 text-sm"><a href="${translationUrl}" lang="${other}" hreflang="${other}" class="font-medium text-primary-600 underline underline-offset-2 hover:text-primary-500 dark:text-primary-200 dark:hover:text-white">${escapeHtml(content[other].readInThisLanguage)}</a></p>`
          : '',
        articleCover: a.image
          ? `<div class="mx-auto max-w-4xl px-4 pt-10 sm:px-6 lg:px-8"><img src="${escapeHtml(a.image)}" alt="${escapeHtml(a.imageAlt)}" decoding="async" class="w-full rounded-2xl ring-1 ring-primary-100 dark:ring-primary-700"></div>`
          : '',
        articleHtml: a.html,
      },
      jsonLd: structuredData({
        lang: a.lang,
        url,
        title: a.title,
        description: a.description,
        breadcrumb: [
          { name: t.blogTitle, url: blogPaths[a.lang] },
          { name: a.title, url },
        ],
        extra: [
          {
            '@type': 'BlogPosting',
            '@id': `${SITE + url}#article`,
            headline: a.title,
            description: a.description,
            url: SITE + url,
            datePublished: a.date,
            dateModified: a.updated || a.date,
            inLanguage: locales[a.lang],
            articleSection: categoryLabel,
            wordCount: a.words,
            author: author.organization
              ? { '@id': ORG_ID }
              : { '@type': 'Person', name: author.name, jobTitle: author.role[a.lang], worksFor: { '@id': ORG_ID } },
            publisher: { '@id': ORG_ID },
            mainEntityOfPage: { '@id': `${SITE + url}#webpage` },
            isPartOf: { '@id': `${SITE + blogPaths[a.lang]}#blog` },
            ...(a.image ? { image: absolute(a.image) } : {}),
          },
        ],
      }),
    });
  }

  // Racine : choix de la langue (choix mémorisé, sinon langue du fureteur), anciennes ancres comprises.
  {
    const anchors = {};
    for (const s of Object.values(sections)) {
      if (!s.anchor) continue;
      for (const l of LANGS) anchors[content[l][s.anchor]] = s.urls;
    }
    for (const l of LANGS) anchors[content[l].anchorSovereignty] = Object.fromEntries(LANGS.map((x) => [x, `${sections.platform.urls[x]}#${content[x].anchorSovereignty}`]));
    anchors.produit = sections.platform.urls;
    for (const l of LANGS) anchors[content[l].anchorTeam] = Object.fromEntries(LANGS.map((x) => [x, teamUrl(x)]));
    const t = content.fr;
    const html = render(tpl.languageChoice.text, {
      ...shared,
      ogImage: t.ogImage,
      ogImageAlt: t.ogImageAlt,
      alternateLinks: [
        ...LANGS.map((l) => `  <link rel="alternate" hreflang="${l}" href="${SITE + home.urls[l]}">`),
        `  <link rel="alternate" hreflang="x-default" href="${SITE}/">`,
      ].join('\n'),
      homeUrls: JSON.stringify(home.urls),
      legacyAnchors: JSON.stringify(anchors),
      frUrl: home.urls.fr,
      enUrl: home.urls.en,
      frMetaTitle: t.metaTitle,
      frMetaDescription: t.metaDescription,
    }, tpl.languageChoice.source);
    await writeFile(path.join(outDir, 'index.html'), html);
    log('✓ index.html (choix de la langue)');
  }

  // Anciennes adresses (françaises sans /fr/, page L’équipe) : redirection vers la nouvelle adresse, jamais indexées.
  const legacy = [
    ...LANGS.map((l) => [oldTeamUrls[l], teamUrl(l)]),
    [privacy.urls.fr.replace(/^\/fr/, ''), privacy.urls.fr],
    // Cible de la redirection 301 de sententiae.ai (chez 101domain) : la langue du visiteur décide.
    [sections.sententiae.urls.fr.replace(/^\/fr/, ''), sections.sententiae.urls],
    ...comparatifs.map((cmp) => [compareUrls(cmp).fr.replace(/^\/fr/, ''), compareUrls(cmp).fr]),
    [toolsUrls.fr.replace(/^\/fr/, ''), toolsUrls.fr],
    [LEGACY_BLOG, blogPaths.fr],
    ...articles.filter((a) => a.lang === 'fr' && !a.draft).map((a) => [`${LEGACY_BLOG}${a.slug}/`, articlePath(a)]),
  ];
  for (const [from, to] of legacy) {
    const file = path.join(outDir, from, 'index.html');
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, redirectPage(to));
  }
  log(`✓ ${legacy.length} redirection(s) d’anciennes adresses`);

  await writeFile(path.join(outDir, 'sitemap.xml'), sitemap(sitemapEntries));
  log('✓ sitemap.xml');
  return { articles, pages: written };
}
