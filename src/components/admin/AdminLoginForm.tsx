'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Lock, LogIn } from 'lucide-react';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';

interface AdminLoginFormProps {
  unauthorizedEmail?: string | null;
}

export const AdminLoginForm: React.FC<AdminLoginFormProps> = ({ unauthorizedEmail }) => {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(
    unauthorizedEmail
      ? `Signed in as ${unauthorizedEmail}, which does not match ADMIN_EMAIL.`
      : null
  );

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const supabase = createSupabaseBrowserClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        setError(authError.message);
        return;
      }

      router.refresh();
    } catch {
      setError('Unable to authenticate with Supabase.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    const supabase = createSupabaseBrowserClient();
    await supabase.auth.signOut();
    router.refresh();
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-alabaster px-4 py-12">
      <div className="w-full max-w-md rounded-lg border border-hairline bg-paper p-8 shadow-card">
        <div className="flex items-center justify-between border-b border-hairline pb-4">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-teal-academic">
            <Lock className="h-3.5 w-3.5" />
            <span>Admin CMS · CSEDU Portfolio</span>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-1 font-mono text-xs text-slate-muted hover:text-ink"
          >
            <ArrowLeft className="h-3 w-3" />
            <span>Back</span>
          </Link>
        </div>

        <h1 className="mt-5 font-serif text-2xl font-medium text-ink">
          Sign in to Manage CV & Portfolio
        </h1>
        <p className="mt-1.5 text-sm text-slate-muted">
          Authenticate with your Supabase Admin account to update publications, timeline items, CV PDF, and view inquiries.
        </p>

        {error && (
          <div className="mt-4 rounded-md border border-terracotta-award/30 bg-terracotta-soft px-3.5 py-2.5 text-xs text-terracotta-award">
            {error}
            {unauthorizedEmail && (
              <button
                type="button"
                onClick={handleSignOut}
                className="mt-2 block font-mono underline"
              >
                Sign out and switch account
              </button>
            )}
          </div>
        )}

        <form onSubmit={handleLogin} className="mt-5 space-y-4">
          <div>
            <label htmlFor="admin-email" className="block font-mono text-xs text-ink">
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ibrahimtanvir680@gmail.com"
              className="mt-1.5 w-full rounded-md border border-hairline bg-alabaster px-3 py-2 text-sm text-ink focus:border-teal-academic focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block font-mono text-xs text-ink">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="mt-1.5 w-full rounded-md border border-hairline bg-alabaster px-3 py-2 text-sm text-ink focus:border-teal-academic focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-teal-academic px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-academic/90 disabled:opacity-60"
          >
            <LogIn className="h-4 w-4" />
            <span>{loading ? 'Signing in...' : 'Sign In'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
