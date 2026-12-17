export interface ProfileLinks {
  googleScholar: string;
  researchGate: string;
  linkedin: string;
  github: string;
}

export interface TeachingCourse {
  code: string;
  title: string;
  level: string;
  focus: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface LanguageItem {
  name: string;
  level: string;
}

export interface EarlyEducationItem {
  degree: string;
  institution: string;
  year: string;
  gpa: string;
}

export interface AcademicReference {
  name: string;
  title: string;
  institution: string;
  email: string;
  phone: string;
}

export interface ProfileData {
  id?: string;
  name: string;
  initials: string;
  headline: string;
  affiliation: string;
  location: string;
  hometown: string;
  bio: string;
  careerObjective: string;
  primaryEmail: string;
  institutionalEmailPlaceholder: string;
  phone: string;
  avatarUrl?: string;
  cvPdfUrl?: string;
  links: ProfileLinks;
  teachingCourses: TeachingCourse[];
  languages: LanguageItem[];
  skills: SkillGroup[];
  earlyEducation: EarlyEducationItem[];
  references: AcademicReference[];
}

export interface ResearchInterest {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  keywords: string[];
  sortOrder?: number;
}

export interface Publication {
  id: string;
  year: number;
  venueShort: string;
  venueFull: string;
  venueCategory: 'Journal' | 'Conference' | 'Preprint';
  title: string;
  authors: string[];
  highlightedAuthors: string[];
  citationDetails: string;
  doi?: string;
  doiUrl?: string;
  pdfUrl?: string;
  codeUrl?: string;
  mediaUrl?: string;
  award?: string;
  statusNote?: string;
  abstract: string;
  interestIds: string[];
  bibtex: string;
  sortOrder?: number;
}

export interface TimelineItem {
  id: string;
  category: 'Education' | 'Research' | 'Industry' | 'Leadership';
  period: string;
  title: string;
  institution: string;
  location: string;
  metric?: string;
  supervisor?: string;
  thesisPlaceholder?: string;
  courseworkPlaceholder?: string;
  highlights: string[];
  sortOrder?: number;
}

export interface HonorAward {
  id: string;
  year: string;
  title: string;
  organization: string;
  tag: string;
  featured?: boolean;
  referenceUrl?: string;
  sortOrder?: number;
}

export interface ServiceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
  isPlaceholder?: boolean;
  sortOrder?: number;
}

export interface TechnicalArtifact {
  id: string;
  title: string;
  category: 'Research Artifact' | 'Applied ML' | 'Systems & Web';
  span?: 'wide' | 'standard';
  summary: string;
  methodology: string;
  stack: string[];
  repoUrl?: string;
  repoStatus?: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
  relatedPaperId?: string;
  sortOrder?: number;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  affiliation: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface PortfolioBundle {
  source: 'supabase' | 'local' | 'fallback';
  profile: ProfileData;
  researchInterests: ResearchInterest[];
  publications: Publication[];
  timelineItems: TimelineItem[];
  honorsAwards: HonorAward[];
  leadershipService: ServiceItem[];
  technicalArtifacts: TechnicalArtifact[];
}
