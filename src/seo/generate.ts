/**
 * Build-time generator for the static, JavaScript-free pages, the JSON-LD graph,
 * sitemap.xml and llms.txt. Everything derives from src/data so the crawlable
 * pages cannot drift from the interactive CV. Runs in Node via vite.config.ts.
 */
import {
  AWARDS,
  CONTACT,
  ONLYCHUDS_PROJECTS,
  ORGANIZATIONS,
  PROJECTS,
  SKILL_GROUPS,
  TIMELINE,
  VOLUNTEERING,
  getProjectById,
} from '../data/cv';
import { PROJECT_SLUGS } from '../data/slugs';
import {
  BIO,
  CONTENT_UPDATED,
  ONLYCHUDS_FAQ,
  PAPER,
  PROJECT_PAGES,
  SITE_CREATED,
  type ProjectPage,
  type QA,
} from '../data/pages';
import type { ProjectEntry } from '../data/types';
import { ART, PAGE_ART, type Art } from './art';

export const SITE = 'https://razvicosma.github.io/';
const PERSON_ID = `${SITE}#person`;
const WEBSITE_ID = `${SITE}#website`;
const ORG_ID = `${SITE}#onlychuds`;
const PAPER_PATH = 'research/sparse-is-all-you-need/';
const PAPER_ID = `${SITE}${PAPER_PATH}#paper`;
const UPDATED_DAY = CONTENT_UPDATED.slice(0, 10);
const NAME = CONTACT.name;

type Json = Record<string, unknown>;

const esc = (s: string): string =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const jsonLd = (graph: Json[]): string =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');

const slugOf = (page: ProjectPage): string => {
  const slug = PROJECT_SLUGS[page.projectId];
  if (!slug) throw new Error(`No slug for project "${page.projectId}"`);
  return slug;
};
const pageUrl = (page: ProjectPage): string => `${SITE}projects/${slugOf(page)}/`;

const entry = (page: ProjectPage): ProjectEntry => {
  const project = getProjectById(page.projectId);
  if (!project) throw new Error(`No project "${page.projectId}" in src/data/cv.ts`);
  return project;
};

/* ---------------------------------------------------------------- schema -- */

const university = (name: string): Json => ({ '@type': 'CollegeOrUniversity', name });

function personNode(): Json {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: NAME,
    givenName: 'Răzvan-Claudiu',
    familyName: 'Cosma',
    alternateName: [
      'Răzvan Cosma',
      'Razvan Cosma',
      'Răzvan Claudiu Cosma',
      'Razvan Claudiu Cosma',
      'Razvan-Claudiu Cosma',
      'razvicosma',
    ],
    url: SITE,
    description: BIO,
    email: `mailto:${CONTACT.email}`,
    jobTitle: 'MSc Informatics Student',
    homeLocation: { '@type': 'City', name: 'Munich' },
    affiliation: university('Technical University of Munich'),
    alumniOf: [university('Technical University of Cluj-Napoca')],
    memberOf: { '@id': ORG_ID },
    knowsAbout: [
      'Machine Learning',
      'Computer Vision',
      'Medical Image Segmentation',
      'Optical Coherence Tomography',
      'Distributed Systems',
      'Quantitative Trading',
      'Multi-Agent Systems',
      'FPGA Design',
    ],
    award: AWARDS.filter((a) => /Place|Award/.test(a.title)).map((a) => `${a.title} (${a.period})`),
    sameAs: [
      CONTACT.githubUrl,
      CONTACT.linkedinUrl,
      CONTACT.scholarUrl,
      CONTACT.researchGateUrl,
      CONTACT.orcidUrl,
      CONTACT.huggingFaceUrl,
      'https://openalex.org/A5165911892',
      'https://www.semanticscholar.org/author/2592578781',
    ].filter(Boolean),
  };
}

const websiteNode = (): Json => ({
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE,
  name: NAME,
  alternateName: ['Răzvan Cosma', 'Razvan Cosma', 'razvicosma.github.io'],
  inLanguage: 'en',
  publisher: { '@id': PERSON_ID },
});

function orgNode(): Json {
  const org = ORGANIZATIONS[0];
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: org.name,
    url: `${SITE}onlychuds/`,
    sameAs: org.url,
    description: org.bio,
    foundingDate: '2026-11',
    member: org.members.map((m) =>
      m.isSelf ? { '@id': PERSON_ID } : { '@type': 'Person', name: m.name, url: m.githubUrl },
    ),
  };
}

