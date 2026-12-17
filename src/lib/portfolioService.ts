import { DEFAULT_PORTFOLIO_BUNDLE } from '@/data/portfolioData';
import { readLocalPortfolioBundle } from '@/lib/localCmsStore';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import type {
  ContactMessage,
  HonorAward,
  PortfolioBundle,
  ProfileData,
  Publication,
  ResearchInterest,
  ServiceItem,
  TechnicalArtifact,
  TimelineItem,
} from '@/types/portfolio';

type Row = Record<string, unknown>;

export function mapRowToProfile(row: Row): ProfileData {
  return {
    id: String(row.id ?? 'default'),
    name: String(row.name ?? DEFAULT_PORTFOLIO_BUNDLE.profile.name),
    initials: String(row.initials ?? 'IT'),
    headline: String(row.headline ?? DEFAULT_PORTFOLIO_BUNDLE.profile.headline),
    affiliation: String(row.affiliation ?? DEFAULT_PORTFOLIO_BUNDLE.profile.affiliation),
    location: String(row.location ?? DEFAULT_PORTFOLIO_BUNDLE.profile.location),
    hometown: String(row.hometown ?? DEFAULT_PORTFOLIO_BUNDLE.profile.hometown),
    bio: String(row.bio ?? DEFAULT_PORTFOLIO_BUNDLE.profile.bio),
    careerObjective: String(row.career_objective ?? DEFAULT_PORTFOLIO_BUNDLE.profile.careerObjective),
    primaryEmail: String(row.primary_email ?? DEFAULT_PORTFOLIO_BUNDLE.profile.primaryEmail),
    institutionalEmailPlaceholder: String(
      row.institutional_email_placeholder ??
        DEFAULT_PORTFOLIO_BUNDLE.profile.institutionalEmailPlaceholder
    ),
    phone: String(row.phone ?? DEFAULT_PORTFOLIO_BUNDLE.profile.phone),
    avatarUrl: String(row.avatar_url ?? ''),
    cvPdfUrl: String(row.cv_pdf_url ?? ''),
    links: (row.links as ProfileData['links']) ?? DEFAULT_PORTFOLIO_BUNDLE.profile.links,
    teachingCourses: Array.isArray(row.teaching_courses)
      ? (row.teaching_courses as ProfileData['teachingCourses'])
      : DEFAULT_PORTFOLIO_BUNDLE.profile.teachingCourses,
    languages: Array.isArray(row.languages)
      ? (row.languages as ProfileData['languages'])
      : DEFAULT_PORTFOLIO_BUNDLE.profile.languages,
    skills: Array.isArray(row.skills)
      ? (row.skills as ProfileData['skills'])
      : DEFAULT_PORTFOLIO_BUNDLE.profile.skills,
    earlyEducation: Array.isArray(row.early_education)
      ? (row.early_education as ProfileData['earlyEducation'])
      : DEFAULT_PORTFOLIO_BUNDLE.profile.earlyEducation,
    references: Array.isArray(row.academic_references)
      ? (row.academic_references as ProfileData['references'])
      : DEFAULT_PORTFOLIO_BUNDLE.profile.references,
  };
}

export function mapProfileToRow(profile: ProfileData) {
  return {
    id: 'default',
    name: profile.name,
    initials: profile.initials,
    headline: profile.headline,
    affiliation: profile.affiliation,
    location: profile.location,
    hometown: profile.hometown,
    bio: profile.bio,
    career_objective: profile.careerObjective,
    primary_email: profile.primaryEmail,
    institutional_email_placeholder: profile.institutionalEmailPlaceholder,
    phone: profile.phone,
    avatar_url: profile.avatarUrl ?? '',
    cv_pdf_url: profile.cvPdfUrl ?? '',
    links: profile.links,
    teaching_courses: profile.teachingCourses,
    languages: profile.languages,
    skills: profile.skills,
    early_education: profile.earlyEducation,
    academic_references: profile.references,
    updated_at: new Date().toISOString(),
  };
}

export function mapRowToInterest(row: Row): ResearchInterest {
  return {
    id: String(row.id),
    label: String(row.label),
    shortLabel: String(row.short_label ?? row.label),
    description: String(row.description ?? ''),
    keywords: Array.isArray(row.keywords) ? (row.keywords as string[]) : [],
    sortOrder: Number(row.sort_order ?? 0),
  };
}

export function mapRowToPublication(row: Row): Publication {
  return {
    id: String(row.id),
    year: Number(row.year),
    venueShort: String(row.venue_short),
    venueFull: String(row.venue_full),
    venueCategory: row.venue_category as Publication['venueCategory'],
    title: String(row.title),
    authors: Array.isArray(row.authors) ? (row.authors as string[]) : [],
    highlightedAuthors: Array.isArray(row.highlighted_authors)
      ? (row.highlighted_authors as string[])
      : [],
    citationDetails: String(row.citation_details ?? ''),
    doi: row.doi ? String(row.doi) : undefined,
    doiUrl: row.doi_url ? String(row.doi_url) : undefined,
    pdfUrl: row.pdf_url ? String(row.pdf_url) : undefined,
    codeUrl: row.code_url ? String(row.code_url) : undefined,
    mediaUrl: row.media_url ? String(row.media_url) : undefined,
    award: row.award ? String(row.award) : undefined,
    statusNote: row.status_note ? String(row.status_note) : undefined,
    abstract: String(row.abstract ?? ''),
    interestIds: Array.isArray(row.interest_ids) ? (row.interest_ids as string[]) : [],
    bibtex: String(row.bibtex ?? ''),
    sortOrder: Number(row.sort_order ?? 0),
  };
}

