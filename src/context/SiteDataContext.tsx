import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  CurriculumModule,
  EnrollmentRecord,
  FaqItem,
  LearningTopic,
  ProjectItem,
  SiteData,
  SiteSettings,
  TestimonialItem,
} from '../types/site';
import { DEFAULT_SITE_DATA } from '../data/defaultData';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { generateId } from '../lib/utils';

const STORAGE_KEY = 'product_rise_priyanka_puthran_v3';
const DEMO_AUTH_KEY = 'product_rise_admin_session';

export type SyncMode = 'supabase' | 'sqlite' | 'local';

interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface SiteDataContextValue {
  data: SiteData;
  loading: boolean;
  syncMode: SyncMode;
  dbInfo: string;
  isAdminAuthenticated: boolean;
  adminEmail: string | null;
  toast: ToastMessage | null;
  showToast: (message: string, type?: ToastMessage['type']) => void;
  loginAdmin: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logoutAdmin: () => Promise<void>;
  updateSettings: (updater: (prev: SiteSettings) => SiteSettings) => Promise<void>;
  saveLearningTopics: (topics: LearningTopic[]) => Promise<void>;
  saveCurriculum: (modules: CurriculumModule[]) => Promise<void>;
  saveProjects: (projects: ProjectItem[]) => Promise<void>;
  saveTestimonials: (testimonials: TestimonialItem[]) => Promise<void>;
  saveFaqs: (faqs: FaqItem[]) => Promise<void>;
  submitEnrollment: (
    payload: Omit<EnrollmentRecord, 'id' | 'status' | 'paymentStatus' | 'amountQuoted' | 'currency' | 'createdAt'> & {
      status?: EnrollmentRecord['status'];
      paymentStatus?: EnrollmentRecord['paymentStatus'];
      amountQuoted?: number;
      currency?: string;
    }
  ) => Promise<EnrollmentRecord>;
  updateEnrollment: (id: string, patch: Partial<EnrollmentRecord>) => Promise<void>;
  deleteEnrollment: (id: string) => Promise<void>;
  resetToDefaults: () => Promise<void>;
  importSiteData: (next: SiteData) => Promise<void>;
  refreshFromRemote: () => Promise<void>;
  refreshClients: () => Promise<void>;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

function loadLocalData(): SiteData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_DATA;
    const parsed = JSON.parse(raw) as Partial<SiteData>;
    return {
      settings: {
        ...DEFAULT_SITE_DATA.settings,
        ...(parsed.settings || {}),
        hero: { ...DEFAULT_SITE_DATA.settings.hero, ...(parsed.settings?.hero || {}) },
        instructor: { ...DEFAULT_SITE_DATA.settings.instructor, ...(parsed.settings?.instructor || {}) },
        pricing: {
          ...DEFAULT_SITE_DATA.settings.pricing,
          ...(parsed.settings?.pricing || {}),
          programs: parsed.settings?.pricing?.programs ?? DEFAULT_SITE_DATA.settings.pricing.programs,
        },
        finalCta: { ...DEFAULT_SITE_DATA.settings.finalCta, ...(parsed.settings?.finalCta || {}) },
        footer: { ...DEFAULT_SITE_DATA.settings.footer, ...(parsed.settings?.footer || {}) },
        whyChoose: parsed.settings?.whyChoose ?? DEFAULT_SITE_DATA.settings.whyChoose,
        careerPaths: parsed.settings?.careerPaths ?? DEFAULT_SITE_DATA.settings.careerPaths,
        mediaLibrary: parsed.settings?.mediaLibrary ?? DEFAULT_SITE_DATA.settings.mediaLibrary,
      },
      learningTopics: parsed.learningTopics ?? DEFAULT_SITE_DATA.learningTopics,
      curriculum: parsed.curriculum ?? DEFAULT_SITE_DATA.curriculum,
      projects: parsed.projects ?? DEFAULT_SITE_DATA.projects,
      testimonials: parsed.testimonials ?? DEFAULT_SITE_DATA.testimonials,
      faqs: parsed.faqs ?? DEFAULT_SITE_DATA.faqs,
      enrollments: parsed.enrollments ?? DEFAULT_SITE_DATA.enrollments,
    };
  } catch {
    return DEFAULT_SITE_DATA;
  }
}

