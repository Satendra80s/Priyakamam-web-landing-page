import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { formatCurrency } from '../../lib/utils';
import { SectionHeading } from '../ui/SectionHeading';

export function PricingSection({ onEnroll }: { onEnroll: (tierLabel?: string) => void }) {
  const { data } = useSiteData();
  const { pricing } = data.settings;
  const programs = pricing.programs ?? [];

  return (
    <section id="pricing" className="relative overflow-hidden bg-primary py-20 text-primary-foreground sm:py-24 lg:py-28">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-accent/14 blur-[150px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Choose Your Level of Support"
          title="From strategic clarity to"
          highlight="ecosystem execution."
          description="Begin with the free 90-minute live working session — then choose Silver, Gold, or Diamond when you are ready to scale."
          inverse
        />

        {/* Featured Free Masterclass Band */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="plum-card mx-auto mt-12 max-w-5xl rounded-[2rem] border-accent/35 p-7 sm:p-10"
        >
          {pricing.limitedOfferEnabled && pricing.limitedOfferLabel && (
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1 text-xs font-extrabold text-accent-foreground">
              <Sparkles className="h-3.5 w-3.5" />
              {pricing.limitedOfferLabel}
            </div>
          )}

          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h3 className="font-display text-3xl leading-tight text-primary-foreground sm:text-4xl">
                {pricing.planName}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-primary-foreground/75">
                {pricing.subtitle}
              </p>
              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-display text-5xl text-accent">
                  {pricing.currentPrice === 0
                    ? 'Free'
                    : formatCurrency(pricing.currentPrice, pricing.currency)}
                </span>
                {pricing.originalPrice > pricing.currentPrice && (
                  <span className="text-base text-primary-foreground/50 line-through">
                    {formatCurrency(pricing.originalPrice, pricing.currency)}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => onEnroll('Free 90-Min Live Masterclass')}
                className="btn-gold mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full py-3.5 text-sm font-extrabold sm:w-auto sm:px-7"
              >
                {pricing.ctaText}
                <ArrowUpRight className="h-4.5 w-4.5" />
              </button>
              <p className="mt-3 text-xs text-primary-foreground/60">{pricing.seatsNote}</p>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2 lg:col-span-7 lg:border-l lg:border-primary-foreground/15 lg:pl-8">
              {pricing.inclusions.map((inc, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-sm text-primary-foreground/90">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{inc}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Silver / Gold / Diamond Support Tiers from reference page */}
        {programs.length > 0 && (
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {programs.map((tier, idx) => (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`relative flex flex-col rounded-[1.75rem] p-7 ${
                  tier.highlighted
                    ? 'bg-background text-foreground shadow-2xl ring-2 ring-accent'
                    : 'border border-primary-foreground/18 bg-primary-deep/75 text-primary-foreground'
                }`}
              >
                {tier.badge && (
                  <div className="mb-3 inline-flex w-fit items-center rounded-full bg-accent px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-accent-foreground">
                    {tier.badge}
                  </div>
                )}

                <div className="flex items-baseline justify-between gap-2">
                  <div>
                    <h4
                      className={`font-display text-4xl ${
                        tier.highlighted ? 'text-primary' : 'text-primary-foreground'
                      }`}
                    >
                      {tier.name}
                    </h4>
                    <p
                      className={`text-xs font-bold uppercase tracking-wider ${
                        tier.highlighted ? 'text-muted-foreground' : 'text-accent'
                      }`}
                    >
                      {tier.descriptor}
                    </p>
                  </div>
                </div>

                <div className="mt-5">
                  <div
                    className={`font-display text-4xl ${
                      tier.highlighted ? 'text-foreground' : 'text-primary-foreground'
                    }`}
                  >
                    {tier.priceLabel}
                  </div>
                  <div
                    className={`text-xs ${
                      tier.highlighted ? 'text-muted-foreground' : 'text-primary-foreground/60'
                    }`}
                  >
                    {tier.priceNote}
                  </div>
                </div>

                <p
                  className={`mt-4 text-sm leading-relaxed ${
                    tier.highlighted ? 'text-muted-foreground' : 'text-primary-foreground/75'
                  }`}
                >
                  {tier.summary}
                </p>

                <ul className="mt-5 flex-1 space-y-2.5 border-t border-current/12 pt-5">
                  {tier.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          tier.highlighted ? 'text-primary' : 'text-accent'
                        }`}
                      />
                      <span className={tier.highlighted ? 'text-foreground/90' : 'text-primary-foreground/85'}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onEnroll(`${tier.name} — ${tier.descriptor} (${tier.priceLabel})`)}
                  className={`mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full py-3 text-sm font-extrabold transition ${
                    tier.highlighted
                      ? 'btn-plum'
                      : 'border border-primary-foreground/25 bg-primary-foreground/10 text-primary-foreground hover:bg-accent hover:text-accent-foreground'
                  }`}
                >
                  Explore {tier.name}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
