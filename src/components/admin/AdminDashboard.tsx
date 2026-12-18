'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  ChevronDown,
  Cloud,
  Cpu,
  Database,
  FileText,
  FlaskConical,
  Inbox,
  LayoutDashboard,
  LogOut,
  Mail,
  Pencil,
  Plus,
  Save,
  Search,
  Trash2,
  Upload,
  User,
} from 'lucide-react';
import { EditorModal } from '@/components/admin/EditorModal';
import { ThemeToggle } from '@/components/ThemeToggle';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';
import type {
  ContactMessage,
  HonorAward,
  PortfolioBundle,
  ProfileData,
  Publication,
  ResearchInterest,
  ServiceItem,
  TeachingCourse,
  TechnicalArtifact,
  TimelineItem,
} from '@/types/portfolio';

type AdminTab =
  | 'overview'
  | 'profile'
  | 'publications'
  | 'timeline'
  | 'interests'
  | 'honors'
  | 'artifacts'
  | 'inbox';

interface AdminDashboardProps {
  initialBundle: PortfolioBundle;
  initialMessages: ContactMessage[];
  adminEmail: string;
  isLocalMode: boolean;
}

const INPUT_CLASS =
  'mt-1.5 w-full rounded-md border border-hairline bg-alabaster px-3 py-2 text-sm text-ink placeholder:text-slate-muted/60 focus:border-teal-academic focus:bg-paper focus:outline-none';
