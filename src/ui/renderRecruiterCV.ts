import {
  AWARDS,
  CONTACT,
  ORGANIZATIONS,
  SKILL_GROUPS,
  TIMELINE,
  VOLUNTEERING,
  getIndividualProjects,
  getOrganizationProjects,
} from '../data/cv';
import { PROJECT_SLUGS } from '../data/slugs';
import type {
  AwardEntry,
  OrganizationMember,
  OrganizationPodium,
  OrganizationSpotlight,
  ProjectCategory,
  ProjectEntry,
  SecondaryRepoLink,
  SkillGroup,
  TimelineEntry,
  VolunteeringEntry,
} from '../data/types';

const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  'ML & AI',
  'Backend & Full-Stack',
  'Systems & Graphics',
];

const EDUCATION_ORDER: readonly string[] = ['tum-msc', 'tucn-beng', 'u-porto', 'tu-sofia'];
const EXPERIENCE_ORDER: readonly string[] = ['ntt-data', 'bosch-ro'];

function sortByIdOrder<T extends { id: string }>(entries: T[], order: readonly string[]): T[] {
  const rank = new Map(order.map((id, index) => [id, index]));
  return [...entries].sort((a, b) => {
    const rankA = rank.get(a.id) ?? Number.MAX_SAFE_INTEGER;
    const rankB = rank.get(b.id) ?? Number.MAX_SAFE_INTEGER;
    return rankA - rankB;
  });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return null;
  }

  // Allow safe relative asset paths (e.g. ./logos/tum.png) without scheme injection.
  if (trimmed.startsWith('./') || trimmed.startsWith('/')) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (
      parsed.protocol === 'https:' ||
      parsed.protocol === 'http:' ||
      parsed.protocol === 'mailto:'
    ) {
      return parsed.href;
    }
    return null;
  } catch {
    return null;
  }
}

function stripProtocol(url: string): string {
  return url.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
}

