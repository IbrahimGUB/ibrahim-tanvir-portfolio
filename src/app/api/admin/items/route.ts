import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/adminAuth';
import {
  readLocalMessages,
  readLocalPortfolioBundle,
  writeLocalMessages,
  writeLocalPortfolioBundle,
} from '@/lib/localCmsStore';
import type { PortfolioBundle } from '@/types/portfolio';

type SectionTable =
  | 'research_interests'
  | 'publications'
  | 'timeline_items'
  | 'honors_awards'
  | 'leadership_service'
  | 'technical_artifacts'
  | 'contact_messages';

const ALLOWED_TABLES = new Set<SectionTable>([
  'research_interests',
  'publications',
  'timeline_items',
  'honors_awards',
  'leadership_service',
  'technical_artifacts',
  'contact_messages',
]);

const BUNDLE_KEY_BY_TABLE: Record<
  Exclude<SectionTable, 'contact_messages'>,
  keyof Pick<
    PortfolioBundle,
    | 'researchInterests'
    | 'publications'
    | 'timelineItems'
    | 'honorsAwards'
    | 'leadershipService'
    | 'technicalArtifacts'
  >
> = {
  research_interests: 'researchInterests',
  publications: 'publications',
  timeline_items: 'timelineItems',
  honors_awards: 'honorsAwards',
  leadership_service: 'leadershipService',
  technical_artifacts: 'technicalArtifacts',
};