function persistLocal(next: SiteData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
}

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<SiteData>(() => loadLocalData());
  const [loading, setLoading] = useState<boolean>(true);
  const [syncMode, setSyncMode] = useState<SyncMode>(isSupabaseConfigured ? 'supabase' : 'local');
  const [dbInfo, setDbInfo] = useState<string>(
    isSupabaseConfigured ? 'Supabase PostgreSQL' : 'Checking SQL database...'
  );
  const [adminEmail, setAdminEmail] = useState<string | null>(() => {
    if (isSupabaseConfigured) return null;
    return localStorage.getItem(DEMO_AUTH_KEY);
  });
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = useCallback((message: string, type: ToastMessage['type'] = 'success') => {
    const id = generateId('toast');
    setToast({ id, message, type });
    window.setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 3600);
  }, []);

  const refreshClients = useCallback(async () => {
    if (supabase) {
      const enrRes = await supabase.from('enrollments').select('*').order('created_at', { ascending: false });
      if (!enrRes.error && enrRes.data) {
        setData((prev) => {
          const next: SiteData = {
            ...prev,
            enrollments: enrRes.data.map((r) => ({
              id: r.id,
              fullName: r.full_name,
              email: r.email,
              phone: r.phone,
              programTier: r.program_tier || 'Free 90-Min Live Masterclass',
              currentRole: r.current_role_title || '',
              experienceLevel: r.experience_level,
              goals: r.goals || '',
              notes: r.notes || '',
              status: r.status,
              paymentStatus: r.payment_status,
              amountQuoted: Number(r.amount_quoted || 0),
              currency: r.currency || 'USD',
              createdAt: r.created_at,
            })),
          };
          persistLocal(next);
          return next;
        });
      }
      return;
    }

    try {
      const res = await fetch('/api/clients');
      if (!res.ok) return;
      const json = (await res.json()) as { clients?: EnrollmentRecord[] };
      if (Array.isArray(json.clients)) {
        setData((prev) => {
          const next = { ...prev, enrollments: json.clients! };
          persistLocal(next);
          return next;
        });
      }
    } catch {
      // Fallback stays intact
    }
  }, []);

  const refreshFromRemote = useCallback(async () => {
    setLoading(true);
    try {
      // 1. Supabase mode when env vars are set
      if (supabase) {
        setSyncMode('supabase');
        setDbInfo('Supabase PostgreSQL');
        const [settingsRes, topicsRes, modulesRes, projectsRes, testimonialsRes, faqsRes] = await Promise.all([
          supabase.from('site_settings').select('data').eq('id', 1).maybeSingle(),
          supabase.from('learning_topics').select('*').order('sort_order', { ascending: true }),
          supabase.from('curriculum_modules').select('*').order('sort_order', { ascending: true }),
          supabase.from('projects').select('*').order('sort_order', { ascending: true }),
          supabase.from('testimonials').select('*').order('sort_order', { ascending: true }),
          supabase.from('faqs').select('*').order('sort_order', { ascending: true }),
        ]);

        const sessionRes = await supabase.auth.getSession();
        let remoteEnrollments: EnrollmentRecord[] | null = null;
        if (sessionRes.data.session) {
          const enrRes = await supabase.from('enrollments').select('*').order('created_at', { ascending: false });
          if (!enrRes.error && enrRes.data) {
            remoteEnrollments = enrRes.data.map((r) => ({
              id: r.id,
              fullName: r.full_name,
              email: r.email,
              phone: r.phone,
              programTier: r.program_tier || 'Free 90-Min Live Masterclass',
              currentRole: r.current_role_title || '',
              experienceLevel: r.experience_level,
              goals: r.goals || '',
              notes: r.notes || '',
              status: r.status,
              paymentStatus: r.payment_status,
              amountQuoted: Number(r.amount_quoted || 0),
              currency: r.currency || 'USD',
              createdAt: r.created_at,
            }));
          }
        }

        setData((prev) => {
          const next: SiteData = {
            settings: settingsRes.data?.data ? (settingsRes.data.data as SiteSettings) : prev.settings,
            learningTopics:
              !topicsRes.error && topicsRes.data && topicsRes.data.length > 0
                ? topicsRes.data.map((r) => ({
                    id: r.id,
                    title: r.title,
                    description: r.description,
                    icon: r.icon,
                    tag: r.tag,
                  }))
                : prev.learningTopics,
            curriculum:
              !modulesRes.error && modulesRes.data && modulesRes.data.length > 0
                ? modulesRes.data.map((r) => ({
                    id: r.id,
                    moduleNumber: r.module_number,
                    title: r.title,
                    summary: r.summary,
                    duration: r.duration,
                    topics: Array.isArray(r.topics) ? r.topics : [],
                    videoPreviewUrl: r.video_preview_url || '',
                    videoPreviewTitle: r.video_preview_title || '',
                  }))
                : prev.curriculum,
            projects:
              !projectsRes.error && projectsRes.data && projectsRes.data.length > 0
                ? projectsRes.data.map((r) => ({
                    id: r.id,
                    name: r.name,
                    category: r.category,
                    description: r.description,
                    thumbnail: r.thumbnail,
                    technologies: Array.isArray(r.technologies) ? r.technologies : [],
                    skillsGained: Array.isArray(r.skills_gained) ? r.skills_gained : [],
                    architectureHighlights: r.architecture_highlights || '',
                  }))
                : prev.projects,
            testimonials:
              !testimonialsRes.error && testimonialsRes.data && testimonialsRes.data.length > 0
                ? testimonialsRes.data.map((r) => ({
                    id: r.id,
                    name: r.name,
                    role: r.role,
                    previousRole: r.previous_role || '',
                    company: r.company || '',
                    photo: r.photo || '',
                    review: r.review,
                    careerStory: r.career_story || '',
                    rating: r.rating || 5,
                    videoUrl: r.video_url || '',
                    cohort: r.cohort || '',
                  }))
                : prev.testimonials,
            faqs:
              !faqsRes.error && faqsRes.data && faqsRes.data.length > 0
                ? faqsRes.data.map((r) => ({
                    id: r.id,
                    question: r.question,
                    answer: r.answer,
                    category: r.category || 'General',
                  }))
                : prev.faqs,
            enrollments: remoteEnrollments ?? prev.enrollments,
          };
          persistLocal(next);
          return next;
        });
        return;
      }

      // 2. Embedded SQLite API server mode (/api/*)
      const healthRes = await fetch('/api/health');
      if (healthRes.ok) {
        const health = (await healthRes.json()) as { ok: boolean; databasePath?: string };
        if (health.ok) {
          setSyncMode('sqlite');
          setDbInfo(`SQLite (${health.databasePath || 'data/masterclass.db'})`);
          const dataRes = await fetch('/api/site-data');
          if (dataRes.ok) {
            const payload = (await dataRes.json()) as {
              hasStoredSettings: boolean;
              settings: SiteSettings | null;
              learningTopics: LearningTopic[];
              curriculum: CurriculumModule[];
              projects: ProjectItem[];
              testimonials: TestimonialItem[];
              faqs: FaqItem[];
              clients: EnrollmentRecord[];
            };

            setData((prev) => {
              const next: SiteData = {
                settings: payload.hasStoredSettings && payload.settings ? payload.settings : prev.settings,
                learningTopics:
                  payload.learningTopics && payload.learningTopics.length > 0
                    ? payload.learningTopics
                    : prev.learningTopics,
                curriculum:
                  payload.curriculum && payload.curriculum.length > 0 ? payload.curriculum : prev.curriculum,
                projects:
                  payload.projects && payload.projects.length > 0 ? payload.projects : prev.projects,
                testimonials:
                  payload.testimonials && payload.testimonials.length > 0
                    ? payload.testimonials
                    : prev.testimonials,
                faqs: payload.faqs && payload.faqs.length > 0 ? payload.faqs : prev.faqs,
                enrollments: Array.isArray(payload.clients) ? payload.clients : prev.enrollments,
              };
              persistLocal(next);
              return next;
            });
          }
          return;
        }
      }

      // 3. Browser localStorage fallback if neither backend is running
      setSyncMode('local');
      setDbInfo('Browser Local Storage (Start SQL server with npm run server)');
    } catch {
      setSyncMode('local');
      setDbInfo('Browser Local Storage (Start SQL server with npm run server)');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (supabase) {
      supabase.auth.getSession().then(({ data: sessionData }) => {
        setAdminEmail(sessionData.session?.user?.email ?? null);
      });

      const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
        setAdminEmail(session?.user?.email ?? null);
      });

      refreshFromRemote();
      return () => sub.subscription.unsubscribe();
    }

    refreshFromRemote();
  }, [refreshFromRemote]);

  useEffect(() => {
    document.title = `${data.settings.hero.brandName} ${data.settings.hero.brandTagline} — ${data.settings.hero.courseTitle}`;
  }, [data.settings.hero.brandName, data.settings.hero.brandTagline, data.settings.hero.courseTitle]);

  const loginAdmin = useCallback(
    async (email: string, password: string) => {
      if (supabase) {
        const { data: authData, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) return { ok: false, error: error.message };
        setAdminEmail(authData.user?.email ?? email);
        await refreshFromRemote();
        showToast('Signed in via Supabase Auth.');
        return { ok: true };
      }

      if (email.trim().length > 3 && password.trim().length >= 4) {
        localStorage.setItem(DEMO_AUTH_KEY, email.trim());
        setAdminEmail(email.trim());
        await refreshFromRemote();
        showToast('Signed in to Admin Studio.');
        return { ok: true };
      }
      return { ok: false, error: 'Enter a valid email and a password of at least 4 characters.' };
    },
    [refreshFromRemote, showToast]
  );

  const logoutAdmin = useCallback(async () => {
    if (supabase) {
      await supabase.auth.signOut();
    } else {
      localStorage.removeItem(DEMO_AUTH_KEY);
    }
    setAdminEmail(null);
    showToast('Signed out of Admin Studio.', 'info');
  }, [showToast]);

  const updateSettings = useCallback(
    async (updater: (prev: SiteSettings) => SiteSettings) => {
      let nextSettings!: SiteSettings;
      setData((prev) => {
        nextSettings = updater(prev.settings);
        const next = { ...prev, settings: nextSettings };
        persistLocal(next);
        return next;
      });

      if (supabase) {
        const { error } = await supabase
          .from('site_settings')
          .upsert({ id: 1, data: nextSettings, updated_at: new Date().toISOString() });
        if (error) {
          showToast(`Saved locally; Supabase error: ${error.message}`, 'error');
          return;
        }
        showToast('Saved to Supabase PostgreSQL.');
        return;
      }

      try {
        const res = await fetch('/api/site-data/settings', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ settings: nextSettings }),
        });
        if (res.ok) {
          showToast('Webpage details saved to SQL database.');
          return;
        }
      } catch {
        // fallback toast below
      }
      showToast('Saved in browser storage (SQL server offline).', 'info');
    },
    [showToast]
  );

  const saveCollection = useCallback(
    async <T,>(
      endpoint: string,
      tableName: string,
      label: string,
      items: T[],
      stateKey: 'learningTopics' | 'curriculum' | 'projects' | 'testimonials' | 'faqs',
      supabaseMapper?: (item: T, idx: number) => Record<string, unknown>
    ) => {
      setData((prev) => {
        const next = { ...prev, [stateKey]: items };
        persistLocal(next);
        return next;
      });

      if (supabase && supabaseMapper) {
        await supabase.from(tableName).delete().neq('id', '__keep_none__');
        if (items.length > 0) {
          const { error } = await supabase.from(tableName).upsert(items.map(supabaseMapper));
          if (error) {
            showToast(`Saved locally; sync error: ${error.message}`, 'error');
            return;
          }
        }
        showToast(`${label} saved to Supabase.`);
        return;
      }

      try {
        const res = await fetch(`/api/site-data/${endpoint}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ items }),
        });
        if (res.ok) {
          showToast(`${label} saved to SQL database.`);
          return;
        }
      } catch {
        // fallback
      }
      showToast(`${label} saved locally.`, 'info');
    },
    [showToast]
  );

  const saveLearningTopics = useCallback(
    (topics: LearningTopic[]) =>
      saveCollection('topics', 'learning_topics', 'Learning topics', topics, 'learningTopics', (t, idx) => ({
        id: t.id,
        sort_order: idx,
        title: t.title,
        description: t.description,
        icon: t.icon,
        tag: t.tag,
      })),
    [saveCollection]
  );

  const saveCurriculum = useCallback(
    (modules: CurriculumModule[]) =>
      saveCollection('curriculum', 'curriculum_modules', 'Curriculum', modules, 'curriculum', (m, idx) => ({
        id: m.id,
        sort_order: idx,
        module_number: m.moduleNumber,
        title: m.title,
        summary: m.summary,
        duration: m.duration,
        topics: m.topics,
        video_preview_url: m.videoPreviewUrl || null,
        video_preview_title: m.videoPreviewTitle || null,
      })),
    [saveCollection]
  );

  const saveProjects = useCallback(
    (projects: ProjectItem[]) =>
      saveCollection('projects', 'projects', 'Workbooks & frameworks', projects, 'projects', (p, idx) => ({
        id: p.id,
        sort_order: idx,
        name: p.name,
        category: p.category,
        description: p.description,
        thumbnail: p.thumbnail,
        technologies: p.technologies,
        skills_gained: p.skillsGained,
        architecture_highlights: p.architectureHighlights || null,
      })),
    [saveCollection]
  );

  const saveTestimonials = useCallback(
    (testimonials: TestimonialItem[]) =>
      saveCollection('testimonials', 'testimonials', 'Testimonials', testimonials, 'testimonials', (t, idx) => ({
        id: t.id,
        sort_order: idx,
        name: t.name,
        role: t.role,
        previous_role: t.previousRole || null,
        company: t.company || null,
        photo: t.photo || null,
        review: t.review,
        career_story: t.careerStory || null,
        rating: t.rating,
        video_url: t.videoUrl || null,
        cohort: t.cohort || null,
      })),
    [saveCollection]
  );

  const saveFaqs = useCallback(
    (faqs: FaqItem[]) =>
      saveCollection('faqs', 'faqs', 'FAQs', faqs, 'faqs', (f, idx) => ({
        id: f.id,
        sort_order: idx,
        question: f.question,
        answer: f.answer,
        category: f.category,
      })),
    [saveCollection]
  );

  const submitEnrollment = useCallback(
    async (
      payload: Omit<EnrollmentRecord, 'id' | 'status' | 'paymentStatus' | 'amountQuoted' | 'currency' | 'createdAt'> & {
        status?: EnrollmentRecord['status'];
        paymentStatus?: EnrollmentRecord['paymentStatus'];
        amountQuoted?: number;
        currency?: string;
      }
    ): Promise<EnrollmentRecord> => {
      const record: EnrollmentRecord = {
        ...payload,
        id: generateId('cli'),
        programTier: payload.programTier || 'Free 90-Min Live Masterclass',
        notes: payload.notes || '',
        status: payload.status || 'pending',
        paymentStatus: payload.paymentStatus || 'awaiting_gateway',
        amountQuoted: payload.amountQuoted ?? data.settings.pricing.currentPrice,
        currency: payload.currency || data.settings.pricing.currency,
        createdAt: new Date().toISOString(),
      };

      if (supabase) {
        await supabase.from('enrollments').insert({
          id: record.id,
          full_name: record.fullName,
          email: record.email,
          phone: record.phone,
          program_tier: record.programTier,
          current_role_title: record.currentRole,
          experience_level: record.experienceLevel,
          goals: record.goals,
          notes: record.notes,
          status: record.status,
          payment_status: record.paymentStatus,
          amount_quoted: record.amountQuoted,
          currency: record.currency,
        });
      } else {
        try {
          const res = await fetch('/api/clients', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(record),
          });
          if (res.ok) {
            const json = (await res.json()) as { client?: EnrollmentRecord };
            if (json.client) {
              setData((prev) => {
                const next = { ...prev, enrollments: [json.client!, ...prev.enrollments] };
                persistLocal(next);
                return next;
              });
              return json.client;
            }
          }
        } catch {
          // Fallback to local state below
        }
      }

      setData((prev) => {
        const next = { ...prev, enrollments: [record, ...prev.enrollments] };
        persistLocal(next);
        return next;
      });
      return record;
    },
    [data.settings.pricing.currentPrice, data.settings.pricing.currency]
  );

  const updateEnrollment = useCallback(
    async (id: string, patch: Partial<EnrollmentRecord>) => {
      setData((prev) => {
        const next = {
          ...prev,
          enrollments: prev.enrollments.map((e) => (e.id === id ? { ...e, ...patch } : e)),
        };
        persistLocal(next);
        return next;
      });

      if (supabase) {
        await supabase
          .from('enrollments')
          .update({
            full_name: patch.fullName,
            email: patch.email,
            phone: patch.phone,
            program_tier: patch.programTier,
            current_role_title: patch.currentRole,
            experience_level: patch.experienceLevel,
            goals: patch.goals,
            notes: patch.notes,
            status: patch.status,
            payment_status: patch.paymentStatus,
          })
          .eq('id', id);
        showToast('Client updated in Supabase.');
        return;
      }

      try {
        const res = await fetch(`/api/clients/${encodeURIComponent(id)}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(patch),
        });
        if (res.ok) {
          showToast('Client record updated in SQL database.');
          return;
        }
      } catch {
        // fallback
      }
      showToast('Client updated locally.', 'info');
    },
    [showToast]
  );

  const deleteEnrollment = useCallback(
    async (id: string) => {
      setData((prev) => {
        const next = { ...prev, enrollments: prev.enrollments.filter((e) => e.id !== id) };
        persistLocal(next);
        return next;
      });

      if (supabase) {
        await supabase.from('enrollments').delete().eq('id', id);
        showToast('Client deleted from Supabase.', 'info');
        return;
      }

      try {
        const res = await fetch(`/api/clients/${encodeURIComponent(id)}`, { method: 'DELETE' });
        if (res.ok) {
          showToast('Client deleted from SQL database.', 'info');
          return;
        }
      } catch {
        // fallback
      }
      showToast('Client removed locally.', 'info');
    },
    [showToast]
  );

  const resetToDefaults = useCallback(async () => {
    setData((prev) => {
      const next = { ...DEFAULT_SITE_DATA, enrollments: prev.enrollments };
      persistLocal(next);
      return next;
    });
    try {
      await fetch('/api/site-data', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_SITE_DATA),
      });
    } catch {
      // ignore if offline
    }
    showToast('Webpage content reset to defaults (clients preserved).', 'info');
  }, [showToast]);

  const importSiteData = useCallback(
    async (next: SiteData) => {
      setData(next);
      persistLocal(next);
      try {
        await fetch('/api/site-data', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(next),
        });
      } catch {
        // ignore if offline
      }
      showToast('Imported site configuration.');
    },
    [showToast]
  );

  return (
    <SiteDataContext.Provider
      value={{
        data,
        loading,
        syncMode,
        dbInfo,
        isAdminAuthenticated: Boolean(adminEmail),
        adminEmail,
        toast,
        showToast,
        loginAdmin,
        logoutAdmin,
        updateSettings,
        saveLearningTopics,
        saveCurriculum,
        saveProjects,
        saveTestimonials,
        saveFaqs,
        submitEnrollment,
        updateEnrollment,
        deleteEnrollment,
        resetToDefaults,
        importSiteData,
        refreshFromRemote,
        refreshClients,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) throw new Error('useSiteData must be used inside SiteDataProvider');
  return ctx;
}
