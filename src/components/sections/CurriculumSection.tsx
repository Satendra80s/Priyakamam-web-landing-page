import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ChevronDown, Clock, PlayCircle } from 'lucide-react';
import { useState } from 'react';
import { useSiteData } from '../../context/SiteDataContext';
import { SectionHeading } from '../ui/SectionHeading';

export function CurriculumSection({
  onPreviewVideo,
}: {
  onPreviewVideo: (title: string, url?: string, subtitle?: string) => void;
}) {
  const { data } = useSiteData();
  const modules = data.curriculum;
  const [expandedIds, setExpandedIds] = useState<string[]>(modules[0] ? [modules[0].id] : []);

  const toggleModule = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allExpanded = modules.length > 0 && expandedIds.length === modules.length;

  return (
    <section id="curriculum" className="relative bg-secondary/35 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Live Working Session Agenda"
          title="Turn your strategy into an"
          highlight="ecosystem growth plan."
          description="A practical 90-minute masterclass to clarify your growth thesis, design your ecosystem advantage, and activate your next 90 days."
        />

        <div className="mt-10 flex items-center justify-between gap-4">
          <div className="font-mono text-xs font-medium text-muted-foreground">
            <span className="font-bold text-primary">{modules.length}</span> Working Blocks ·{' '}
            <span className="text-foreground">{data.settings.hero.duration}</span>
          </div>
          <button
            type="button"
            onClick={() => setExpandedIds(allExpanded ? [] : modules.map((m) => m.id))}
            className="cursor-pointer rounded-full border border-border bg-card px-4 py-1.5 text-xs font-bold text-foreground transition hover:border-primary/40 hover:bg-secondary"
          >
            {allExpanded ? 'Collapse All' : 'Expand All'}
          </button>
        </div>

        <div className="mt-5 space-y-3.5">
          {modules.map((mod, idx) => {
            const isOpen = expandedIds.includes(mod.id);
            const hasPreview = Boolean(mod.videoPreviewTitle || mod.videoPreviewUrl);

            return (
              <motion.div
                key={mod.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.24) }}
                className={`overflow-hidden rounded-2xl border bg-card transition-all ${
                  isOpen
                    ? 'border-primary/40 shadow-[0_20px_50px_-28px_rgba(59,28,84,0.35)]'
                    : 'border-border hover:border-primary/25'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleModule(mod.id)}
                  className="flex w-full cursor-pointer items-center gap-4 px-5 py-4.5 text-left sm:px-6 sm:py-5"
                  aria-expanded={isOpen}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold transition ${
                      isOpen
                        ? 'bg-primary text-accent'
                        : 'bg-secondary text-primary'
                    }`}
                  >
                    {mod.moduleNumber}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <h3 className="font-display text-2xl leading-tight text-foreground">
                        {mod.title}
                      </h3>
                      {hasPreview && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-accent/25 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-accent-foreground">
                          <PlayCircle className="h-3 w-3" />
                          Preview
                        </span>
                      )}
                    </div>
                    <p className="mt-1 line-clamp-1 text-xs text-muted-foreground sm:text-sm">
                      {mod.summary}
                    </p>
                  </div>

                  <div className="hidden items-center gap-1.5 rounded-full bg-secondary/75 px-3 py-1.5 font-mono text-[11px] font-medium text-primary sm:flex">
                    <Clock className="h-3.5 w-3.5" />
                    {mod.duration}
                  </div>

                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-primary' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-border/80 bg-background/60 px-5 pb-6 pt-5 sm:px-6">
                        <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground sm:hidden">
                          <Clock className="h-3.5 w-3.5 text-primary" />
                          <span>{mod.duration}</span>
                        </div>

                        <p className="mb-4 text-sm text-foreground/85">{mod.summary}</p>

                        <div className="grid gap-2.5 sm:grid-cols-2">
                          {mod.topics.map((topic, tIdx) => (
                            <div
                              key={tIdx}
                              className="flex items-start gap-2.5 rounded-xl border border-border/80 bg-card px-3.5 py-2.5"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                              <span className="text-xs leading-relaxed text-foreground sm:text-sm">{topic}</span>
                            </div>
                          ))}
                        </div>

                        {hasPreview && (
                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-primary px-4 py-3.5 text-primary-foreground">
                            <div className="min-w-0">
                              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-accent">
                                Session Video Preview
                              </div>
                              <div className="truncate text-sm font-semibold">
                                {mod.videoPreviewTitle || `Block ${mod.moduleNumber} Preview`}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                onPreviewVideo(
                                  mod.videoPreviewTitle || `Block ${mod.moduleNumber}: ${mod.title}`,
                                  mod.videoPreviewUrl,
                                  `Block ${mod.moduleNumber} · ${mod.duration}`
                                )
                              }
                              className="btn-gold inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold"
                            >
                              <PlayCircle className="h-4 w-4" />
                              Watch Preview
                            </button>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
