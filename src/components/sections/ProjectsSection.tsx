import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, CheckCircle2, Layers3 } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { SectionHeading } from '../ui/SectionHeading';

export function ProjectsSection() {
  const { data } = useSiteData();
  const projects = data.projects;

  return (
    <section id="projects" className="relative overflow-hidden bg-primary-deep py-20 text-primary-foreground sm:py-24 lg:py-28">
      <div
        className="pointer-events-none absolute -right-24 top-0 h-[420px] w-[420px] rounded-full bg-accent/12 blur-[140px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Shift the Strategy · Workbooks & Tools"
          title="From linear effort to"
          highlight="ecosystem-led momentum."
          description="Contrast the old daily-effort model against a connected ecosystem growth engine — and walk away with practical frameworks ready to deploy."
          inverse
        />

        {/* Linear vs Ecosystem-Led Comparison Strip (from reference site) */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-primary-foreground/12 bg-primary-foreground/5 p-6 sm:p-8">
            <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-primary-foreground/60">
              The Linear Growth Model
            </div>
            <h3 className="mt-2 font-display text-3xl text-primary-foreground">
              More effort shouldn’t be your only growth strategy.
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-primary-foreground/70">
              Disconnected tactics. Rising acquisition costs. A plan that relies on your own team to create every opportunity.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-2xl border border-primary-foreground/12 bg-primary-deep/70 p-3.5">
                <div className="text-primary-foreground/60">Cost per opportunity</div>
                <div className="mt-1 flex items-center gap-1 font-bold text-rose-300">
                  Rising <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </div>
              <div className="rounded-2xl border border-primary-foreground/12 bg-primary-deep/70 p-3.5">
                <div className="text-primary-foreground/60">Strategic alignment</div>
                <div className="mt-1 flex items-center gap-1 font-bold text-amber-300">
                  Falling <ArrowDownRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </div>
          </div>

          <div className="plum-card relative overflow-hidden rounded-3xl border-accent/30 p-6 sm:p-8">
            <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-accent/18 blur-3xl" />
            <div className="relative">
              <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                The Ecosystem-Led Model
              </div>
              <h3 className="mt-2 font-display text-3xl text-primary-foreground">
                Turn strategic alignment into <span className="italic text-accent">shared momentum.</span>
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-primary-foreground/80">
                Make clear choices. Align the businesses already serving your customers. Build routes to market and customer value that compound.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {['Complementary offers', 'Routes to market', 'Trusted relationships', '30%+ target pipeline'].map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-accent/35 bg-accent/12 px-3 py-1 text-xs font-semibold text-accent"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Workbooks & Practical Frameworks Grid */}
        <div className="mt-14 grid gap-7 lg:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.2) }}
              className="plum-card group flex flex-col overflow-hidden rounded-[1.75rem]"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-primary-foreground/12 bg-primary-deep">
                <img
                  src={project.thumbnail}
                  alt={project.name}
                  className="h-full w-full object-cover opacity-55 mix-blend-luminosity transition duration-500 group-hover:scale-105 group-hover:opacity-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-deep via-primary/40 to-transparent" />
                <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-accent-foreground">
                  <Layers3 className="h-3.5 w-3.5" />
                  0{index + 1} · {project.category}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="font-display text-3xl leading-tight text-primary-foreground">
                  {project.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-primary-foreground/75">
                  {project.description}
                </p>

                {project.architectureHighlights && (
                  <div className="mt-4 rounded-xl border border-accent/25 bg-accent/10 px-3.5 py-2.5 text-xs font-medium text-accent">
                    {project.architectureHighlights}
                  </div>
                )}

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-primary-foreground/18 bg-primary-foreground/8 px-3 py-1 font-mono text-[11px] font-medium text-primary-foreground/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 grid gap-2 border-t border-primary-foreground/12 pt-4 sm:grid-cols-2">
                  {project.skillsGained.map((skill, sIdx) => (
                    <div key={sIdx} className="flex items-start gap-2 text-xs text-primary-foreground/80">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
