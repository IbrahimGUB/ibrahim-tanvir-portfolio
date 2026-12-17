import { NextResponse } from 'next/server';
import { isAdminEmail, isSupabaseConfigured } from '@/lib/supabase/config';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export function isLocalCmsAllowed(): boolean {
  return !isSupabaseConfigured() && !process.env.VERCEL;
}

export async function requireAdmin() {
  if (!isSupabaseConfigured()) {
    if (isLocalCmsAllowed()) {
      return { mode: 'local' as const };
    }
    return {
      errorResponse: NextResponse.json(
        { error: 'Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.' },
        { status: 503 }
      ),
    };
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return {
      errorResponse: NextResponse.json({ error: 'Authentication required.' }, { status: 401 }),
    };
  }

  if (!isAdminEmail(user.email)) {
    return {
      errorResponse: NextResponse.json(
        { error: 'Forbidden: account is not authorized as admin.' },
        { status: 403 }
      ),
    };
  }

  return { mode: 'supabase' as const, supabase, user };
}