function paperNode(): Json {
  return {
    '@type': 'ScholarlyArticle',
    '@id': PAPER_ID,
    headline: PAPER.title,
    name: PAPER.title,
    url: `${SITE}${PAPER_PATH}`,
    sameAs: [PAPER.url, PAPER.ieeeUrl],
    description: PAPER.summary,
    pagination: PAPER.pages,
    inLanguage: 'en',
    identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: PAPER.doi },
    datePublished: PAPER.datePublished,
    author: PAPER.authors.map((name) =>
      name === PAPER.selfAs ? { '@id': PERSON_ID } : { '@type': 'Person', name },
    ),
    isPartOf: { '@type': 'PublicationVolume', name: PAPER.proceedings },
    publisher: { '@type': 'Organization', name: 'IEEE' },
  };
}

function projectNode(page: ProjectPage): Json {
  const p = entry(page);
  const isTeam = ONLYCHUDS_PROJECTS.includes(p);
  return {
    '@type': 'SoftwareSourceCode',
    '@id': `${pageUrl(page)}#code`,
    name: p.title,
    description: page.answer,
    url: pageUrl(page),
    image: `${SITE}img/${ART[page.projectId].file}.webp`,
    codeRepository: p.repoUrl,
    programmingLanguage: page.languages,
    keywords: p.stack.join(', '),
    author: { '@id': isTeam ? ORG_ID : PERSON_ID },
    ...(isTeam ? { contributor: { '@id': PERSON_ID } } : {}),
    ...(p.license === 'MIT License' ? { license: 'https://opensource.org/license/mit' } : {}),
    ...(p.paperUrl ? { citation: { '@id': PAPER_ID } } : {}),
  };
}

const breadcrumb = (items: [string, string][]): Json => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, item], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item,
  })),
});

const projectList = (): Json => ({
  '@type': 'ItemList',
  '@id': `${SITE}projects/#list`,
  name: `Projects by ${NAME}`,
  itemListElement: PROJECT_PAGES.map((page, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: entry(page).title,
    url: pageUrl(page),
  })),
});

export function homeJsonLd(): string {
  return jsonLd([
    websiteNode(),
    {
      '@type': 'ProfilePage',
      '@id': `${SITE}#profilepage`,
      url: SITE,
      name: NAME,
      inLanguage: 'en',
      isPartOf: { '@id': WEBSITE_ID },
      mainEntity: { '@id': PERSON_ID },
      dateCreated: SITE_CREATED,
      dateModified: CONTENT_UPDATED,
    },
    personNode(),
    orgNode(),
    paperNode(),
  ]);
}

/* -------------------------------------------------------------- template -- */

interface Shell {
  path: string;
  title: string;
  description: string;
  ogType?: string;
  graph?: Json[];
  noindex?: boolean;
  art: Art;
  body: string;
}

const CV_PDF = '/cv/Razvan-Claudiu-Cosma-CV.pdf';

/** Main menu: links on wide screens, a native disclosure on phones. Works without JavaScript. */
export function siteNav(path: string): string {
  const links = [
    ['/projects/', 'Projects'],
    [`/${PAPER_PATH}`, 'Research'],
    ['/about/', 'About'],
    ['#contact', 'Contact'],
  ]
    .map(
      ([href, label]) =>
        `<a href="${href}"${href === `/${path}` ? ' aria-current="page"' : ''}>${label}</a>`,
    )
    .concat(`<a href="${CV_PDF}" data-cv>CV</a>`, '<a href="/about/" data-ask>Ask</a>')
    .join('');
  return `<nav class="nav" aria-label="Main">${links}</nav><details class="nav-menu"><summary>Menu</summary><nav aria-label="Main menu">${links}</nav></details>`;
}

const picture = (art: Art, sizes: string, eager = false): string =>
  `<img src="/img/${art.file}.webp" srcset="/img/s/${art.file}.webp 800w, /img/${art.file}.webp 1600w" sizes="${sizes}" width="1600" height="1000" alt="${esc(art.alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`;

