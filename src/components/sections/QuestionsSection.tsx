import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { OFFER_COPY } from '../../data/offerContent';

export function QuestionsSection() {
  const [openId, setOpenId] = useState<string | null>(OFFER_COPY.questions[0].id);

  return (
    <section id="questions" className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-display text-4xl text-foreground sm:text-5xl">Questions</h2>
        </div>

        <div className="mt-10 space-y-3">
          {OFFER_COPY.questions.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-2xl border bg-card transition-colors ${
                  isOpen ? 'border-primary/40 shadow-sm' : 'border-border hover:border-primary/25'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4.5 text-left sm:px-6"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-2xl leading-snug text-foreground">
                    {item.question}
                  </span>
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
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-border/80 bg-secondary/25 px-5 pb-5 pt-4 text-sm leading-relaxed text-foreground/85 sm:px-6 sm:text-base">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
