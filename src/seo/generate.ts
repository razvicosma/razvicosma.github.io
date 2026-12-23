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
  getProjectById,
} from '../data/cv';
import { PROJECT_SLUGS } from '../data/slugs';
import {
  ABOUT_FAQ,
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

export const SITE = 'https://razvicosma.github.io/';
const PERSON_ID = `${SITE}#person`;
const WEBSITE_ID = `${SITE}#website`;
const ORG_ID = `${SITE}#onlychuds`;
const PAPER_PATH = 'research/sparse-is-all-you-need/';
const PAPER_ID = `${SITE}${PAPER_PATH}#paper`;
const UPDATED_DAY = CONTENT_UPDATED.slice(0, 10);
const OG_IMAGE = `${SITE}og-image.png`;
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
    description: p.summary,
    url: pageUrl(page),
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
    projectList(),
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
  body: string;
}

const FONTS =
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500&amp;family=Plus+Jakarta+Sans:wght@400;600&amp;display=swap';

function shell(s: Shell): string {
  const url = SITE + s.path;
  const nav = [
    ['/', 'Portfolio'],
    ['/projects/', 'Projects'],
    [`/${PAPER_PATH}`, 'Research'],
    ['/about/', 'About'],
  ]
    .map(
      ([href, label]) =>
        `<a href="${href}"${href === `/${s.path}` ? ' aria-current="page"' : ''}>${label}</a>`,
    )
    .join('');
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
<meta property="og:image" content="${OG_IMAGE}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${NAME}: machine learning, computer vision and distributed systems">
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
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="/page.css">
<link rel="stylesheet" href="${FONTS}" media="print" onload="this.media='all'">
${s.graph ? `<script type="application/ld+json">${jsonLd(s.graph)}</script>` : ''}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><a class="brand" href="/">${NAME}</a><nav aria-label="Main">${nav}</nav></header>
<main id="main">
${s.body}
</main>
<footer class="foot">
<p>${NAME} · MSc Informatics student at the Technical University of Munich</p>
<p><a href="mailto:${CONTACT.email}">${CONTACT.email}</a> · <a href="${CONTACT.githubUrl}">GitHub</a> · <a href="${CONTACT.linkedinUrl}">LinkedIn</a> · <a href="${esc(CONTACT.scholarUrl ?? '')}">Google Scholar</a> · <a href="${CONTACT.orcidUrl}">ORCID</a> · <a href="/cv/Razvan-Claudiu-Cosma-CV.pdf">CV (PDF)</a></p>
</footer>
</body>
</html>
`;
}

const ul = (items: string[]): string =>
  `<ul>\n${items.map((i) => `<li>${esc(i)}</li>`).join('\n')}\n</ul>`;

const qaHtml = (items: QA[]): string =>
  items.map((f) => `<h3>${esc(f.q)}</h3>\n<p>${esc(f.a).replace(CONTACT.email, `<a href="mailto:${CONTACT.email}">${CONTACT.email}</a>`)}</p>`).join('\n');

const crumbsHtml = (last: string): string =>
  `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/projects/">Projects</a> / <span aria-current="page">${esc(last)}</span></nav>`;

const paperHtml = (): string => `<section class="paper">
<h2>Publication</h2>
<p>${esc(PAPER.authors.join(', '))}. “<a href="/${PAPER_PATH}">${esc(PAPER.title)}</a>.” <cite>${esc(PAPER.proceedings)}</cite>, IEEE, Oct. 2026, pp. ${PAPER.pages}. DOI: <a href="${PAPER.url}">${PAPER.doi}</a></p>
</section>`;

function projectPage(page: ProjectPage): string {
  const p = entry(page);
  const facts: [string, string][] = [
    ['Type', p.context],
    ['Built by', p.organization ? `${p.organization} (team of three, including ${NAME})` : NAME],
    ['Stack', p.stack.join(', ')],
  ];
  if (p.license) facts.push(['License', p.license]);
  const links = [
    p.repoUrl && `<a href="${esc(p.repoUrl)}">Source code on GitHub</a>`,
    p.paperUrl && `<a href="/${PAPER_PATH}">Published paper</a>`,
    p.organization && `<a href="/onlychuds/">Team: ${esc(p.organization)}</a>`,
    p.demoUrl && `<a href="${esc(p.demoUrl)}">Demo video</a>`,
    ...(p.secondaryLinks ?? []).map((l) => `<a href="${esc(l.url)}">${esc(l.label)}</a>`),
  ].filter(Boolean);
  // Same-category projects first, starting after this page and wrapping, so links spread evenly.
  const at = PROJECT_PAGES.indexOf(page);
  const others = [...PROJECT_PAGES.slice(at + 1), ...PROJECT_PAGES.slice(0, at)];
  const same = others.filter((o) => entry(o).category === p.category);
  const related = [...same, ...others.filter((o) => !same.includes(o))].slice(0, 4);

  return shell({
    path: `projects/${slugOf(page)}/`,
    title: page.title,
    description: page.description,
    ogType: 'article',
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
    body: `${crumbsHtml(p.shortTitle)}
<article>
<h1>${esc(p.title)}</h1>
<p class="lead">${esc(page.answer)}</p>
${links.length ? `<p class="links">${links.join(' ')}</p>` : ''}
<dl>
${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('\n')}
</dl>
<h2>How it works</h2>
<p>${esc(p.architecture)}</p>
${page.details.length ? ul(page.details) : ''}
<h2>Key points</h2>
${ul(p.highlights)}
${p.paperUrl ? paperHtml() : ''}
${page.faq.length ? `<h2>Questions and answers</h2>\n${qaHtml(page.faq)}` : ''}
<p class="meta">Last updated <time datetime="${UPDATED_DAY}">${UPDATED_DAY}</time></p>
</article>
${
  related.length
    ? `<aside><h2>Related projects</h2><ul>${related
        .map((o) => `<li><a href="/projects/${slugOf(o)}/">${esc(entry(o).title)}</a></li>`)
        .join('')}</ul></aside>`
    : ''
}`,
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
  const url = SITE + PAPER_PATH;
  const title = 'Sparse Is All You Need: 3D OCT Reconstruction (ICASC 2026)';
  return shell({
    path: PAPER_PATH,
    title,
    description: PAPER.description,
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
    body: `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <span aria-current="page">${PAPER.shortTitle}</span></nav>
<article>
<h1 class="long">${esc(PAPER.title)}</h1>
<p class="meta">${esc(PAPER.authors.join(', '))}</p>
<p class="lead">${esc(PAPER.summary)}</p>
<p class="links"><a href="${PAPER.ieeeUrl}">Read on IEEE Xplore</a> <a href="${PAPER.url}">DOI</a> <a href="${esc(entry(PROJECT_PAGES[0]).repoUrl ?? '')}">Code on GitHub</a></p>
<dl>
<div><dt>Conference</dt><dd>${esc(PAPER.proceedings)}, Cluj-Napoca, Romania, 21–23 October 2026</dd></div>
<div><dt>Publisher</dt><dd>IEEE, pages ${PAPER.pages}</dd></div>
<div><dt>DOI</dt><dd>${PAPER.doi}</dd></div>
<div><dt>Affiliations</dt><dd>${esc(PAPER.affiliations)}</dd></div>
</dl>
<h2>Method</h2>
<ol>
${PAPER.method.map((m) => `<li>${esc(m)}</li>`).join('\n')}
</ol>
<h2>Questions and answers</h2>
${qaHtml(PAPER.faq)}
<h2>Cite this paper</h2>
<pre tabindex="0" aria-label="BibTeX citation"><code>${esc(paperBibtex())}</code></pre>
<h2>Related project</h2>
<p><a href="/projects/${slugOf(PROJECT_PAGES[0])}/">${esc(entry(PROJECT_PAGES[0]).title)}</a>, the bachelor thesis behind this paper.</p>
</article>`,
  });
}

function onlyChudsPage(): string {
  const org = ORGANIZATIONS[0];
  const url = `${SITE}onlychuds/`;
  const title = 'OnlyChuds: Hackathon Team, HRT × muniQuant 2026 Winners';
  const description =
    'OnlyChuds is a three-person hackathon team: Sebastian Duica, Răzvan Cosma and Cosmin Tianu. 1st and 2nd at HRT × muniQuant, 3rd at START Hack Munich 2026.';
  return shell({
    path: 'onlychuds/',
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
    body: `<h1>${org.name}</h1>
<p class="lead">${org.name} is a three-person hackathon team founded in November 2026 by Sebastian Duica, Răzvan Cosma and Cosmin Tianu. It took 1st place (Trading) and 2nd place (Algo Design) at HRT × muniQuant in December 2026, and 3rd place in the revel8 challenge at START Hack Munich in November 2026.</p>
<p class="links"><a href="${org.url}">OnlyChuds on GitHub</a></p>
<h2>Results</h2>
<div class="scroll" tabindex="0" role="region" aria-label="Competition results"><table>
<thead><tr><th scope="col">Event</th><th scope="col">Challenge</th><th scope="col">Result</th><th scope="col">Project</th></tr></thead>
<tbody>
${org.podiums
  .map(
    (p) =>
      `<tr><td>${esc(p.event)}</td><td>${esc(p.challenge)}</td><td>${esc(p.placement)}</td><td><a href="/projects/${PROJECT_SLUGS[p.projectId]}/">${esc(p.projectTitle)}</a></td></tr>`,
  )
  .join('\n')}
</tbody>
</table></div>
<h2>Team</h2>
<ul>
${org.members.map((m) => `<li><a href="${m.isSelf ? '/about/' : m.githubUrl}">${esc(m.name)}</a> (${esc(m.handle)} on GitHub)</li>`).join('\n')}
</ul>
<h2>Projects</h2>
<div class="cards">
${PROJECT_PAGES.filter((x) => entry(x).organization === org.name)
  .map(
    (x) =>
      `<article><p class="meta">${esc(entry(x).context)}</p><h3><a href="/projects/${slugOf(x)}/">${esc(entry(x).title)}</a></h3><p>${esc(entry(x).summary)}</p></article>`,
  )
  .join('\n')}
</div>
<h2>Questions and answers</h2>
${qaHtml(ONLYCHUDS_FAQ)}`,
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
    title,
    description,
    graph: [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE}projects/#webpage`,
        url: `${SITE}projects/`,
        name: title,
        description,
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': `${SITE}projects/#list` },
        author: { '@id': PERSON_ID },
        dateModified: CONTENT_UPDATED,
      },
      projectList(),
      websiteNode(),
      personNode(),
      orgNode(),
      breadcrumb([
        ['Home', SITE],
        ['Projects', `${SITE}projects/`],
      ]),
    ],
    body: `<h1>Projects by ${NAME}</h1>
<p class="lead">Research, hackathon and university projects in machine learning, quantitative trading, distributed systems, hardware and graphics.</p>
<div class="cards">
${PROJECT_PAGES.map((page) => {
  const p = entry(page);
  return `<article><p class="meta">${esc(p.context)}</p><h2><a href="/projects/${slugOf(page)}/">${esc(p.title)}</a></h2><p>${esc(p.summary)}</p></article>`;
}).join('\n')}
</div>
<h2>Smaller projects</h2>
<ul>
${rest
  .map((p) => {
    const name = p.repoUrl
      ? `<a href="${esc(p.repoUrl)}">${esc(p.title)}</a>`
      : `<strong>${esc(p.title)}</strong>`;
    return `<li>${name}: ${esc(p.summary)}</li>`;
  })
  .join('\n')}
</ul>`,
  });
}

function aboutPage(): string {
  const title = 'About Răzvan-Claudiu Cosma | MSc Informatics, TU Munich';
  const description =
    'Who is Răzvan-Claudiu Cosma? TU Munich Informatics student and first author of an IEEE paper: education, experience, awards, skills and contact.';
  const url = `${SITE}about/`;
  const timeline = (kind: 'education' | 'experience'): string =>
    TIMELINE.filter((t) => t.kind === kind)
      .map(
        (t) =>
          `<h3>${esc(t.roleOrDegree)}, ${esc(t.organization)}</h3>\n<p class="meta">${esc(t.period)} · ${esc(t.location)}</p>\n<p>${esc(t.summary)}</p>\n${ul(t.highlights)}`,
      )
      .join('\n');
  return shell({
    path: 'about/',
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
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': PERSON_ID },
        mainEntity: { '@id': PERSON_ID },
        dateModified: CONTENT_UPDATED,
      },
      websiteNode(),
      personNode(),
      orgNode(),
      paperNode(),
      breadcrumb([
        ['Home', SITE],
        ['About', url],
      ]),
    ],
    body: `<h1>About ${NAME}</h1>
<p class="lead">${esc(BIO)}</p>
<h2>Questions and answers</h2>
${qaHtml(ABOUT_FAQ)}
${paperHtml()}
<h2>Education</h2>
${timeline('education')}
<h2>Experience</h2>
${timeline('experience')}
<h2>Awards and competitions</h2>
<ul>
${AWARDS.map((a) => {
  const page = PROJECT_PAGES.find((x) => x.projectId === a.projectId);
  const link = page ? ` <a href="/projects/${slugOf(page)}/">${esc(entry(page).title)}</a>` : '';
  return `<li><strong>${esc(a.title)}</strong> (${esc(a.period)}). ${esc(a.description)}${link}</li>`;
}).join('\n')}
</ul>
<h2>Technical skills</h2>
<dl>
${SKILL_GROUPS.map((g) => `<div><dt>${esc(g.domain)}</dt><dd>${esc(g.items.join(', '))}</dd></div>`).join('\n')}
</dl>
<p class="meta">Last updated <time datetime="${UPDATED_DAY}">${UPDATED_DAY}</time></p>`,
  });
}