export function mapRowToTimeline(row: Row): TimelineItem {
  return {
    id: String(row.id),
    category: row.category as TimelineItem['category'],
    period: String(row.period),
    title: String(row.title),
    institution: String(row.institution),
    location: String(row.location),
    metric: row.metric ? String(row.metric) : undefined,
    supervisor: row.supervisor ? String(row.supervisor) : undefined,
    thesisPlaceholder: row.thesis_placeholder ? String(row.thesis_placeholder) : undefined,
    courseworkPlaceholder: row.coursework_placeholder
      ? String(row.coursework_placeholder)
      : undefined,
    highlights: Array.isArray(row.highlights) ? (row.highlights as string[]) : [],
    sortOrder: Number(row.sort_order ?? 0),
  };
}

export function mapRowToHonor(row: Row): HonorAward {
  return {
    id: String(row.id),
    year: String(row.year),
    title: String(row.title),
    organization: String(row.organization),
    tag: String(row.tag),
    featured: Boolean(row.featured),
    referenceUrl: row.reference_url ? String(row.reference_url) : undefined,
    sortOrder: Number(row.sort_order ?? 0),
  };
}

export function mapRowToService(row: Row): ServiceItem {
  return {
    id: String(row.id),
    role: String(row.role),
    organization: String(row.organization),
    period: String(row.period),
    description: String(row.description),
    isPlaceholder: Boolean(row.is_placeholder),
    sortOrder: Number(row.sort_order ?? 0),
  };
}

export function mapRowToArtifact(row: Row): TechnicalArtifact {
  return {
    id: String(row.id),
    title: String(row.title),
    category: row.category as TechnicalArtifact['category'],
    span: (row.span as TechnicalArtifact['span']) ?? 'standard',
    summary: String(row.summary),
    methodology: String(row.methodology ?? ''),
    stack: Array.isArray(row.stack) ? (row.stack as string[]) : [],
    repoUrl: row.repo_url ? String(row.repo_url) : undefined,
    repoStatus: row.repo_status ? String(row.repo_status) : undefined,
    secondaryUrl: row.secondary_url ? String(row.secondary_url) : undefined,
    secondaryLabel: row.secondary_label ? String(row.secondary_label) : undefined,
    relatedPaperId: row.related_paper_id ? String(row.related_paper_id) : undefined,
    sortOrder: Number(row.sort_order ?? 0),
  };
}

export function mapRowToMessage(row: Row): ContactMessage {
  return {
    id: String(row.id),
    name: String(row.name),
    email: String(row.email),
    affiliation: String(row.affiliation ?? ''),
    subject: String(row.subject),
    message: String(row.message),
    isRead: Boolean(row.is_read),
    createdAt: String(row.created_at),
  };
}

export async function getPortfolioData(): Promise<PortfolioBundle> {
  if (!isSupabaseConfigured()) {
    return readLocalPortfolioBundle();
  }

  try {
    const supabase = await createSupabaseServerClient();
    const [
      profileRes,
      interestsRes,
      pubsRes,
      timelineRes,
      honorsRes,
      serviceRes,
      artifactsRes,
    ] = await Promise.all([
      supabase.from('profile_settings').select('*').eq('id', 'default').maybeSingle(),
      supabase.from('research_interests').select('*').order('sort_order', { ascending: true }),
      supabase.from('publications').select('*').order('sort_order', { ascending: true }),
      supabase.from('timeline_items').select('*').order('sort_order', { ascending: true }),
      supabase.from('honors_awards').select('*').order('sort_order', { ascending: true }),
      supabase.from('leadership_service').select('*').order('sort_order', { ascending: true }),
      supabase.from('technical_artifacts').select('*').order('sort_order', { ascending: true }),
    ]);

    const hasSeededProfile = Boolean(profileRes.data);
    if (!hasSeededProfile) {
      return DEFAULT_PORTFOLIO_BUNDLE;
    }

    return {
      source: 'supabase',
      profile: mapRowToProfile(profileRes.data as Row),
      researchInterests: (interestsRes.data ?? []).map((r) => mapRowToInterest(r as Row)),
      publications: (pubsRes.data ?? []).map((r) => mapRowToPublication(r as Row)),
      timelineItems: (timelineRes.data ?? []).map((r) => mapRowToTimeline(r as Row)),
      honorsAwards: (honorsRes.data ?? []).map((r) => mapRowToHonor(r as Row)),
      leadershipService: (serviceRes.data ?? []).map((r) => mapRowToService(r as Row)),
      technicalArtifacts: (artifactsRes.data ?? []).map((r) => mapRowToArtifact(r as Row)),
    };
  } catch {
    return DEFAULT_PORTFOLIO_BUNDLE;
  }
}
