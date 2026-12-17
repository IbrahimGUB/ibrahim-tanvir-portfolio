export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return Boolean(
    url &&
      anonKey &&
      !url.includes('your-project-id') &&
      !anonKey.includes('your-supabase-anon-key')
  );
}

export function isAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  const configured = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!configured) return true; // If ADMIN_EMAIL is unset, any authenticated Supabase user in single-admin mode is allowed
  return email.trim().toLowerCase() === configured;
}