const notFound = (): string =>
  shell({
    path: '404.html',
    title: `Page not found | ${NAME}`,
    description: 'This page does not exist.',
    noindex: true,
    body: `<h1>Page not found</h1>
<p class="lead">There is nothing at this address.</p>
<p class="links"><a href="/">Portfolio</a> <a href="/projects/">All projects</a> <a href="/about/">About</a></p>`,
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

Also written: Razvan Cosma, Razvan-Claudiu Cosma. Contact: ${CONTACT.email}

## Main pages

- [About](${SITE}about/): biography, questions and answers, education, experience, awards and skills
- [Projects](${SITE}projects/): all projects
- [OnlyChuds](${SITE}onlychuds/): hackathon team, results and members
- [CV (PDF)](${SITE}cv/Razvan-Claudiu-Cosma-CV.pdf): one-page curriculum vitae

## Publication

- [${PAPER.title}](${SITE}${PAPER_PATH}): ${PAPER.summary} ${PAPER.authors.join(', ')}. ${PAPER.proceedings}, IEEE, ${PAPER.datePublished.slice(0, 4)}. DOI ${PAPER.doi}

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
- [${org.name}](${org.url}): ${org.bio}
`;
}

/** Every generated file, keyed by its path relative to the site root. */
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
  return files;
}
