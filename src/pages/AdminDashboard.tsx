import { ArrowUpRight, Database, FileEdit, RefreshCw, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AdminShell } from '../components/admin/AdminShell';
import { useSiteData } from '../context/SiteDataContext';

export function AdminDashboard() {
  const { data, syncMode, dbInfo, refreshFromRemote } = useSiteData();
  const recentClients = data.enrollments.slice(0, 5);

  return (
    <AdminShell>
      <div className="space-y-7">
        {/* Welcome Heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-display text-4xl text-foreground sm:text-5xl">
              Admin Studio Overview
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Manage SQL client records and edit live webpage details from dedicated admin pages.
            </p>
          </div>
          <button
            type="button"
            onClick={refreshFromRemote}
            className="inline-flex cursor-pointer items-center gap-1.5 self-start rounded-full border border-border bg-card px-4 py-2 text-xs font-bold text-foreground hover:border-primary/40 sm:self-auto"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Sync SQL Database
          </button>
        </div>

        {/* Dedicated Admin Page Launch Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          <Link
            to="/admin/clients"
            className="plum-card group relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] p-7 transition hover:-translate-y-0.5"
          >
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/18 blur-3xl" />
            <div className="relative">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                <Users className="h-6 w-6" />
              </div>
              <h2 className="font-display text-3xl text-primary-foreground sm:text-4xl">
                Clients Database Page
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/75">
                View all client registrations stored in SQL, search and filter leads, update status/payment, add internal notes, add clients manually, and export CSV.
              </p>
            </div>
            <div className="relative mt-6 flex items-center justify-between border-t border-primary-foreground/15 pt-4 text-sm font-bold text-accent">
              <span>{data.enrollments.length} Total Clients in SQL</span>
              <span className="inline-flex items-center gap-1 transition-transform group-hover:translate-x-1">
                Open Clients Page <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </Link>

          <Link
            to="/admin/content"
            className="surface-card surface-card-hover group flex flex-col justify-between rounded-[1.75rem] p-7"
          >
            <div>
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-accent">
                <FileEdit className="h-6 w-6" />
              </div>
              <h2 className="font-display text-3xl text-foreground sm:text-4xl">
                Update Webpage Details
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Fill in your <code className="rounded bg-secondary px-1 py-0.5 text-[11px] text-primary">[[PLACEHOLDER]]</code> TODO items (Calendly link, webinar date, workshop format, team training format, proof block), contact details, and portrait with live preview.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-sm font-bold text-primary">
              <span>Home &amp; Work With Me Preview</span>
              <span className="inline-flex items-center gap-1 transition-transform group-hover:translate-x-1">
                Open Page Editor <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: 'Clients in SQL', value: data.enrollments.length, tone: 'text-primary' },
            { label: 'Pending Leads', value: data.enrollments.filter((c) => c.status === 'pending').length, tone: 'text-amber-700' },
            { label: 'Enrolled Clients', value: data.enrollments.filter((c) => c.status === 'enrolled').length, tone: 'text-emerald-700' },
            { label: 'Agenda Blocks', value: data.curriculum.length, tone: 'text-foreground' },
          ].map((stat) => (
            <div key={stat.label} className="surface-card rounded-2xl p-5">
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                {stat.label}
              </div>
              <div className={`mt-2 font-display text-4xl leading-none ${stat.tone}`}>{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Recent Clients Preview + SQL Connection Status */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="surface-card overflow-hidden rounded-2xl lg:col-span-8">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <h3 className="font-display text-2xl text-foreground">Latest Clients</h3>
              <Link to="/admin/clients" className="text-xs font-bold text-primary hover:underline">
                View All →
              </Link>
            </div>
            <div className="divide-y divide-border">
              {recentClients.map((c) => (
                <div key={c.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-sm">
                  <div className="min-w-0">
                    <div className="font-bold text-foreground">{c.fullName}</div>
                    <div className="truncate text-xs text-muted-foreground">
                      {c.email} · {c.programTier || 'Free Masterclass'}
                    </div>
                  </div>
                  <span className="rounded-full bg-secondary px-3 py-0.5 text-[11px] font-bold capitalize text-primary">
                    {c.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-card rounded-2xl p-6 lg:col-span-4">
            <div className="flex items-center gap-2 text-primary">
              <Database className="h-5 w-5" />
              <h3 className="font-display text-2xl text-foreground">Database Status</h3>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Active Engine:{' '}
              <strong className="text-foreground">
                {syncMode === 'supabase'
                  ? 'Supabase PostgreSQL'
                  : syncMode === 'sqlite'
                    ? 'Local SQLite Database'
                    : 'Browser Local Fallback'}
              </strong>
            </p>
            <p className="mt-2 rounded-xl bg-secondary/55 p-3 font-mono text-[11px] text-foreground">
              {dbInfo}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              SQL schema files are available at{' '}
              <code className="rounded bg-secondary px-1 py-0.5 text-primary">server/schema.sql</code> and{' '}
              <code className="rounded bg-secondary px-1 py-0.5 text-primary">supabase/schema.sql</code>.
            </p>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