function renderHeader(): string {
  const safeEmail = escapeHtml(CONTACT.email);
  const safeGithubUrl = escapeHtml(sanitizeUrl(CONTACT.githubUrl) ?? '#');
  const safeLinkedinUrl = escapeHtml(sanitizeUrl(CONTACT.linkedinUrl) ?? '#');
  const safeScholarUrl = CONTACT.scholarUrl ? sanitizeUrl(CONTACT.scholarUrl) : null;
  const safeResearchGateUrl = CONTACT.researchGateUrl
    ? sanitizeUrl(CONTACT.researchGateUrl)
    : null;
  const safeSiteUrl = escapeHtml(sanitizeUrl(CONTACT.siteUrl) ?? '#');
  const displayGithub = escapeHtml(stripProtocol(CONTACT.githubUrl));
  const displaySite = escapeHtml(stripProtocol(CONTACT.siteUrl));
  const displayLinkedin = escapeHtml(stripProtocol(CONTACT.linkedinUrl));

  const scholarActionHtml = safeScholarUrl
    ? `
        <a
          class="cv-action-btn no-print"
          href="${escapeHtml(safeScholarUrl)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google Scholar<span class="sr-only"> (opens in new tab)</span>
        </a>
      `
    : '';
  const researchGateActionHtml = safeResearchGateUrl
    ? `
        <a
          class="cv-action-btn no-print"
          href="${escapeHtml(safeResearchGateUrl)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ResearchGate<span class="sr-only"> (opens in new tab)</span>
        </a>
      `
    : '';
  const scholarPrintMetaHtml = safeScholarUrl
    ? `<a href="${escapeHtml(safeScholarUrl)}">${escapeHtml(stripProtocol(safeScholarUrl))}</a>`
    : '';
  const researchGatePrintMetaHtml = safeResearchGateUrl
    ? `<a href="${escapeHtml(safeResearchGateUrl)}">${escapeHtml(stripProtocol(safeResearchGateUrl))}</a>`
    : '';

  const primaryOrg = ORGANIZATIONS[0];
  const safeOrgUrl = primaryOrg ? sanitizeUrl(primaryOrg.url) : null;
  const orgActionHtml =
    primaryOrg && safeOrgUrl
      ? `
        <a
          class="cv-action-btn no-print"
          href="${escapeHtml(safeOrgUrl)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ${escapeHtml(primaryOrg.name)}<span class="sr-only"> (opens in new tab)</span>
        </a>
      `
      : '';
  const orgPrintMetaHtml =
    primaryOrg && safeOrgUrl
      ? `<a href="${escapeHtml(safeOrgUrl)}">${escapeHtml(stripProtocol(primaryOrg.url))}</a>`
      : '';

  return `
    <header class="cv-header">
      <p class="cv-eyebrow">Curriculum Vitae · Engineering &amp; Research</p>
      <h1 class="cv-name">Răzvan-Claudiu <em>Cosma</em></h1>
      <p class="cv-tagline">${escapeHtml(CONTACT.tagline)}</p>
      <p class="cv-location">${escapeHtml(CONTACT.location)}</p>

      <div class="cv-actions">
        <button
          type="button"
          class="cv-action-btn cv-action-primary copy-email-btn"
          data-email="${safeEmail}"
        >
          Copy Email <span class="mono-subtle">${safeEmail}</span>
        </button>
        <span class="copy-feedback no-print" aria-live="polite"></span>
        <a
          class="cv-action-btn no-print"
          href="${safeGithubUrl}"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub<span class="sr-only"> (opens in new tab)</span>
        </a>
        ${orgActionHtml}
        <a
          class="cv-action-btn no-print"
          href="${safeLinkedinUrl}"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn<span class="sr-only"> (opens in new tab)</span>
        </a>
        ${scholarActionHtml}
        ${researchGateActionHtml}
        <a
          class="cv-action-btn no-print"
          href="${escapeHtml(CONTACT.orcidUrl)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ORCID<span class="sr-only"> (opens in new tab)</span>
        </a>
        <button type="button" class="cv-action-btn print-cv-btn no-print">
          View CV
        </button>
        <a class="cv-action-btn no-print" href="/about/">About</a>
        <a class="cv-action-btn no-print" href="/projects/">All projects</a>
      </div>

      <div class="cv-print-meta print-only" aria-label="Direct contact details">
        <a href="mailto:${safeEmail}">${safeEmail}</a>
        <span class="tabular-nums">${escapeHtml(CONTACT.phonePrintOnly)}</span>
        <a href="${safeSiteUrl}">${displaySite}</a>
        <a href="${safeGithubUrl}">${displayGithub}</a>
        ${orgPrintMetaHtml}
        <a href="${safeLinkedinUrl}">${displayLinkedin}</a>
        ${scholarPrintMetaHtml}
        ${researchGatePrintMetaHtml}
      </div>
    </header>
  `;
}

function renderTimelineEntry(entry: TimelineEntry): string {
  const safeId = escapeHtml(entry.id);
  const safeKind = escapeHtml(entry.kind);
  const safeLogo = escapeHtml(sanitizeUrl(entry.logo) ?? '');
  const isExpanded = Boolean(entry.expandedByDefault);
  const kindLabel = entry.kind === 'experience' ? 'Experience' : 'Education';

  const highlightsHtml = entry.highlights
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join('');

  return `
    <article
      class="timeline-entry"
      data-kind="${safeKind}"
      data-timeline-kind="${safeKind}"
      data-timeline-id="${safeId}"
    >
      <div class="timeline-entry-header">
        <div class="timeline-identity">
          <div class="logo-badge">
            <img
              class="timeline-logo"
              src="${safeLogo}"
              alt="${escapeHtml(entry.logoAlt)}"
              width="32"
              height="32"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="timeline-heading-group">
            <div class="timeline-org-row">
              <h4 class="timeline-org">${escapeHtml(entry.organization)}</h4>
              <span class="timeline-kind-tag">${kindLabel}</span>
            </div>
            <p class="timeline-role">${escapeHtml(entry.roleOrDegree)}</p>
          </div>
        </div>
        <div class="timeline-meta">
          <time class="timeline-period tabular-nums">${escapeHtml(entry.period)}</time>
          <span class="timeline-location">${escapeHtml(entry.location)}</span>
        </div>
      </div>

      <p class="timeline-summary">${escapeHtml(entry.summary)}</p>

      <div class="timeline-details-wrap">
        <button
          type="button"
          class="timeline-toggle"
          aria-expanded="${isExpanded ? 'true' : 'false'}"
          aria-controls="tl-details-${safeId}"
        >
          <span class="timeline-toggle-label">${isExpanded ? 'Hide details' : 'Show details'}</span>
          <span class="sr-only">: ${escapeHtml(entry.organization)}</span>
        </button>
        <ul
          id="tl-details-${safeId}"
          class="timeline-details timeline-highlights"${isExpanded ? '' : ' hidden'}
        >
          ${highlightsHtml}
        </ul>
      </div>
    </article>
  `;
}

