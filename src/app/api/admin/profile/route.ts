import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/adminAuth';
import { readLocalPortfolioBundle, writeLocalPortfolioBundle } from '@/lib/localCmsStore';
import { mapProfileToRow } from '@/lib/portfolioService';
import type { ProfileData } from '@/types/portfolio';

export async function PUT(request: Request) {
  const auth = await requireAdmin();
  if ('errorResponse' in auth) return auth.errorResponse;

  try {
    const profile = (await request.json()) as ProfileData;

    if (auth.mode === 'local') {
      const current = await readLocalPortfolioBundle();
      await writeLocalPortfolioBundle({
        ...current,
        profile,
      });
      revalidatePath('/');
      return NextResponse.json({ ok: true });
    }

    const { error } = await auth.supabase
      .from('profile_settings')
      .upsert(mapProfileToRow(profile));

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    revalidatePath('/');
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Invalid profile payload.' }, { status: 400 });
  }
}
