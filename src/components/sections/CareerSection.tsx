import { motion } from 'framer-motion';
import { Briefcase, TrendingUp } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { SectionHeading } from '../ui/SectionHeading';

export function CareerSection() {
  const { data } = useSiteData();
  const paths = data.settings.careerPaths;

  return (
    <section id="careers" className="relative bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Who This Serves"
          title="Growth pathways across"
          highlight="modern B2B ecosystems."
          description="Whether you run a technology venture, an agency, or an adjacent B2B business, these are the motions this framework unlocks."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {paths.map((path, idx) => (
            <motion.div
              key={path.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.42, delay: idx * 0.06 }}
              className="surface-card surface-card-hover flex flex-col rounded-2xl p-6 sm:p-7"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Briefcase className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-3xl leading-tight text-foreground">{path.role}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{path.description}</p>
                </div>
              </div>

              <div className="mt-5 grid gap-4 border-t border-border pt-5 sm:grid-cols-2">
                <div>
                  <div className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    Capabilities Built
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {path.skillsRequired.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-border bg-background px-2.5 py-1 text-[11px] font-semibold text-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    Best-Fit Segments
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {path.industries.map((ind) => (
                      <span
                        key={ind}
                        className="rounded-lg bg-secondary px-2.5 py-1 text-[11px] font-semibold text-primary"
                      >
                        {ind}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 rounded-xl bg-secondary/55 px-3.5 py-2.5 text-xs text-foreground">
                <TrendingUp className="h-4 w-4 shrink-0 text-primary" />
                <span>
                  <strong className="font-bold">Growth Trajectory:</strong> {path.growthPath}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">
          Note: 30%+ ecosystem-sourced pipeline is a strategic target, not a guaranteed result. Outcomes vary by offer clarity, market fit, relationship strength, and consistent weekly execution.
        </p>
      </div>
    </section>
  );
}
