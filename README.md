# Ibrahim Tanvir — Dynamic Academic Portfolio & CV (Next.js + Supabase + Resend)

Swiss-grid editorial academic portfolio and dynamic Curriculum Vitae for **Ibrahim Tanvir** (MS by Research Candidate, CSEDU). Designed for zero-cost deployment on **Vercel Free (Hobby) Hosting**.

## Stack (100% Vercel Free-Tier Compatible)
- **Framework:** Next.js 14 (App Router, Server Components, Route Handlers)
- **Styling:** Tailwind CSS + Framer Motion + `next/font/google` (*Newsreader*, *Inter*, *JetBrains Mono*)
- **Database, Auth & File Storage:** Supabase Free Tier (PostgreSQL + RLS + Supabase Auth + Storage bucket for CV PDF & portrait)
- **Contact Form Email:** Resend Free Tier (`RESEND_API_KEY`) + Postgres `contact_messages` Admin Inbox

## Quick Setup (Vercel + Supabase + Resend)

1. **Create a Supabase Project (Free):**
   - Open the **SQL Editor** in Supabase and run [`supabase/schema.sql`](./supabase/schema.sql).
   - Go to **Authentication → Providers → Email** and disable **Allow new users to sign up** (recommended for single-admin security), then create your single admin account under **Authentication → Users** (e.g., `ibrahimtanvir680@gmail.com`).

2. **Create a Resend API Key (Free):**
   - Sign up at [resend.com](https://resend.com) and generate an API key (`RESEND_API_KEY`).

3. **Configure Environment Variables:**
   Copy `.env.example` to `.env.local` (or add these in Vercel → Project Settings → Environment Variables):
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   ADMIN_EMAIL=ibrahimtanvir680@gmail.com
   RESEND_API_KEY=re_your_resend_api_key
   CONTACT_TO_EMAIL=ibrahimtanvir680@gmail.com
   CONTACT_FROM_EMAIL=Portfolio Inquiry <onboarding@resend.dev>
   ```

4. **Seed Your CV Data:**
   - Visit `/admin`, sign in with your Supabase admin credentials, and click **Seed Default CV Data** to populate Postgres with all publications, timeline entries, honors, research tags, and artifacts.

## Local Development
```bash
npm install
npm run dev
```
Open `http://localhost:3000` for the portfolio and `http://localhost:3000/admin` for the CMS dashboard.