function slugifyId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function toDatabaseRecord(
  table: SectionTable,
  payload: Record<string, unknown>
): Record<string, unknown> {
  switch (table) {
    case 'research_interests':
      return {
        id: (payload.id as string) || slugifyId('interest'),
        label: String(payload.label ?? ''),
        short_label: String(payload.shortLabel ?? payload.label ?? ''),
        description: String(payload.description ?? ''),
        keywords: Array.isArray(payload.keywords) ? payload.keywords : [],
        sort_order: Number(payload.sortOrder ?? 0),
      };
    case 'publications':
      return {
        id: (payload.id as string) || slugifyId('pub'),
        year: Number(payload.year ?? new Date().getFullYear()),
        venue_short: String(payload.venueShort ?? ''),
        venue_full: String(payload.venueFull ?? ''),
        venue_category: String(payload.venueCategory ?? 'Conference'),
        title: String(payload.title ?? ''),
        authors: Array.isArray(payload.authors) ? payload.authors : [],
        highlighted_authors: Array.isArray(payload.highlightedAuthors)
          ? payload.highlightedAuthors
          : [],
        citation_details: String(payload.citationDetails ?? ''),
        doi: String(payload.doi ?? ''),
        doi_url: String(payload.doiUrl ?? ''),
        pdf_url: String(payload.pdfUrl ?? ''),
        code_url: String(payload.codeUrl ?? ''),
        media_url: String(payload.mediaUrl ?? ''),
        award: String(payload.award ?? ''),
        status_note: String(payload.statusNote ?? ''),
        abstract: String(payload.abstract ?? ''),
        interest_ids: Array.isArray(payload.interestIds) ? payload.interestIds : [],
        bibtex: String(payload.bibtex ?? ''),
        sort_order: Number(payload.sortOrder ?? 0),
      };
    case 'timeline_items':
      return {
        id: (payload.id as string) || slugifyId('timeline'),
        category: String(payload.category ?? 'Research'),
        period: String(payload.period ?? ''),
        title: String(payload.title ?? ''),
        institution: String(payload.institution ?? ''),
        location: String(payload.location ?? ''),
        metric: String(payload.metric ?? ''),
        supervisor: String(payload.supervisor ?? ''),
        thesis_placeholder: String(payload.thesisPlaceholder ?? ''),
        coursework_placeholder: String(payload.courseworkPlaceholder ?? ''),
        highlights: Array.isArray(payload.highlights) ? payload.highlights : [],
        sort_order: Number(payload.sortOrder ?? 0),
      };
    case 'honors_awards':
      return {
        id: (payload.id as string) || slugifyId('honor'),
        year: String(payload.year ?? ''),
        title: String(payload.title ?? ''),
        organization: String(payload.organization ?? ''),
        tag: String(payload.tag ?? ''),
        featured: Boolean(payload.featured),
        reference_url: String(payload.referenceUrl ?? ''),
        sort_order: Number(payload.sortOrder ?? 0),
      };
    case 'leadership_service':
      return {
        id: (payload.id as string) || slugifyId('service'),
        role: String(payload.role ?? ''),
        organization: String(payload.organization ?? ''),
        period: String(payload.period ?? ''),
        description: String(payload.description ?? ''),
        is_placeholder: Boolean(payload.isPlaceholder),
        sort_order: Number(payload.sortOrder ?? 0),
      };
    case 'technical_artifacts':
      return {
        id: (payload.id as string) || slugifyId('artifact'),
        title: String(payload.title ?? ''),
        category: String(payload.category ?? 'Research Artifact'),
        span: String(payload.span ?? 'standard'),
        summary: String(payload.summary ?? ''),
        methodology: String(payload.methodology ?? ''),
        stack: Array.isArray(payload.stack) ? payload.stack : [],
        repo_url: String(payload.repoUrl ?? ''),
        repo_status: String(payload.repoStatus ?? ''),
        secondary_url: String(payload.secondaryUrl ?? ''),
        secondary_label: String(payload.secondaryLabel ?? ''),
        related_paper_id: String(payload.relatedPaperId ?? ''),
        sort_order: Number(payload.sortOrder ?? 0),
      };
    case 'contact_messages':
      return {
        is_read: Boolean(payload.isRead),
      };
  }
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if ('errorResponse' in auth) return auth.errorResponse;

  try {
    const { table, item } = (await request.json()) as {
      table: SectionTable;
      item: Record<string, unknown>;
    };
    if (!ALLOWED_TABLES.has(table) || table === 'contact_messages') {
      return NextResponse.json({ error: 'Invalid section table.' }, { status: 400 });
    }

    if (auth.mode === 'local') {
      const bundle = await readLocalPortfolioBundle();
      const key = BUNDLE_KEY_BY_TABLE[table];
      const list = [...(bundle[key] as Array<{ id: string }>)];
      const newItem = {
        ...item,
        id: (item.id as string) || slugifyId(table.slice(0, 4)),
      };
      list.push(newItem as { id: string });
      await writeLocalPortfolioBundle({ ...bundle, [key]: list });
      revalidatePath('/');
      return NextResponse.json({ ok: true, data: newItem }, { status: 201 });
    }

    const record = toDatabaseRecord(table, item);
    const { data, error } = await auth.supabase.from(table).upsert(record).select().single();
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    revalidatePath('/');
    return NextResponse.json({ ok: true, data }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }
}

export async function PUT(request: Request) {
  const auth = await requireAdmin();
  if ('errorResponse' in auth) return auth.errorResponse;

  try {
    const { table, id, item } = (await request.json()) as {
      table: SectionTable;
      id: string;
      item: Record<string, unknown>;
    };
    if (!ALLOWED_TABLES.has(table) || !id) {
      return NextResponse.json({ error: 'Invalid update parameters.' }, { status: 400 });
    }

    if (auth.mode === 'local') {
      if (table === 'contact_messages') {
        const msgs = await readLocalMessages();
        const updated = msgs.map((m) =>
          m.id === id ? { ...m, isRead: Boolean(item.isRead) } : m
        );
        await writeLocalMessages(updated);
        return NextResponse.json({ ok: true });
      }
      const bundle = await readLocalPortfolioBundle();
      const key = BUNDLE_KEY_BY_TABLE[table];
      const list = (bundle[key] as Array<{ id: string }>).map((entry) =>
        entry.id === id ? { ...entry, ...item, id } : entry
      );
      await writeLocalPortfolioBundle({ ...bundle, [key]: list });
      revalidatePath('/');
      return NextResponse.json({ ok: true });
    }

    const record = toDatabaseRecord(table, { ...item, id });
    const { data, error } = await auth.supabase
      .from(table)
      .update(record)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    revalidatePath('/');
    return NextResponse.json({ ok: true, data });
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  const auth = await requireAdmin();
  if ('errorResponse' in auth) return auth.errorResponse;

  try {
    const { searchParams } = new URL(request.url);
    const table = searchParams.get('table') as SectionTable;
    const id = searchParams.get('id');

    if (!ALLOWED_TABLES.has(table) || !id) {
      return NextResponse.json({ error: 'Invalid delete parameters.' }, { status: 400 });
    }

    if (auth.mode === 'local') {
      if (table === 'contact_messages') {
        const msgs = await readLocalMessages();
        await writeLocalMessages(msgs.filter((m) => m.id !== id));
        return NextResponse.json({ ok: true });
      }
      const bundle = await readLocalPortfolioBundle();
      const key = BUNDLE_KEY_BY_TABLE[table];
      const list = (bundle[key] as Array<{ id: string }>).filter((entry) => entry.id !== id);
      await writeLocalPortfolioBundle({ ...bundle, [key]: list });
      revalidatePath('/');
      return NextResponse.json({ ok: true });
    }

    const { error } = await auth.supabase.from(table).delete().eq('id', id);
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    revalidatePath('/');
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Unable to delete item.' }, { status: 400 });
  }
}
