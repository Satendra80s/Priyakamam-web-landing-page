import {
  BookOpen,
  CreditCard,
  ExternalLink,
  Eye,
  EyeOff,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  MessageSquareQuote,
  RefreshCw,
  Rocket,
  Save,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  CurriculumEditor,
  FaqsEditor,
  LearningTopicsEditor,
  ProjectsEditor,
  TestimonialsEditor,
} from '../components/admin/AdminCollections';
import { MediaLibraryManager } from '../components/admin/AdminEnrollmentsMedia';
import { FieldLabel, LinesEditor, TextAreaInput, TextInput } from '../components/admin/AdminFields';
import { AdminShell } from '../components/admin/AdminShell';
import { useSiteData } from '../context/SiteDataContext';
import { ProgramTier } from '../types/site';

type EditorTab =
  | 'hero'
  | 'instructor'
  | 'outcomes'
  | 'curriculum'
  | 'projects'
  | 'testimonials'
  | 'pricing'
  | 'faqs'
  | 'media';

const TABS: { key: EditorTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: 'hero', label: 'Hero & Footer', icon: Sparkles },
  { key: 'instructor', label: 'Instructor', icon: UserCheck },
  { key: 'outcomes', label: 'Method & Outcomes', icon: Layers },
  { key: 'curriculum', label: 'Masterclass Agenda', icon: BookOpen },
  { key: 'projects', label: 'Workbooks', icon: Rocket },
  { key: 'testimonials', label: 'Leader Stories', icon: MessageSquareQuote },
  { key: 'pricing', label: 'Programs & Pricing', icon: CreditCard },
  { key: 'faqs', label: 'FAQs', icon: HelpCircle },
  { key: 'media', label: 'Media & Video', icon: ImageIcon },
];

