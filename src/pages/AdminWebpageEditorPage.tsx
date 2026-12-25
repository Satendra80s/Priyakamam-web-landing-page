import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  Image as ImageIcon,
  RefreshCw,
  RotateCcw,
  Save,
  Sparkles,
  Upload,
} from 'lucide-react';
import { ChangeEvent, DragEvent, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AdminShell } from '../components/admin/AdminShell';
import { TextAreaInput, TextInput } from '../components/admin/AdminFields';
import { useSiteData } from '../context/SiteDataContext';
import {
  DEFAULT_OFFER_PLACEHOLDERS,
  isPlaceholderFilled,
  OfferPlaceholders,
  PLACEHOLDER_LABELS,
} from '../data/offerContent';
import { compressImageToDataUrl } from '../lib/utils';

type EditorTab = 'placeholders' | 'contact' | 'media';

const PLACEHOLDER_FIELDS: {
  key: keyof OfferPlaceholders;
  title: string;
  where: string;
  placeholder: string;
  multiline?: boolean;
}[] = [
  {
    key: 'calendlyUrl',
    title: 'Calendly booking link',
    where: 'Home button & Fit-call form routing',
    placeholder: 'https://calendly.com/your-handle/30min',
  },
  {
    key: 'teamTrainingFormat',
    title: 'Team training length and group size',
    where: 'Work With Me → For teams → Format line',
    placeholder: 'e.g. Two 3-hour sessions, up to 25 people',
  },
  {
    key: 'webinarDate',
    title: 'Free webinar date and time (US and India)',
    where: 'Work With Me → For founders → Free webinar',
    placeholder: 'e.g. Saturday, 16 Jan · 10:00 AM ET / 8:30 PM IST',
  },
  {
    key: 'workshopFormat',
    title: 'Product and Idea Workshop date and length',
    where: 'Work With Me → For founders → Workshop format',
    placeholder: 'e.g. 24 Jan · 3 hours live',
  },
  {
    key: 'proofBlock',
    title: 'Proof block (one client result with written permission)',
    where: 'Why work with me section (hidden until filled)',
    placeholder: 'Who, the problem, what changed.',
    multiline: true,
  },
];

