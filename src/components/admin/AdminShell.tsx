import {
  ArrowLeft,
  Database,
  FileEdit,
  LayoutDashboard,
  Lock,
  LogOut,
  Users,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { TextInput } from './AdminFields';
import { BrandLogo } from '../ui/BrandLogo';
import { useSiteData } from '../../context/SiteDataContext';

const ADMIN_NAV = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard },
  { to: '/admin/clients', label: 'Clients (SQL)', icon: Users },
  { to: '/admin/content', label: 'Update Webpage', icon: FileEdit },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const {
    data,
    syncMode,
    dbInfo,
    isAdminAuthenticated,
    adminEmail,
    loginAdmin,
    logoutAdmin,
  } = useSiteData();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    const res = await loginAdmin(email, password);
    setAuthLoading(false);
    if (!res.ok) setAuthError(res.error || 'Authentication failed.');
  };

  if (!isAdminAuthenticated) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background p-4">
        <div className="pointer-events-none absolute inset-0 bg-editorial-grid bg-radial-mask" />
        <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-accent/30 blur-[130px]" />

        <div className="surface-card relative z-10 w-full max-w-md rounded-3xl p-8">
          <div className="mb-6 flex justify-center">
            <BrandLogo brandName={data.settings.hero.brandName} tagline="Admin Studio" />
          </div>

          <div className="mb-5 text-center">
            <h1 className="font-display text-4xl text-foreground">Owner Sign In</h1>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              Access client records stored in SQL and update webpage details with live preview.
            </p>
          </div>

          <div
            className={`mb-5 flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs ${
              syncMode === 'local'
                ? 'border-amber-300 bg-amber-50 text-amber-900'
                : 'border-emerald-300 bg-emerald-50 text-emerald-800'
            }`}
          >
            <Database className="h-4 w-4 shrink-0" />
            <span>
              <strong>{syncMode === 'supabase' ? 'Supabase' : syncMode === 'sqlite' ? 'SQLite' : 'Local Mode'}:</strong>{' '}
              {dbInfo}
            </span>
          </div>

          {authError && (
            <div className="mb-4 rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <TextInput
              label="Admin Email"
              type="email"
              value={email}
              onChange={setEmail}
              placeholder="hello@priyankaputhran.example"
            />
            <TextInput
              label="Password"
              type="password"
              value={password}
              onChange={setPassword}
              placeholder="Enter password (4+ chars in local SQL mode)"
            />
            <button
              type="submit"
              disabled={authLoading}
              className="btn-plum flex w-full cursor-pointer items-center justify-center gap-2 rounded-full py-3 text-sm font-bold disabled:opacity-60"
            >
              <Lock className="h-4 w-4" />
              {authLoading ? 'Signing in...' : 'Sign In to Admin Studio'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition hover:text-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Return to Live Webpage
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-xl">
        <div className="mx-auto flex min-h-16 max-w-[1520px] flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link to="/admin">
              <BrandLogo brandName={data.settings.hero.brandName} tagline="Admin Studio" compact />
            </Link>

            <nav className="hidden items-center gap-1 md:flex" aria-label="Admin pages">
              {ADMIN_NAV.map((item) => {
                const Icon = item.icon;
                const active = location.pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition ${
                      active
                        ? 'bg-primary text-primary-foreground shadow-sm'
                        : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                    }`}
                  >
                    <Icon className={`h-3.5 w-3.5 ${active ? 'text-accent' : ''}`} />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <span
              title={dbInfo}
              className={`hidden items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold uppercase lg:inline-flex ${
                syncMode === 'local'
                  ? 'border-amber-300 bg-amber-50 text-amber-900'
                  : 'border-emerald-300 bg-emerald-50 text-emerald-800'
              }`}
            >
              <Database className="h-3 w-3" />
              {syncMode === 'supabase' ? 'Supabase SQL' : syncMode === 'sqlite' ? 'SQLite Live' : 'Local Mode'}
            </span>
            <Link
              to="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground transition hover:border-primary/40"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">View Webpage</span>
            </Link>
            <button
              type="button"
              onClick={logoutAdmin}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-muted-foreground transition hover:border-rose-300 hover:text-rose-700"
              title={`Signed in as ${adminEmail}`}
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>

        {/* Mobile sub-nav */}
        <div className="flex gap-1 overflow-x-auto border-t border-border/70 px-4 py-2 md:hidden">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold ${
                  active
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary/60 text-foreground'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </Link>
            );
          })}
        </div>
      </header>

      <main className="mx-auto max-w-[1520px] px-4 py-6 sm:px-6 lg:px-8">{children}</main>
    </div>
  );
}
