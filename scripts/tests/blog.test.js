// Tests du blogue : `npm test`. Chaque test génère le site dans un dossier temporaire.

import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readdir, readFile, rm, stat } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { after, before, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { BlogValidationError, loadArticles } from '../lib/blog.js';
import { buildSite, root } from '../lib/site.js';

const fixtures = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures');
const temporaryDirs = [];

async function build(options) {
  const outDir = await mkdtemp(path.join(os.tmpdir(), 'artifici-blogue-'));
  temporaryDirs.push(outDir);
  await buildSite({ outDir, ...options });
  return {
    outDir,
    read: (file) => readFile(path.join(outDir, file), 'utf8'),
    exists: (file) => stat(path.join(outDir, file)).then(() => true, () => false),
  };
}

async function allFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true, recursive: true });
  return entries.filter((e) => e.isFile()).map((e) => path.join(e.parentPath ?? e.path, e.name));
}

const jsonLd = (html) => JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];

after(() => Promise.all(temporaryDirs.map((dir) => rm(dir, { recursive: true, force: true }))));

describe('site de production', () => {
  let site;
  before(async () => {
    site = await build({ articlesDir: path.join(fixtures, 'valide') });
  });

  test('aucun brouillon n’apparaît dans la sortie (pages, liste, flux, plan du site)', async () => {
    assert.equal(await site.exists('fr/blogue/article-secret-brouillon/index.html'), false);
    assert.equal(await site.exists('en/blog/third-article-draft/index.html'), false);
    for (const file of await allFiles(site.outDir)) {
      const text = await readFile(file, 'utf8');
      for (const secret of ['article-secret-brouillon', 'Article secret', 'third-article-draft', 'Third article, English draft']) {
        assert.ok(!text.includes(secret), `« ${secret} » trouvé dans ${path.relative(site.outDir, file)}`);
      }
    }
  });

  test('la liste présente les articles publiés du plus récent au plus ancien', async () => {
    const html = await site.read('fr/blogue/index.html');
    const order = ['/fr/blogue/deuxieme-article/', '/fr/blogue/premier-article/', '/fr/blogue/troisieme-article/'].map((url) => html.indexOf(`href="${url}"`));
    assert.ok(order.every((i) => i > 0), 'un article publié manque dans la liste');
    assert.deepEqual([...order].sort((a, b) => a - b), order);
    assert.match(html, /<time datetime="2026-10-10">10 octobre 2026<\/time> · L’équipe Artifici/);
    assert.match(html, /<time datetime="2026-10-01">1er octobre 2026<\/time> · Francis Couture/);
    assert.ok(html.includes('IA locale'), 'catégorie affichée');
    // L’article anglais est traduit en français : il n’est pas répété dans la liste française.
    assert.ok(!html.includes('/en/blog/first-article/'));
  });

  test('la page d’un article contient son contenu, ses métadonnées et un retour à la liste', async () => {
    const html = await site.read('fr/blogue/premier-article/index.html');
    assert.match(html, /<title>Premier article publié \| Blogue Artifici<\/title>/);
    assert.match(html, /<link rel="canonical" href="https:\/\/artifici\.ai\/fr\/blogue\/premier-article\/">/);
    assert.match(html, /<meta property="og:type" content="article">/);
    assert.match(html, /<meta property="article:published_time" content="2026-10-01">/);
    assert.match(html, /<link rel="alternate" hreflang="en" href="https:\/\/artifici\.ai\/en\/blog\/first-article\/">/);
    assert.match(html, /<h1[^>]*>Premier article publié<\/h1>/);
    assert.match(html, /<h2 id="section-commune">Section commune<\/h2>[\s\S]*<h2 id="section-commune-2">/);
    assert.match(html, /<figure><img src="\/img\/og-cover\.jpg" alt="Carte de partage du site" loading="lazy" decoding="async"><figcaption>Une légende de test<\/figcaption><\/figure>/);
    assert.match(html, /<pre tabindex="0"><code class="language-js">const x = 1 &lt; 2;/);
    assert.match(html, /<div class="longform-table" tabindex="0">/);
    assert.match(html, /<blockquote>/);
    assert.match(html, /href="\/fr\/blogue\/" class="btn-secondary"/);
    const posting = jsonLd(html).find((n) => n['@type'] === 'BlogPosting');
    assert.equal(posting.headline, 'Premier article publié');
    assert.equal(posting.datePublished, '2026-10-01');
    assert.equal(posting.author.name, 'Francis Couture');
  });

  test('image de couverture, date de mise à jour et auteur collectif', async () => {
    const html = await site.read('fr/blogue/deuxieme-article/index.html');
    assert.match(html, /<meta property="og:image" content="https:\/\/artifici\.ai\/img\/og-cover\.jpg">/);
    assert.match(html, /<meta property="og:image:alt" content="Carte de partage du site Artifici">/);
    assert.match(html, /<meta property="article:modified_time" content="2026-10-12">/);
    assert.match(html, /Mis à jour le <time datetime="2026-10-12">12 octobre 2026<\/time>/);
    const posting = jsonLd(html).find((n) => n['@type'] === 'BlogPosting');
    assert.deepEqual(posting.author, { '@id': 'https://artifici.ai/#organization' });
  });

  test('un article dont la traduction est un brouillon ne pointe jamais vers elle', async () => {
    const html = await site.read('fr/blogue/troisieme-article/index.html');
    assert.ok(!html.includes('hreflang="en" href='), 'aucune alternative de langue');
    assert.match(html, /<a href="\/en\/blog\/" lang="en" hreflang="en" data-lang="en"/);
    assert.match(html, /var pages = \{\};/);
  });

  test('la liste anglaise inclut les articles français non traduits, signalés comme tels', async () => {
    const html = await site.read('en/blog/index.html');
    assert.ok(html.includes('href="/en/blog/first-article/"'));
    assert.ok(html.includes('href="/fr/blogue/troisieme-article/"'));
    assert.ok(html.includes('href="/fr/blogue/deuxieme-article/"'));
    assert.ok(!html.includes('href="/fr/blogue/premier-article/"'), 'l’article traduit n’est pas répété');
    assert.match(html, /In French<\/span>/);
    assert.match(html, /<h2 class="[^"]*" lang="fr">/);
  });

  test('plan du site et flux RSS', async () => {
    const sitemap = await site.read('sitemap.xml');
    assert.match(sitemap, /<loc>https:\/\/artifici\.ai\/fr\/blogue\/<\/loc>/);
    assert.match(sitemap, /<loc>https:\/\/artifici\.ai\/fr\/blogue\/deuxieme-article\/<\/loc>\n    <lastmod>2026-10-12<\/lastmod>/);
    assert.match(sitemap, /<loc>https:\/\/artifici\.ai\/fr\/blogue\/premier-article\/<\/loc>\n    <lastmod>2026-10-01<\/lastmod>\n    <xhtml:link rel="alternate" hreflang="fr"/);

    const rss = await site.read('fr/blogue/rss.xml');
    const links = [...rss.matchAll(/<link>(https:\/\/artifici\.ai\/fr\/blogue\/[^<]+)<\/link>/g)].map((m) => m[1]);
    assert.deepEqual(links, [
      'https://artifici.ai/fr/blogue/deuxieme-article/',
      'https://artifici.ai/fr/blogue/premier-article/',
      'https://artifici.ai/fr/blogue/troisieme-article/',
    ]);
    assert.match(rss, /<pubDate>Sat, 10 Oct 2026 12:00:00 GMT<\/pubDate>/);
    assert.match(rss, /<atom:link href="https:\/\/artifici\.ai\/fr\/blogue\/rss\.xml" rel="self"/);
  });

  test('un article retiré ou repassé en brouillon ne subsiste pas d’une génération à l’autre', async () => {
    await mkdir(path.join(site.outDir, 'fr/blogue/ancien-article'), { recursive: true });
    await buildSite({ outDir: site.outDir, articlesDir: path.join(fixtures, 'valide') });
    assert.equal(await site.exists('fr/blogue/ancien-article'), false);
  });
});

