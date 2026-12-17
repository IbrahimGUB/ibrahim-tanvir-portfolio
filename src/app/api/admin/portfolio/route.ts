import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { DEFAULT_PORTFOLIO_BUNDLE } from '@/data/portfolioData';
import { requireAdmin } from '@/lib/adminAuth';
import { readLocalMessages, writeLocalPortfolioBundle } from '@/lib/localCmsStore';
import {
  getPortfolioData,
  mapProfileToRow,
  mapRowToMessage,
} from '@/lib/portfolioService';

export async function GET() {
  const auth = await requireAdmin();
  if ('errorResponse' in auth) return auth.errorResponse;

  if (auth.mode === 'local') {
    const [bundle, messages] = await Promise.all([getPortfolioData(), readLocalMessages()]);
    return NextResponse.json({ bundle, messages });
  }

  const [bundle, messagesRes] = await Promise.all([
    getPortfolioData(),
    auth.supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false }),
  ]);

  return NextResponse.json({
    bundle,
    messages: (messagesRes.data ?? []).map((r) =>
      mapRowToMessage(r as Record<string, unknown>)
    ),
  });
}

export async function POST() {
  const auth = await requireAdmin();
  if ('errorResponse' in auth) return auth.errorResponse;

  const d = DEFAULT_PORTFOLIO_BUNDLE;

  if (auth.mode === 'local') {
    await writeLocalPortfolioBundle(d);
    revalidatePath('/');
    return NextResponse.json({ ok: true });
  }

  const { supabase } = auth;
  const results = await Promise.all([
    supabase.from('profile_settings').upsert(mapProfileToRow(d.profile)),
    supabase.from('research_interests').upsert(
      d.researchInterests.map((item, idx) => ({
        id: item.id,
        label: item.label,
        short_label: item.shortLabel,
        description: item.description,
        keywords: item.keywords,
        sort_order: item.sortOrder ?? idx + 1,
      }))
    ),
    supabase.from('publications').upsert(
      d.publications.map((p, idx) => ({
        id: p.id,
        year: p.year,
        venue_short: p.venueShort,
        venue_full: p.venueFull,
        venue_category: p.venueCategory,
        title: p.title,
        authors: p.authors,
        highlighted_authors: p.highlightedAuthors,
        citation_details: p.citationDetails,
        doi: p.doi ?? '',
        doi_url: p.doiUrl ?? '',
        pdf_url: p.pdfUrl ?? '',
        code_url: p.codeUrl ?? '',
        media_url: p.mediaUrl ?? '',
        award: p.award ?? '',
        status_note: p.statusNote ?? '',
        abstract: p.abstract,
        interest_ids: p.interestIds,
        bibtex: p.bibtex,
        sort_order: p.sortOrder ?? idx + 1,
      }))
    ),
    supabase.from('timeline_items').upsert(
      d.timelineItems.map((t, idx) => ({
        id: t.id,
        category: t.category,
        period: t.period,
        title: t.title,
        institution: t.institution,
        location: t.location,
        metric: t.metric ?? '',
        supervisor: t.supervisor ?? '',
        thesis_placeholder: t.thesisPlaceholder ?? '',
        coursework_placeholder: t.courseworkPlaceholder ?? '',
        highlights: t.highlights,
        sort_order: t.sortOrder ?? idx + 1,
      }))
    ),
    supabase.from('honors_awards').upsert(
      d.honorsAwards.map((h, idx) => ({
        id: h.id,
        year: h.year,
        title: h.title,
        organization: h.organization,
        tag: h.tag,
        featured: Boolean(h.featured),
        reference_url: h.referenceUrl ?? '',
        sort_order: h.sortOrder ?? idx + 1,
      }))
    ),
    supabase.from('leadership_service').upsert(
      d.leadershipService.map((s, idx) => ({
        id: s.id,
        role: s.role,
        organization: s.organization,
        period: s.period,
        description: s.description,
        is_placeholder: Boolean(s.isPlaceholder),
        sort_order: s.sortOrder ?? idx + 1,
      }))
    ),
    supabase.from('technical_artifacts').upsert(
      d.technicalArtifacts.map((a, idx) => ({
        id: a.id,
        title: a.title,
        category: a.category,
        span: a.span ?? 'standard',
        summary: a.summary,
        methodology: a.methodology,
        stack: a.stack,
        repo_url: a.repoUrl ?? '',
        repo_status: a.repoStatus ?? '',
        secondary_url: a.secondaryUrl ?? '',
        secondary_label: a.secondaryLabel ?? '',
        related_paper_id: a.relatedPaperId ?? '',
        sort_order: a.sortOrder ?? idx + 1,
      }))
    ),
  ]);

  const firstError = results.find((r) => r.error)?.error;
  if (firstError) {
    return NextResponse.json({ error: firstError.message }, { status: 500 });
  }

  revalidatePath('/');
  return NextResponse.json({ ok: true });
}
