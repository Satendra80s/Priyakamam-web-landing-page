import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '../components/ui/BrandLogo';
import { useSiteData } from '../context/SiteDataContext';

function LegalShell({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  const { data } = useSiteData();
  const { hero } = data.settings;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-background/95 backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-4xl items-center justify-between px-4 sm:px-6">
          <Link to="/">
            <BrandLogo brandName={hero.brandName} tagline={hero.brandTagline} compact />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-bold text-foreground transition hover:border-primary/40"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <h1 className="font-display text-5xl text-foreground">{title}</h1>
        <p className="mt-2 font-mono text-xs text-muted-foreground">Last updated: {updated}</p>
        <div className="surface-card mt-8 space-y-6 rounded-3xl p-7 text-sm leading-relaxed text-muted-foreground sm:p-9">
          {children}
        </div>
      </main>
    </div>
  );
}

export function PrivacyPolicyPage() {
  const { data } = useSiteData();
  const { footer } = data.settings;

  return (
    <LegalShell title="Privacy Policy" updated="December 2026">
      <section>
        <h2 className="font-display text-2xl text-foreground">1. Information We Collect</h2>
        <p className="mt-2">
          When you reserve a seat or inquire about a program at {footer.copyrightName}, we collect your name, email address, phone number, role, ecosystem stage, and optional goals solely to coordinate live session access and communications.
        </p>
      </section>
      <section>
        <h2 className="font-display text-2xl text-foreground">2. How We Use Your Data</h2>
        <p className="mt-2">
          We use your information to send masterclass reminders, share workbook downloads, and respond to inquiries. We never sell or rent your personal data to third parties.
        </p>
      </section>
      <section>
        <h2 className="font-display text-2xl text-foreground">3. Data Storage &amp; Security</h2>
        <p className="mt-2">
          When Supabase is configured, records are stored inside PostgreSQL protected by Row Level Security policies restricting administrative access to authenticated owners only.
        </p>
      </section>
      <section>
        <h2 className="font-display text-2xl text-foreground">4. Contact Us</h2>
        <p className="mt-2">
          For data deletion or privacy requests, email{' '}
          <a href={`mailto:${footer.email}`} className="font-semibold text-primary underline">
            {footer.email}
          </a>
          .
        </p>
      </section>
    </LegalShell>
  );
}

export function TermsPage() {
  const { data } = useSiteData();
  const { footer } = data.settings;

  return (
    <LegalShell title="Terms & Conditions" updated="December 2026">
      <section>
        <h2 className="font-display text-2xl text-foreground">1. Sessions &amp; Program Access</h2>
        <p className="mt-2">
          Registration provides an individual, non-transferable seat for live working sessions, workbooks, and applicable program tiers (Silver, Gold, or Diamond).
        </p>
      </section>
      <section>
        <h2 className="font-display text-2xl text-foreground">2. Intellectual Property</h2>
        <p className="mt-2">
          All frameworks, workbooks, growth briefs, playbooks, and session materials remain the intellectual property of {footer.copyrightName}.
        </p>
      </section>
      <section>
        <h2 className="font-display text-2xl text-foreground">3. Business Outcomes Disclaimer</h2>
        <p className="mt-2">
          References such as targeting 30%+ ecosystem-sourced pipeline are strategic goals, not guaranteed results. Outcomes depend on your offer, market, relationships, and execution consistency.
        </p>
      </section>
      <section>
        <h2 className="font-display text-2xl text-foreground">4. Payments &amp; Support</h2>
        <p className="mt-2">
          Paid program checkout activates only after an authorized payment gateway is configured. Reach out anytime at{' '}
          <a href={`mailto:${footer.email}`} className="font-semibold text-primary underline">
            {footer.email}
          </a>
          .
        </p>
      </section>
    </LegalShell>
  );
}
