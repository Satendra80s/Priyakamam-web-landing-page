import { Download, Film, Image as ImageIcon, Plus, Save, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useSiteData } from '../../context/SiteDataContext';
import { downloadCsv, formatCurrency, generateId } from '../../lib/utils';
import { EnrollmentRecord, MediaAsset } from '../../types/site';
import { FieldLabel, TextInput } from './AdminFields';

export function EnrollmentsManager() {
  const { data, updateEnrollment, deleteEnrollment } = useSiteData();
  const enrollments = data.enrollments;

  const handleExport = () => {
    downloadCsv(
      'masterclass-enrollments.csv',
      ['Ref ID', 'Full Name', 'Email', 'Phone', 'Current Role', 'Experience', 'Status', 'Payment', 'Quoted Amount', 'Currency', 'Created At', 'Goals'],
      enrollments.map((e) => [
        e.id,
        e.fullName,
        e.email,
        e.phone,
        e.currentRole,
        e.experienceLevel,
        e.status,
        e.paymentStatus,
        e.amountQuoted,
        e.currency,
        e.createdAt,
        e.goals,
      ])
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-foreground">Registrations &amp; Enrollments</h2>
          <p className="text-xs text-muted-foreground">
            {enrollments.length} registration record{enrollments.length === 1 ? '' : 's'} captured from the enrollment modal.
          </p>
        </div>
        <button
          type="button"
          onClick={handleExport}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-primary/30 bg-secondary px-4 py-2 text-xs font-semibold text-primary transition hover:bg-secondary"
        >
          <Download className="h-3.5 w-3.5" />
          Export CSV
        </button>
      </div>

      {enrollments.length === 0 ? (
        <div className="surface-card rounded-2xl p-10 text-center text-sm text-muted-foreground">
          No registrations submitted yet. Submit the Enroll Now form on the landing page to test capturing a lead.
        </div>
      ) : (
        <div className="surface-card overflow-hidden rounded-2xl">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-xs">
              <thead className="border-b border-border bg-secondary/70 font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                <tr>
                  <th className="px-4 py-3.5">Learner</th>
                  <th className="px-4 py-3.5">Role / Exp</th>
                  <th className="px-4 py-3.5">Fee</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">Payment</th>
                  <th className="px-4 py-3.5">Date</th>
                  <th className="px-4 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {enrollments.map((rec) => (
                  <tr key={rec.id} className="hover:bg-secondary/35">
                    <td className="px-4 py-3.5">
                      <div className="font-semibold text-foreground">{rec.fullName}</div>
                      <div className="text-muted-foreground">{rec.email}</div>
                      <div className="font-mono text-[10px] text-muted-foreground">{rec.phone}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="text-foreground">{rec.currentRole || '—'}</div>
                      <div className="text-muted-foreground">{rec.experienceLevel}</div>
                    </td>
                    <td className="px-4 py-3.5 font-mono text-foreground">
                      {formatCurrency(rec.amountQuoted, (rec.currency === 'USD' ? 'USD' : 'INR'))}
                    </td>
                    <td className="px-4 py-3.5">
                      <select
                        value={rec.status}
                        onChange={(e) => updateEnrollment(rec.id, { status: e.target.value as EnrollmentRecord['status'] })}
                        className="rounded-lg border border-border bg-background px-2.5 py-1 text-xs text-foreground outline-none focus:border-primary"
                      >
                        <option value="pending">Pending</option>
                        <option value="contacted">Contacted</option>
                        <option value="enrolled">Enrolled</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="px-4 py-3.5">
                      <select
                        value={rec.paymentStatus}
                        onChange={(e) => updateEnrollment(rec.id, { paymentStatus: e.target.value as EnrollmentRecord['paymentStatus'] })}
                        className="rounded-lg border border-border bg-background px-2.5 py-1 text-xs text-foreground outline-none focus:border-primary"
                      >
                        <option value="awaiting_gateway">Awaiting Gateway</option>
                        <option value="pending">Pending</option>
                        <option value="paid">Paid</option>
                        <option value="refunded">Refunded</option>
                      </select>
                    </td>
                    <td className="px-4 py-3.5 font-mono text-[11px] text-muted-foreground">
                      {new Date(rec.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => deleteEnrollment(rec.id)}
                        className="rounded-lg p-1.5 text-rose-600 transition hover:bg-rose-50"
                        aria-label="Delete enrollment"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export function MediaLibraryManager() {
  const { data, updateSettings } = useSiteData();
  const [assets, setAssets] = useState<MediaAsset[]>(data.settings.mediaLibrary);
  const [heroThumb, setHeroThumb] = useState(data.settings.hero.heroVideoThumbnail);
  const [heroVideo, setHeroVideo] = useState(data.settings.hero.heroVideoUrl);
  const [instructorPhoto, setInstructorPhoto] = useState(data.settings.instructor.portraitUrl);

  const handleSave = async () => {
    await updateSettings((prev) => ({
      ...prev,
      hero: { ...prev.hero, heroVideoThumbnail: heroThumb, heroVideoUrl: heroVideo },
      instructor: { ...prev.instructor, portraitUrl: instructorPhoto },
      mediaLibrary: assets,
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-foreground">Images &amp; Video Assets</h2>
          <p className="text-xs text-muted-foreground">Manage key hero video URLs, instructor portrait, and reusable asset references.</p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          className="btn-plum inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold"
        >
          <Save className="h-3.5 w-3.5" /> Save Media Settings
        </button>
      </div>

      <div className="surface-card grid gap-4 rounded-2xl p-5 md:grid-cols-2">
        <TextInput label="Instructor Portrait URL" value={instructorPhoto} onChange={setInstructorPhoto} />
        <TextInput label="Hero Video Thumbnail URL" value={heroThumb} onChange={setHeroThumb} />
        <div className="md:col-span-2">
          <TextInput
            label="Hero Intro Video URL (YouTube, Vimeo, or MP4)"
            value={heroVideo}
            onChange={setHeroVideo}
            placeholder="https://www.youtube.com/watch?v=..."
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <h3 className="font-display text-base font-bold text-foreground">Catalog Assets</h3>
        <button
          type="button"
          onClick={() =>
            setAssets((p) => [
              ...p,
              { id: generateId('media'), label: 'New Asset', url: '', type: 'image', usage: 'General' },
            ])
          }
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground"
        >
          <Plus className="h-3.5 w-3.5" /> Add Asset
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {assets.map((asset) => (
          <div key={asset.id} className="surface-card space-y-3 rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-primary">
                {asset.type === 'video' ? <Film className="h-3.5 w-3.5" /> : <ImageIcon className="h-3.5 w-3.5" />}
                {asset.type.toUpperCase()}
              </span>
              <button
                type="button"
                onClick={() => setAssets((p) => p.filter((x) => x.id !== asset.id))}
                className="rounded p-1 text-rose-600 hover:bg-rose-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
            {asset.type === 'image' && asset.url && (
              <div className="aspect-[16/9] overflow-hidden rounded-xl border border-border bg-background">
                <img src={asset.url} alt={asset.label} className="h-full w-full object-cover" />
              </div>
            )}
            <div className="grid gap-2.5 sm:grid-cols-2">
              <TextInput
                label="Label"
                value={asset.label}
                onChange={(v) => setAssets((p) => p.map((a) => (a.id === asset.id ? { ...a, label: v } : a)))}
              />
              <div>
                <FieldLabel>Type</FieldLabel>
                <select
                  value={asset.type}
                  onChange={(e) => setAssets((p) => p.map((a) => (a.id === asset.id ? { ...a, type: e.target.value as 'image' | 'video' } : a)))}
                  className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
                >
                  <option value="image">Image</option>
                  <option value="video">Video</option>
                </select>
              </div>
            </div>
            <TextInput
              label="Asset URL"
              value={asset.url}
              onChange={(v) => setAssets((p) => p.map((a) => (a.id === asset.id ? { ...a, url: v } : a)))}
            />
            <TextInput
              label="Used In"
              value={asset.usage}
              onChange={(v) => setAssets((p) => p.map((a) => (a.id === asset.id ? { ...a, usage: v } : a)))}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