describe('aperçu local', () => {
  test('les brouillons sont générés, signalés et exclus de l’indexation', async () => {
    const site = await build({ articlesDir: path.join(fixtures, 'valide'), includeDrafts: true });
    const html = await site.read('fr/blogue/article-secret-brouillon/index.html');
    assert.match(html, /<meta name="robots" content="noindex">/);
    assert.match(html, /role="note"/);
    assert.ok((await site.read('fr/blogue/index.html')).includes('>Brouillon</span>'));
    assert.ok(!(await site.read('sitemap.xml')).includes('article-secret-brouillon'));
    assert.ok(!(await site.read('fr/blogue/rss.xml')).includes('article-secret-brouillon'));
  });
});

describe('validation des articles', () => {
  test('les erreurs de l’en-tête et du texte sont toutes signalées clairement', async () => {
    await assert.rejects(loadArticles(path.join(fixtures, 'invalide'), { siteRoot: root }), (error) => {
      assert.ok(error instanceof BlogValidationError);
      const expected = [
        'sans-titre.md : champ « titre » obligatoire',
        'champs-invalides.md : champ(s) inconnu(s) : tags',
        'champs-invalides.md : slug « Mauvais Slug » invalide',
        'champs-invalides.md : date « 1er octobre » invalide',
        'champs-invalides.md : statut « en-ligne » invalide',
        'champs-invalides.md : auteur « quelquun » inconnu',
        'champs-invalides.md : catégorie « cuisine » inconnue',
        'corps-invalide.md : image_alt obligatoire',
        'corps-invalide.md : image « /img/blogue/nexiste-pas.webp » introuvable',
        'corps-invalide.md : titre « # Un deuxième titre principal »',
        'corps-invalide.md : image « /img/og-cover.jpg » sans texte de remplacement',
        'corps-invalide.md : image « /img/blogue/absente.webp » introuvable',
      ];
      for (const message of expected) {
        assert.ok(error.problems.some((p) => p.includes(message)), `message attendu : ${message}\nreçus :\n${error.problems.join('\n')}`);
      }
      return true;
    });
  });
});