function shell(s: Shell): string {
  const url = SITE + s.path;
  const indexing = s.noindex
    ? '<meta name="robots" content="noindex">'
    : `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<link rel="canonical" href="${url}">
<meta property="og:type" content="${s.ogType ?? 'website'}">
<meta property="og:site_name" content="${NAME}">
<meta property="og:locale" content="en_US">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(s.title)}">
<meta property="og:description" content="${esc(s.description)}">
<meta property="og:image" content="${SITE}img/og/${s.art.file}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(s.art.alt)}">
<meta name="twitter:card" content="summary_large_image">`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(s.title)}</title>
<meta name="description" content="${esc(s.description)}">
<meta name="author" content="${NAME}">
<meta name="theme-color" content="#07070D">
${indexing}
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="/page.css">
<link rel="stylesheet" href="/ask/ask.css?v=2">
${s.graph ? `<script type="application/ld+json">${jsonLd(s.graph)}</script>` : ''}
</head>
<body class="pg">
<a class="skip" href="#main">Skip to content</a>
<header class="top"><a class="brand" href="/">${NAME}</a>${siteNav(s.path)}</header>
<main id="main">
${s.body}
</main>
${contactBlock('footer')}
<script src="/menu.js" defer></script>
<script src="/ask/ask.js?v=5" defer></script>
</body>
</html>
`;
}

const profileLinks = (): string =>
  [
    ['GitHub', CONTACT.githubUrl],
    ['LinkedIn', CONTACT.linkedinUrl],
    ['Google Scholar', CONTACT.scholarUrl],
    ['ORCID', CONTACT.orcidUrl],
    ['ResearchGate', CONTACT.researchGateUrl],
    ['Hugging Face', CONTACT.huggingFaceUrl],
  ]
    .filter(([, href]) => href)
    .map(([label, href]) => `<li><a href="${esc(href ?? '')}">${label}</a></li>`)
    .join('');

/** The only contact block on a page: the footer of the static pages, the end of the homepage summary. */
const contactBlock = (tag: 'footer' | 'section'): string => `<${tag} class="contact" id="contact"><h2>Contact</h2>
<p class="lead">Open to research collaborations and to software, machine learning and systems engineering roles in Munich and across Europe.</p>
<p class="mail"><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></p>
<ul class="foot-links">${profileLinks()}<li><a href="${CV_PDF}" data-cv>CV (PDF)</a></li></ul>
<p class="meta">Based in ${esc(CONTACT.location.replace(' / ', ' and '))}</p></${tag}>`;

const ul = (items: string[]): string =>
  `<ul>\n${items.map((i) => `<li>${esc(i)}</li>`).join('\n')}\n</ul>`;

const qaHtml = (items: QA[]): string =>
  `<div class="qa">\n${items.map((f) => `<div><h3>${esc(f.q)}</h3>\n<p>${esc(f.a).replace(CONTACT.email, `<a href="mailto:${CONTACT.email}">${CONTACT.email}</a>`)}</p></div>`).join('\n')}\n</div>`;

const crumbsHtml = (last: string, parent = true): string =>
  `<nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li>${parent ? '<li><a href="/projects/">Projects</a></li>' : ''}<li><span aria-current="page">${esc(last)}</span></li></ol></nav>`;

/** Page opening: words on the left, artwork running off the right edge. */
const hero = (o: { crumbs?: string; h1: string; long?: boolean; text: string; art: Art }): string =>
  `<header class="hero"><div class="hero-text">${o.crumbs ?? ''}
<h1${o.long ? ' class="long"' : ''}>${o.h1}</h1>
${o.text}
</div><div class="hero-art${o.art.whole ? ' whole' : ''}">${picture(o.art, '(min-width: 60rem) 58vw, 100vw', true)}</div></header>`;

const actions = (links: (string | false | undefined)[]): string => {
  const items = links.filter(Boolean);
  return items.length ? `<p class="actions">${items.join(' ')}</p>` : '';
};

const paperHtml = (): string => `<section class="split" id="publication">
<h2>Publication</h2>
<div><p class="cite">${esc(PAPER.authors.join(', '))}. “<a href="/${PAPER_PATH}">${esc(PAPER.title)}</a>.” <cite>${esc(PAPER.proceedings)}</cite>, IEEE, Oct. 2026, pp. ${PAPER.pages}. DOI: <a href="${PAPER.url}">${PAPER.doi}</a></p></div>
</section>`;

const factsHtml = (facts: [string, string][]): string =>
  `<dl class="facts">\n${facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('\n')}\n</dl>`;

/** Project tile: picture, name, one sentence and, where there is one, the result. */
const tile = (page: ProjectPage, sizes: string, level = 'h2', cls = '', eager = false): string =>
  `<article class="tile${cls}"><a href="/projects/${slugOf(page)}/"><div class="tile-art">${picture(ART[page.projectId], sizes, eager)}</div>
<${level}>${esc(entry(page).title)}</${level}></a>
<p>${esc(page.tagline)}${page.result ? ` <span class="result">${esc(page.result)}.</span>` : ''}</p></article>`;

function projectPage(page: ProjectPage): string {
  const p = entry(page);
  const art = ART[page.projectId];
  const facts: [string, string][] = [
    ['Type', p.context.split(' · ').join(', ')],
    ['Built by', p.organization ? `${p.organization}, a team of three including ${NAME}` : NAME],
    ['Made with', p.stack.join(', ')],
  ];
  if (p.license) facts.push(['License', p.license]);
  const more = (p.secondaryLinks ?? []).map(
    (l) => `<li><a href="${esc(l.url)}">${esc(l.label)}</a></li>`,
  );
  // Same-category projects first, starting after this page and wrapping, so links spread evenly.
  const at = PROJECT_PAGES.indexOf(page);
  const others = [...PROJECT_PAGES.slice(at + 1), ...PROJECT_PAGES.slice(0, at)];
  const same = others.filter((o) => entry(o).category === p.category);
  const related = [...same, ...others.filter((o) => !same.includes(o))].slice(0, 3);

  return shell({
    path: `projects/${slugOf(page)}/`,
    title: page.title,
    description: page.description,
    ogType: 'article',
    art,
    graph: [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl(page)}#webpage`,
        url: pageUrl(page),
        name: page.title,
        description: page.description,
        inLanguage: 'en',
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': `${pageUrl(page)}#code` },
        primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE}img/${art.file}.webp`, caption: art.caption },
        author: { '@id': PERSON_ID },
        dateModified: CONTENT_UPDATED,
      },
      projectNode(page),
      websiteNode(),
      personNode(),
      orgNode(),
      ...(p.paperUrl ? [paperNode()] : []),
      breadcrumb([
        ['Home', SITE],
        ['Projects', `${SITE}projects/`],
        [p.shortTitle, pageUrl(page)],
      ]),
    ],
    body: `<article>
