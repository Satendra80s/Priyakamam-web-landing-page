import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';

export function FinalCtaSection({ onEnroll }: { onEnroll: () => void }) {
  const { data } = useSiteData();
  const { finalCta } = data.settings;

  return (
    <section className="relative bg-background pb-24 pt-6 sm:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="plum-card relative overflow-hidden rounded-[2.25rem] px-6 py-16 text-center sm:px-12 sm:py-20"
        >
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-64 w-96 -translate-x-1/2 rounded-full bg-accent/22 blur-[100px]"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/35 bg-accent/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
              <Sparkles className="h-3.5 w-3.5" />
              Next Step · Free 3-Min Action Plan
            </div>
            <h2 className="font-display text-4xl font-normal leading-[1.06] text-primary-foreground sm:text-5xl lg:text-6xl">
              {finalCta.headline}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
              {finalCta.description}
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button
                type="button"
                onClick={onEnroll}
                className="btn-gold group inline-flex cursor-pointer items-center gap-2 rounded-full px-8 py-4 text-base font-extrabold"
              >
                {finalCta.buttonText}
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
            <p className="mt-5 text-xs text-primary-foreground/60">{finalCta.secondaryNote}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
