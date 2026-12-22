import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, PlayCircle, Quote, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSiteData } from '../../context/SiteDataContext';
import { getInitials } from '../../lib/utils';
import { SectionHeading } from '../ui/SectionHeading';

export function TestimonialsSection({
  onPlayVideo,
}: {
  onPlayVideo: (title: string, url?: string, subtitle?: string) => void;
}) {
  const { data } = useSiteData();
  const items = data.testimonials;
  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth >= 1024) setVisibleCount(3);
      else if (window.innerWidth >= 640) setVisibleCount(2);
      else setVisibleCount(1);
    };
    updateCount();
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  if (items.length === 0) return null;

  const safeStart = startIndex % items.length;
  const displayed = Array.from({ length: Math.min(visibleCount, items.length) }, (_, offset) => {
    return items[(safeStart + offset) % items.length];
  });

  return (
    <section id="testimonials" className="relative bg-secondary/45 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Leader Stories"
            title="Voices from teams building"
            highlight="shared upside."
            description="Sample perspectives from founders, partnership leaders, and agencies applying ecosystem-led strategy."
            align="left"
          />

          <div className="flex items-center gap-2.5 self-end">
            <button
              type="button"
              onClick={() => setStartIndex((prev) => (prev - 1 + items.length) % items.length)}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground transition hover:border-primary/40 hover:bg-primary hover:text-primary-foreground"
              aria-label="Previous testimonials"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setStartIndex((prev) => (prev + 1) % items.length)}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground transition hover:border-primary/40 hover:bg-primary hover:text-primary-foreground"
              aria-label="Next testimonials"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {displayed.map((t) => (
              <motion.article
                key={`${t.id}-${safeStart}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="surface-card surface-card-hover flex h-full flex-col rounded-2xl p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-amber-500" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-500" />
                    ))}
                  </div>
                  {t.cohort && (
                    <span className="rounded-full bg-secondary px-2.5 py-0.5 font-mono text-[10px] font-semibold text-primary">
                      {t.cohort}
                    </span>
                  )}
                </div>

                <div className="relative mt-4 flex-1">
                  <Quote className="mb-2 h-6 w-6 text-primary/25" />
                  <p className="text-sm leading-relaxed text-foreground/90">{t.review}</p>
                </div>

                {t.careerStory && (
                  <div className="mt-4 rounded-xl border border-primary/15 bg-secondary/55 px-3.5 py-2.5 text-xs leading-relaxed text-foreground">
                    <div className="mb-0.5 flex items-center gap-1 font-mono text-[10px] font-bold uppercase text-primary">
                      <ArrowRight className="h-3 w-3" />
                      Shift Achieved
                    </div>
                    {t.careerStory}
                  </div>
                )}

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
                  <div className="flex min-w-0 items-center gap-3">
                    {t.photo ? (
                      <img
                        src={t.photo}
                        alt={t.name}
                        className="h-11 w-11 shrink-0 rounded-full border-2 border-accent object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-accent">
                        {getInitials(t.name)}
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="truncate text-sm font-extrabold text-foreground">{t.name}</div>
                      <div className="truncate text-xs text-muted-foreground">
                        {t.role}
                        {t.company ? ` · ${t.company}` : ''}
                      </div>
                    </div>
                  </div>

                  {t.videoUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        onPlayVideo(`${t.name} — Video Story`, t.videoUrl, `${t.role} ${t.company || ''}`)
                      }
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-primary px-3 py-1.5 text-[11px] font-bold text-primary-foreground"
                    >
                      <PlayCircle className="h-3.5 w-3.5" />
                      Video
                    </button>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-7 flex items-center justify-center gap-2">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setStartIndex(idx)}
              className={`h-2 cursor-pointer rounded-full transition-all ${
                idx === safeStart ? 'w-7 bg-primary' : 'w-2 bg-primary/25 hover:bg-primary/45'
              }`}
              aria-label={`Show testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
