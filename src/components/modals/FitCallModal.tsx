import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Calendar, CheckCircle2, ExternalLink, MessageCircle, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { useSiteData } from '../../context/SiteDataContext';
import { isPlaceholderFilled } from '../../data/offerContent';
import { buildWhatsAppUrl } from '../../lib/utils';

export type FitCallMode =
  | 'fit-call'
  | 'webinar'
  | 'workshop'
  | 'waitlist'
  | 'program'
  | 'team-training';

interface FitCallModalProps {
  open: boolean;
  onClose: () => void;
  initialMode?: FitCallMode;
}

const MODE_LABELS: Record<FitCallMode, { heading: string; sub: string; programName: string }> = {
  'fit-call': {
    heading: 'Book a free fit call',
    sub: 'A few quick questions so our 30-minute call is focused on what matters.',
    programName: 'Free Fit Call (30 min)',
  },
  webinar: {
    heading: 'Save my seat',
    sub: 'Free webinar: Build Your First Real AI Application in One Weekend.',
    programName: 'Free Webinar: Build Your First Real AI Application',
  },
  workshop: {
    heading: 'Join the workshop',
    sub: 'Product and Idea Workshop ($500) — live.',
    programName: 'Product and Idea Workshop ($500)',
  },
  waitlist: {
    heading: 'Join the waitlist',
    sub: 'Build and Launch Cohort — small group of founders.',
    programName: 'Build and Launch Cohort (Waitlist)',
  },
  program: {
    heading: 'Talk about the program',
    sub: 'US Market Readiness Program — three live working sessions.',
    programName: 'US Market Readiness Program',
  },
  'team-training': {
    heading: 'Ask about team training',
    sub: 'AI and Product Training — live, for one company at a time.',
    programName: 'AI and Product Training (Teams)',
  },
};