export function AdminWebpageEditorPage() {
  const { data, updateSettings, showToast } = useSiteData();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab');
  const [tab, setTab] = useState<EditorTab>(
    initialTab === 'media' || initialTab === 'contact' || initialTab === 'placeholders'
      ? initialTab
      : 'placeholders'
  );
  const [showPreview, setShowPreview] = useState(true);
  const [previewKey, setPreviewKey] = useState(0);
  const [previewPath, setPreviewPath] = useState<'/' | '/work-with-me'>('/');
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [draggingOver, setDraggingOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const defaultPortrait = `${import.meta.env.BASE_URL}images/instructor-portrait.jpg`;

  const switchTab = (next: EditorTab) => {
    setTab(next);
    setSearchParams({ tab: next }, { replace: true });
  };

  const [phDraft, setPhDraft] = useState<OfferPlaceholders>(
    data.settings.placeholders ?? DEFAULT_OFFER_PLACEHOLDERS
  );
  const [footerDraft, setFooterDraft] = useState(data.settings.footer);
  const [portraitDraft, setPortraitDraft] = useState(data.settings.instructor.portraitUrl);

  useEffect(() => {
    setPhDraft(data.settings.placeholders ?? DEFAULT_OFFER_PLACEHOLDERS);
    setFooterDraft(data.settings.footer);
    setPortraitDraft(data.settings.instructor.portraitUrl);
  }, [data.settings]);

  const reloadPreview = () => setPreviewKey((k) => k + 1);

  const filledCount = PLACEHOLDER_FIELDS.filter((f) => isPlaceholderFilled(phDraft[f.key])).length;

  const saveAll = async () => {
    await updateSettings((prev) => ({
      ...prev,
      placeholders: phDraft,
      footer: footerDraft,
      instructor: { ...prev.instructor, portraitUrl: portraitDraft },
    }));
    reloadPreview();
  };

  const handlePhotoFile = async (file?: File | null) => {
    if (!file) return;
    setUploadingPhoto(true);
    try {
      const dataUrl = await compressImageToDataUrl(file, 1000, 0.86);
      setPortraitDraft(dataUrl);
      await updateSettings((prev) => ({
        ...prev,
        instructor: { ...prev.instructor, portraitUrl: dataUrl },
      }));
      reloadPreview();
      showToast('Photo uploaded and saved.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to upload photo.', 'error');
    } finally {
      setUploadingPhoto(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const onFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    handlePhotoFile(e.target.files?.[0]);
  };

  const onDropPhoto = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDraggingOver(false);
    handlePhotoFile(e.dataTransfer.files?.[0]);
  };

  const handleResetPhoto = async () => {
    setPortraitDraft(defaultPortrait);
    await updateSettings((prev) => ({
      ...prev,
      instructor: { ...prev.instructor, portraitUrl: defaultPortrait },
    }));
    reloadPreview();
    showToast('Portrait reset to default studio photo.', 'info');
  };

  return (
    <AdminShell>
      <div className="space-y-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-display text-4xl text-foreground sm:text-5xl">
              Update Webpage Details
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Every <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-[11px] text-primary">[[PLACEHOLDER]]</code> stays hidden from visitors until you fill it in here and save.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={saveAll}
              className="btn-plum inline-flex cursor-pointer items-center gap-1.5 rounded-full px-5 py-2 text-xs font-bold"
            >
              <Save className="h-3.5 w-3.5" />
              Save to SQL
            </button>
            <button
              type="button"
              onClick={() => setShowPreview((v) => !v)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-bold text-foreground hover:border-primary/40"
            >
              {showPreview ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {showPreview ? 'Hide Preview' : 'Show Preview'}
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="surface-card flex flex-wrap gap-1.5 rounded-2xl p-2">
          <button
            type="button"
            onClick={() => switchTab('placeholders')}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
              tab === 'placeholders'
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
            }`}
          >
            <Sparkles className={`h-3.5 w-3.5 ${tab === 'placeholders' ? 'text-accent' : ''}`} />
            TODO Placeholders ({filledCount}/{PLACEHOLDER_FIELDS.length})
          </button>
          <button
            type="button"
            onClick={() => switchTab('contact')}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
              tab === 'contact'
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
            }`}
          >
            Contact, WhatsApp &amp; Socials
          </button>
          <button
            type="button"
            onClick={() => switchTab('media')}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
              tab === 'media'
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
            }`}
          >
            <ImageIcon className="h-3.5 w-3.5" />
            Change Photo
          </button>
        </div>

        {/* Split Editor + Live Preview */}
        <div className={`grid gap-6 ${showPreview ? 'xl:grid-cols-12' : ''}`}>
          <div className={`space-y-4 ${showPreview ? 'xl:col-span-6' : 'max-w-3xl'}`}>
            {tab === 'placeholders' &&
              PLACEHOLDER_FIELDS.map((field) => {
                const value = phDraft[field.key] ?? '';
                const filled = isPlaceholderFilled(value);
                return (
                  <div key={field.key} className="surface-card rounded-2xl p-5">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="font-mono text-[10px] font-bold text-primary">
                          {PLACEHOLDER_LABELS[field.key]}
                        </p>
                        <h3 className="font-display text-2xl text-foreground">{field.title}</h3>
                        <p className="text-xs text-muted-foreground">Shown on: {field.where}</p>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase ${
                          filled
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-900'
                        }`}
                      >
                        {filled ? (
                          <>
                            <CheckCircle2 className="h-3 w-3" /> Live on site
                          </>
                        ) : (
                          <>
                            <AlertCircle className="h-3 w-3" /> Hidden TODO
                          </>
                        )}
                      </span>
                    </div>

                    {field.multiline ? (
                      <TextAreaInput
                        label="Fill in to reveal publicly"
                        rows={3}
                        value={value}
                        onChange={(v) => setPhDraft({ ...phDraft, [field.key]: v })}
                        placeholder={field.placeholder}
                      />
                    ) : (
                      <TextInput
                        label="Fill in to reveal publicly"
                        value={value}
                        onChange={(v) => setPhDraft({ ...phDraft, [field.key]: v })}
                        placeholder={field.placeholder}
                      />
                    )}
                  </div>
                );
              })}

            {tab === 'contact' && (
              <div className="surface-card space-y-4 rounded-2xl p-6">
                <h2 className="font-display text-3xl text-foreground">Contact &amp; Links</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <TextInput
                    label="Contact Email"
                    value={footerDraft.email}
                    onChange={(v) => setFooterDraft({ ...footerDraft, email: v })}
                  />
                  <TextInput
                    label="Phone Number"
                    value={footerDraft.phone}
                    onChange={(v) => setFooterDraft({ ...footerDraft, phone: v })}
                  />
                  <TextInput
                    label="WhatsApp Number (optional follow-up)"
                    value={footerDraft.whatsappNumber ?? ''}
                    onChange={(v) => setFooterDraft({ ...footerDraft, whatsappNumber: v })}
                    placeholder="919876543210 or 1xxxxxxxxxx"
                  />
                  <TextInput
                    label="LinkedIn URL"
                    value={footerDraft.linkedinUrl}
                    onChange={(v) => setFooterDraft({ ...footerDraft, linkedinUrl: v })}
                  />
                  <TextInput
                    label="Instagram URL"
                    value={footerDraft.instagramUrl}
                    onChange={(v) => setFooterDraft({ ...footerDraft, instagramUrl: v })}
                  />
                  <TextInput
                    label="YouTube URL"
                    value={footerDraft.youtubeUrl}
                    onChange={(v) => setFooterDraft({ ...footerDraft, youtubeUrl: v })}
                  />
                </div>
              </div>
            )}

            {tab === 'media' && (
              <div className="surface-card space-y-5 rounded-2xl p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-3xl text-foreground">Change Priyanka’s Photo</h2>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Upload a photo from your computer or paste an image URL. Updates both the Home hero and About section automatically.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetPhoto}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-bold text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset default
                  </button>
                </div>

                {/* Upload Dropzone */}
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDraggingOver(true);
                  }}
                  onDragLeave={() => setDraggingOver(false)}
                  onDrop={onDropPhoto}
                  onClick={() => fileInputRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click();
                  }}
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-8 text-center transition ${
                    draggingOver
                      ? 'border-primary bg-secondary/70'
                      : 'border-border bg-background hover:border-primary/50 hover:bg-secondary/35'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={onFileInputChange}
                    className="hidden"
                  />
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-primary">
                    <Upload className="h-5 w-5" />
                  </div>
                  <p className="text-sm font-bold text-foreground">
                    {uploadingPhoto ? 'Uploading & resizing photo...' : 'Click to upload photo or drag & drop here'}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    JPG, PNG, or WebP · automatically resized and saved to SQL
                  </p>
                </div>

                {/* Live Portrait Preview */}
                {portraitDraft && (
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-full max-w-xs overflow-hidden rounded-[1.75rem] border border-border bg-primary-deep p-2.5">
                      <img
                        src={portraitDraft}
                        alt="Portrait preview"
                        className="aspect-[4/5] w-full rounded-[1.25rem] object-cover object-top"
                      />
                    </div>
                  </div>
                )}

                {/* URL Alternative */}
                <div className="border-t border-border pt-4">
                  <TextInput
                    label="Or paste an image URL"
                    value={portraitDraft.startsWith('data:') ? '' : portraitDraft}
                    onChange={setPortraitDraft}
                    placeholder="https://example.com/your-photo.jpg"
                  />
                  {portraitDraft.startsWith('data:') && (
                    <p className="mt-1.5 text-[11px] font-medium text-emerald-700">
                      Using your uploaded custom photo. Paste a URL above or upload a new file to replace it.
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {showPreview && (
            <aside className="xl:col-span-6">
              <div className="surface-card sticky top-24 overflow-hidden rounded-3xl">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-secondary/45 px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPreviewPath('/')}
                      className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-bold ${
                        previewPath === '/' ? 'bg-primary text-primary-foreground' : 'bg-card text-foreground'
                      }`}
                    >
                      Home
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewPath('/work-with-me')}
                      className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-bold ${
                        previewPath === '/work-with-me' ? 'bg-primary text-primary-foreground' : 'bg-card text-foreground'
                      }`}
                    >
                      Work With Me
                    </button>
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
                      href={`${import.meta.env.BASE_URL}${previewPath.replace(/^\//, '')}`}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg p-1 text-muted-foreground hover:bg-card hover:text-primary"
                      title="Open live page"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
                <iframe
                  key={`${previewKey}-${previewPath}`}
                  src={`${import.meta.env.BASE_URL}${previewPath.replace(/^\//, '')}`}
                  title="Live webpage preview"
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
