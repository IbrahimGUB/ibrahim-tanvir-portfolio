'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle2, Lock, LogIn, Mail } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';

interface AdminLoginFormProps {
  unauthorizedEmail?: string | null;
}

export const AdminLoginForm: React.FC<AdminLoginFormProps> = ({ unauthorizedEmail }) => {
  const router = useRouter();
  const [mode, setMode] = useState<'password' | 'magic'>('password');
  const [email, setEmail] = useState('ibrahimtanvir680@gmail.com');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [magicSent, setMagicSent] = useState(false);
  const [error, setError] = useState<string | null>(
    unauthorizedEmail
      ? `Signed in as ${unauthorizedEmail}, which does not match ADMIN_EMAIL.`
      : null
  );

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMagicSent(false);

    try {
      const supabase = createSupabaseBrowserClient();

      if (mode === 'magic') {
        const { error: otpError } = await supabase.auth.signInWithOtp({
          email,
          options: {
            shouldCreateUser: false,
            emailRedirectTo: `${window.location.origin}/auth/callback?next=/admin`,
          },
        });
        if (otpError) {
          setError(otpError.message);
          return;
        }
        setMagicSent(true);
        return;
      }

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
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/"
              className="inline-flex items-center gap-1 font-mono text-xs text-slate-muted hover:text-ink"
            >
              <ArrowLeft className="h-3 w-3" />
              <span>Back</span>
            </Link>
          </div>
        </div>

        <h1 className="mt-5 font-serif text-2xl font-medium text-ink">
          Sign in to Manage CV & Portfolio
        </h1>
        <p className="mt-1.5 text-sm text-slate-muted">
          Authenticate with your Supabase Admin account to update publications, timeline items, CV PDF, and view inquiries.
        </p>

        <div className="mt-5 flex rounded-md border border-hairline bg-alabaster p-1">
          <button
            type="button"
            onClick={() => {
              setMode('password');
              setError(null);
              setMagicSent(false);
            }}
            className={`flex-1 rounded py-1.5 font-mono text-xs transition-colors ${
              mode === 'password' ? 'bg-paper font-medium text-ink shadow-hairline' : 'text-slate-muted'
            }`}
          >
            Password
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('magic');
              setError(null);
              setMagicSent(false);
            }}
            className={`flex-1 rounded py-1.5 font-mono text-xs transition-colors ${
              mode === 'magic' ? 'bg-paper font-medium text-ink shadow-hairline' : 'text-slate-muted'
            }`}
          >
            Magic Link
          </button>
        </div>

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

        {magicSent && (
          <div className="mt-4 flex items-start gap-2 rounded-md border border-teal-academic/30 bg-teal-soft px-3.5 py-2.5 text-xs text-teal-academic">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              Check <strong>{email}</strong> for your sign-in link.
            </span>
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

          {mode === 'password' && (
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
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-teal-solid px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-solid/90 disabled:opacity-60"
          >
            {mode === 'magic' ? <Mail className="h-4 w-4" /> : <LogIn className="h-4 w-4" />}
            <span>
              {loading
                ? 'Please wait...'
                : mode === 'magic'
                  ? 'Send Magic Link'
                  : 'Sign In'}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
};
