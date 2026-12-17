import Link from 'next/link';
import { ArrowLeft, Database, KeyRound, Mail } from 'lucide-react';
import { AdminDashboard } from '@/components/admin/AdminDashboard';
import { AdminLoginForm } from '@/components/admin/AdminLoginForm';
import { isLocalCmsAllowed } from '@/lib/adminAuth';
import { readLocalMessages } from '@/lib/localCmsStore';
import { getPortfolioData, mapRowToMessage } from '@/lib/portfolioService';
import { isAdminEmail, isSupabaseConfigured } from '@/lib/supabase/config';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  if (!isSupabaseConfigured()) {
    if (isLocalCmsAllowed()) {
      const [bundle, messages] = await Promise.all([getPortfolioData(), readLocalMessages()]);
      return (
        <AdminDashboard
          initialBundle={bundle}
          initialMessages={messages}
          adminEmail={bundle.profile.primaryEmail}
          isLocalMode
        />
      );
    }

    return (
      <div className="min-h-screen bg-alabaster px-4 py-14 text-ink">
        <div className="mx-auto max-w-2xl rounded-lg border border-hairline bg-paper p-8 shadow-card">
          <div className="flex items-center justify-between border-b border-hairline pb-4">
            <span className="font-mono text-xs uppercase tracking-widest text-teal-academic">
              Admin CMS · Production Setup Required
            </span>
            <Link
              href="/"
              className="inline-flex items-center gap-1 font-mono text-xs text-slate-muted hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Portfolio</span>
            </Link>
          </div>

          <h1 className="mt-5 font-serif text-3xl font-medium text-ink">
            Connect Supabase & Resend on Vercel
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-muted">
            To enable authenticated CMS editing and contact form storage in production:
          </p>

          <ol className="mt-6 space-y-4 text-sm">
            <li className="flex items-start gap-3 rounded-md border border-hairline bg-alabaster p-4">
              <Database className="mt-0.5 h-4 w-4 shrink-0 text-teal-academic" />
              <div>
                <p className="font-medium text-ink">1. Run supabase/schema.sql & create Admin User</p>
                <p className="mt-1 text-xs text-slate-muted">
                  Run <code className="font-mono">supabase/schema.sql</code> in Supabase SQL Editor, disable public signups, and add your admin email under Authentication.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3 rounded-md border border-hairline bg-alabaster p-4">
              <KeyRound className="mt-0.5 h-4 w-4 shrink-0 text-teal-academic" />
              <div>
                <p className="font-medium text-ink">2. Set Vercel Environment Variables</p>
                <p className="mt-1 text-xs text-slate-muted">
                  Add <code className="font-mono">NEXT_PUBLIC_SUPABASE_URL</code>, <code className="font-mono">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, and <code className="font-mono">ADMIN_EMAIL</code>.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3 rounded-md border border-hairline bg-alabaster p-4">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal-academic" />
              <div>
                <p className="font-medium text-ink">3. Add RESEND_API_KEY (Optional Email Forwarding)</p>
                <p className="mt-1 text-xs text-slate-muted">
                  Add <code className="font-mono">RESEND_API_KEY</code> and <code className="font-mono">CONTACT_TO_EMAIL</code> to receive email copies of contact inquiries.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    );
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return <AdminLoginForm />;
  }

  if (!isAdminEmail(user.email)) {
    return <AdminLoginForm unauthorizedEmail={user.email} />;
  }

  const [bundle, messagesRes] = await Promise.all([
    getPortfolioData(),
    supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false }),
  ]);

  const messages = (messagesRes.data ?? []).map((r) =>
    mapRowToMessage(r as Record<string, unknown>)
  );

  return (
    <AdminDashboard
      initialBundle={bundle}
      initialMessages={messages}
      adminEmail={user.email ?? ''}
      isLocalMode={false}
    />
  );
}
