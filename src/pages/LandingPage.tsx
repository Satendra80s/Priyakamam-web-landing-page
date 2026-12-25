import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Camera } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FitCallModal } from '../components/modals/FitCallModal';
import { FinalBannerSection } from '../components/sections/FinalBannerSection';
import { OfferFooter } from '../components/sections/OfferFooter';
import { OfferNavbar } from '../components/sections/OfferNavbar';
import { QuestionsSection } from '../components/sections/QuestionsSection';
import { WhyWorkWithMeSection } from '../components/sections/WhyWorkWithMeSection';
import { useSiteData } from '../context/SiteDataContext';
import { OFFER_COPY } from '../data/offerContent';

const TONE_CLASSES = {
  butter: 'bg-butter border-butter-border hover:border-primary/40',
  peach: 'bg-peach border-peach-border hover:border-primary/40',
  lavender: 'bg-lavender border-lavender-border hover:border-primary/40',
};

export function LandingPage() {
  const { data, isAdminAuthenticated } = useSiteData();
  const portraitUrl = data.settings.instructor.portraitUrl;
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    document.title = OFFER_COPY.seo.homeTitle;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', OFFER_COPY.seo.homeDescription);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <OfferNavbar onBookCall={() => setModalOpen(true)} />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-background pb-20 pt-14 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
          <div className="pointer-events-none absolute inset-0 bg-editorial-grid bg-radial-mask" aria-hidden="true" />
          <div
            className="orbit-glow pointer-events-none absolute -top-16 right-[6%] h-[480px] w-[480px] rounded-full opacity-70 blur-2xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <motion.h1
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="font-display text-5xl font-normal leading-[1.04] tracking-[-0.025em] text-foreground sm:text-6xl lg:text-[4.45rem]"
                >
                  {OFFER_COPY.home.headline}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.08 }}
                  className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
                >
                  {OFFER_COPY.home.subhead}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.16 }}
                  className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4"
                >
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    className="btn-plum group inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold sm:text-base"
                  >
                    {OFFER_COPY.home.primaryCta}
                    <ArrowUpRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <Link
                    to="/work-with-me"
                    className="group inline-flex items-center gap-1.5 text-sm font-bold text-primary underline decoration-primary/40 underline-offset-4 transition hover:text-foreground hover:decoration-foreground sm:text-base"
                  >
                    {OFFER_COPY.home.secondaryLink}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.97, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12 }}
                className="lg:col-span-5"
              >
                <div className="surface-card group relative mx-auto max-w-sm overflow-hidden rounded-[2rem] p-3 lg:max-w-none">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-primary-deep">
                    <img
                      src={portraitUrl}
                      alt="Priyanka Puthran"
                      className="h-full w-full object-cover object-top"
                    />
                    {isAdminAuthenticated && (
                      <Link
                        to="/admin/content?tab=media"
                        className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-primary/90 px-3.5 py-2 text-xs font-bold text-primary-foreground shadow-lg backdrop-blur-sm transition hover:bg-primary"
                      >
                        <Camera className="h-3.5 w-3.5 text-accent" />
                        Change photo
                      </Link>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Which one sounds like you? */}
        <section className="bg-background pb-20 pt-4 sm:pb-24 lg:pb-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.45 }}
              className="font-display text-4xl text-foreground sm:text-5xl"
            >
              {OFFER_COPY.home.segmentTitle}
            </motion.h2>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {OFFER_COPY.home.segments.map((seg, idx) => (
                <motion.article
                  key={seg.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.42, delay: idx * 0.06 }}
                  className={`flex flex-col justify-between rounded-[1.75rem] border p-7 transition duration-200 hover:-translate-y-1 ${TONE_CLASSES[seg.tone]}`}
                >
                  <div>
                    <h3 className="font-display text-3xl leading-tight text-foreground">
                      {seg.title}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-foreground/85">
                      “{seg.quote}”
                    </p>
                  </div>

                  <div className="mt-8">
                    <Link
                      to={seg.href}
                      className="group inline-flex items-center gap-1.5 text-sm font-extrabold text-primary transition hover:text-foreground"
                    >
                      {seg.linkLabel}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <WhyWorkWithMeSection />
        <QuestionsSection />
        <FinalBannerSection onBookCall={() => setModalOpen(true)} />
      </main>

      <OfferFooter />
      <FitCallModal open={modalOpen} onClose={() => setModalOpen(false)} initialMode="fit-call" />
    </div>
  );
}