export function FitCallModal({ open, onClose, initialMode = 'fit-call' }: FitCallModalProps) {
  const { data, submitEnrollment, showToast } = useSiteData();
  const placeholders = data.settings.placeholders;
  const calendlyUrl = placeholders?.calendlyUrl?.trim() || '';
  const hasCalendly = isPlaceholderFilled(calendlyUrl);
  const targetWaNumber = data.settings.footer.whatsappNumber?.trim() || data.settings.footer.phone;

  const [mode, setMode] = useState<FitCallMode>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [audience, setAudience] = useState<'tech company' | 'team leader' | 'founder'>('tech company');
  const [fixingNow, setFixingNow] = useState('');
  const [payingCustomers, setPayingCustomers] = useState<'Yes' | 'Not yet'>('Yes');
  const [timeline, setTimeline] = useState<'This month' | 'Next 3 months' | 'Later'>('Next 3 months');
  const [budgetApprover, setBudgetApprover] = useState<'Yes' | 'No' | "That's me">("That's me");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{
    route: 'webinar' | 'calendar' | 'saved';
    refId: string;
    waUrl: string;
  } | null>(null);

  useEffect(() => {
    setMode(initialMode);
    if (initialMode === 'webinar' || initialMode === 'workshop' || initialMode === 'waitlist') {
      setAudience('founder');
    } else if (initialMode === 'team-training') {
      setAudience('team leader');
    } else if (initialMode === 'program') {
      setAudience('tech company');
    }
  }, [initialMode, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const resetAndClose = () => {
    setResult(null);
    setError('');
    onClose();
  };

  const switchToOffer = (nextMode: FitCallMode) => {
    setResult(null);
    setError('');
    setMode(nextMode);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim()) {
      setError('Please enter your name and work email.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (mode === 'fit-call' && !fixingNow.trim()) {
      setError('Please tell me briefly what you are trying to fix right now.');
      return;
    }

    const meta = MODE_LABELS[mode];
    const shouldRouteToWebinar =
      mode === 'fit-call' && audience === 'founder' && payingCustomers === 'Not yet';

    setSubmitting(true);
    try {
      const record = await submitEnrollment({
        fullName: name.trim(),
        email: email.trim(),
        phone: phone.trim() || 'Not provided',
        programTier: shouldRouteToWebinar
          ? 'Free Fit Call → Routed to Free Webinar'
          : meta.programName,
        currentRole: `${audience}${companyWebsite.trim() ? ` · ${companyWebsite.trim()}` : ''}`,
        experienceLevel: `Paying customers: ${payingCustomers} · Timeline: ${timeline} · Budget approver: ${budgetApprover}`,
        goals: fixingNow.trim() || meta.programName,
        amountQuoted: mode === 'workshop' ? 500 : 0,
        currency: 'USD',
      });

      const waMessage = [
        'Hi Priyanka — I just submitted the form on Product Rise by Priyanka.',
        '',
        `Ref: ${record.id}`,
        `Interest: ${meta.programName}`,
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        phone.trim() ? `Phone: ${phone.trim()}` : '',
        companyWebsite.trim() ? `Company / Website: ${companyWebsite.trim()}` : '',
        `I am a: ${audience}`,
        fixingNow.trim() ? `Trying to fix: ${fixingNow.trim()}` : '',
        `Paying customers: ${payingCustomers}`,
        `Timeline: ${timeline}`,
        `Budget approver joining: ${budgetApprover}`,
      ]
        .filter(Boolean)
        .join('\n');

      const waUrl = buildWhatsAppUrl(targetWaNumber, waMessage);

      if (shouldRouteToWebinar) {
        setResult({ route: 'webinar', refId: record.id, waUrl });
      } else if (mode === 'fit-call' || mode === 'program' || mode === 'team-training') {
        setResult({ route: 'calendar', refId: record.id, waUrl });
      } else {
        setResult({ route: 'saved', refId: record.id, waUrl });
      }
      showToast('Details saved.');
    } catch {
      setError('Something went wrong while saving your details. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const meta = MODE_LABELS[mode];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-primary-deep/75 p-4 backdrop-blur-sm"
          onClick={resetAndClose}
          role="dialog"
          aria-modal="true"
          aria-label={meta.heading}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2 }}
            className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-border bg-card shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-border bg-card/95 px-6 py-4 backdrop-blur-md">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                  Product Rise by Priyanka
                </p>
                <h3 className="font-display text-3xl leading-tight text-foreground">{meta.heading}</h3>
                <p className="mt-0.5 text-xs text-muted-foreground">{meta.sub}</p>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
                aria-label="Close form"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {result?.route === 'webinar' ? (
              <div className="p-8 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-peach text-primary">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h4 className="font-display text-3xl text-foreground">
                  Your best first step is the free webinar.
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Build Your First Real AI Application in One Weekend — see how an idea in your Notes app becomes a working prototype, without writing code.
                </p>

                <div className="mt-6 flex flex-col items-center gap-3">
                  <button
                    type="button"
                    onClick={() => switchToOffer('webinar')}
                    className="btn-plum inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold sm:w-auto"
                  >
                    Save my seat
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => switchToOffer('workshop')}
                    className="cursor-pointer text-xs font-semibold text-primary underline underline-offset-4 hover:text-foreground"
                  >
                    Or join the Product and Idea Workshop ($500)
                  </button>
                </div>

                <p className="mt-5 font-mono text-[10px] text-muted-foreground">Ref: {result.refId}</p>
              </div>
            ) : result?.route === 'calendar' ? (
              <div className="p-8 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-butter text-primary">
                  <Calendar className="h-7 w-7" />
                </div>
                <h4 className="font-display text-3xl text-foreground">Thanks — your answers are saved.</h4>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {hasCalendly
                    ? 'Next, pick a 30-minute time slot on the calendar below.'
                    : "Priyanka will review your answers and follow up by email with a time for your 30-minute fit call."}
                </p>

                <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  {hasCalendly && (
                    <a
                      href={calendlyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-plum inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold sm:w-auto"
                    >
                      <Calendar className="h-4 w-4" />
                      Open calendar
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <a
                    href={result.waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#16A34A] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#15803D] sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Continue on WhatsApp
                  </a>
                </div>

                <p className="mt-5 font-mono text-[10px] text-muted-foreground">Ref: {result.refId}</p>
              </div>
            ) : result?.route === 'saved' ? (
              <div className="p-8 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-primary">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h4 className="font-display text-3xl text-foreground">You’re on the list.</h4>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  Your details for <span className="font-bold text-foreground">{meta.programName}</span> have been saved.
                </p>
                <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <a
                    href={result.waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#16A34A] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#15803D] sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Continue on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="w-full cursor-pointer rounded-full border border-border bg-card px-6 py-3 text-sm font-bold text-foreground sm:w-auto"
                  >
                    Close
                  </button>
                </div>
                <p className="mt-5 font-mono text-[10px] text-muted-foreground">Ref: {result.refId}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 p-6">
                {error && (
                  <div className="rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                    {error}
                  </div>
                )}

                {/* Q1: Name and work email */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fc-name" className="mb-1.5 block text-xs font-bold text-foreground">
                      1. Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="fc-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                    />
                  </div>
                  <div>
                    <label htmlFor="fc-email" className="mb-1.5 block text-xs font-bold text-foreground">
                      Work email <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="fc-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                    />
                  </div>
                </div>

                {/* Q2: Company and website + optional WhatsApp phone */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fc-company" className="mb-1.5 block text-xs font-bold text-foreground">
                      2. Company and website{' '}
                      <span className="font-normal text-muted-foreground">(optional for founders)</span>
                    </label>
                    <input
                      id="fc-company"
                      type="text"
                      value={companyWebsite}
                      onChange={(e) => setCompanyWebsite(e.target.value)}
                      placeholder="Acme Tech, acme.com"
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                    />
                  </div>
                  <div>
                    <label htmlFor="fc-phone" className="mb-1.5 block text-xs font-bold text-foreground">
                      Phone / WhatsApp{' '}
                      <span className="font-normal text-muted-foreground">(optional)</span>
                    </label>
                    <input
                      id="fc-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 or +1 number"
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                    />
                  </div>
                </div>

                {/* Q3: I'm a */}
                <fieldset>
                  <legend className="mb-1.5 block text-xs font-bold text-foreground">
                    3. I'm a:
                  </legend>
                  <div className="grid grid-cols-3 gap-2">
                    {(['tech company', 'team leader', 'founder'] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setAudience(opt)}
                        className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-bold capitalize transition ${
                          audience === opt
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border bg-background text-foreground hover:border-primary/40'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </fieldset>

                {/* Q4: What are you trying to fix right now? */}
                <div>
                  <label htmlFor="fc-fix" className="mb-1.5 block text-xs font-bold text-foreground">
                    4. What are you trying to fix right now?
                  </label>
                  <textarea
                    id="fc-fix"
                    rows={3}
                    value={fixingNow}
                    onChange={(e) => setFixingNow(e.target.value)}
                    placeholder="Share a sentence or two about what's stuck."
                    className="w-full resize-none rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                  />
                </div>

                {/* Q5: Do you have paying customers today? */}
                <fieldset>
                  <legend className="mb-1.5 block text-xs font-bold text-foreground">
                    5. Do you have paying customers today?
                  </legend>
                  <div className="grid grid-cols-2 gap-2">
                    {(['Yes', 'Not yet'] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setPayingCustomers(opt)}
                        className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-bold transition ${
                          payingCustomers === opt
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border bg-background text-foreground hover:border-primary/40'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </fieldset>

                {/* Q6: When do you want this solved? */}
                <fieldset>
                  <legend className="mb-1.5 block text-xs font-bold text-foreground">
                    6. When do you want this solved?
                  </legend>
                  <div className="grid grid-cols-3 gap-2">
                    {(['This month', 'Next 3 months', 'Later'] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setTimeline(opt)}
                        className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-bold transition ${
                          timeline === opt
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border bg-background text-foreground hover:border-primary/40'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </fieldset>

                {/* Q7: Will the person who approves the budget join the call? */}
                <fieldset>
                  <legend className="mb-1.5 block text-xs font-bold text-foreground">
                    7. Will the person who approves the budget join the call?
                  </legend>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Yes', 'No', "That's me"] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setBudgetApprover(opt)}
                        className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-bold transition ${
                          budgetApprover === opt
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border bg-background text-foreground hover:border-primary/40'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-plum flex w-full cursor-pointer items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold disabled:opacity-60"
                >
                  {submitting ? 'Saving...' : mode === 'fit-call' ? 'Continue to calendar' : meta.heading}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