function renderTimelineSection(): string {
  const educationEntries = sortByIdOrder(
    TIMELINE.filter((entry) => entry.kind === 'education'),
    EDUCATION_ORDER,
  );
  const experienceEntries = sortByIdOrder(
    TIMELINE.filter((entry) => entry.kind === 'experience'),
    EXPERIENCE_ORDER,
  );

  const educationHtml = educationEntries.map(renderTimelineEntry).join('');
  const experienceHtml = experienceEntries.map(renderTimelineEntry).join('');

  return `
    <section id="cv-timeline" class="cv-section" aria-labelledby="cv-timeline-heading">
      <div class="cv-section-header">
        <div class="cv-section-heading-group">
          <span class="cv-section-index tabular-nums" aria-hidden="true">01</span>
          <h2 id="cv-timeline-heading" class="section-heading">Education &amp; Experience</h2>
        </div>
        <div class="filter-bar" role="group" aria-label="Filter timeline entries">
          <button
            type="button"
            class="filter-btn is-active"
            data-timeline-filter="all"
            aria-pressed="true"
          >
            All
          </button>
          <button
            type="button"
            class="filter-btn"
            data-timeline-filter="education"
            aria-pressed="false"
          >
            Education
          </button>
          <button
            type="button"
            class="filter-btn"
            data-timeline-filter="experience"
            aria-pressed="false"
          >
            Experience
          </button>
        </div>
      </div>

      <div class="timeline-list">
        <div class="timeline-group" data-timeline-kind="education">
          <h3 class="timeline-group-heading" data-timeline-kind="education">Education</h3>
          <div class="timeline-group-entries">
            ${educationHtml}
          </div>
        </div>
        <div class="timeline-group" data-timeline-kind="experience">
          <h3 class="timeline-group-heading" data-timeline-kind="experience">Experience</h3>
          <div class="timeline-group-entries">
            ${experienceHtml}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderOrganizationMember(member: OrganizationMember): string {
  const safeUrl = sanitizeUrl(member.githubUrl) ?? '#';
  return `
    <li class="org-roster-item">
      <a
        class="org-member-link${member.isSelf ? ' is-self' : ''}"
        href="${escapeHtml(safeUrl)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span class="org-member-name">${escapeHtml(member.name)}</span>
        <span class="org-member-handle">${escapeHtml(member.handle)}</span>
        <span class="sr-only"> (opens in new tab)</span>
      </a>
    </li>
  `;
}

function renderOrganizationPodium(podium: OrganizationPodium): string {
  return `
    <button
      type="button"
      class="org-podium-item"
      data-rank="${podium.rank}"
      data-open-project="${escapeHtml(podium.projectId)}"
    >
      <span class="org-podium-rank tabular-nums">${escapeHtml(podium.placement)}</span>
      <span class="org-podium-title">${escapeHtml(podium.projectTitle)}</span>
      <span class="org-podium-meta">${escapeHtml(podium.event)} · ${escapeHtml(podium.challenge)}</span>
    </button>
  `;
}

function renderOrganizationProjectCard(project: ProjectEntry, index: number): string {
  const safeId = escapeHtml(project.id);
  const indexLabel = String(index + 1).padStart(2, '0');
  const slug = project.repoSlug ?? project.id;
  const safeRepoUrl = project.repoUrl ? sanitizeUrl(project.repoUrl) : null;
  const safeDemoUrl = project.demoUrl ? sanitizeUrl(project.demoUrl) : null;

  const badgeHtml =
    project.placement && project.placementRank
      ? `<span class="org-project-badge" data-rank="${project.placementRank}">${escapeHtml(project.placement)}</span>`
      : project.license
        ? `<span class="org-project-badge is-license">${escapeHtml(project.license)}</span>`
        : '';

  const eventLine =
    project.event && project.challenge
      ? `${project.event} · ${project.challenge}`
      : project.context;

  const metricsHtml =
    project.metrics && project.metrics.length > 0
      ? `
        <dl class="org-project-metrics">
          ${project.metrics
            .map(
              (metric) => `
                <div class="org-project-metric">
                  <dt class="org-project-metric-label">${escapeHtml(metric.label)}</dt>
                  <dd class="org-project-metric-value tabular-nums">${escapeHtml(metric.value)}</dd>
                </div>
              `,
            )
            .join('')}
        </dl>
      `
      : '';

  const stackHtml = project.stack
    .map((tech) => `<li class="stack-tag">${escapeHtml(tech)}</li>`)
    .join('');

  const repoLinkHtml = safeRepoUrl
    ? `
      <a
        class="project-repo-link"
        href="${escapeHtml(safeRepoUrl)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub<span class="sr-only"> (opens in new tab)</span>
      </a>
    `
    : '';

  const demoLinkHtml = safeDemoUrl
    ? `
      <a
        class="org-demo-link"
        href="${escapeHtml(safeDemoUrl)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        Watch Demo<span class="sr-only"> (opens in new tab)</span>
      </a>
    `
    : '';

  const printUrls: string[] = [];
  if (safeRepoUrl) {
    printUrls.push(`<span class="project-url print-only">${escapeHtml(safeRepoUrl)}</span>`);
  }
  if (safeDemoUrl) {
    printUrls.push(`<span class="project-url print-only">Demo: ${escapeHtml(safeDemoUrl)}</span>`);
  }

  return `
    <article class="org-project-card" data-project-id="${safeId}">
      <div class="org-project-top">
        <span class="org-project-slug tabular-nums">${indexLabel} · ${escapeHtml(slug)}</span>
        ${badgeHtml}
      </div>

      <h4 class="org-project-title">
        <button
          type="button"
          class="org-project-title-btn"
          data-open-project="${safeId}"
        >
          ${escapeHtml(project.title)}
        </button>
      </h4>

      <p class="org-project-event">${escapeHtml(eventLine)}</p>
      ${metricsHtml}
      <p class="org-project-summary">${escapeHtml(project.summary)}</p>

      <ul class="project-stack org-project-stack" aria-label="Technology stack">
        ${stackHtml}
      </ul>

      <footer class="org-project-footer">
        <div class="org-project-actions">
          <button
            type="button"
            class="project-inspect-btn"
            data-open-project="${safeId}"
          >
            Inspect Architecture
          </button>
          ${
            PROJECT_SLUGS[project.id]
              ? `<a class="org-demo-link project-page-link no-print" href="/projects/${PROJECT_SLUGS[project.id]}/">Project page<span class="sr-only">: ${escapeHtml(project.title)}</span></a>`
              : ''
          }
          ${repoLinkHtml}
          ${demoLinkHtml}
        </div>
        ${printUrls.join('')}
      </footer>
    </article>
  `;
}

function renderOrganizationDossier(org: OrganizationSpotlight): string {
  const orgProjects = getOrganizationProjects(org);
  const safeOrgUrl = escapeHtml(sanitizeUrl(org.url) ?? '#');
  const membersHtml = org.members.map(renderOrganizationMember).join('');
  const podiumsHtml = org.podiums.map(renderOrganizationPodium).join('');
  const projectCardsHtml = orgProjects
    .map((project, index) => renderOrganizationProjectCard(project, index))
    .join('');

  return `
    <div class="org-dossier">
      <div class="org-masthead">
        <div class="org-identity">
          <div class="org-monogram" aria-hidden="true">${escapeHtml(org.monogram)}</div>
          <div class="org-identity-copy">
            <p class="org-kicker">GitHub Organization · Est. ${escapeHtml(org.founded)}</p>
            <h3 class="org-name">${escapeHtml(org.displayPrefix)}<em>${escapeHtml(org.displayItalic)}</em></h3>
            <p class="org-bio">${escapeHtml(org.bio)}</p>
            <p class="org-scope">${escapeHtml(org.scope)}</p>
            <span class="project-url print-only">${safeOrgUrl}</span>
          </div>
        </div>

        <div class="org-roster">
          <h4 class="org-roster-heading">Core Team · ${org.members.length} Engineers</h4>
          <ul class="org-roster-list" aria-label="${escapeHtml(org.name)} core team">
            ${membersHtml}
          </ul>
        </div>
      </div>

      <div class="org-podium-strip" role="group" aria-label="${escapeHtml(org.name)} competition podiums">
        ${podiumsHtml}
      </div>

      <div class="org-projects-grid">
        ${projectCardsHtml}
      </div>
    </div>
  `;
}

function renderOrganizationsSection(): string {
  const org = ORGANIZATIONS[0];
  if (!org) {
    return '';
  }

  const orgProjects = getOrganizationProjects(org);
  const safeOrgUrl = escapeHtml(sanitizeUrl(org.url) ?? '#');
  const repoNoun = orgProjects.length === 1 ? 'Repository' : 'Repositories';
  const podiumNoun = org.podiums.length === 1 ? 'Podium' : 'Podiums';

  return `
    <section id="cv-onlychuds" class="cv-section" aria-labelledby="cv-onlychuds-heading">
      <div class="cv-section-header">
        <div class="cv-section-heading-group">
          <span class="cv-section-index tabular-nums" aria-hidden="true">02</span>
          <h2 id="cv-onlychuds-heading" class="section-heading">Organizations &amp; Collective</h2>
          <span class="org-section-count tabular-nums">
            ${escapeHtml(org.name)} · ${orgProjects.length} ${repoNoun} · ${org.podiums.length} ${podiumNoun}
          </span>
        </div>
        <a
          class="org-profile-link no-print"
          href="${safeOrgUrl}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ${escapeHtml(org.handle)} <span aria-hidden="true">↗</span><span class="sr-only"> (opens in new tab)</span>
        </a>
      </div>

      ${renderOrganizationDossier(org)}
    </section>
  `;
}

function renderSecondaryLinks(
  links: SecondaryRepoLink[] | undefined,
  label = 'Related repositories',
): string {
  if (!links || links.length === 0) {
    return '';
  }

  const chipsHtml = links
    .map((link) => {
      const safeUrl = sanitizeUrl(link.url);
      if (!safeUrl) {
        return '';
      }
      const escapedUrl = escapeHtml(safeUrl);
      return `
        <span class="project-secondary-item">
          <a
            class="project-secondary-chip"
            href="${escapedUrl}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${escapeHtml(link.label)}<span class="sr-only"> (opens in new tab)</span>
          </a>
          <span class="project-url print-only-inline">${escapedUrl}</span>
        </span>
      `;
    })
    .filter(Boolean)
    .join('');

  if (!chipsHtml) {
    return '';
  }

  return `<div class="project-secondary-links" aria-label="${escapeHtml(label)}">${chipsHtml}</div>`;
}

function renderProjectEntry(project: ProjectEntry): string {
  const safeId = escapeHtml(project.id);
  const safeCategory = escapeHtml(project.category);
  const safeRepoUrl = project.repoUrl ? sanitizeUrl(project.repoUrl) : null;
  const safePaperUrl = project.paperUrl ? sanitizeUrl(project.paperUrl) : null;

  const stackHtml = project.stack
    .map((tech) => `<li class="stack-tag">${escapeHtml(tech)}</li>`)
    .join('');

  const highlightsHtml = project.highlights
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join('');

  const primaryRepoHtml = safeRepoUrl
    ? `
      <a
        class="project-repo-link"
        href="${escapeHtml(safeRepoUrl)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub Repository<span class="sr-only"> (opens in new tab)</span>
      </a>
    `
    : `<span class="repo-private-tag">Private / Local Repository</span>`;

  const paperLinkHtml = safePaperUrl
    ? `
      <a
        class="project-repo-link org-demo-link"
        href="${escapeHtml(safePaperUrl)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        ${escapeHtml(project.paperLabel ?? 'Published Paper (DOI)')}<span class="sr-only"> (opens in new tab)</span>
      </a>
    `
    : '';

  const printPaperUrlHtml = safePaperUrl
    ? `<span class="project-url print-only">DOI: ${escapeHtml(safePaperUrl)}</span>`
    : '';

  const printRepoUrlHtml = safeRepoUrl
    ? `<span class="project-url print-only">${escapeHtml(safeRepoUrl)}</span>`
    : '';

  const inspectButtonHtml = project.featured
    ? `
      <button
        type="button"
        class="project-inspect-btn"
        data-open-project="${safeId}"
      >
        Inspect Architecture
      </button>
    `
    : '';

  const secondaryLinksHtml = renderSecondaryLinks(
    project.secondaryLinks,
    project.secondaryLinksLabel,
  );

  return `
    <article
      class="project-entry${project.featured ? ' is-featured' : ''}"
      data-category="${safeCategory}"
      data-project-id="${safeId}"
    >
      <div class="project-entry-header">
        <div class="project-meta">
          <span class="project-category">${safeCategory}</span>
          <span class="project-context">${escapeHtml(project.context)}</span>
        </div>
        <h3 class="project-title">${escapeHtml(project.title)}</h3>
      </div>

      <ul class="project-stack" aria-label="Technology stack">
        ${stackHtml}
      </ul>

      <div class="project-spec">
        <div class="project-spec-row">
          <span class="spec-label">Built</span>
          <p class="project-summary spec-value">${escapeHtml(project.summary)}</p>
        </div>
        <div class="project-spec-row">
          <span class="spec-label">Architecture</span>
          <p class="project-architecture spec-value">${escapeHtml(project.architecture)}</p>
        </div>
        <div class="project-spec-row">
          <span class="spec-label">Highlights</span>
          <ul class="project-highlights">
            ${highlightsHtml}
          </ul>
        </div>
      </div>

      <footer class="project-footer">
        <div class="project-footer-primary">
          ${primaryRepoHtml}
          ${paperLinkHtml}
          ${
            PROJECT_SLUGS[project.id]
              ? `<a class="project-repo-link project-page-link no-print" href="/projects/${PROJECT_SLUGS[project.id]}/">Project page<span class="sr-only">: ${escapeHtml(project.title)}</span></a>`
              : ''
          }
          ${inspectButtonHtml}
        </div>
        ${printRepoUrlHtml}
        ${printPaperUrlHtml}
        ${secondaryLinksHtml}
      </footer>
    </article>
  `;
}

function renderProjectsSection(): string {
  const individualProjects = getIndividualProjects();
  const categoryButtonsHtml = PROJECT_CATEGORIES.map((category) => {
    const escapedCategory = escapeHtml(category);
    return `
      <button
        type="button"
        class="filter-btn"
        data-project-filter="${escapedCategory}"
        aria-pressed="false"
      >
        ${escapedCategory}
      </button>
    `;
  }).join('');

  const projectsHtml = individualProjects.map(renderProjectEntry).join('');
  const featuredCount = individualProjects.filter((project) => project.featured).length;
  const condensedCount = individualProjects.length - featuredCount;

  return `
    <section id="cv-projects" class="cv-section" aria-labelledby="cv-projects-heading">
      <div class="cv-section-header">
        <div class="cv-section-heading-group">
          <span class="cv-section-index tabular-nums" aria-hidden="true">03</span>
          <h2 id="cv-projects-heading" class="section-heading">Individual &amp; Academic Projects</h2>
          <span class="projects-count tabular-nums" aria-live="polite">
            Showing ${individualProjects.length} of ${individualProjects.length} projects
          </span>
        </div>
        <span class="projects-print-note print-only">
          ${featuredCount} featured in detail · ${condensedCount} archive condensed
        </span>
        <div class="filter-bar" role="group" aria-label="Filter projects by domain">
          <button
            type="button"
            class="filter-btn is-active"
            data-project-filter="all"
            aria-pressed="true"
          >
            All (${individualProjects.length})
          </button>
          ${categoryButtonsHtml}
        </div>
      </div>

      <div class="projects-archive">
        ${projectsHtml}
      </div>
    </section>
  `;
}

function renderAwardEntry(award: AwardEntry): string {
  const inspectButtonHtml = award.projectId
    ? `
      <button
        type="button"
        class="award-inspect-btn no-print"
        data-open-project="${escapeHtml(award.projectId)}"
      >
        Inspect System →
      </button>
    `
    : '';

  return `
    <article class="award-entry">
      <div class="recognition-entry-header">
        <h4 class="award-title">${escapeHtml(award.title)}</h4>
        <span class="award-period tabular-nums">${escapeHtml(award.period)}</span>
      </div>
      <p class="award-context">${escapeHtml(award.context)}</p>
      <p class="award-description">${escapeHtml(award.description)}</p>
      ${inspectButtonHtml}
    </article>
  `;
}

function renderVolunteeringEntry(entry: VolunteeringEntry): string {
  return `
    <article class="volunteering-entry">
      <div class="recognition-entry-header">
        <h4 class="volunteering-title">${escapeHtml(entry.organization)}</h4>
        <span class="volunteering-period tabular-nums">${escapeHtml(entry.period)}</span>
      </div>
      <p class="volunteering-role">${escapeHtml(entry.role)}</p>
      <p class="volunteering-description">${escapeHtml(entry.description)}</p>
    </article>
  `;
}

function renderRecognitionSection(): string {
  const awardsHtml = AWARDS.map(renderAwardEntry).join('');
  const volunteeringHtml = VOLUNTEERING.map(renderVolunteeringEntry).join('');

  return `
    <section id="cv-recognition" class="cv-section" aria-labelledby="cv-recognition-heading">
      <div class="cv-section-header">
        <div class="cv-section-heading-group">
          <span class="cv-section-index tabular-nums" aria-hidden="true">04</span>
          <h2 id="cv-recognition-heading" class="section-heading">Awards, Competitions &amp; Volunteering</h2>
        </div>
      </div>

      <div class="recognition-grid">
        <div class="recognition-column">
          <h3 class="recognition-subheading">Awards &amp; Competitions</h3>
          ${awardsHtml}
        </div>
        <div class="recognition-column">
          <h3 class="recognition-subheading">Leadership &amp; Volunteering</h3>
          ${volunteeringHtml}
        </div>
      </div>
    </section>
  `;
}

function renderSkillGroup(group: SkillGroup): string {
  const itemsHtml = group.items
    .map((item) => `<li class="skill-item">${escapeHtml(item)}</li>`)
    .join('');

  return `
    <article class="skill-group">
      <h3 class="skill-domain">${escapeHtml(group.domain)}</h3>
      <ul class="skill-list">
        ${itemsHtml}
      </ul>
    </article>
  `;
}

function renderSkillsSection(): string {
  const groupsHtml = SKILL_GROUPS.map(renderSkillGroup).join('');

  return `
    <section id="cv-skills" class="cv-section" aria-labelledby="cv-skills-heading">
      <div class="cv-section-header">
        <div class="cv-section-heading-group">
          <span class="cv-section-index tabular-nums" aria-hidden="true">05</span>
          <h2 id="cv-skills-heading" class="section-heading">Technical Skills</h2>
        </div>
      </div>

      <div class="skills-matrix">
        ${groupsHtml}
      </div>
    </section>
  `;
}

function renderFooter(): string {
  const safeEmail = escapeHtml(CONTACT.email);
  const safeGithubUrl = escapeHtml(sanitizeUrl(CONTACT.githubUrl) ?? '#');
  const safeLinkedinUrl = escapeHtml(sanitizeUrl(CONTACT.linkedinUrl) ?? '#');
  const safeScholarUrl = CONTACT.scholarUrl ? sanitizeUrl(CONTACT.scholarUrl) : null;
  const safeResearchGateUrl = CONTACT.researchGateUrl
    ? sanitizeUrl(CONTACT.researchGateUrl)
    : null;
  const displaySite = escapeHtml(stripProtocol(CONTACT.siteUrl));

  const scholarFooterLinkHtml = safeScholarUrl
    ? `
        <a
          class="cv-footer-link"
          href="${escapeHtml(safeScholarUrl)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google Scholar<span class="sr-only"> (opens in new tab)</span>
        </a>
      `
    : '';
  const researchGateFooterLinkHtml = safeResearchGateUrl
    ? `
        <a
          class="cv-footer-link"
          href="${escapeHtml(safeResearchGateUrl)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ResearchGate<span class="sr-only"> (opens in new tab)</span>
        </a>
      `
    : '';

  const primaryOrg = ORGANIZATIONS[0];
  const safeOrgUrl = primaryOrg ? sanitizeUrl(primaryOrg.url) : null;
  const orgFooterLinkHtml =
    primaryOrg && safeOrgUrl
      ? `
        <a
          class="cv-footer-link"
          href="${escapeHtml(safeOrgUrl)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ${escapeHtml(primaryOrg.name)} Org<span class="sr-only"> (opens in new tab)</span>
        </a>
      `
      : '';

  return `
    <footer class="cv-footer" aria-label="Contact and colophon">
      <div class="cv-footer-top">
        <div class="cv-footer-editorial">
          <span class="cv-section-index tabular-nums" aria-hidden="true">06</span>
          <div>
            <h2 class="cv-footer-heading">Contact &amp; Availability</h2>
            <p class="cv-footer-note">
              Open to research collaborations and software, ML, or systems engineering opportunities across Munich and Europe.
            </p>
          </div>
        </div>

        <div class="cv-footer-links">
          <a class="cv-footer-link no-print" href="/about/">About</a>
          <a class="cv-footer-link no-print" href="/projects/">All projects</a>
          <a class="cv-footer-link no-print" href="/research/sparse-is-all-you-need/">IEEE paper</a>
          <a class="cv-footer-link no-print" href="/onlychuds/">OnlyChuds team</a>
          <a class="cv-footer-link" href="mailto:${safeEmail}">${safeEmail}</a>
          <a
            class="cv-footer-link"
            href="${safeGithubUrl}"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub<span class="sr-only"> (opens in new tab)</span>
          </a>
          ${orgFooterLinkHtml}
          <a
            class="cv-footer-link"
            href="${safeLinkedinUrl}"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn<span class="sr-only"> (opens in new tab)</span>
          </a>
          ${scholarFooterLinkHtml}
          ${researchGateFooterLinkHtml}
        </div>
      </div>

      <div class="cv-footer-bottom">
        <div class="cv-footer-actions no-print">
          <button type="button" id="replay-film-btn" class="cv-action-btn replay-film-btn">
            Replay 3D Film
          </button>
        </div>
        <p class="cv-colophon">${displaySite}</p>
      </div>
    </footer>
  `;
}

/**
 * Renders the complete, recruiter-scannable Curriculum Vitae and project archive
 * into the target CV root element.
 */
export function renderRecruiterCV(cvRoot: HTMLElement): void {
  cvRoot.innerHTML = `
    <div class="cv-container">
      ${renderHeader()}
      ${renderTimelineSection()}
      ${renderOrganizationsSection()}
      ${renderProjectsSection()}
      ${renderRecognitionSection()}
      ${renderSkillsSection()}
      ${renderFooter()}
    </div>
  `;
}