${hero({
  crumbs: crumbsHtml(p.shortTitle),
  h1: esc(p.title),
  long: p.title.length > 34,
  art,
  text: `<p class="lead">${esc(page.answer)}</p>
${actions([
  p.repoUrl && `<a class="btn" href="${esc(p.repoUrl)}">Source code on GitHub</a>`,
  p.paperUrl && `<a href="/${PAPER_PATH}">Published paper</a>`,
  p.demoUrl && `<a href="${esc(p.demoUrl)}">Demo video</a>`,
  p.organization && `<a href="/onlychuds/">Team ${esc(p.organization)}</a>`,
])}`,
})}
<p class="art-note">${esc(art.caption)}</p>
<div class="wrap">
${factsHtml(facts)}
<section class="split"><h2>How it works</h2>
<div><p class="big">${esc(p.architecture)}</p>
${page.details.length ? ul(page.details) : ''}</div></section>
<section class="split"><h2>Key points</h2>
<div>${ul(p.highlights)}</div></section>
${more.length ? `<section class="split"><h2>${esc(p.secondaryLinksLabel ?? 'More links')}</h2><div><ul class="link-list">${more.join('')}</ul></div></section>` : ''}
${p.paperUrl ? paperHtml() : ''}
${page.faq.length ? `<section class="split"><h2>Questions and answers</h2>\n${qaHtml(page.faq)}</section>` : ''}
<p class="meta">Last updated <time datetime="${UPDATED_DAY}">${UPDATED_DAY}</time></p>
</div>
</article>
<aside class="wrap related"><h2>More projects</h2><div class="tiles three">
${related.map((o) => tile(o, '(min-width: 48rem) 30vw, 100vw', 'h3')).join('\n')}
</div><p class="after"><a href="/projects/">All projects</a></p></aside>`,
  });
}

const paperBibtex = (): string => `@inproceedings{cosma2026sparse,
  title     = {${PAPER.title}},
  author    = {${PAPER.authors
    .map((a) => {
      const parts = a.split(' ');
      return `${parts.pop()}, ${parts.join(' ')}`;
    })
    .join(' and ')}},
  booktitle = {${PAPER.proceedings}},
  year      = {2026},
  month     = oct,
  pages     = {${PAPER.pages.replace('-', '--')}},
  publisher = {IEEE},
  doi       = {${PAPER.doi}}
}`;

function paperPage(): string {
  // One block per line for the hanging indent; the newlines stay in the text that gets copied.
  const bibtexLines = paperBibtex().split(/(?<=\n)/).map((l) => `<span>${esc(l)}</span>`).join('');
  const url = SITE + PAPER_PATH;
  const title = 'Sparse Is All You Need: 3D OCT Reconstruction (ICASC 2026)';
  const art = ART[PROJECT_PAGES[0].projectId];
  const oct = entry(PROJECT_PAGES[0]);
  return shell({
    path: PAPER_PATH,
    title,
    description: PAPER.description,
    art,
    ogType: 'article',
    graph: [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: title,
        description: PAPER.description,
        inLanguage: 'en',
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': PAPER_ID },
        author: { '@id': PERSON_ID },
        dateModified: CONTENT_UPDATED,
      },
      paperNode(),
      websiteNode(),
      personNode(),
      orgNode(),
      breadcrumb([
        ['Home', SITE],
        [PAPER.shortTitle, url],
      ]),
    ],
    body: `<article>
