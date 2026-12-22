import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, CreditCard, ExternalLink, MessageCircle, ShieldCheck, X } from 'lucide-react';
import { FormEvent, useEffect, useRef, useState } from 'react';
import { useSiteData } from '../../context/SiteDataContext';
import { buildWhatsAppUrl } from '../../lib/utils';

interface EnrollmentModalProps {
  open: boolean;
  onClose: () => void;
  selectedTier?: string;
}

export function EnrollmentModal({
  open,
  onClose,
  selectedTier = 'Free 90-Min Live Masterclass',
}: EnrollmentModalProps) {
  const { data, submitEnrollment, showToast } = useSiteData();
  const { pricing, hero, footer } = data.settings;

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [currentRole, setCurrentRole] = useState('');
  const [experienceLevel, setExperienceLevel] = useState('Foundation Stage');
  const [tierChoice, setTierChoice] = useState(selectedTier);
  const [goals, setGoals] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string>('');
  const [redirectCancelled, setRedirectCancelled] = useState(false);
  const [error, setError] = useState('');
  const redirectTimerRef = useRef<number | null>(null);

  const clearRedirectTimer = () => {
    if (redirectTimerRef.current !== null) {
      window.clearTimeout(redirectTimerRef.current);
      redirectTimerRef.current = null;
    }
  };

  useEffect(() => {
    if (selectedTier) setTierChoice(selectedTier);
  }, [selectedTier, open]);

  useEffect(() => {
    if (!open) {
      clearRedirectTimer();
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        clearRedirectTimer();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      clearRedirectTimer();
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const resetAndClose = () => {
    clearRedirectTimer();
    setSubmittedRef(null);
    setWhatsappUrl('');
    setRedirectCancelled(false);
    setError('');
    onClose();
  };

  const handleCancelRedirect = () => {
    clearRedirectTimer();
    setRedirectCancelled(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setError('Please enter your full name, email address, and phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        programTier: tierChoice,
        currentRole: currentRole.trim(),
        experienceLevel,
        goals: goals.trim(),
      };
      const record = await submitEnrollment(payload);

      const messageLines = [
        `Hello ${hero.brandName} ${hero.brandTagline}!`,
        `I have just submitted my registration for *${hero.courseTitle}*.`,
        '',
        `*Reference ID:* ${record.id}`,
        `*Program / Session:* ${payload.programTier}`,
        `*Name:* ${payload.fullName}`,
        `*Email:* ${payload.email}`,
        `*Phone:* ${payload.phone}`,
        payload.currentRole ? `*Role / Company:* ${payload.currentRole}` : '',
        `*Stage:* ${payload.experienceLevel}`,
        payload.goals ? `*90-Day Goal:* ${payload.goals}` : '',
      ].filter((line, idx, arr) => line !== '' || (idx > 0 && arr[idx - 1] !== ''));

      const targetNumber = footer.whatsappNumber?.trim() || footer.phone;
      const waUrl = buildWhatsAppUrl(targetNumber, messageLines.join('\n'));

      setWhatsappUrl(waUrl);
      setRedirectCancelled(false);
      setSubmittedRef(record.id);
      setFullName('');
      setEmail('');
      setPhone('');
      setCurrentRole('');
      setGoals('');
      showToast('Details saved! Redirecting to WhatsApp...');

      clearRedirectTimer();
      redirectTimerRef.current = window.setTimeout(() => {
        window.location.href = waUrl;
      }, 1500);
    } catch {
      setError('Something went wrong while saving your registration. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const tierOptions = [
    'Free 90-Min Live Masterclass',
    ...(pricing.programs ?? []).map((p) => `${p.name} — ${p.descriptor} (${p.priceLabel})`),
  ];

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
          aria-label="Reserve seat"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22 }}
            className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-border bg-card shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card/95 px-6 py-4 backdrop-blur-md">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                  Product Rise with PRiyanka
                </p>
                <h3 className="font-display text-2xl leading-tight text-foreground">{hero.courseTitle}</h3>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
                aria-label="Close enrollment dialog"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submittedRef ? (
              <div className="p-8 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h4 className="font-display text-3xl text-foreground">
                  {redirectCancelled ? 'Details Saved!' : 'Redirecting to WhatsApp…'}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Your interest in <span className="font-bold text-foreground">{tierChoice}</span> has been saved to our database.
                  {!redirectCancelled && ' Taking you to WhatsApp with your details pre-filled.'}
                </p>
                <div className="mx-auto mt-5 max-w-sm rounded-2xl border border-border bg-secondary/45 p-4 text-left text-xs">
                  <div className="flex justify-between py-1">
                    <span className="text-muted-foreground">Reference ID</span>
                    <span className="font-mono font-bold text-primary">{submittedRef}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-muted-foreground">Selected Option</span>
                    <span className="font-bold text-foreground">{tierChoice.split('—')[0].trim()}</span>
                  </div>
                </div>

                <div className="mt-6 flex flex-col items-center justify-center gap-2.5 sm:flex-row">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleCancelRedirect}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#16A34A] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#15803D] sm:w-auto"
                  >
                    <MessageCircle className="h-4.5 w-4.5" />
                    Open WhatsApp Now
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  {!redirectCancelled ? (
                    <button
                      type="button"
                      onClick={handleCancelRedirect}
                      className="w-full cursor-pointer rounded-full border border-border bg-card px-5 py-3 text-xs font-bold text-muted-foreground transition hover:text-foreground sm:w-auto"
                    >
                      Stay on Page
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="btn-plum w-full cursor-pointer rounded-full px-6 py-3 text-sm font-bold sm:w-auto"
                    >
                      Back to Page
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 p-6">
                <div>
                  <label htmlFor="enr-tier" className="mb-1.5 block text-xs font-bold text-foreground">
                    Program / Session Selection
                  </label>
                  <select
                    id="enr-tier"
                    value={tierChoice}
                    onChange={(e) => setTierChoice(e.target.value)}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm font-semibold text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                  >
                    {tierOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {error && (
                  <div className="rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                    {error}
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="enr-name" className="mb-1.5 block text-xs font-bold text-foreground">
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="enr-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder-muted-foreground/60 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                    />
                  </div>
                  <div>
                    <label htmlFor="enr-phone" className="mb-1.5 block text-xs font-bold text-foreground">
                      Phone / WhatsApp <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="enr-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder-muted-foreground/60 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="enr-email" className="mb-1.5 block text-xs font-bold text-foreground">
                    Work Email <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="enr-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder-muted-foreground/60 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="enr-role" className="mb-1.5 block text-xs font-bold text-foreground">
                      Role / Company Type
                    </label>
                    <input
                      id="enr-role"
                      type="text"
                      value={currentRole}
                      onChange={(e) => setCurrentRole(e.target.value)}
                      placeholder="Founder, B2B SaaS, Agency..."
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder-muted-foreground/60 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                    />
                  </div>
                  <div>
                    <label htmlFor="enr-exp" className="mb-1.5 block text-xs font-bold text-foreground">
                      Current Ecosystem Stage
                    </label>
                    <select
                      id="enr-exp"
                      value={experienceLevel}
                      onChange={(e) => setExperienceLevel(e.target.value)}
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                    >
                      <option value="Foundation Stage">Foundation Stage (Focus &amp; Mapping)</option>
                      <option value="Momentum Stage">Momentum Stage (System &amp; Co-Sell)</option>
                      <option value="Scale Stage">Scale Stage (Compounding Advantage)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="enr-goals" className="mb-1.5 block text-xs font-bold text-foreground">
                    Your 90-Day Goal (optional)
                  </label>
                  <textarea
                    id="enr-goals"
                    rows={2}
                    value={goals}
                    onChange={(e) => setGoals(e.target.value)}
                    placeholder="What strategic outcome would make this session valuable?"
                    className="w-full resize-none rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder-muted-foreground/60 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                  />
                </div>

                <div className="flex items-start gap-2.5 rounded-xl bg-secondary/60 p-3 text-[11px] leading-relaxed text-muted-foreground">
                  <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>
                    <strong className="text-foreground">Safe Registration:</strong>{' '}
                    {pricing.paymentProvider === 'none'
                      ? 'Submitting reserves your seat or program inquiry without any charge.'
                      : `Payment integration ready for ${pricing.paymentProvider.toUpperCase()}.`}
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-plum flex w-full cursor-pointer items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold disabled:opacity-60"
                >
                  <MessageCircle className="h-4 w-4" />
                  {submitting ? 'Saving & Redirecting...' : 'Submit & Continue to WhatsApp'}
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-muted-foreground">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                  <span>Your details stay private and are never sold or shared.</span>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
