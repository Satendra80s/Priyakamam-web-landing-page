import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { FitCallModal, FitCallMode } from '../components/modals/FitCallModal';
import { FinalBannerSection } from '../components/sections/FinalBannerSection';
import { OfferFooter } from '../components/sections/OfferFooter';
import { OfferNavbar } from '../components/sections/OfferNavbar';
import { QuestionsSection } from '../components/sections/QuestionsSection';
import { WhyWorkWithMeSection } from '../components/sections/WhyWorkWithMeSection';
import { useSiteData } from '../context/SiteDataContext';
import { isPlaceholderFilled, OFFER_COPY } from '../data/offerContent';

export function WorkWithMePage() {
  const { data } = useSiteData();
  const placeholders = data.settings.placeholders;
  const location = useLocation();
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<FitCallMode>('fit-call');

  const openModal = (mode: FitCallMode) => {
    setModalMode(mode);
    setModalOpen(true);
  };

  useEffect(() => {
    document.title = OFFER_COPY.seo.workTitle;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', OFFER_COPY.seo.workDescription);
  }, []);

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    const id = location.hash.slice(1);
    const el = document.getElementById(id);
    if (el) {
      window.setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }, [location.hash]);

  const { diagnostic, program } = OFFER_COPY.companies;
  const teamFormat = placeholders?.teamTrainingFormat || '';
  const webinarDate = placeholders?.webinarDate || '';
  const workshopFormat = placeholders?.workshopFormat || '';

  return (
    <div className="min-h-screen bg-background text-foreground">
      <OfferNavbar onBookCall={() => openModal('fit-call')} />

      <main>
        {/* Page Intro */}
        <section className="relative overflow-hidden bg-background pb-14 pt-14 sm:pb-16 sm:pt-20">
          <div className="pointer-events-none absolute inset-0 bg-editorial-grid bg-radial-mask" aria-hidden="true" />
          <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="font-display text-5xl font-normal leading-[1.06] tracking-[-0.025em] text-foreground sm:text-6xl"
            >
              {OFFER_COPY.workWithMe.headline}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {OFFER_COPY.workWithMe.intro}
            </motion.p>

            {/* Quick jump pills */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
              <a href="#companies" className="rounded-full border border-butter-border bg-butter px-4 py-1.5 text-xs font-bold text-foreground transition hover:border-primary/40">
                For companies
              </a>
              <a href="#teams" className="rounded-full border border-lavender-border bg-lavender px-4 py-1.5 text-xs font-bold text-foreground transition hover:border-primary/40">
                For teams
              </a>
              <a href="#founders" className="rounded-full border border-peach-border bg-peach px-4 py-1.5 text-xs font-bold text-foreground transition hover:border-primary/40">
                For founders
              </a>
            </div>
          </div>
        </section>

        {/* 1. FOR COMPANIES (Diagnostic is largest featured card) */}
        <section id="companies" className="scroll-mt-24 bg-background py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">For companies</p>
              <h2 className="mt-2 font-display text-4xl text-foreground sm:text-5xl">
                {OFFER_COPY.companies.sectionTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {OFFER_COPY.companies.sectionText}
              </p>
            </div>

            {/* Featured Offer — Largest Card */}
            <article className="plum-card mt-10 rounded-[2.25rem] border-accent/35 p-7 text-primary-foreground sm:p-10 lg:p-12">
              <div className="inline-flex items-center rounded-full bg-accent px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-accent-foreground">
                {diagnostic.eyebrow}
              </div>
              <h3 className="mt-4 font-display text-4xl leading-[1.08] text-primary-foreground sm:text-5xl">
                {diagnostic.title}
              </h3>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
                {diagnostic.line}
              </p>

              <div className="mt-9 grid gap-8 lg:grid-cols-12">
                {/* You leave with */}
                <div className="lg:col-span-6">
                  <h4 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-accent">
                    {diagnostic.deliverablesTitle}
                  </h4>
                  <ul className="mt-4 space-y-3">
                    {diagnostic.deliverables.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-primary-foreground/90">
                        <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* How it works */}
                <div className="lg:col-span-6 lg:border-l lg:border-primary-foreground/15 lg:pl-8">
                  <h4 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-accent">
                    {diagnostic.stepsTitle}
                  </h4>
                  <ol className="mt-4 space-y-3.5">
                    {diagnostic.steps.map((step, i) => (
                      <li key={i} className="flex gap-3.5 text-sm leading-relaxed">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-foreground/12 font-mono text-xs font-bold text-accent">
                          {i + 1}
                        </span>
                        <p className="text-primary-foreground/85">
                          <strong className="font-bold text-primary-foreground">{step.label}</strong>{' '}
                          {step.text}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="mt-9 grid gap-4 border-t border-primary-foreground/15 pt-7 md:grid-cols-3">
                <div className="rounded-2xl border border-primary-foreground/12 bg-primary-foreground/5 p-4 text-xs leading-relaxed">
                  <strong className="block font-bold text-accent">Good fit if:</strong>
                  <span className="mt-1 block text-primary-foreground/85">{diagnostic.goodFit}</span>
                </div>
                <div className="rounded-2xl border border-primary-foreground/12 bg-primary-foreground/5 p-4 text-xs leading-relaxed">
                  <strong className="block font-bold text-accent">Not a fit if:</strong>
                  <span className="mt-1 block text-primary-foreground/85">{diagnostic.notFit}</span>
                </div>
                <div className="rounded-2xl border border-primary-foreground/12 bg-primary-foreground/5 p-4 text-xs leading-relaxed">
                  <strong className="block font-bold text-accent">What's not included:</strong>
                  <span className="mt-1 block text-primary-foreground/85">{diagnostic.notIncluded}</span>
                </div>
              </div>

              <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <p className="text-sm font-semibold text-primary-foreground/90">{diagnostic.priceLine}</p>
                <button
                  type="button"
                  onClick={() => openModal('fit-call')}
                  className="btn-gold group inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 text-sm font-extrabold"
                >
                  {diagnostic.buttonText}
                  <ArrowUpRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </article>

            {/* Next step: US Market Readiness Program */}
            <article className="surface-card mt-8 rounded-[2rem] p-7 sm:p-9">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-primary">
                {program.eyebrow}
              </p>
              <h3 className="mt-2 font-display text-3xl text-foreground sm:text-4xl">{program.title}</h3>
              <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-muted-foreground">
                {program.line}
              </p>

              <div className="mt-7 grid gap-4 md:grid-cols-3">
                {program.sessions.map((s, i) => (
                  <div key={i} className="rounded-2xl border border-border bg-butter/55 p-5">
                    <span className="font-mono text-xs font-bold text-primary">0{i + 1}</span>
                    <h4 className="mt-1.5 font-display text-2xl text-foreground">{s.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground/80">{s.text}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7 space-y-1.5 text-sm text-muted-foreground">
                <p><strong className="text-foreground">Best for:</strong> {program.bestFor}</p>
                <p><strong className="text-foreground">Note:</strong> {program.note}</p>
              </div>

              <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
                <p className="text-sm font-bold text-foreground">{program.priceLine}</p>
                <button
                  type="button"
                  onClick={() => openModal('program')}
                  className="btn-plum group inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
                >
                  {program.buttonText}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </article>
          </div>
        </section>

        {/* 2. FOR TEAMS */}
        <section id="teams" className="scroll-mt-24 bg-lavender/45 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
              {OFFER_COPY.teams.eyebrow}
            </p>
            <article className="surface-card mt-3 rounded-[2rem] border-lavender-border p-7 sm:p-10">
              <h2 className="font-display text-4xl text-foreground sm:text-5xl">
                {OFFER_COPY.teams.title}
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {OFFER_COPY.teams.line}
              </p>

              <div className="mt-8">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-primary">
                  Choose a track:
                </p>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {OFFER_COPY.teams.tracks.map((track) => (
                    <div key={track.name} className="rounded-2xl border border-lavender-border bg-lavender/70 p-5">
                      <h3 className="font-display text-2xl text-foreground">{track.name}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-foreground/85">{track.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 space-y-2 text-sm text-foreground/85">
                <p>
                  <strong className="text-foreground">You leave with:</strong> {OFFER_COPY.teams.youLeaveWith}
                </p>
                <p>
                  <strong className="text-foreground">Format:</strong> {OFFER_COPY.teams.formatPrefix}
                  {isPlaceholderFilled(teamFormat) ? ` ${teamFormat}` : ''}
                </p>
              </div>

              <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
                <p className="text-sm font-bold text-foreground">{OFFER_COPY.teams.priceLine}</p>
                <button
                  type="button"
                  onClick={() => openModal('team-training')}
                  className="btn-plum group inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
                >
                  {OFFER_COPY.teams.buttonText}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </article>
          </div>
        </section>

        {/* 3. FOR FOUNDERS */}
        <section id="founders" className="scroll-mt-24 bg-background py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">For founders</p>
              <h2 className="mt-2 font-display text-4xl text-foreground sm:text-5xl">
                {OFFER_COPY.founders.sectionTitle}
              </h2>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {/* Free webinar */}
              <article className="flex flex-col rounded-[1.75rem] border border-peach-border bg-peach/65 p-7">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-primary">
                  {OFFER_COPY.founders.webinar.eyebrow}
                </p>
                <h3 className="mt-2.5 font-display text-3xl leading-tight text-foreground">
                  {OFFER_COPY.founders.webinar.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/85">
                  {OFFER_COPY.founders.webinar.line}
                </p>
                {isPlaceholderFilled(webinarDate) && (
                  <p className="mt-4 text-xs font-semibold text-foreground">
                    <strong>Date:</strong> {webinarDate}
                  </p>
                )}
                <div className="mt-6 border-t border-peach-border pt-5">
                  <p className="mb-4 font-display text-3xl text-foreground">
                    {OFFER_COPY.founders.webinar.price}
                  </p>
                  <button
                    type="button"
                    onClick={() => openModal('webinar')}
                    className="btn-plum inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full py-3 text-sm font-bold"
                  >
                    {OFFER_COPY.founders.webinar.buttonText}
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </article>

              {/* Product and Idea Workshop */}
              <article className="surface-card flex flex-col rounded-[1.75rem] border-peach-border p-7">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-primary">
                  {OFFER_COPY.founders.workshop.eyebrow}
                </p>
                <h3 className="mt-2.5 font-display text-3xl leading-tight text-foreground">
                  {OFFER_COPY.founders.workshop.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {OFFER_COPY.founders.workshop.line}
                </p>
                <div className="mt-5 flex-1">
                  <p className="text-xs font-bold text-foreground">You leave with:</p>
                  <ul className="mt-2.5 space-y-2">
                    {OFFER_COPY.founders.workshop.deliverables.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs leading-relaxed text-foreground/85 sm:text-sm">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-xs text-muted-foreground">
                    <strong className="text-foreground">Format:</strong> {OFFER_COPY.founders.workshop.formatPrefix}
                    {isPlaceholderFilled(workshopFormat) ? ` ${workshopFormat}` : ''}
                  </p>
                </div>
                <div className="mt-6 border-t border-border pt-5">
                  <p className="mb-4 font-display text-3xl text-foreground">
                    {OFFER_COPY.founders.workshop.price}
                  </p>
                  <button
                    type="button"
                    onClick={() => openModal('workshop')}
                    className="btn-plum inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full py-3 text-sm font-bold"
                  >
                    {OFFER_COPY.founders.workshop.buttonText}
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </article>

              {/* Build and Launch Cohort */}
              <article className="surface-card flex flex-col rounded-[1.75rem] p-7">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-primary">
                  {OFFER_COPY.founders.cohort.eyebrow}
                </p>
                <h3 className="mt-2.5 font-display text-3xl leading-tight text-foreground">
                  {OFFER_COPY.founders.cohort.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {OFFER_COPY.founders.cohort.line}
                </p>
                <div className="mt-5 flex-1 space-y-3 text-sm text-foreground/85">
                  <p>
                    <strong className="text-foreground">What you'll work on:</strong>{' '}
                    {OFFER_COPY.founders.cohort.workOn}
                  </p>
                </div>
                <div className="mt-6 border-t border-border pt-5">
                  <p className="mb-4 text-xs font-semibold leading-relaxed text-muted-foreground">
                    {OFFER_COPY.founders.cohort.status}
                  </p>
                  <button
                    type="button"
                    onClick={() => openModal('waitlist')}
                    className="btn-plum inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full py-3 text-sm font-bold"
                  >
                    {OFFER_COPY.founders.cohort.buttonText}
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            </div>
          </div>
        </section>

        <WhyWorkWithMeSection />
        <QuestionsSection />
        <FinalBannerSection onBookCall={() => openModal('fit-call')} />
      </main>

      <OfferFooter />
      <FitCallModal open={modalOpen} onClose={() => setModalOpen(false)} initialMode={modalMode} />
    </div>
  );
}