export function AdminWebpageEditorPage() {
  const { data, updateSettings, resetToDefaults } = useSiteData();
  const [tab, setTab] = useState<EditorTab>('hero');
  const [showPreview, setShowPreview] = useState(true);
  const [previewKey, setPreviewKey] = useState(0);

  const [heroDraft, setHeroDraft] = useState(data.settings.hero);
  const [ctaDraft, setCtaDraft] = useState(data.settings.finalCta);
  const [footerDraft, setFooterDraft] = useState(data.settings.footer);
  const [instructorDraft, setInstructorDraft] = useState(data.settings.instructor);
  const [pricingDraft, setPricingDraft] = useState(data.settings.pricing);
  const [programsDraft, setProgramsDraft] = useState<ProgramTier[]>(data.settings.pricing.programs ?? []);

  useEffect(() => {
    setHeroDraft(data.settings.hero);
    setCtaDraft(data.settings.finalCta);
    setFooterDraft(data.settings.footer);
    setInstructorDraft(data.settings.instructor);
    setPricingDraft(data.settings.pricing);
    setProgramsDraft(data.settings.pricing.programs ?? []);
  }, [data.settings]);

  const reloadPreview = () => setPreviewKey((k) => k + 1);

  const saveHeroAndFooter = async () => {
    await updateSettings((prev) => ({
      ...prev,
      hero: heroDraft,
      finalCta: ctaDraft,
      footer: footerDraft,
    }));
    reloadPreview();
  };

  const saveInstructor = async () => {
    await updateSettings((prev) => ({ ...prev, instructor: instructorDraft }));
    reloadPreview();
  };

  const savePricing = async () => {
    await updateSettings((prev) => ({
      ...prev,
      pricing: { ...pricingDraft, programs: programsDraft },
    }));
    reloadPreview();
  };

  const updateProgram = (id: string, patch: Partial<ProgramTier>) => {
    setProgramsDraft((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  return (
    <AdminShell>
      <div className="space-y-5">
        {/* Header Bar */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-display text-4xl text-foreground sm:text-5xl">Update Webpage Details</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Edit any headline, trainer profile, agenda block, pricing tier, FAQ, or media asset and preview it live.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={resetToDefaults}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-bold text-foreground hover:border-primary/40"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Reset Defaults
            </button>
            <button
              type="button"
              onClick={() => setShowPreview((v) => !v)}
              className="btn-plum inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold"
            >
              {showPreview ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {showPreview ? 'Hide Live Preview' : 'Show Live Preview'}
            </button>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="surface-card flex gap-1.5 overflow-x-auto rounded-2xl p-2">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  active
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${active ? 'text-accent' : ''}`} />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Split Editor + Live Webpage Preview */}
        <div className={`grid gap-6 ${showPreview ? 'xl:grid-cols-12' : ''}`}>
          <div className={`min-w-0 space-y-5 ${showPreview ? 'xl:col-span-7' : ''}`}>
            {tab === 'hero' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-3xl text-foreground">Hero, CTA &amp; Footer</h2>
                  <button type="button" onClick={saveHeroAndFooter} className="btn-plum inline-flex cursor-pointer items-center gap-1.5 rounded-full px-5 py-2 text-xs font-bold">
                    <Save className="h-3.5 w-3.5" /> Save &amp; Refresh Preview
                  </button>
                </div>

                <div className="surface-card space-y-4 rounded-2xl p-5">
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <TextInput label="Brand Name" value={heroDraft.brandName} onChange={(v) => setHeroDraft({ ...heroDraft, brandName: v })} />
                    <TextInput label="Brand Tagline" value={heroDraft.brandTagline} onChange={(v) => setHeroDraft({ ...heroDraft, brandTagline: v })} />
                    <TextInput label="Course / Masterclass Title" value={heroDraft.courseTitle} onChange={(v) => setHeroDraft({ ...heroDraft, courseTitle: v })} />
                    <TextInput label="Hero Badge" value={heroDraft.badgeText} onChange={(v) => setHeroDraft({ ...heroDraft, badgeText: v })} />
                    <TextInput label="Headline" value={heroDraft.headline} onChange={(v) => setHeroDraft({ ...heroDraft, headline: v })} />
                    <TextInput label="Headline Highlight (Italic)" value={heroDraft.headlineHighlight} onChange={(v) => setHeroDraft({ ...heroDraft, headlineHighlight: v })} />
                  </div>
                  <TextAreaInput label="Hero Description" rows={3} value={heroDraft.description} onChange={(v) => setHeroDraft({ ...heroDraft, description: v })} />
                  <div className="grid gap-3.5 sm:grid-cols-3">
                    <TextInput label="Duration" value={heroDraft.duration} onChange={(v) => setHeroDraft({ ...heroDraft, duration: v })} />
                    <TextInput label="Designed For / Level" value={heroDraft.level} onChange={(v) => setHeroDraft({ ...heroDraft, level: v })} />
                    <TextInput label="Format" value={heroDraft.format} onChange={(v) => setHeroDraft({ ...heroDraft, format: v })} />
                  </div>
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <TextInput label="Primary CTA Text" value={heroDraft.primaryCtaText} onChange={(v) => setHeroDraft({ ...heroDraft, primaryCtaText: v })} />
                    <TextInput label="Secondary CTA Text" value={heroDraft.secondaryCtaText} onChange={(v) => setHeroDraft({ ...heroDraft, secondaryCtaText: v })} />
                  </div>
                </div>

                <div className="surface-card space-y-4 rounded-2xl p-5">
                  <h3 className="font-display text-2xl text-foreground">Final Call to Action</h3>
                  <TextInput label="Headline" value={ctaDraft.headline} onChange={(v) => setCtaDraft({ ...ctaDraft, headline: v })} />
                  <TextAreaInput label="Description" rows={2} value={ctaDraft.description} onChange={(v) => setCtaDraft({ ...ctaDraft, description: v })} />
                  <TextInput label="Button Label" value={ctaDraft.buttonText} onChange={(v) => setCtaDraft({ ...ctaDraft, buttonText: v })} />
                </div>

                <div className="surface-card space-y-4 rounded-2xl p-5">
                  <h3 className="font-display text-2xl text-foreground">Footer &amp; Contact</h3>
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <TextInput label="Contact Email" value={footerDraft.email} onChange={(v) => setFooterDraft({ ...footerDraft, email: v })} />
                    <TextInput label="Contact Phone" value={footerDraft.phone} onChange={(v) => setFooterDraft({ ...footerDraft, phone: v })} />
                    <TextInput
                      label="WhatsApp Number (for redirect)"
                      value={footerDraft.whatsappNumber ?? ''}
                      onChange={(v) => setFooterDraft({ ...footerDraft, whatsappNumber: v })}
                      placeholder="919876543210 (country code + number)"
                    />
                    <TextInput label="Location" value={footerDraft.location} onChange={(v) => setFooterDraft({ ...footerDraft, location: v })} />
                    <TextInput label="Copyright Name" value={footerDraft.copyrightName} onChange={(v) => setFooterDraft({ ...footerDraft, copyrightName: v })} />
                    <TextInput label="LinkedIn URL" value={footerDraft.linkedinUrl} onChange={(v) => setFooterDraft({ ...footerDraft, linkedinUrl: v })} />
                    <TextInput label="Instagram URL" value={footerDraft.instagramUrl} onChange={(v) => setFooterDraft({ ...footerDraft, instagramUrl: v })} />
                    <TextInput label="YouTube URL" value={footerDraft.youtubeUrl} onChange={(v) => setFooterDraft({ ...footerDraft, youtubeUrl: v })} />
                  </div>
                </div>
              </div>
            )}

            {tab === 'instructor' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-3xl text-foreground">Trainer Profile</h2>
                  <button type="button" onClick={saveInstructor} className="btn-plum inline-flex cursor-pointer items-center gap-1.5 rounded-full px-5 py-2 text-xs font-bold">
                    <Save className="h-3.5 w-3.5" /> Save &amp; Preview
                  </button>
                </div>
                <div className="surface-card space-y-4 rounded-2xl p-5">
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <TextInput label="Full Name" value={instructorDraft.fullName} onChange={(v) => setInstructorDraft({ ...instructorDraft, fullName: v })} />
                    <TextInput label="Designation" value={instructorDraft.designation} onChange={(v) => setInstructorDraft({ ...instructorDraft, designation: v })} />
                    <TextInput label="Badge Label" value={instructorDraft.yearsExperience} onChange={(v) => setInstructorDraft({ ...instructorDraft, yearsExperience: v })} />
                    <TextInput label="Organization" value={instructorDraft.currentCompany} onChange={(v) => setInstructorDraft({ ...instructorDraft, currentCompany: v })} />
                    <TextInput label="Portrait URL" value={instructorDraft.portraitUrl} onChange={(v) => setInstructorDraft({ ...instructorDraft, portraitUrl: v })} />
                    <TextInput label="LinkedIn URL" value={instructorDraft.linkedinUrl} onChange={(v) => setInstructorDraft({ ...instructorDraft, linkedinUrl: v })} />
                  </div>
                  <TextAreaInput label="Primary Bio" rows={3} value={instructorDraft.bio} onChange={(v) => setInstructorDraft({ ...instructorDraft, bio: v })} />
                  <TextAreaInput label="Extended Bio" rows={3} value={instructorDraft.extendedBio} onChange={(v) => setInstructorDraft({ ...instructorDraft, extendedBio: v })} />
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <LinesEditor label="Focus Sectors" items={instructorDraft.previousCompanies} onChange={(previousCompanies) => setInstructorDraft({ ...instructorDraft, previousCompanies })} />
                    <LinesEditor label="Expertise Tags" items={instructorDraft.expertise} onChange={(expertise) => setInstructorDraft({ ...instructorDraft, expertise })} />
                  </div>
                  <LinesEditor label="Key Achievements" items={instructorDraft.achievements} onChange={(achievements) => setInstructorDraft({ ...instructorDraft, achievements })} />
                </div>
              </div>
            )}

            {tab === 'pricing' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-3xl text-foreground">Masterclass &amp; Program Tiers</h2>
                  <button type="button" onClick={savePricing} className="btn-plum inline-flex cursor-pointer items-center gap-1.5 rounded-full px-5 py-2 text-xs font-bold">
                    <Save className="h-3.5 w-3.5" /> Save Pricing &amp; Preview
                  </button>
                </div>
                <div className="surface-card space-y-4 rounded-2xl p-5">
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <TextInput label="Featured Session Name" value={pricingDraft.planName} onChange={(v) => setPricingDraft({ ...pricingDraft, planName: v })} />
                    <div>
                      <FieldLabel>Currency</FieldLabel>
                      <select
                        value={pricingDraft.currency}
                        onChange={(e) => setPricingDraft({ ...pricingDraft, currency: e.target.value as 'INR' | 'USD' })}
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary"
                      >
                        <option value="USD">USD ($)</option>
                        <option value="INR">INR (₹)</option>
                      </select>
                    </div>
                    <TextInput label="Original Value" type="number" value={pricingDraft.originalPrice} onChange={(v) => setPricingDraft({ ...pricingDraft, originalPrice: Number(v) || 0 })} />
                    <TextInput label="Session Price (0 = Free)" type="number" value={pricingDraft.currentPrice} onChange={(v) => setPricingDraft({ ...pricingDraft, currentPrice: Number(v) || 0 })} />
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl bg-secondary/45 px-3.5 py-2.5">
                    <input
                      id="offer-toggle"
                      type="checkbox"
                      checked={pricingDraft.limitedOfferEnabled}
                      onChange={(e) => setPricingDraft({ ...pricingDraft, limitedOfferEnabled: e.target.checked })}
                      className="h-4 w-4 accent-primary"
                    />
                    <label htmlFor="offer-toggle" className="text-xs font-bold text-foreground">
                      Show highlight banner label
                    </label>
                  </div>
                  <TextInput label="Banner Label" value={pricingDraft.limitedOfferLabel} onChange={(v) => setPricingDraft({ ...pricingDraft, limitedOfferLabel: v })} />
                  <LinesEditor label="Included Items" items={pricingDraft.inclusions} onChange={(inclusions) => setPricingDraft({ ...pricingDraft, inclusions })} />
                </div>

                <div className="space-y-4">
                  <h3 className="font-display text-2xl text-foreground">Silver / Gold / Diamond Tiers</h3>
                  {programsDraft.map((tier) => (
                    <div key={tier.id} className="surface-card space-y-3 rounded-2xl p-5">
                      <div className="grid gap-3 sm:grid-cols-3">
                        <TextInput label="Tier Name" value={tier.name} onChange={(v) => updateProgram(tier.id, { name: v })} />
                        <TextInput label="Descriptor" value={tier.descriptor} onChange={(v) => updateProgram(tier.id, { descriptor: v })} />
                        <TextInput label="Price Label" value={tier.priceLabel} onChange={(v) => updateProgram(tier.id, { priceLabel: v })} />
                      </div>
                      <TextInput label="Summary" value={tier.summary} onChange={(v) => updateProgram(tier.id, { summary: v })} />
                      <LinesEditor label="Features" items={tier.features} onChange={(features) => updateProgram(tier.id, { features })} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'outcomes' && <LearningTopicsEditor />}
            {tab === 'curriculum' && <CurriculumEditor />}
            {tab === 'projects' && <ProjectsEditor />}
            {tab === 'testimonials' && <TestimonialsEditor />}
            {tab === 'faqs' && <FaqsEditor />}
            {tab === 'media' && <MediaLibraryManager />}
          </div>

          {/* Live Webpage Preview Pane */}
          {showPreview && (
            <aside className="xl:col-span-5">
              <div className="surface-card sticky top-24 overflow-hidden rounded-3xl">
                <div className="flex items-center justify-between border-b border-border bg-secondary/45 px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <span className="ml-2 font-mono text-[10px] font-semibold text-muted-foreground">
                      Live Webpage Preview
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={reloadPreview}
                      className="rounded-lg p-1 text-muted-foreground hover:bg-card hover:text-primary"
                      title="Refresh preview"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                    </button>
                    <a
                      href="/"
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg p-1 text-muted-foreground hover:bg-card hover:text-primary"
                      title="Open in new tab"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
                <iframe
                  key={previewKey}
                  src={import.meta.env.BASE_URL}
                  title="Live landing page preview"
                  className="h-[74vh] w-full bg-background"
                />
              </div>
            </aside>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
