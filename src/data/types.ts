export type TimelineKind = 'experience' | 'education';

export type ProjectCategory = 'ML & AI' | 'Backend & Full-Stack' | 'Systems & Graphics';

export interface ContactInfo {
  name: string;
  tagline: string;
  location: string;
  email: string;
  phonePrintOnly: string;
  githubUrl: string;
  siteUrl: string;
  linkedinUrl: string;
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
  secondaryLinks?: SecondaryRepoLink[];
  featured?: boolean;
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
  start: number;
  end: number;
  headline: HeadlineParts;
  copy: string[];
  eyebrow?: string;
}