describe('référencement', () => {
  let site;
  before(async () => {
    const empty = await mkdtemp(path.join(os.tmpdir(), 'artifici-sans-articles-'));
    temporaryDirs.push(empty);
    site = await build({ articlesDir: empty });
  });

  test('un blogue sans article publié reste hors de l’index et du plan du site', async () => {
    for (const file of ['fr/blogue/index.html', 'en/blog/index.html']) {
      assert.match(await site.read(file), /<meta name="robots" content="noindex">/, file);
    }
    const sitemap = await site.read('sitemap.xml');
    assert.ok(!sitemap.includes('/fr/blogue/</loc>') && !sitemap.includes('/en/blog/</loc>'));
  });

  test('un blogue avec des articles publiés est indexable', async () => {
    const withArticles = await build({ articlesDir: path.join(fixtures, 'valide') });
    assert.ok(!(await withArticles.read('fr/blogue/index.html')).includes('name="robots"'));
  });

  test('page 404 bilingue, non indexée, avec des liens utiles', async () => {
    const html = await site.read('404.html');
    assert.match(html, /<meta name="robots" content="noindex">/);
    assert.match(html, /Page introuvable/);
    assert.match(html, /Page not found/);
    assert.match(html, /href="\/fr\/plateforme\/vs-microsoft-365\/"/);
    assert.ok(!(await site.read('sitemap.xml')).includes('404'));
  });

  test('la page comparative est liée depuis l’accueil et sa FAQ est visible et structurée', async () => {
    assert.match(await site.read('fr/index.html'), /href="\/fr\/plateforme\/vs-microsoft-365\/"/);
    assert.match(await site.read('en/index.html'), /href="\/en\/platform\/vs-microsoft-365\/"/);
    const html = await site.read('fr/plateforme/vs-microsoft-365/index.html');
    const faq = jsonLd(html).find((n) => n['@type'] === 'FAQPage');
    assert.ok(faq.mainEntity.length >= 2);
    for (const q of faq.mainEntity) {
      const visible = q.name.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
      assert.ok(html.includes(`>${visible}<`), `question absente de la page : ${q.name}`);
    }
  });

  test('comparatif multi-outils : grille lisible sans JavaScript, sources résolues, FAQ structurée, en français et en anglais', async () => {
    const { rows, products, sources } = await import('../../src/comparatif-outils.js');
    const pages = { fr: 'fr/plateforme/comparatif-outils/index.html', en: 'en/platform/decision-tools-comparison/index.html' };
    for (const [lang, file] of Object.entries(pages)) {
      const html = await site.read(file);
      assert.match(html, new RegExp(`<html lang="${lang}`));
      assert.equal((html.match(/<details class="grid-cell">/g) || []).length, rows.length * products.length);
      for (const anchor of new Set([...html.matchAll(/href="#source-([a-z]+)"/g)].map((m) => m[1]))) {
        assert.ok(anchor in sources && html.includes(`id="source-${anchor}"`), `source introuvable : ${anchor}`);
      }
      assert.ok(!/argumently/i.test(html.replace(/platform\.artifici\.ai\/[a-z-]+\/argumently/g, '')), 'nom de code visible');
      const faq = jsonLd(html).find((n) => n['@type'] === 'FAQPage');
      for (const q of faq.mainEntity) assert.ok(html.includes(`>${q.name}<`), `question absente : ${q.name}`);
      // Chaque version pointe vers l’autre (hreflang).
      const other = pages[lang === 'fr' ? 'en' : 'fr'].replace(/index\.html$/, '');
      assert.ok(html.includes(`hreflang="${lang === 'fr' ? 'en' : 'fr'}" href="https://artifici.ai/${other}"`), `hreflang manquant : ${file}`);
    }
    assert.match(await site.read('fr/index.html'), /href="\/fr\/plateforme\/comparatif-outils\/"/);
    assert.match(await site.read('en/index.html'), /href="\/en\/platform\/decision-tools-comparison\/"/);
    assert.ok(!(await site.read('en/index.html')).includes('comparatif-outils'), 'page française liée depuis l’anglais');
  });

  test('chaque page française a son pendant anglais, avec la raison sociale anglaise', async () => {
    const sitemap = await site.read('sitemap.xml');
    const urls = [...sitemap.matchAll(/<loc>https:\/\/artifici\.ai(\/[^<]*)<\/loc>/g)].map((m) => m[1]);
    for (const url of urls.filter((u) => !u.startsWith('/en/'))) {
      const html = await site.read(`${url.slice(1)}index.html`);
      assert.match(html, /hreflang="en" href="https:\/\/artifici\.ai\/en\//, `pas de pendant anglais : ${url}`);
    }
    for (const url of urls.filter((u) => u.startsWith('/en/'))) {
      const html = await site.read(`${url.slice(1)}index.html`);
      assert.ok(html.includes('Artifici Online Services inc.'), `raison sociale anglaise absente : ${url}`);
      assert.ok(!html.includes('Services en ligne Artifici'), `raison sociale française sur une page anglaise : ${url}`);
    }
  });

  test('la racine choisit la langue et les anciennes adresses françaises redirigent vers /fr/', async () => {
    const rootHtml = await site.read('index.html');
    assert.match(rootHtml, /navigator\.languages/);
    assert.match(rootHtml, /hreflang="x-default" href="https:\/\/artifici\.ai\/"/);
    assert.match(rootHtml, /"contact":\{"fr":"\/fr\/contact\/","en":"\/en\/contact\/"\}/);
    assert.match(await site.read('fr/index.html'), /hreflang="x-default" href="https:\/\/artifici\.ai\/"/);
    for (const [from, to] of [['confidentialite', '/fr/confidentialite/'], ['plateforme/vs-microsoft-365', '/fr/plateforme/vs-microsoft-365/']]) {
      const html = await site.read(`${from}/index.html`);
      assert.ok(html.includes(`location.replace('${to}'`) && html.includes('content="noindex"'), from);
    }
    assert.ok(!(await site.read('sitemap.xml')).includes('<loc>https://artifici.ai/confidentialite/'));
    // /sententiae/ (cible de la redirection de sententiae.ai) choisit la langue du visiteur.
    const sent = await site.read('sententiae/index.html');
    assert.ok(sent.includes('"fr":"/fr/sententiae/","en":"/en/sententiae/"') && sent.includes('navigator.languages'));
    assert.ok(sent.includes('url=/fr/sententiae/') && sent.includes('content="noindex"'));
  });

  test('la plateforme et son moteur sont décrits dans les données structurées', async () => {
    const graph = jsonLd(await site.read('fr/index.html'));
    const platform = graph.find((n) => n['@id'] === 'https://artifici.ai/#platform');
    assert.equal(platform.creator['@id'], 'https://artifici.ai/#organization');
    assert.ok(graph.some((n) => n['@id'] === platform.isBasedOn['@id'] && n.name === 'Sententiae'));
  });
});

describe('contenu réel du dépôt', () => {
  test('le brouillon d’exemple n’est pas publié', async () => {
    const site = await build({});
    assert.equal(await site.exists('fr/blogue/exemple-brouillon/index.html'), false);
    for (const file of ['fr/blogue/index.html', 'fr/blogue/rss.xml', 'sitemap.xml']) {
      assert.ok(!(await site.read(file)).includes('exemple-brouillon'), file);
    }
  });
});