const LABEL_CLASS = 'block font-mono text-xs font-medium text-ink';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  initialBundle,
  initialMessages,
  adminEmail,
  isLocalMode,
}) => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [bundle, setBundle] = useState<PortfolioBundle>(initialBundle);
  const [messages, setMessages] = useState<ContactMessage[]>(initialMessages);
  const [profileForm, setProfileForm] = useState<ProfileData>(initialBundle.profile);
  const [toast, setToast] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  // Filters & Confirmation State
  const [pubSearch, setPubSearch] = useState('');
  const [inboxFilter, setInboxFilter] = useState<'all' | 'unread'>('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [showCloudGuide, setShowCloudGuide] = useState(false);

  // Modal Editor States
  const [editingPub, setEditingPub] = useState<Partial<Publication> | null>(null);
  const [editingTimeline, setEditingTimeline] = useState<Partial<TimelineItem> | null>(null);
  const [editingInterest, setEditingInterest] = useState<Partial<ResearchInterest> | null>(null);
  const [editingHonor, setEditingHonor] = useState<Partial<HonorAward> | null>(null);
  const [editingService, setEditingService] = useState<Partial<ServiceItem> | null>(null);
  const [editingArtifact, setEditingArtifact] = useState<Partial<TechnicalArtifact> | null>(null);

  const unreadCount = messages.filter((m) => !m.isRead).length;

  const navItems: Array<{
    id: AdminTab;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }> = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="h-4 w-4" /> },
    { id: 'profile', label: 'Profile & Teaching', icon: <User className="h-4 w-4" /> },
    {
      id: 'publications',
      label: 'Publications',
      icon: <BookOpen className="h-4 w-4" />,
      badge: bundle.publications.length,
    },
    {
      id: 'timeline',
      label: 'Education & Timeline',
      icon: <FileText className="h-4 w-4" />,
      badge: bundle.timelineItems.length,
    },
    {
      id: 'interests',
      label: 'Research Pillars',
      icon: <FlaskConical className="h-4 w-4" />,
      badge: bundle.researchInterests.length,
    },
    {
      id: 'honors',
      label: 'Honors & Service',
      icon: <Award className="h-4 w-4" />,
      badge: bundle.honorsAwards.length + bundle.leadershipService.length,
    },
    {
      id: 'artifacts',
      label: 'Artifacts & Projects',
      icon: <Cpu className="h-4 w-4" />,
      badge: bundle.technicalArtifacts.length,
    },
    {
      id: 'inbox',
      label: 'Contact Inbox',
      icon: <Inbox className="h-4 w-4" />,
      badge: unreadCount > 0 ? unreadCount : undefined,
    },
  ];

  const notify = (type: 'ok' | 'err', text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 3500);
  };

  const refreshFromServer = async () => {
    const res = await fetch('/api/admin/portfolio');
    if (res.ok) {
      const data = await res.json();
      setBundle(data.bundle);
      setProfileForm(data.bundle.profile);
      setMessages(data.messages ?? []);
    }
    router.refresh();
  };

  const handleSeedDatabase = async () => {
    setBusy(true);
    try {
      const res = await fetch('/api/admin/portfolio', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Reset/seed failed');
      await refreshFromServer();
      notify('ok', 'Default CV data synced cleanly.');
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Operation failed');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch('/api/admin/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profileForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save profile');
      await refreshFromServer();
      notify('ok', 'Profile, teaching courses, and CV settings saved.');
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Save failed');
    } finally {
      setBusy(false);
    }
  };

  const handleFileUpload = async (file: File, kind: 'cv' | 'avatar') => {
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('kind', kind);
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');

      setProfileForm((prev) => ({
        ...prev,
        ...(kind === 'cv' ? { cvPdfUrl: data.url } : { avatarUrl: data.url }),
      }));
      notify('ok', `${kind === 'cv' ? 'CV PDF' : 'Portrait'} uploaded — click Save Profile to publish.`);
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setBusy(false);
    }
  };

  const saveCrudItem = async (
    table: string,
    item: Record<string, unknown>,
    isEdit: boolean,
    onDone: () => void
  ) => {
    setBusy(true);
    try {
      const res = await fetch('/api/admin/items', {
        method: isEdit ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ table, id: item.id, item }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Save failed');
      onDone();
      await refreshFromServer();
      notify('ok', 'Saved and published to portfolio.');
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Failed to save entry');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteClick = async (table: string, id: string) => {
    if (confirmDeleteId !== id) {
      setConfirmDeleteId(id);
      setTimeout(() => setConfirmDeleteId((prev) => (prev === id ? null : prev)), 3000);
      return;
    }

    setConfirmDeleteId(null);
    setBusy(true);
    try {
      const res = await fetch(
        `/api/admin/items?table=${encodeURIComponent(table)}&id=${encodeURIComponent(id)}`,
        { method: 'DELETE' }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Delete failed');
      await refreshFromServer();
      notify('ok', 'Entry removed.');
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Delete failed');
    } finally {
      setBusy(false);
    }
  };

  const toggleMessageRead = async (msg: ContactMessage) => {
    await saveCrudItem(
      'contact_messages',
      { id: msg.id, isRead: !msg.isRead },
      true,
      () => undefined
    );
  };

  const handleSignOut = async () => {
    const supabase = createSupabaseBrowserClient();
    await supabase.auth.signOut();
    router.refresh();
  };

  const updateCourse = (idx: number, patch: Partial<TeachingCourse>) => {
    const next = [...profileForm.teachingCourses];
    next[idx] = { ...next[idx], ...patch };
    setProfileForm({ ...profileForm, teachingCourses: next });
  };

  const addCourse = () => {
    setProfileForm({
      ...profileForm,
      teachingCourses: [
        ...profileForm.teachingCourses,
        { code: 'CSE · New', title: '', level: 'Undergraduate', focus: '' },
      ],
    });
  };

  const removeCourse = (idx: number) => {
    setProfileForm({
      ...profileForm,
      teachingCourses: profileForm.teachingCourses.filter((_, i) => i !== idx),
    });
  };

  const filteredPublications = useMemo(() => {
    const q = pubSearch.trim().toLowerCase();
    if (!q) return bundle.publications;
    return bundle.publications.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.venueShort.toLowerCase().includes(q) ||
        p.authors.some((a) => a.toLowerCase().includes(q))
    );
  }, [bundle.publications, pubSearch]);

  const visibleMessages = useMemo(() => {
    return inboxFilter === 'unread' ? messages.filter((m) => !m.isRead) : messages;
  }, [messages, inboxFilter]);

  return (
    <div className="min-h-screen bg-alabaster text-ink">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-hairline bg-paper/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-editorial items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-alabaster px-2.5 py-1.5 font-mono text-xs text-slate-muted hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Portfolio</span>
            </Link>
            <div>
              <h1 className="font-serif text-lg font-medium leading-tight text-ink sm:text-xl">
                CMS Studio
              </h1>
              <p className="font-mono text-[11px] text-slate-muted">
                {profileForm.name} ·{' '}
                {isLocalMode ? 'Local CMS Storage' : `Supabase (${adminEmail})`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1 rounded-md border border-hairline bg-paper px-3 py-1.5 font-mono text-xs text-ink hover:border-teal-academic/50"
            >
              <span>Preview Live</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-teal-academic" />
            </Link>

            {!isLocalMode && (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-alabaster px-3 py-1.5 font-mono text-xs text-slate-muted hover:text-ink"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-editorial px-4 py-6 sm:px-6 lg:px-8">
        {toast && (
          <div
            className={`mb-5 flex items-center justify-between rounded-md border px-4 py-3 font-mono text-xs ${
              toast.type === 'ok'
                ? 'border-teal-academic/30 bg-teal-soft text-teal-academic'
                : 'border-terracotta-award/30 bg-terracotta-soft text-terracotta-award'
            }`}
          >
            <span>{toast.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Sidebar */}
          <aside className="lg:col-span-3">
            <nav
              aria-label="Admin sections"
              className="flex gap-1.5 overflow-x-auto pb-2 lg:sticky lg:top-20 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0"
            >
              {navItems.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`flex shrink-0 items-center justify-between gap-2 rounded-md border px-3 py-2 text-left text-xs font-medium transition-all ${
                      active
                        ? 'border-teal-solid bg-teal-solid text-white shadow-hairline'
                        : 'border-transparent bg-transparent text-slate-muted hover:border-hairline hover:bg-paper hover:text-ink'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      {item.icon}
                      <span>{item.label}</span>
                    </span>
                    {item.badge !== undefined && (
                      <span
                        className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                          active
                            ? 'bg-white/20 text-white'
                            : item.id === 'inbox' && unreadCount > 0
                              ? 'bg-terracotta-solid text-white'
                              : 'bg-paper text-slate-muted'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}

              <div className="mt-4 hidden rounded-lg border border-hairline bg-paper p-3.5 lg:block">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-teal-academic">
                  <Database className="h-3.5 w-3.5" />
                  <span>{isLocalMode ? 'Local Mode' : 'Supabase Live'}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-muted">
                  {isLocalMode
                    ? 'Edits save directly to data/portfolio-cms.json on this machine.'
                    : 'Edits persist directly to PostgreSQL & revalidate the live site.'}
                </p>
              </div>
            </nav>
          </aside>

          {/* Main Workspace */}
          <main className="lg:col-span-9">
            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="rounded-lg border border-hairline bg-paper p-6 shadow-hairline">
                  <h2 className="font-serif text-2xl font-medium text-ink">
                    Portfolio & Dynamic CV Control Center
                  </h2>
                  <p className="mt-1 text-sm text-slate-muted">
                    Update any section of your academic website and Print-Ready CV from one workspace. Changes go live immediately after saving.
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    <button
                      type="button"
                      onClick={() => setActiveTab('publications')}
                      className="rounded-md border border-hairline bg-alabaster p-4 text-left transition-colors hover:border-teal-academic/40"
                    >
                      <p className="font-mono text-xs text-slate-muted">Publications</p>
                      <p className="mt-1 font-serif text-2xl font-medium text-ink">
                        {bundle.publications.length}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('timeline')}
                      className="rounded-md border border-hairline bg-alabaster p-4 text-left transition-colors hover:border-teal-academic/40"
                    >
                      <p className="font-mono text-xs text-slate-muted">Timeline Items</p>
                      <p className="mt-1 font-serif text-2xl font-medium text-ink">
                        {bundle.timelineItems.length}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('artifacts')}
                      className="rounded-md border border-hairline bg-alabaster p-4 text-left transition-colors hover:border-teal-academic/40"
                    >
                      <p className="font-mono text-xs text-slate-muted">Artifacts</p>
                      <p className="mt-1 font-serif text-2xl font-medium text-ink">
                        {bundle.technicalArtifacts.length}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('inbox')}
                      className="rounded-md border border-hairline bg-alabaster p-4 text-left transition-colors hover:border-teal-academic/40"
                    >
                      <p className="font-mono text-xs text-slate-muted">Unread Inquiries</p>
                      <p className="mt-1 font-serif text-2xl font-medium text-terracotta-award">
                        {unreadCount}
                      </p>
                    </button>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2.5 border-t border-hairline pt-5">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('publications');
                        setEditingPub({
                          year: 2026,
                          venueCategory: 'Conference',
                          venueShort: '',
                          venueFull: '',
                          title: '',
                          authors: ['Ibrahim Tanvir'],
                          highlightedAuthors: ['Ibrahim Tanvir'],
                          citationDetails: '',
                          abstract: '',
                          interestIds: ['aec'],
                          bibtex: '',
                          sortOrder: bundle.publications.length + 1,
                        });
                      }}
                      className="inline-flex items-center gap-1.5 rounded-md bg-teal-solid px-3.5 py-2 font-mono text-xs font-medium text-white"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add Publication</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab('profile')}
                      className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-paper px-3.5 py-2 font-mono text-xs text-ink hover:border-teal-academic/50"
                    >
                      <Pencil className="h-3.5 w-3.5 text-teal-academic" />
                      <span>Edit Bio & CV Files</span>
                    </button>

                    <button
                      type="button"
                      disabled={busy}
                      onClick={handleSeedDatabase}
                      className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-alabaster px-3.5 py-2 font-mono text-xs text-slate-muted hover:text-ink"
                    >
                      <Database className="h-3.5 w-3.5" />
                      <span>
                        {isLocalMode ? 'Reset to Default CV' : 'Seed Default CV to Supabase'}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Collapsible Cloud Sync Guide */}
                <div className="rounded-lg border border-hairline bg-paper shadow-hairline">
                  <button
                    type="button"
                    onClick={() => setShowCloudGuide((prev) => !prev)}
                    className="flex w-full items-center justify-between px-6 py-4 text-left"
                  >
                    <div className="flex items-center gap-2.5">
                      <Cloud className="h-4 w-4 text-teal-academic" />
                      <div>
                        <p className="font-medium text-ink">
                          Cloud Sync Status (Vercel + Supabase + Resend)
                        </p>
                        <p className="text-xs text-slate-muted">
                          {isLocalMode
                            ? 'Running locally — optional instructions to connect cloud hosting on Vercel'
                            : 'Connected to Supabase PostgreSQL & Auth'}
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 text-slate-muted transition-transform ${
                        showCloudGuide ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {showCloudGuide && (
                    <div className="space-y-2 border-t border-hairline px-6 py-4 text-xs leading-relaxed text-slate-muted">
                      <p>
                        1. Run <code className="font-mono text-ink">supabase/schema.sql</code> in Supabase SQL Editor and create your single admin user under Authentication.
                      </p>
                      <p>
                        2. Add <code className="font-mono text-ink">NEXT_PUBLIC_SUPABASE_URL</code>, <code className="font-mono text-ink">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, <code className="font-mono text-ink">ADMIN_EMAIL</code>, and <code className="font-mono text-ink">RESEND_API_KEY</code> in Vercel Environment Variables.
                      </p>
                      <p>
                        3. Deploy to Vercel and click <strong>Seed Default CV to Supabase</strong> above.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* PROFILE & TEACHING TAB */}
            {activeTab === 'profile' && (
              <form
                onSubmit={handleSaveProfile}
                className="space-y-6 rounded-lg border border-hairline bg-paper p-6 shadow-hairline"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
                  <div>
                    <h2 className="font-serif text-2xl font-medium text-ink">
                      Profile, Bio & Teaching Courses
                    </h2>
                    <p className="text-xs text-slate-muted">
                      Updates your homepage Hero, Academic Dossier, Teaching section, and Print-Ready CV.
                    </p>
                  </div>
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex items-center gap-1.5 rounded-md bg-teal-solid px-4 py-2 font-mono text-xs font-medium text-white hover:bg-teal-academic/90"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>{busy ? 'Saving...' : 'Save All Profile Changes'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={LABEL_CLASS}>Full Name</label>
                    <input
                      type="text"
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Academic Headline</label>
                    <input
                      type="text"
                      value={profileForm.headline}
                      onChange={(e) => setProfileForm({ ...profileForm, headline: e.target.value })}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Primary Email</label>
                    <input
                      type="email"
                      value={profileForm.primaryEmail}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, primaryEmail: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Institutional Email (CSEDU)</label>
                    <input
                      type="text"
                      value={profileForm.institutionalEmailPlaceholder}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          institutionalEmailPlaceholder: e.target.value,
                        })
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Phone (CV Header)</label>
                    <input
                      type="text"
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Location</label>
                    <input
                      type="text"
                      value={profileForm.location}
                      onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                {/* Academic & Social Profile Links */}
                <div className="grid grid-cols-1 gap-4 border-t border-hairline pt-5 sm:grid-cols-2">
                  <div>
                    <label className={LABEL_CLASS}>Google Scholar URL</label>
                    <input
                      type="url"
                      value={profileForm.links.googleScholar}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          links: { ...profileForm.links, googleScholar: e.target.value },
                        })
                      }
                      placeholder="https://scholar.google.com/citations?user=..."
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>ResearchGate URL</label>
                    <input
                      type="url"
                      value={profileForm.links.researchGate}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          links: { ...profileForm.links, researchGate: e.target.value },
                        })
                      }
                      placeholder="https://www.researchgate.net/profile/..."
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>LinkedIn URL</label>
                    <input
                      type="url"
                      value={profileForm.links.linkedin}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          links: { ...profileForm.links, linkedin: e.target.value },
                        })
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>GitHub URL</label>
                    <input
                      type="url"
                      value={profileForm.links.github}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          links: { ...profileForm.links, github: e.target.value },
                        })
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div>
                  <label className={LABEL_CLASS}>Research Bio (Homepage Hero)</label>
                  <textarea
                    rows={3}
                    value={profileForm.bio}
                    onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className={LABEL_CLASS}>Career Objective (CV & Teaching)</label>
                  <textarea
                    rows={3}
                    value={profileForm.careerObjective}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, careerObjective: e.target.value })
                    }
                    className={INPUT_CLASS}
                  />
                </div>

                {/* Portrait & CV PDF */}
                <div className="grid grid-cols-1 gap-4 border-t border-hairline pt-5 sm:grid-cols-2">
                  <div className="rounded-md border border-hairline bg-alabaster p-4">
                    <label className={LABEL_CLASS}>Portrait Image</label>
                    <div className="mt-2 flex items-center gap-3">
                      {profileForm.avatarUrl && (
                        <img
                          src={profileForm.avatarUrl}
                          alt="Current portrait"
                          className="aspect-[793/1024] w-12 rounded border border-hairline bg-white object-contain"
                        />
                      )}
                      <div className="min-w-0 flex-1 space-y-2">
                        <input
                          type="text"
                          value={profileForm.avatarUrl ?? ''}
                          onChange={(e) =>
                            setProfileForm({ ...profileForm, avatarUrl: e.target.value })
                          }
                          placeholder="/images/ibrahim-tanvir.jpg"
                          className="w-full rounded border border-hairline bg-paper px-2.5 py-1.5 font-mono text-xs"
                        />
                        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-hairline bg-paper px-2.5 py-1 font-mono text-xs text-teal-academic hover:border-teal-academic">
                          <Upload className="h-3 w-3" />
                          <span>Upload New Photo</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const f = e.target.files?.[0];
                              if (f) handleFileUpload(f, 'avatar');
                            }}
                          />
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-md border border-hairline bg-alabaster p-4">
                    <label className={LABEL_CLASS}>Direct CV PDF Link (Optional)</label>
                    <input
                      type="text"
                      value={profileForm.cvPdfUrl ?? ''}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, cvPdfUrl: e.target.value })
                      }
                      placeholder="https://... or /uploads/ibrahim-tanvir-cv.pdf"
                      className="mt-2 w-full rounded border border-hairline bg-paper px-2.5 py-1.5 font-mono text-xs"
                    />
                    <label className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded border border-hairline bg-paper px-2.5 py-1 font-mono text-xs text-teal-academic hover:border-teal-academic">
                      <Upload className="h-3 w-3" />
                      <span>Upload Signed CV PDF</span>
                      <input
                        type="file"
                        accept="application/pdf"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) handleFileUpload(f, 'cv');
                        }}
                      />
                    </label>
                  </div>
                </div>

                {/* Teaching Courses Editor */}
                <div className="border-t border-hairline pt-5">
                  <div className="mb-3 flex items-center justify-between">
                    <div>
                      <h3 className="font-serif text-lg font-medium text-ink">
                        Courses Prepared to Teach
                      </h3>
                      <p className="text-xs text-slate-muted">
                        Displayed in the Teaching Readiness section.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={addCourse}
                      className="inline-flex items-center gap-1 rounded border border-hairline bg-alabaster px-2.5 py-1 font-mono text-xs text-teal-academic hover:border-teal-academic"
                    >
                      <Plus className="h-3 w-3" />
                      <span>Add Course</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {profileForm.teachingCourses.map((course, idx) => (
                      <div
                        key={`course-${idx}`}
                        className="grid grid-cols-1 gap-2.5 rounded-md border border-hairline bg-alabaster p-3.5 sm:grid-cols-12"
                      >
                        <div className="sm:col-span-3">
                          <label className="font-mono text-[11px] text-slate-muted">Tag / Code</label>
                          <input
                            type="text"
                            value={course.code}
                            onChange={(e) => updateCourse(idx, { code: e.target.value })}
                            className="mt-1 w-full rounded border border-hairline bg-paper px-2.5 py-1.5 text-xs"
                          />
                        </div>
                        <div className="sm:col-span-5">
                          <label className="font-mono text-[11px] text-slate-muted">Course Title</label>
                          <input
                            type="text"
                            value={course.title}
                            onChange={(e) => updateCourse(idx, { title: e.target.value })}
                            className="mt-1 w-full rounded border border-hairline bg-paper px-2.5 py-1.5 text-xs"
                          />
                        </div>
                        <div className="sm:col-span-3">
                          <label className="font-mono text-[11px] text-slate-muted">Level</label>
                          <input
                            type="text"
                            value={course.level}
                            onChange={(e) => updateCourse(idx, { level: e.target.value })}
                            className="mt-1 w-full rounded border border-hairline bg-paper px-2.5 py-1.5 text-xs"
                          />
                        </div>
                        <div className="flex items-end justify-end sm:col-span-1">
                          <button
                            type="button"
                            onClick={() => removeCourse(idx)}
                            className="rounded border border-hairline bg-paper p-1.5 text-slate-muted hover:text-terracotta-award"
                            aria-label="Remove course"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div className="sm:col-span-12">
                          <label className="font-mono text-[11px] text-slate-muted">Topics / Focus</label>
                          <input
                            type="text"
                            value={course.focus}
                            onChange={(e) => updateCourse(idx, { focus: e.target.value })}
                            className="mt-1 w-full rounded border border-hairline bg-paper px-2.5 py-1.5 text-xs"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </form>
            )}

            {/* PUBLICATIONS TAB */}
            {activeTab === 'publications' && (
              <div className="space-y-4">
                <div className="flex flex-col justify-between gap-3 rounded-lg border border-hairline bg-paper p-5 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="font-serif text-2xl font-medium text-ink">Publications</h2>
                    <p className="text-xs text-slate-muted">
                      Add papers, update DOIs or BibTeX, and attach preprints or press links.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Search className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 text-slate-muted" />
                      <input
                        type="search"
                        value={pubSearch}
                        onChange={(e) => setPubSearch(e.target.value)}
                        placeholder="Search papers..."
                        className="w-44 rounded-md border border-hairline bg-alabaster py-1.5 pr-3 pl-8 text-xs focus:border-teal-academic focus:outline-none sm:w-52"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingPub({
                          year: 2026,
                          venueCategory: 'Conference',
                          venueShort: '',
                          venueFull: '',
                          title: '',
                          authors: ['Ibrahim Tanvir'],
                          highlightedAuthors: ['Ibrahim Tanvir'],
                          citationDetails: '',
                          abstract: '',
                          interestIds: ['aec'],
                          bibtex: '',
                          sortOrder: bundle.publications.length + 1,
                        })
                      }
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-teal-solid px-3.5 py-2 font-mono text-xs font-medium text-white"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add Paper</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  {filteredPublications.map((pub) => (
                    <div
                      key={pub.id}
                      className="flex flex-wrap items-start justify-between gap-4 rounded-lg border border-hairline bg-paper p-5 shadow-hairline"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                          <span className="rounded bg-alabaster px-2 py-0.5 text-ink">
                            {pub.year}
                          </span>
                          <span className="rounded bg-teal-soft px-2 py-0.5 font-medium text-teal-academic">
                            {pub.venueShort}
                          </span>
                          {pub.award && (
                            <span className="rounded bg-terracotta-soft px-2 py-0.5 text-terracotta-award">
                              {pub.award}
                            </span>
                          )}
                        </div>
                        <p className="mt-2 font-serif text-lg font-medium text-ink">{pub.title}</p>
                        <p className="mt-1 text-xs text-slate-muted">{pub.authors.join(', ')}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingPub(pub)}
                          className="inline-flex items-center gap-1 rounded-md border border-hairline bg-alabaster px-2.5 py-1.5 font-mono text-xs text-ink hover:border-teal-academic"
                        >
                          <Pencil className="h-3 w-3 text-teal-academic" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteClick('publications', pub.id)}
                          className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 font-mono text-xs ${
                            confirmDeleteId === pub.id
                              ? 'border-terracotta-solid bg-terracotta-solid text-white'
                              : 'border-hairline bg-paper text-slate-muted hover:text-terracotta-award'
                          }`}
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>{confirmDeleteId === pub.id ? 'Confirm?' : 'Delete'}</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TIMELINE TAB */}
            {activeTab === 'timeline' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border border-hairline bg-paper p-5">
                  <div>
                    <h2 className="font-serif text-2xl font-medium text-ink">
                      Education & Experience Timeline
                    </h2>
                    <p className="text-xs text-slate-muted">
                      Manage degrees, thesis titles, coursework, research labs, and internships.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingTimeline({
                        category: 'Research',
                        period: '',
                        title: '',
                        institution: '',
                        location: 'Dhaka, Bangladesh',
                        highlights: [],
                        sortOrder: bundle.timelineItems.length + 1,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-md bg-teal-solid px-3.5 py-2 font-mono text-xs font-medium text-white"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Entry</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {bundle.timelineItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-wrap items-start justify-between gap-4 rounded-lg border border-hairline bg-paper p-5 shadow-hairline"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-xs text-teal-academic">
                          {item.category} · {item.period} {item.metric ? `· ${item.metric}` : ''}
                        </p>
                        <p className="mt-1 font-serif text-lg font-medium text-ink">{item.title}</p>
                        <p className="text-xs text-slate-muted">{item.institution}</p>
                        {item.thesisPlaceholder && (
                          <p className="mt-1.5 text-xs italic text-slate-muted">
                            Thesis: {item.thesisPlaceholder}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingTimeline(item)}
                          className="inline-flex items-center gap-1 rounded-md border border-hairline bg-alabaster px-2.5 py-1.5 font-mono text-xs text-ink hover:border-teal-academic"
                        >
                          <Pencil className="h-3 w-3 text-teal-academic" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteClick('timeline_items', item.id)}
                          className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 font-mono text-xs ${
                            confirmDeleteId === item.id
                              ? 'border-terracotta-solid bg-terracotta-solid text-white'
                              : 'border-hairline bg-paper text-slate-muted hover:text-terracotta-award'
                          }`}
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>{confirmDeleteId === item.id ? 'Confirm?' : 'Delete'}</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* RESEARCH INTERESTS TAB */}
            {activeTab === 'interests' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border border-hairline bg-paper p-5">
                  <div>
                    <h2 className="font-serif text-2xl font-medium text-ink">Research Pillars</h2>
                    <p className="text-xs text-slate-muted">
                      Interactive topic filters linked to your publications.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingInterest({
                        label: '',
                        shortLabel: '',
                        description: '',
                        keywords: [],
                        sortOrder: bundle.researchInterests.length + 1,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-md bg-teal-solid px-3.5 py-2 font-mono text-xs font-medium text-white"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Pillar</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {bundle.researchInterests.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between rounded-lg border border-hairline bg-paper p-5 shadow-hairline"
                    >
                      <div>
                        <p className="font-serif text-lg font-medium text-ink">{item.label}</p>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-muted">
                          {item.description}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-hairline pt-3">
                        <span className="font-mono text-[11px] text-slate-muted">
                          {item.keywords.join(' · ')}
                        </span>
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => setEditingInterest(item)}
                            className="rounded border border-hairline p-1.5 text-slate-muted hover:text-teal-academic"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteClick('research_interests', item.id)}
                            className={`rounded border px-2 py-1 font-mono text-[11px] ${
                              confirmDeleteId === item.id
                                ? 'border-terracotta-solid bg-terracotta-solid text-white'
                                : 'border-hairline text-slate-muted hover:text-terracotta-award'
                            }`}
                          >
                            {confirmDeleteId === item.id ? 'Confirm?' : <Trash2 className="h-3.5 w-3.5" />}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* HONORS & SERVICE TAB */}
            {activeTab === 'honors' && (
              <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-lg border border-hairline bg-paper p-4">
                    <h2 className="font-serif text-xl font-medium text-ink">Honors & Awards</h2>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingHonor({
                          year: '2026',
                          title: '',
                          organization: '',
                          tag: 'Research Honor',
                          featured: false,
                          sortOrder: bundle.honorsAwards.length + 1,
                        })
                      }
                      className="inline-flex items-center gap-1 rounded-md bg-teal-solid px-3 py-1.5 font-mono text-xs text-white"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add Honor</span>
                    </button>
                  </div>

                  {bundle.honorsAwards.map((h) => (
                    <div
                      key={h.id}
                      className="flex items-start justify-between gap-3 rounded-lg border border-hairline bg-paper p-4"
                    >
                      <div>
                        <p className="font-mono text-xs text-terracotta-award">
                          {h.tag} · {h.year}
                        </p>
                        <p className="mt-0.5 font-medium text-ink">{h.title}</p>
                        <p className="text-xs text-slate-muted">{h.organization}</p>
                      </div>
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => setEditingHonor(h)}
                          className="rounded border border-hairline p-1.5 text-slate-muted hover:text-teal-academic"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteClick('honors_awards', h.id)}
                          className={`rounded border px-2 py-1 font-mono text-[11px] ${
                            confirmDeleteId === h.id
                              ? 'border-terracotta-solid bg-terracotta-solid text-white'
                              : 'border-hairline text-slate-muted hover:text-terracotta-award'
                          }`}
                        >
                          {confirmDeleteId === h.id ? 'Confirm?' : <Trash2 className="h-3.5 w-3.5" />}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-lg border border-hairline bg-paper p-4">
                    <h2 className="font-serif text-xl font-medium text-ink">Leadership & Service</h2>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingService({
                          role: '',
                          organization: '',
                          period: '',
                          description: '',
                          isPlaceholder: false,
                          sortOrder: bundle.leadershipService.length + 1,
                        })
                      }
                      className="inline-flex items-center gap-1 rounded-md bg-teal-solid px-3 py-1.5 font-mono text-xs text-white"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add Service</span>
                    </button>
                  </div>

                  {bundle.leadershipService.map((s) => (
                    <div
                      key={s.id}
                      className="flex items-start justify-between gap-3 rounded-lg border border-hairline bg-paper p-4"
                    >
                      <div>
                        <p className="font-mono text-xs text-teal-academic">{s.period}</p>
                        <p className="mt-0.5 font-medium text-ink">{s.role}</p>
                        <p className="text-xs text-slate-muted">{s.organization}</p>
                      </div>
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => setEditingService(s)}
                          className="rounded border border-hairline p-1.5 text-slate-muted hover:text-teal-academic"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteClick('leadership_service', s.id)}
                          className={`rounded border px-2 py-1 font-mono text-[11px] ${
                            confirmDeleteId === s.id
                              ? 'border-terracotta-solid bg-terracotta-solid text-white'
                              : 'border-hairline text-slate-muted hover:text-terracotta-award'
                          }`}
                        >
                          {confirmDeleteId === s.id ? 'Confirm?' : <Trash2 className="h-3.5 w-3.5" />}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ARTIFACTS TAB */}
            {activeTab === 'artifacts' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border border-hairline bg-paper p-5">
                  <div>
                    <h2 className="font-serif text-2xl font-medium text-ink">
                      Technical Artifacts & Projects
                    </h2>
                    <p className="text-xs text-slate-muted">
                      Simulation frameworks, research models, and GitHub repositories.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingArtifact({
                        title: '',
                        category: 'Research Artifact',
                        span: 'standard',
                        summary: '',
                        methodology: '',
                        stack: [],
                        repoUrl: '',
                        repoStatus: '',
                        sortOrder: bundle.technicalArtifacts.length + 1,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-md bg-teal-solid px-3.5 py-2 font-mono text-xs font-medium text-white"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Artifact</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {bundle.technicalArtifacts.map((a) => (
                    <div
                      key={a.id}
                      className="flex flex-col justify-between rounded-lg border border-hairline bg-paper p-5 shadow-hairline"
                    >
                      <div>
                        <p className="font-mono text-xs text-teal-academic">{a.category}</p>
                        <p className="mt-1 font-serif text-lg font-medium text-ink">{a.title}</p>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-muted">
                          {a.summary}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-hairline pt-3">
                        <span className="font-mono text-[11px] text-slate-muted">
                          {a.stack.slice(0, 3).join(' · ')}
                        </span>
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => setEditingArtifact(a)}
                            className="rounded border border-hairline p-1.5 text-slate-muted hover:text-teal-academic"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteClick('technical_artifacts', a.id)}
                            className={`rounded border px-2 py-1 font-mono text-[11px] ${
                              confirmDeleteId === a.id
                                ? 'border-terracotta-solid bg-terracotta-solid text-white'
                                : 'border-hairline text-slate-muted hover:text-terracotta-award'
                            }`}
                          >
                            {confirmDeleteId === a.id ? 'Confirm?' : <Trash2 className="h-3.5 w-3.5" />}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* INBOX TAB */}
            {activeTab === 'inbox' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-hairline bg-paper p-5">
                  <div>
                    <h2 className="font-serif text-2xl font-medium text-ink">Contact Inbox</h2>
                    <p className="text-xs text-slate-muted">
                      Inquiries submitted from the portfolio Contact Form.
                    </p>
                  </div>
                  <div className="flex items-center gap-1 rounded-md border border-hairline bg-alabaster p-1">
                    <button
                      type="button"
                      onClick={() => setInboxFilter('all')}
                      className={`rounded px-2.5 py-1 font-mono text-xs ${
                        inboxFilter === 'all' ? 'bg-ink text-alabaster' : 'text-slate-muted'
                      }`}
                    >
                      All ({messages.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setInboxFilter('unread')}
                      className={`rounded px-2.5 py-1 font-mono text-xs ${
                        inboxFilter === 'unread' ? 'bg-teal-solid text-white' : 'text-slate-muted'
                      }`}
                    >
                      Unread ({unreadCount})
                    </button>
                  </div>
                </div>

                {visibleMessages.length === 0 ? (
                  <div className="rounded-lg border border-hairline bg-paper p-10 text-center">
                    <Inbox className="mx-auto h-8 w-8 text-slate-muted/50" />
                    <p className="mt-2 font-serif text-lg text-ink">Inbox is clear</p>
                    <p className="mt-1 text-xs text-slate-muted">
                      {inboxFilter === 'unread'
                        ? 'No unread messages remaining.'
                        : 'Messages submitted via the public Contact form appear here.'}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {visibleMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`rounded-lg border bg-paper p-5 shadow-hairline ${
                          msg.isRead ? 'border-hairline opacity-80' : 'border-teal-academic/45'
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-ink">{msg.subject}</span>
                              {!msg.isRead && (
                                <span className="rounded bg-teal-soft px-2 py-0.5 font-mono text-[10px] font-medium text-teal-academic">
                                  Unread
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 font-mono text-xs text-slate-muted">
                              {msg.name} &lt;{msg.email}&gt;{' '}
                              {msg.affiliation ? `· ${msg.affiliation}` : ''}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <a
                              href={`mailto:${msg.email}?subject=${encodeURIComponent(`Re: ${msg.subject}`)}`}
                              className="inline-flex items-center gap-1 rounded border border-hairline bg-alabaster px-2.5 py-1 font-mono text-xs text-teal-academic hover:border-teal-academic"
                            >
                              <Mail className="h-3 w-3" />
                              <span>Reply</span>
                            </a>
                            <button
                              type="button"
                              onClick={() => toggleMessageRead(msg)}
                              className="inline-flex items-center gap-1 rounded border border-hairline bg-paper px-2.5 py-1 font-mono text-xs text-ink hover:border-teal-academic"
                            >
                              <Check className="h-3 w-3 text-teal-academic" />
                              <span>{msg.isRead ? 'Mark Unread' : 'Mark Read'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteClick('contact_messages', msg.id)}
                              className={`rounded border px-2 py-1 font-mono text-xs ${
                                confirmDeleteId === msg.id
                                  ? 'border-terracotta-solid bg-terracotta-solid text-white'
                                  : 'border-hairline text-slate-muted hover:text-terracotta-award'
                              }`}
                            >
                              {confirmDeleteId === msg.id ? 'Confirm?' : <Trash2 className="h-3.5 w-3.5" />}
                            </button>
                          </div>
                        </div>

                        <p className="mt-3 whitespace-pre-wrap border-t border-hairline pt-3 text-sm leading-relaxed text-slate-muted">
                          {msg.message}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* PUBLICATION EDITOR MODAL */}
      <EditorModal
        isOpen={Boolean(editingPub)}
        title={editingPub?.id ? 'Edit Publication' : 'Add Publication'}
        subtitle="Changes update both the Publications section and Print-Ready CV."
        onClose={() => setEditingPub(null)}
        busy={busy}
        onSubmit={(e) => {
          e.preventDefault();
          if (!editingPub) return;
          saveCrudItem('publications', editingPub as Record<string, unknown>, Boolean(editingPub.id), () =>
            setEditingPub(null)
          );
        }}
      >
        {editingPub && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={LABEL_CLASS}>Paper Title *</label>
              <input
                type="text"
                required
                value={editingPub.title ?? ''}
                onChange={(e) => setEditingPub({ ...editingPub, title: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Year *</label>
              <input
                type="number"
                required
                value={editingPub.year ?? 2026}
                onChange={(e) => setEditingPub({ ...editingPub, year: Number(e.target.value) })}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Category</label>
              <select
                value={editingPub.venueCategory ?? 'Conference'}
                onChange={(e) =>
                  setEditingPub({
                    ...editingPub,
                    venueCategory: e.target.value as Publication['venueCategory'],
                  })
                }
                className={INPUT_CLASS}
              >
                <option value="Journal">Journal</option>
                <option value="Conference">Conference</option>
                <option value="Preprint">Preprint</option>
              </select>
            </div>
            <div>
              <label className={LABEL_CLASS}>Venue Short Badge *</label>
              <input
                type="text"
                required
                value={editingPub.venueShort ?? ''}
                onChange={(e) => setEditingPub({ ...editingPub, venueShort: e.target.value })}
                placeholder="e.g. Vehicular Communications"
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Award / Status Note</label>
              <input
                type="text"
                value={editingPub.award ?? ''}
                onChange={(e) => setEditingPub({ ...editingPub, award: e.target.value })}
                placeholder="e.g. Best Paper Award · IEEE STI 2024"
                className={INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={LABEL_CLASS}>Full Venue Citation *</label>
              <input
                type="text"
                required
                value={editingPub.venueFull ?? ''}
                onChange={(e) => setEditingPub({ ...editingPub, venueFull: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={LABEL_CLASS}>Authors (comma-separated) *</label>
              <input
                type="text"
                required
                value={(editingPub.authors ?? []).join(', ')}
                onChange={(e) =>
                  setEditingPub({
                    ...editingPub,
                    authors: e.target.value
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>DOI</label>
              <input
                type="text"
                value={editingPub.doi ?? ''}
                onChange={(e) => setEditingPub({ ...editingPub, doi: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>DOI / Publisher URL</label>
              <input
                type="text"
                value={editingPub.doiUrl ?? ''}
                onChange={(e) => setEditingPub({ ...editingPub, doiUrl: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>PDF / Preprint URL</label>
              <input
                type="text"
                value={editingPub.pdfUrl ?? ''}
                onChange={(e) => setEditingPub({ ...editingPub, pdfUrl: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Indexing / Press URL</label>
              <input
                type="text"
                value={editingPub.mediaUrl ?? ''}
                onChange={(e) => setEditingPub({ ...editingPub, mediaUrl: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={LABEL_CLASS}>Abstract / Summary</label>
              <textarea
                rows={3}
                value={editingPub.abstract ?? ''}
                onChange={(e) => setEditingPub({ ...editingPub, abstract: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={LABEL_CLASS}>BibTeX</label>
              <textarea
                rows={4}
                value={editingPub.bibtex ?? ''}
                onChange={(e) => setEditingPub({ ...editingPub, bibtex: e.target.value })}
                className={`${INPUT_CLASS} font-mono text-xs`}
              />
            </div>
          </div>
        )}
      </EditorModal>

      {/* TIMELINE EDITOR MODAL */}
      <EditorModal
        isOpen={Boolean(editingTimeline)}
        title={editingTimeline?.id ? 'Edit Timeline Entry' : 'Add Timeline Entry'}
        onClose={() => setEditingTimeline(null)}
        busy={busy}
        onSubmit={(e) => {
          e.preventDefault();
          if (!editingTimeline) return;
          saveCrudItem(
            'timeline_items',
            editingTimeline as Record<string, unknown>,
            Boolean(editingTimeline.id),
            () => setEditingTimeline(null)
          );
        }}
      >
        {editingTimeline && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={LABEL_CLASS}>Category</label>
              <select
                value={editingTimeline.category ?? 'Research'}
                onChange={(e) =>
                  setEditingTimeline({
                    ...editingTimeline,
                    category: e.target.value as TimelineItem['category'],
                  })
                }
                className={INPUT_CLASS}
              >
                <option value="Education">Education</option>
                <option value="Research">Research</option>
                <option value="Industry">Industry</option>
                <option value="Leadership">Leadership</option>
              </select>
            </div>
            <div>
              <label className={LABEL_CLASS}>Period *</label>
              <input
                type="text"
                required
                value={editingTimeline.period ?? ''}
                onChange={(e) => setEditingTimeline({ ...editingTimeline, period: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={LABEL_CLASS}>Role / Degree Title *</label>
              <input
                type="text"
                required
                value={editingTimeline.title ?? ''}
                onChange={(e) => setEditingTimeline({ ...editingTimeline, title: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Institution *</label>
              <input
                type="text"
                required
                value={editingTimeline.institution ?? ''}
                onChange={(e) =>
                  setEditingTimeline({ ...editingTimeline, institution: e.target.value })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>GPA / Metric (Optional)</label>
              <input
                type="text"
                value={editingTimeline.metric ?? ''}
                onChange={(e) => setEditingTimeline({ ...editingTimeline, metric: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={LABEL_CLASS}>Supervisor (Optional)</label>
              <input
                type="text"
                value={editingTimeline.supervisor ?? ''}
                onChange={(e) =>
                  setEditingTimeline({ ...editingTimeline, supervisor: e.target.value })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={LABEL_CLASS}>Thesis Title (Optional)</label>
              <input
                type="text"
                value={editingTimeline.thesisPlaceholder ?? ''}
                onChange={(e) =>
                  setEditingTimeline({ ...editingTimeline, thesisPlaceholder: e.target.value })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={LABEL_CLASS}>Key Coursework (Optional)</label>
              <input
                type="text"
                value={editingTimeline.courseworkPlaceholder ?? ''}
                onChange={(e) =>
                  setEditingTimeline({ ...editingTimeline, courseworkPlaceholder: e.target.value })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={LABEL_CLASS}>Highlights (one bullet per line)</label>
              <textarea
                rows={3}
                value={(editingTimeline.highlights ?? []).join('\n')}
                onChange={(e) =>
                  setEditingTimeline({
                    ...editingTimeline,
                    highlights: e.target.value
                      .split('\n')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>
        )}
      </EditorModal>

      {/* RESEARCH INTEREST MODAL */}
      <EditorModal
        isOpen={Boolean(editingInterest)}
        title={editingInterest?.id ? 'Edit Research Pillar' : 'Add Research Pillar'}
        onClose={() => setEditingInterest(null)}
        busy={busy}
        onSubmit={(e) => {
          e.preventDefault();
          if (!editingInterest) return;
          saveCrudItem(
            'research_interests',
            editingInterest as Record<string, unknown>,
            Boolean(editingInterest.id),
            () => setEditingInterest(null)
          );
        }}
      >
        {editingInterest && (
          <div className="space-y-4">
            <div>
              <label className={LABEL_CLASS}>Research Topic Label *</label>
              <input
                type="text"
                required
                value={editingInterest.label ?? ''}
                onChange={(e) =>
                  setEditingInterest({
                    ...editingInterest,
                    label: e.target.value,
                    shortLabel: e.target.value,
                  })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Keywords (comma-separated)</label>
              <input
                type="text"
                value={(editingInterest.keywords ?? []).join(', ')}
                onChange={(e) =>
                  setEditingInterest({
                    ...editingInterest,
                    keywords: e.target.value
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Description *</label>
              <textarea
                rows={3}
                required
                value={editingInterest.description ?? ''}
                onChange={(e) =>
                  setEditingInterest({ ...editingInterest, description: e.target.value })
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>
        )}
      </EditorModal>

      {/* HONOR MODAL */}
      <EditorModal
        isOpen={Boolean(editingHonor)}
        title={editingHonor?.id ? 'Edit Honor / Award' : 'Add Honor / Award'}
        onClose={() => setEditingHonor(null)}
        busy={busy}
        onSubmit={(e) => {
          e.preventDefault();
          if (!editingHonor) return;
          saveCrudItem(
            'honors_awards',
            editingHonor as Record<string, unknown>,
            Boolean(editingHonor.id),
            () => setEditingHonor(null)
          );
        }}
      >
        {editingHonor && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={LABEL_CLASS}>Award Title *</label>
              <input
                type="text"
                required
                value={editingHonor.title ?? ''}
                onChange={(e) => setEditingHonor({ ...editingHonor, title: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={LABEL_CLASS}>Issuing Organization *</label>
              <input
                type="text"
                required
                value={editingHonor.organization ?? ''}
                onChange={(e) => setEditingHonor({ ...editingHonor, organization: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Year *</label>
              <input
                type="text"
                required
                value={editingHonor.year ?? ''}
                onChange={(e) => setEditingHonor({ ...editingHonor, year: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Category Tag *</label>
              <input
                type="text"
                required
                value={editingHonor.tag ?? ''}
                onChange={(e) => setEditingHonor({ ...editingHonor, tag: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={LABEL_CLASS}>Announcement URL (Optional)</label>
              <input
                type="text"
                value={editingHonor.referenceUrl ?? ''}
                onChange={(e) =>
                  setEditingHonor({ ...editingHonor, referenceUrl: e.target.value })
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>
        )}
      </EditorModal>

      {/* SERVICE MODAL */}
      <EditorModal
        isOpen={Boolean(editingService)}
        title={editingService?.id ? 'Edit Leadership / Service' : 'Add Leadership / Service'}
        onClose={() => setEditingService(null)}
        busy={busy}
        onSubmit={(e) => {
          e.preventDefault();
          if (!editingService) return;
          saveCrudItem(
            'leadership_service',
            editingService as Record<string, unknown>,
            Boolean(editingService.id),
            () => setEditingService(null)
          );
        }}
      >
        {editingService && (
          <div className="space-y-4">
            <div>
              <label className={LABEL_CLASS}>Role *</label>
              <input
                type="text"
                required
                value={editingService.role ?? ''}
                onChange={(e) => setEditingService({ ...editingService, role: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Organization *</label>
              <input
                type="text"
                required
                value={editingService.organization ?? ''}
                onChange={(e) =>
                  setEditingService({ ...editingService, organization: e.target.value })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Period *</label>
              <input
                type="text"
                required
                value={editingService.period ?? ''}
                onChange={(e) => setEditingService({ ...editingService, period: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Description *</label>
              <textarea
                rows={3}
                required
                value={editingService.description ?? ''}
                onChange={(e) =>
                  setEditingService({ ...editingService, description: e.target.value })
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>
        )}
      </EditorModal>

      {/* ARTIFACT MODAL */}
      <EditorModal
        isOpen={Boolean(editingArtifact)}
        title={editingArtifact?.id ? 'Edit Artifact / Project' : 'Add Artifact / Project'}
        onClose={() => setEditingArtifact(null)}
        busy={busy}
        onSubmit={(e) => {
          e.preventDefault();
          if (!editingArtifact) return;
          saveCrudItem(
            'technical_artifacts',
            editingArtifact as Record<string, unknown>,
            Boolean(editingArtifact.id),
            () => setEditingArtifact(null)
          );
        }}
      >
        {editingArtifact && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={LABEL_CLASS}>Project / Artifact Title *</label>
              <input
                type="text"
                required
                value={editingArtifact.title ?? ''}
                onChange={(e) => setEditingArtifact({ ...editingArtifact, title: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Category</label>
              <select
                value={editingArtifact.category ?? 'Research Artifact'}
                onChange={(e) =>
                  setEditingArtifact({
                    ...editingArtifact,
                    category: e.target.value as TechnicalArtifact['category'],
                  })
                }
                className={INPUT_CLASS}
              >
                <option value="Research Artifact">Research Artifact</option>
                <option value="Applied ML">Applied ML</option>
                <option value="Systems & Web">Systems & Web</option>
              </select>
            </div>
            <div>
              <label className={LABEL_CLASS}>Grid Layout</label>
              <select
                value={editingArtifact.span ?? 'standard'}
                onChange={(e) =>
                  setEditingArtifact({
                    ...editingArtifact,
                    span: e.target.value as TechnicalArtifact['span'],
                  })
                }
                className={INPUT_CLASS}
              >
                <option value="standard">Standard (1 column)</option>
                <option value="wide">Featured (2 columns)</option>
              </select>
            </div>
            <div>
              <label className={LABEL_CLASS}>Primary Link URL (Optional)</label>
              <input
                type="text"
                value={editingArtifact.repoUrl ?? ''}
                onChange={(e) => setEditingArtifact({ ...editingArtifact, repoUrl: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Primary Link Label / Status</label>
              <input
                type="text"
                value={editingArtifact.repoStatus ?? ''}
                onChange={(e) =>
                  setEditingArtifact({ ...editingArtifact, repoStatus: e.target.value })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={LABEL_CLASS}>Tech Stack (comma-separated)</label>
              <input
                type="text"
                value={(editingArtifact.stack ?? []).join(', ')}
                onChange={(e) =>
                  setEditingArtifact({
                    ...editingArtifact,
                    stack: e.target.value
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={LABEL_CLASS}>Summary *</label>
              <textarea
                rows={3}
                required
                value={editingArtifact.summary ?? ''}
                onChange={(e) => setEditingArtifact({ ...editingArtifact, summary: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={LABEL_CLASS}>Methodology / Approach</label>
              <input
                type="text"
                value={editingArtifact.methodology ?? ''}
                onChange={(e) =>
                  setEditingArtifact({ ...editingArtifact, methodology: e.target.value })
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>
        )}
      </EditorModal>
    </div>
  );
};
