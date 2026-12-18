import {
  AWARDS,
  CONTACT,
  PROJECTS,
  SKILL_GROUPS,
  TIMELINE,
  VOLUNTEERING,
} from '../data/cv';
import type {
  AwardEntry,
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
  const safeSiteUrl = escapeHtml(sanitizeUrl(CONTACT.siteUrl) ?? '#');
  const displayGithub = escapeHtml(stripProtocol(CONTACT.githubUrl));
  const displaySite = escapeHtml(stripProtocol(CONTACT.siteUrl));
  const displayLinkedin = escapeHtml(stripProtocol(CONTACT.linkedinUrl));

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
        <a
          class="cv-action-btn no-print"
          href="${safeLinkedinUrl}"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn<span class="sr-only"> (opens in new tab)</span>
        </a>
        <button type="button" class="cv-action-btn print-cv-btn no-print">
          Download / Print PDF
        </button>
      </div>

      <div class="cv-print-meta print-only" aria-label="Direct contact details">
        <a href="mailto:${safeEmail}">${safeEmail}</a>
        <span class="tabular-nums">${escapeHtml(CONTACT.phonePrintOnly)}</span>
        <a href="${safeSiteUrl}">${displaySite}</a>
        <a href="${safeGithubUrl}">${displayGithub}</a>
        <a href="${safeLinkedinUrl}">${displayLinkedin}</a>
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
    <article class="timeline-entry" data-kind="${safeKind}" data-timeline-id="${safeId}">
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
              <h3 class="timeline-org">${escapeHtml(entry.organization)}</h3>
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
  const entriesHtml = TIMELINE.map(renderTimelineEntry).join('');

  return `
    <section id="cv-timeline" class="cv-section" aria-labelledby="cv-timeline-heading">
      <div class="cv-section-header">
        <div class="cv-section-heading-group">
          <span class="cv-section-index tabular-nums" aria-hidden="true">01</span>
          <h2 id="cv-timeline-heading" class="section-heading">Experience &amp; Education</h2>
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
            data-timeline-filter="experience"
            aria-pressed="false"
          >
            Experience
          </button>
          <button
            type="button"
            class="filter-btn"
            data-timeline-filter="education"
            aria-pressed="false"
          >
            Education
          </button>
        </div>
      </div>

      <div class="timeline-list">
        ${entriesHtml}
      </div>
    </section>
  `;
}

function renderSecondaryLinks(links: SecondaryRepoLink[] | undefined): string {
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

  return `<div class="project-secondary-links" aria-label="Related repositories">${chipsHtml}</div>`;
}

function renderProjectEntry(project: ProjectEntry): string {
  const safeId = escapeHtml(project.id);
  const safeCategory = escapeHtml(project.category);
  const safeRepoUrl = project.repoUrl ? sanitizeUrl(project.repoUrl) : null;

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

  const secondaryLinksHtml = renderSecondaryLinks(project.secondaryLinks);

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
          ${inspectButtonHtml}
        </div>
        ${printRepoUrlHtml}
        ${secondaryLinksHtml}
      </footer>
    </article>
  `;
}

function renderProjectsSection(): string {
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

  const projectsHtml = PROJECTS.map(renderProjectEntry).join('');
  const featuredCount = PROJECTS.filter((project) => project.featured).length;
  const condensedCount = PROJECTS.length - featuredCount;

  return `
    <section id="cv-projects" class="cv-section" aria-labelledby="cv-projects-heading">
      <div class="cv-section-header">
        <div class="cv-section-heading-group">
          <span class="cv-section-index tabular-nums" aria-hidden="true">02</span>
          <h2 id="cv-projects-heading" class="section-heading">Selected &amp; Complete Projects</h2>
          <span class="projects-count tabular-nums" aria-live="polite">
            Showing ${PROJECTS.length} of ${PROJECTS.length} projects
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
            All (${PROJECTS.length})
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
  return `
    <article class="award-entry">
      <div class="recognition-entry-header">
        <h4 class="award-title">${escapeHtml(award.title)}</h4>
        <span class="award-period tabular-nums">${escapeHtml(award.period)}</span>
      </div>
      <p class="award-context">${escapeHtml(award.context)}</p>
      <p class="award-description">${escapeHtml(award.description)}</p>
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
          <span class="cv-section-index tabular-nums" aria-hidden="true">03</span>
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
          <span class="cv-section-index tabular-nums" aria-hidden="true">04</span>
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
  const displaySite = escapeHtml(stripProtocol(CONTACT.siteUrl));

  return `
    <footer class="cv-footer" aria-label="Contact and colophon">
      <div class="cv-footer-top">
        <div class="cv-footer-editorial">
          <span class="cv-section-index tabular-nums" aria-hidden="true">05</span>
          <div>
            <h2 class="cv-footer-heading">Contact &amp; Availability</h2>
            <p class="cv-footer-note">
              Open to research collaborations and software, ML, or systems engineering opportunities across Munich and Europe.
            </p>
          </div>
        </div>

        <div class="cv-footer-links">
          <a class="cv-footer-link" href="mailto:${safeEmail}">${safeEmail}</a>
          <a
            class="cv-footer-link"
            href="${safeGithubUrl}"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub<span class="sr-only"> (opens in new tab)</span>
          </a>
          <a
            class="cv-footer-link"
            href="${safeLinkedinUrl}"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn<span class="sr-only"> (opens in new tab)</span>
          </a>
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
      ${renderProjectsSection()}
      ${renderRecognitionSection()}
      ${renderSkillsSection()}
      ${renderFooter()}
    </div>
  `;
}
