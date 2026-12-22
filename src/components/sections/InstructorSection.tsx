import { motion } from 'framer-motion';
import { Award, Building2, CheckCircle2, Linkedin } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { SectionHeading } from '../ui/SectionHeading';

export function InstructorSection() {
  const { data } = useSiteData();
  const { instructor } = data.settings;

  return (
    <section id="instructor" className="relative bg-secondary/45 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Portrait Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="surface-card mx-auto max-w-md overflow-hidden rounded-[2rem] p-3 lg:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-primary-deep">
                <img
                  src={instructor.portraitUrl}
                  alt={instructor.fullName}
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary-deep via-primary-deep/75 to-transparent p-6 pt-20">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-accent-foreground">
                    <Award className="h-3.5 w-3.5" />
                    {instructor.yearsExperience}
                  </div>
                  <h3 className="mt-2.5 font-display text-3xl text-primary-foreground">
                    {instructor.fullName}
                  </h3>
                  <p className="text-sm text-primary-foreground/80">{instructor.designation}</p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl bg-secondary/65 px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <Building2 className="h-4.5 w-4.5 text-primary" />
                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Founder &amp; Lead
                    </div>
                    <div className="text-sm font-bold text-foreground">{instructor.currentCompany}</div>
                  </div>
                </div>
                <a
                  href={instructor.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-plum inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>

          {/* Bio Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <SectionHeading
              eyebrow="Meet Priyanka Puthran"
              title="Strategic Clarity Built for"
              highlight="Compounding Growth"
              align="left"
            />

            <p className="mt-5 text-base leading-relaxed text-foreground/90">{instructor.bio}</p>
            <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {instructor.extendedBio}
            </p>

            {/* Focus Areas */}
            <div className="mt-7">
              <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Focus Across Sectors
              </div>
              <div className="flex flex-wrap gap-2.5">
                {[instructor.currentCompany, ...instructor.previousCompanies]
                  .filter(Boolean)
                  .map((company, idx) => (
                    <span
                      key={`${company}-${idx}`}
                      className={`rounded-full border px-4 py-1.5 text-xs font-bold ${
                        idx === 0
                          ? 'border-primary/25 bg-primary text-primary-foreground'
                          : 'border-border bg-card text-foreground'
                      }`}
                    >
                      {company}
                    </span>
                  ))}
              </div>
            </div>

            {/* Expertise Tags */}
            <div className="mt-7">
              <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Core Strategic Expertise
              </div>
              <div className="flex flex-wrap gap-2">
                {instructor.expertise.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-primary/15 bg-card px-3 py-1.5 text-xs font-semibold text-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {instructor.achievements.map((item, idx) => (
                <div key={idx} className="surface-card flex items-start gap-3 rounded-2xl p-4 shadow-sm">
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-primary" />
                  <p className="text-xs leading-relaxed text-foreground/85 sm:text-sm">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