${hero({
  crumbs: crumbsHtml(PAPER.shortTitle, false),
  h1: esc(PAPER.title),
  long: true,
  art,
  text: `<p class="authors">${esc(PAPER.authors.join(', '))}</p>
${actions([
  `<a class="btn" href="${PAPER.ieeeUrl}">Read on IEEE Xplore</a>`,
  `<a href="${esc(oct.repoUrl ?? '')}">Code on GitHub</a>`,
  '<a href="#cite">Cite</a>',
])}`,
})}
<p class="art-note">${esc(art.caption)}</p>
<div class="wrap">
<section class="split"><h2>Summary</h2><div><p class="big">${esc(PAPER.summary)}</p></div></section>
${factsHtml([
  ['Conference', `${PAPER.proceedings}, Cluj-Napoca, Romania, 21–23 October 2026`],
  ['Publisher', `IEEE, pages ${PAPER.pages}`],
  ['DOI', PAPER.doi],
  ['Affiliations', PAPER.affiliations],
])}
<section class="split"><h2>Method</h2>
<ol class="steps">
${PAPER.method.map((m) => { const k = m.indexOf(':'); return `<li><h3>${esc(m.slice(0, k))}</h3><p>${esc(m.slice(k + 1).trim().replace(/^./, (c) => c.toUpperCase()))}</p></li>`; }).join('\n')}
</ol></section>
<section class="split"><h2>Results</h2><div>
${resultsTable('Reconstruction of hidden scan columns, DUKE dataset', 'Linear interpolation', PAPER.results)}
${resultsTable('Layer segmentation, OCT5k test set', 'U-Net', PAPER.segmentationResults)}
<p class="source">Source: Tables I and II of the paper, <a href="${PAPER.url}">DOI ${PAPER.doi}</a>.</p>
</div></section>
<section class="split"><h2>${esc(oct.secondaryLinksLabel ?? '')}</h2><div><ul class="link-list">${(oct.secondaryLinks ?? []).map((l) => `<li><a href="${esc(l.url)}">${esc(l.label)}</a></li>`).join('')}</ul></div></section>
<section class="split"><h2>Questions and answers</h2>
${qaHtml(PAPER.faq)}</section>
<section class="split" id="cite"><h2>Cite this paper</h2>
<div><div class="bibtex"><div class="bibtex-head"><h3>BibTeX</h3><button type="button" aria-label="Copy citation" title="Copy citation" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><g class="copy"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M15 9V6.5A2.5 2.5 0 0 0 12.5 4h-6A2.5 2.5 0 0 0 4 6.5v6A2.5 2.5 0 0 0 6.5 15H9"/></g><path class="done" d="m5 12.5 4.5 4.5L19 7.5"/></svg><span></span></button><span role="status"></span></div>
<pre><code>${bibtexLines}</code></pre></div></div></section>
</div>
</article>
<aside class="wrap"><section class="split"><h2>The project behind the paper</h2><div><p class="big"><a href="/projects/${slugOf(PROJECT_PAGES[0])}/">${esc(oct.title)}</a> is the bachelor thesis project this paper is based on.</p></div></section></aside>
<script src="/cite.js" defer></script>`,
  });
}

function resultsTable(caption: string, baseline: string, rows: readonly { metric: string; baseline: string; ours: string }[]): string {
  return `<table class="scores"><caption>${esc(caption)}</caption>
<thead><tr><th scope="col">Measure</th><th scope="col">${esc(baseline)}</th><th scope="col">This paper</th></tr></thead>
<tbody>${rows.map((r) => `<tr><th scope="row">${esc(r.metric)}</th><td>${esc(r.baseline)}</td><td>${esc(r.ours)}</td></tr>`).join('')}</tbody></table>`;
}

function onlyChudsPage(): string {
  const org = ORGANIZATIONS[0];
  const url = `${SITE}onlychuds/`;
  const title = 'OnlyChuds: 1st Place in Trading, HRT × muniQuant 2026';
  const description =
    'OnlyChuds is a three-person hackathon team: Sebastian Duica, Răzvan Cosma and Cosmin Tianu. 1st and 2nd at HRT × muniQuant, 3rd at START Hack Munich 2026.';
  return shell({
    path: 'onlychuds/',
    art: PAGE_ART.team,
    title,
    description,
    graph: [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: 'en',
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': ORG_ID },
        dateModified: CONTENT_UPDATED,
      },
      orgNode(),
      websiteNode(),
      personNode(),
      breadcrumb([
        ['Home', SITE],
        ['OnlyChuds', url],
      ]),
    ],
    body: `${hero({
  crumbs: crumbsHtml(org.name, false),
  h1: org.name,
  art: PAGE_ART.team,
  text: `<p class="lead">${org.name} is a three-person hackathon team founded in November 2026 by Sebastian Duica, Răzvan Cosma and Cosmin Tianu. It took 1st place (Trading) and 2nd place (Algo Design) at HRT × muniQuant in December 2026, and 3rd place in the revel8 challenge at START Hack Munich in November 2026.</p>
${actions([`<a class="btn" href="${org.url}">OnlyChuds on GitHub</a>`])}`,
})}
<div class="wrap">
<section class="split"><h2>Results</h2>
<ol class="results">
${org.podiums
  .map(
    (p) =>
      `<li><strong>${esc(p.placement)}</strong><div><h3><a href="/projects/${PROJECT_SLUGS[p.projectId]}/">${esc(p.projectTitle)}</a></h3><p>${esc(p.challenge)}, ${esc(p.event.replace(' · ', ', '))}</p></div></li>`,
  )
  .join('\n')}
