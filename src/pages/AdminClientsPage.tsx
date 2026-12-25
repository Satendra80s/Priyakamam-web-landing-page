import {
  Database,
  Download,
  Eye,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { AdminShell } from '../components/admin/AdminShell';
import { FieldLabel, TextAreaInput, TextInput } from '../components/admin/AdminFields';
import { useSiteData } from '../context/SiteDataContext';
import { downloadCsv, formatCurrency } from '../lib/utils';
import { EnrollmentRecord } from '../types/site';

const STATUS_BADGE: Record<EnrollmentRecord['status'], string> = {
  pending: 'bg-amber-100 text-amber-900 border-amber-200',
  contacted: 'bg-secondary text-primary border-primary/20',
  enrolled: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  cancelled: 'bg-rose-100 text-rose-800 border-rose-200',
};

export function AdminClientsPage() {
  const {
    data,
    syncMode,
    dbInfo,
    refreshClients,
    submitEnrollment,
    updateEnrollment,
    deleteEnrollment,
    showToast,
  } = useSiteData();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | EnrollmentRecord['status']>('all');
  const [selected, setSelected] = useState<EnrollmentRecord | null>(null);
  const [notesDraft, setNotesDraft] = useState('');
  const [addOpen, setAddOpen] = useState(false);

  // Add client form state
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newProgram, setNewProgram] = useState('Free Fit Call (30 min)');
  const [newRole, setNewRole] = useState('');
  const [newStage, setNewStage] = useState('Foundation Stage');
  const [newGoals, setNewGoals] = useState('');
  const [newStatus, setNewStatus] = useState<EnrollmentRecord['status']>('pending');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    refreshClients();
  }, [refreshClients]);

  const clients = data.enrollments;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return clients.filter((c) => {
      if (statusFilter !== 'all' && c.status !== statusFilter) return false;
      if (!q) return true;
      return [c.fullName, c.email, c.phone, c.programTier, c.currentRole, c.goals, c.id]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q));
    });
  }, [clients, search, statusFilter]);

  const stats = useMemo(
    () => ({
      total: clients.length,
      pending: clients.filter((c) => c.status === 'pending').length,
      contacted: clients.filter((c) => c.status === 'contacted').length,
      enrolled: clients.filter((c) => c.status === 'enrolled').length,
    }),
    [clients]
  );

  const openDetails = (client: EnrollmentRecord) => {
    setSelected(client);
    setNotesDraft(client.notes || '');
  };

  const handleSaveNotes = async () => {
    if (!selected) return;
    await updateEnrollment(selected.id, { notes: notesDraft });
    setSelected({ ...selected, notes: notesDraft });
  };

  const handleAddClient = async (e: FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newEmail.trim() || !newPhone.trim()) {
      showToast('Name, email, and phone are required.', 'error');
      return;
    }
    setSaving(true);
    try {
      await submitEnrollment({
        fullName: newName.trim(),
        email: newEmail.trim(),
        phone: newPhone.trim(),
        programTier: newProgram,
        currentRole: newRole.trim(),
        experienceLevel: newStage,
        goals: newGoals.trim(),
        status: newStatus,
        paymentStatus: newStatus === 'enrolled' ? 'paid' : 'pending',
        amountQuoted: newProgram.includes('Diamond') ? 5000 : newProgram.includes('Gold') ? 997 : newProgram.includes('Silver') ? 97 : 0,
        currency: 'USD',
      });
      setNewName('');
      setNewEmail('');
      setNewPhone('');
      setNewRole('');
      setNewGoals('');
      setAddOpen(false);
      showToast('Client added to SQL database.');
    } finally {
      setSaving(false);
    }
  };

  const handleExport = () => {
    downloadCsv(
      'product-rise-clients.csv',
      ['ID', 'Full Name', 'Email', 'Phone', 'Program', 'Role', 'Stage', 'Status', 'Payment', 'Amount', 'Currency', 'Goals', 'Notes', 'Created At'],
      filtered.map((c) => [
        c.id,
        c.fullName,
        c.email,
        c.phone,
        c.programTier || '',
        c.currentRole,
        c.experienceLevel,
        c.status,
        c.paymentStatus,
        c.amountQuoted,
        c.currency,
        c.goals,
        c.notes || '',
        c.createdAt,
      ])
    );
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-primary">
              <Database className="h-3 w-3" />
              {syncMode === 'supabase' ? 'Supabase PostgreSQL' : syncMode === 'sqlite' ? 'SQLite · data/masterclass.db' : 'Local Fallback'}
            </div>
            <h1 className="font-display text-4xl text-foreground sm:text-5xl">Client Database</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Every registration and inquiry saved in SQL. Search, filter, add follow-up notes, or export CSV.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={refreshClients}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-bold text-foreground transition hover:border-primary/40"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Refresh SQL
            </button>
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-bold text-foreground transition hover:border-primary/40"
            >
              <Download className="h-3.5 w-3.5" />
              Export CSV
            </button>
            <button
              type="button"
              onClick={() => setAddOpen(true)}
              className="btn-plum inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Client
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: 'Total Clients', value: stats.total, tone: 'text-foreground' },
            { label: 'Pending Review', value: stats.pending, tone: 'text-amber-700' },
            { label: 'Contacted', value: stats.contacted, tone: 'text-primary' },
            { label: 'Enrolled', value: stats.enrolled, tone: 'text-emerald-700' },
          ].map((item) => (
            <div key={item.label} className="surface-card rounded-2xl p-5">
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                {item.label}
              </div>
              <div className={`mt-2 font-display text-4xl leading-none ${item.tone}`}>{item.value}</div>
            </div>
          ))}
        </div>

        {/* Search & Filter Bar */}
        <div className="surface-card flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email, phone, program, role..."
              className="w-full rounded-xl border border-border bg-background py-2 pl-10 pr-3.5 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(['all', 'pending', 'contacted', 'enrolled', 'cancelled'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold capitalize transition ${
                  statusFilter === st
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary/60 text-muted-foreground hover:text-foreground'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="surface-card overflow-hidden rounded-2xl">
          {filtered.length === 0 ? (
            <div className="p-12 text-center">
              <p className="font-display text-2xl text-foreground">No matching clients found</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {dbInfo}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[920px] text-left text-xs">
                <thead className="border-b border-border bg-secondary/50 font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3.5">Client</th>
                    <th className="px-4 py-3.5">Program / Tier</th>
                    <th className="px-4 py-3.5">Role &amp; Stage</th>
                    <th className="px-4 py-3.5">Quoted</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5">Payment</th>
                    <th className="px-4 py-3.5">Date</th>
                    <th className="px-4 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map((client) => (
                    <tr key={client.id} className="transition hover:bg-secondary/25">
                      <td className="px-4 py-3.5">
                        <div className="text-sm font-bold text-foreground">{client.fullName}</div>
                        <div className="text-muted-foreground">{client.email}</div>
                        <div className="font-mono text-[10px] text-muted-foreground">{client.phone}</div>
                      </td>
                      <td className="max-w-[200px] px-4 py-3.5">
                        <div className="line-clamp-2 font-semibold text-foreground">
                          {client.programTier || 'Free 90-Min Live Masterclass'}
                        </div>
                        <div className="font-mono text-[10px] text-muted-foreground">{client.id}</div>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="font-medium text-foreground">{client.currentRole || '—'}</div>
                        <div className="text-[11px] text-muted-foreground">{client.experienceLevel}</div>
                      </td>
                      <td className="px-4 py-3.5 font-mono font-semibold text-foreground">
                        {client.amountQuoted === 0
                          ? 'Free'
                          : formatCurrency(client.amountQuoted, client.currency === 'INR' ? 'INR' : 'USD')}
                      </td>
                      <td className="px-4 py-3.5">
                        <select
                          value={client.status}
                          onChange={(e) =>
                            updateEnrollment(client.id, { status: e.target.value as EnrollmentRecord['status'] })
                          }
                          className={`rounded-full border px-2.5 py-1 text-[11px] font-bold capitalize outline-none ${STATUS_BADGE[client.status]}`}
                        >
                          <option value="pending">pending</option>
                          <option value="contacted">contacted</option>
                          <option value="enrolled">enrolled</option>
                          <option value="cancelled">cancelled</option>
                        </select>
                      </td>
                      <td className="px-4 py-3.5">
                        <select
                          value={client.paymentStatus}
                          onChange={(e) =>
                            updateEnrollment(client.id, {
                              paymentStatus: e.target.value as EnrollmentRecord['paymentStatus'],
                            })
                          }
                          className="rounded-lg border border-border bg-background px-2 py-1 text-[11px] font-medium text-foreground outline-none focus:border-primary"
                        >
                          <option value="awaiting_gateway">Awaiting Gateway</option>
                          <option value="pending">Pending</option>
                          <option value="paid">Paid</option>
                          <option value="refunded">Refunded</option>
                        </select>
                      </td>
                      <td className="px-4 py-3.5 font-mono text-[11px] text-muted-foreground">
                        {new Date(client.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => openDetails(client)}
                            className="rounded-lg p-1.5 text-primary transition hover:bg-secondary"
                            title="View full details & notes"
                            aria-label="View client details"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteEnrollment(client.id)}
                            className="rounded-lg p-1.5 text-rose-600 transition hover:bg-rose-50"
                            title="Delete client"
                            aria-label="Delete client"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Client Detail / Notes Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-primary-deep/65 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="surface-card max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase text-primary">{selected.id}</p>
                <h2 className="font-display text-3xl text-foreground">{selected.fullName}</h2>
                <p className="text-xs text-muted-foreground">
                  {selected.email} · {selected.phone}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-3 rounded-2xl bg-secondary/45 p-4 text-xs">
                <div>
                  <div className="text-muted-foreground">Program</div>
                  <div className="font-bold text-foreground">{selected.programTier || 'Free Masterclass'}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Ecosystem Stage</div>
                  <div className="font-bold text-foreground">{selected.experienceLevel}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Role / Company</div>
                  <div className="font-bold text-foreground">{selected.currentRole || '—'}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Registered On</div>
                  <div className="font-bold text-foreground">{new Date(selected.createdAt).toLocaleString()}</div>
                </div>
              </div>

              <div>
                <FieldLabel>90-Day Goal / Inquiry Message</FieldLabel>
                <div className="rounded-xl border border-border bg-background p-3 text-xs leading-relaxed text-foreground">
                  {selected.goals || 'No additional goal provided.'}
                </div>
              </div>

              <TextAreaInput
                label="Admin Follow-Up Notes (saved in SQL)"
                rows={3}
                value={notesDraft}
                onChange={setNotesDraft}
                placeholder="Add call notes, follow-up dates, or deal details..."
              />

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-full border border-border bg-card px-4 py-2 text-xs font-bold text-foreground"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={handleSaveNotes}
                  className="btn-plum cursor-pointer rounded-full px-5 py-2 text-xs font-bold"
                >
                  Save Notes to SQL
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Client Modal */}
      {addOpen && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-primary-deep/65 p-4 backdrop-blur-sm"
          onClick={() => setAddOpen(false)}
        >
          <form
            onSubmit={handleAddClient}
            onClick={(e) => e.stopPropagation()}
            className="surface-card max-h-[90vh] w-full max-w-lg space-y-4 overflow-y-auto rounded-3xl p-6"
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h2 className="font-display text-3xl text-foreground">Add Client to SQL</h2>
              <button
                type="button"
                onClick={() => setAddOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <TextInput label="Full Name *" value={newName} onChange={setNewName} />
              <TextInput label="Phone *" value={newPhone} onChange={setNewPhone} />
            </div>
            <TextInput label="Email *" type="email" value={newEmail} onChange={setNewEmail} />
            <div>
              <FieldLabel>Program / Session</FieldLabel>
              <select
                value={newProgram}
                onChange={(e) => setNewProgram(e.target.value)}
                className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary"
              >
                <option value="Free Fit Call (30 min)">Free Fit Call (30 min)</option>
                <option value="US Readiness Diagnostic">US Readiness Diagnostic</option>
                <option value="US Market Readiness Program">US Market Readiness Program</option>
                <option value="AI and Product Training (Teams)">AI and Product Training (Teams)</option>
                <option value="Free Webinar: Build Your First Real AI Application">Free Webinar: Build Your First Real AI Application</option>
                <option value="Product and Idea Workshop ($500)">Product and Idea Workshop ($500)</option>
                <option value="Build and Launch Cohort (Waitlist)">Build and Launch Cohort (Waitlist)</option>
              </select>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <TextInput label="Role / Company" value={newRole} onChange={setNewRole} />
              <div>
                <FieldLabel>Status</FieldLabel>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as EnrollmentRecord['status'])}
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary"
                >
                  <option value="pending">Pending</option>
                  <option value="contacted">Contacted</option>
                  <option value="enrolled">Enrolled</option>
                </select>
              </div>
            </div>
            <div>
              <FieldLabel>Ecosystem Stage</FieldLabel>
              <select
                value={newStage}
                onChange={(e) => setNewStage(e.target.value)}
                className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary"
              >
                <option value="Foundation Stage">Foundation Stage</option>
                <option value="Momentum Stage">Momentum Stage</option>
                <option value="Scale Stage">Scale Stage</option>
              </select>
            </div>
            <TextAreaInput label="Notes / Goals" rows={2} value={newGoals} onChange={setNewGoals} />
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setAddOpen(false)} className="rounded-full border border-border px-4 py-2 text-xs font-bold">
                Cancel
              </button>
              <button type="submit" disabled={saving} className="btn-plum cursor-pointer rounded-full px-5 py-2 text-xs font-bold disabled:opacity-60">
                {saving ? 'Saving...' : 'Save Client'}
              </button>
            </div>
          </form>
        </div>
      )}
    </AdminShell>
  );
}
