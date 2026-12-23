export type TimelineKind = 'experience' | 'education';

export type ProjectCategory = 'ML & AI' | 'Backend & Full-Stack' | 'Systems & Graphics';

export type SceneRole =
  | 'identity'
  | 'architecture'
  | 'trajectory'
  | 'research'
  | 'systems'
  | 'onlychuds'
  | 'works'
  | 'horizon';

export interface ContactInfo {
  name: string;
  tagline: string;
  location: string;
  email: string;
  phonePrintOnly: string;
  githubUrl: string;
  siteUrl: string;
  linkedinUrl: string;
  scholarUrl?: string;
  researchGateUrl?: string;
  orcidUrl: string;
  huggingFaceUrl?: string;
}

export interface TimelineEntry {
  id: string;
  kind: TimelineKind;
  organization: string;
  roleOrDegree: string;
  period: string;
  location: string;
  logo: string;
  logoAlt: string;
  summary: string;
  highlights: string[];
  expandedByDefault?: boolean;
}

export interface SecondaryRepoLink {
  label: string;
  url: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface OrganizationMember {
  name: string;
  handle: string;
  githubUrl: string;
  isSelf?: boolean;
}

export interface OrganizationPodium {
  rank: 1 | 2 | 3;
  placement: string;
  event: string;
  challenge: string;
  projectTitle: string;
  projectId: string;
}

export interface OrganizationSpotlight {
  id: string;
  name: string;
  displayPrefix: string;
  displayItalic: string;
  monogram: string;
  handle: string;
  url: string;
  founded: string;
  teamLabel: string;
  bio: string;
  scope: string;
  members: OrganizationMember[];
  podiums: OrganizationPodium[];
  projectIds: string[];
}

export interface ProjectEntry {
  id: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  context: string;
  stack: string[];
  summary: string;
  architecture: string;
  highlights: string[];
  repoUrl?: string;
  paperUrl?: string;
  paperLabel?: string;
  demoUrl?: string;
  demoLabel?: string;
  secondaryLinksLabel?: string;
  secondaryLinks?: SecondaryRepoLink[];
  featured?: boolean;
  organization?: string;
  organizationUrl?: string;
  repoSlug?: string;
  event?: string;
  challenge?: string;
  placement?: string;
  placementRank?: 1 | 2 | 3;
  license?: string;
  metrics?: ProjectMetric[];
}

export interface FeaturedGalleryWork {
  indexLabel: string;
  projectId: string;
  shortTitle: string;
  subtitle: string;
  category: ProjectCategory;
}

export interface AwardEntry {
  title: string;
  period: string;
  context: string;
  description: string;
  organization?: string;
  projectId?: string;
}

export interface VolunteeringEntry {
  organization: string;
  role: string;
  period: string;
  description: string;
}

export interface SkillGroup {
  domain: string;
  items: string[];
}

export interface HeadlineParts {
  before: string;
  italic: string;
  after?: string;
}

export interface PillarCallout {
  index: string;
  title: string;
  detail: string;
  side: 'left' | 'right';
}

export interface MilestoneCallout {
  id: string;
  period: string;
  organization: string;
  role: string;
  detail: string;
  side: 'left' | 'right';
  progressCenter: number;
}

export interface SceneConfig {
  id: string;
  chapter: string;
  label: string;
  role: SceneRole;
  start: number;
  end: number;
  morphStart?: number;
  morphEnd?: number;
  headline: HeadlineParts;
  copy: string[];
  eyebrow?: string;
}