</ol></section>
<section class="split"><h2>Team</h2>
<ul class="people">
${org.members.map((m) => `<li><a href="${m.isSelf ? '/about/' : m.githubUrl}">${esc(m.name)}</a> <span>${esc(m.handle.replace('@', ''))} on GitHub</span></li>`).join('\n')}
</ul></section>
</div>
<section class="wrap related"><h2>Projects</h2>
<div class="tiles two">
${PROJECT_PAGES.filter((x) => entry(x).organization === org.name)
  .map((x) => tile(x, '(min-width: 48rem) 45vw, 100vw', 'h3'))
  .join('\n')}
</div></section>
<div class="wrap"><section class="split"><h2>Questions and answers</h2>
${qaHtml(ONLYCHUDS_FAQ)}</section></div>`,
  });
}

function projectsIndex(): string {
  const covered = new Set(PROJECT_PAGES.map((p) => p.projectId));
  const rest = PROJECTS.filter((p) => !covered.has(p.id));
  const title = 'Projects: Machine Learning, Trading & Systems | Răzvan Cosma';
  const description =
    'Projects by Răzvan-Claudiu Cosma: published 3D OCT research, award-winning trading systems, multi-agent AI, microservices, FPGA hardware and OpenGL graphics.';
  return shell({
    path: 'projects/',
    art: ART['oct-3d-drusen'],
    title,
    description,
    graph: [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE}projects/#webpage`,
        url: `${SITE}projects/`,
        name: title,
        description,
        inLanguage: 'en',
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': `${SITE}projects/#list` },
        author: { '@id': PERSON_ID },
        dateModified: CONTENT_UPDATED,
      },
      projectList(),
      websiteNode(),
      personNode(),
      orgNode(),
    ],
    body: `<header class="intro"><h1>Projects by <span class="nb">${NAME}</span></h1>
<p class="lead">Research, hackathon and university projects in machine learning, quantitative trading, distributed systems, hardware and graphics.</p></header>
<div class="wrap wide-wrap"><div class="tiles mosaic">
${PROJECT_PAGES.map((page, i) => tile(page, i ? '(min-width: 48rem) 50vw, 100vw' : '100vw', 'h2', i ? '' : ' wide', i === 0)).join('\n')}
</div></div>
<section class="wrap"><h2>Smaller projects</h2>
<ul class="small-projects">
${rest
  .map((p) => {
    const name = p.repoUrl ? `<a href="${esc(p.repoUrl)}">${esc(p.title)}</a>` : esc(p.title);
    const team = /^(Team|Two-Person) Project/.exec(p.context)?.[0];
    return `<li><h3>${name}</h3><p>${esc(p.summary)}</p><p class="meta">${team ? `${team}. ` : ''}${esc(p.stack.join(', '))}</p></li>`;
  })
  .join('\n')}
</ul></section>`,
  });
}

function aboutPage(): string {
  const title = 'About Răzvan-Claudiu Cosma | MSc Informatics, TU Munich';
  const description =
    'Who is Răzvan-Claudiu Cosma? TU Munich Informatics student and first author of an IEEE paper: education, experience, awards, skills and contact.';
  const url = `${SITE}about/`;
  const timeline = (kind: 'education' | 'experience'): string =>
    `<ol class="timeline">\n${TIMELINE.filter((t) => t.kind === kind)
      .map(
        (t) =>
          `<li><span class="logo"><img src="${t.logo.replace('./', '/')}" alt="" width="56" height="56" loading="lazy"></span><div><h3>${esc(t.organization)}</h3>\n<p class="role">${esc(t.roleOrDegree.replace(' — ', ': '))}</p>\n<p class="meta">${esc(t.period)}, ${esc(t.location)}</p>\n<p>${esc(t.summary)}</p>\n${ul(t.highlights)}</div></li>`,
      )
      .join('\n')}\n</ol>`;
  return shell({
    path: 'about/',
    art: PAGE_ART.about,
    title,
    description,
    ogType: 'profile',
    graph: [
      {
        '@type': 'AboutPage',
        '@id': `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: 'en',
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': PERSON_ID },
        mainEntity: { '@id': PERSON_ID },
        dateModified: CONTENT_UPDATED,
      },
      websiteNode(),
      personNode(),
      orgNode(),
      paperNode(),
    ],
    body: `${hero({
  h1: `About <span class="nb">${NAME}</span>`,
  long: true,
  art: PAGE_ART.about,
  text: `<p class="lead">${esc(BIO)} The name is also written Razvan Cosma.</p>
${actions([`<a class="btn" href="${CV_PDF}">CV (PDF)</a>`, '<a href="#contact">Contact</a>', '<a href="/about/" data-ask>Ask about Răzvan</a>'])}`,
})}
<nav class="onpage" aria-label="On this page"><a href="#education">Education</a><a href="#experience">Experience</a><a href="#awards">Awards</a><a href="#volunteering">Volunteering</a><a href="#skills">Skills</a></nav>
<div class="wrap">
<section class="split" id="education"><h2>Education</h2>
${timeline('education')}</section>
<section class="split" id="experience"><h2>Experience</h2>
${timeline('experience')}</section>
${paperHtml()}
<section class="split" id="awards"><h2>Awards and competitions</h2>
<ul class="awards">
${AWARDS.map((a) => {
  const page = PROJECT_PAGES.find((x) => x.projectId === a.projectId);
  const [event, place] = a.title.split(' — ');
  const link = page ? ` <a href="/projects/${slugOf(page)}/">About the project</a>` : '';
  return `<li><h3>${esc(place ? `${place}, ${event}` : event)}</h3><p class="meta">${esc(a.context.split(' · ').join(', '))}, ${esc(a.period)}</p><p>${esc(a.description)}${link}</p></li>`;
}).join('\n')}
</ul></section>
<section class="split" id="volunteering"><h2>Volunteering</h2>
<ul class="awards">
${VOLUNTEERING.map((v) => `<li><h3>${esc(v.organization.replace(' — ', ', '))}</h3><p class="meta">${esc(v.role)}, ${esc(v.period)}</p><p>${esc(v.description)}</p></li>`).join('\n')}
</ul></section>
<section class="split" id="skills"><h2>Technical skills</h2>
${factsHtml(SKILL_GROUPS.map((g) => [g.domain, g.items.join(', ')]))}</section>
<p class="meta">Last updated <time datetime="${UPDATED_DAY}">${UPDATED_DAY}</time></p>
</div>`,
  });
}

/** Short summary under the film on the homepage. Everything here links to the full page. */
export function homeSummary(): string {
  const pick = (id: string): ProjectPage => {
    const page = PROJECT_PAGES.find((x) => x.projectId === id);
    if (!page) throw new Error(`No page for "${id}"`);
    return page;
  };
  const row = (id: string): string => {
    const t = TIMELINE.find((x) => x.id === id);
    if (!t) throw new Error(`No timeline entry "${id}"`);
    return `<li><span class="logo"><img src="${t.logo.replace('./', '/')}" alt="" width="56" height="56" loading="lazy"></span><div><h3>${esc(t.organization)}</h3><p>${esc(t.roleOrDegree.replace(' — ', ': '))}</p><p class="meta">${esc(t.period)}</p></div></li>`;
  };
  return `<header class="intro"><h1><span class="nb">${NAME}</span></h1>
<p class="lead">${esc(BIO)}</p>
${actions(['<a class="btn" href="/about/">About me</a>', `<a href="${CV_PDF}" data-cv>CV (PDF)</a>`, '<a href="#contact">Contact</a>', '<a href="/about/" data-ask>Ask about Răzvan</a>'])}</header>
<section class="wrap wide-wrap"><h2>Selected projects</h2><div class="tiles mosaic home-tiles">
${['oct-3d-drusen', 'onlychuds-aluminium-trading-bot', 'onlychuds-hrt-algo-arena', 'energy-management-system']
  .map((id, i) => tile(pick(id), i ? '(min-width: 48rem) 33vw, 40vw' : '100vw', 'h3', i ? '' : ' wide'))
  .join('\n')}
</div><p class="after"><a href="/projects/">All projects</a></p></section>
<div class="wrap">
${paperHtml().replace('<h2>Publication</h2>', '<h2>Published paper</h2>')}
<section class="split"><h2>Studies and work</h2><div><ol class="timeline short">
${['tum-msc', 'ntt-data', 'bosch-ro', 'tucn-beng'].map(row).join('\n')}
</ol><p class="after"><a href="/about/#education">Education and experience in full</a></p></div></section>
<section class="split"><h2>Competition results</h2><div><ol class="results">
${ORGANIZATIONS[0].podiums
  .map(
    (p) =>
      `<li><strong>${esc(p.placement)}</strong><div><h3><a href="/projects/${PROJECT_SLUGS[p.projectId]}/">${esc(p.projectTitle)}</a></h3><p>${esc(p.event.replace(' · ', ', '))}</p></div></li>`,
  )
  .join('\n')}
</ol><p class="after">With the team <a href="/onlychuds/">OnlyChuds</a>. <a href="/about/#awards">All awards</a></p></div></section>
</div>
${contactBlock('section')}`;
}

const notFound = (): string =>
  shell({
    path: '404.html',
    title: `Page not found | ${NAME}`,
    description: 'This page does not exist.',
    noindex: true,
    art: PAGE_ART.lost,
    body: `<div class="lost">${hero({
      h1: 'Page not found',
      art: PAGE_ART.lost,
      text: `<p class="lead">There is nothing at this address. You can play one of six small games instead.</p>
${actions(['<a class="btn" href="/">Homepage</a>', '<a href="/projects/">Projects</a>', '<a href="/about/">About</a>'])}`,
    })}</div>
<script src="/404-game.js" defer></script>`,
  });

/* ------------------------------------------------------ sitemap & llms.txt -- */

function sitemap(): string {
  const urls = [
    SITE,
    `${SITE}about/`,
    `${SITE}projects/`,
    `${SITE}${PAPER_PATH}`,
    `${SITE}onlychuds/`,
    ...PROJECT_PAGES.map(pageUrl),
    `${SITE}cv/Razvan-Claudiu-Cosma-CV.pdf`,
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map((u) =>
    // The PDF is not regenerated with the pages, so it carries no lastmod claim.
    u.endsWith('.pdf')
      ? `  <url><loc>${u}</loc></url>`
      : `  <url><loc>${u}</loc><lastmod>${CONTENT_UPDATED}</lastmod></url>`,
  )
  .join('\n')}
</urlset>
`;
}

function llmsTxt(): string {
  const org = ORGANIZATIONS[0];
  return `# ${NAME}

> ${BIO}

Also written: Razvan Cosma, Razvan-Claudiu Cosma. Contact: ${CONTACT.email}. Open to research collaborations and to software, machine learning and systems engineering roles in Munich and across Europe.

## Main pages

- [About](${SITE}about/): biography, education, experience, awards, volunteering and skills
- [Projects](${SITE}projects/): all projects
- [OnlyChuds](${SITE}onlychuds/): hackathon team, results and members
- [CV (PDF)](${SITE}cv/Razvan-Claudiu-Cosma-CV.pdf): one-page curriculum vitae

## Publication

- [${PAPER.title}](${SITE}${PAPER_PATH}): ${PAPER.summary} ${PAPER.authors.join(', ')}. ${PAPER.proceedings}, IEEE, ${PAPER.datePublished.slice(0, 4)}. DOI ${PAPER.doi}. Results: SSIM ${PAPER.results[0].ours} against ${PAPER.results[0].baseline} for linear interpolation (DUKE dataset); mean Dice ${PAPER.segmentationResults[0].ours} against ${PAPER.segmentationResults[0].baseline} for a U-Net (OCT5k test set).

## Projects

${PROJECT_PAGES.map((p) => `- [${entry(p).title}](${pageUrl(p)}): ${p.answer}`).join('\n')}

## Education and experience

${TIMELINE.map((t) => `- ${t.organization}, ${t.roleOrDegree} (${t.period}, ${t.location}): ${t.summary}`).join('\n')}

## Awards

${AWARDS.map((a) => `- ${a.title} (${a.period}): ${a.description}`).join('\n')}

## Profiles

- [GitHub](${CONTACT.githubUrl})
- [LinkedIn](${CONTACT.linkedinUrl})
- [Google Scholar](${CONTACT.scholarUrl})
- [ResearchGate](${CONTACT.researchGateUrl})
- [ORCID](${CONTACT.orcidUrl})
- [Hugging Face](${CONTACT.huggingFaceUrl}): published model weights and a live demo
- [${org.name}](${org.url}): ${org.bio}
`;
}

/** Every generated file, keyed by its path relative to the site root. */
/** Gives every heading an id from its text, so links (the Ask box, for one) can open a page at that heading. */
function linkableHeadings(html: string): string {
  const used = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  return html.replace(/<(h[23])>(.*?)<\/\1>/gs, (whole, tag: string, inner: string) => {
    const id = inner
      .replace(/<[^>]+>|&[a-z]+;|&#\d+;/g, ' ')
      .normalize('NFD')
      .toLowerCase()
      .replace(/[\u0300-\u036f'’]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    if (!id || used.has(id)) return whole;
    used.add(id);
    return `<${tag} id="${id}">${inner}</${tag}>`;
  });
}

export function generatedFiles(): Record<string, string> {
  const files: Record<string, string> = {
    'about/index.html': aboutPage(),
    'projects/index.html': projectsIndex(),
    [`${PAPER_PATH}index.html`]: paperPage(),
    'onlychuds/index.html': onlyChudsPage(),
    '404.html': notFound(),
    'sitemap.xml': sitemap(),
    'llms.txt': llmsTxt(),
  };
  for (const page of PROJECT_PAGES) files[`projects/${slugOf(page)}/index.html`] = projectPage(page);
  for (const name of Object.keys(files)) if (name.endsWith('.html')) files[name] = linkableHeadings(files[name]);
  return files;
}
