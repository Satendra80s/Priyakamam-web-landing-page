import { motion } from 'framer-motion';
import { useSiteData } from '../../context/SiteDataContext';
import { IconRenderer } from '../ui/IconRenderer';
import { SectionHeading } from '../ui/SectionHeading';

export function WhatYouWillLearnSection() {
  const { data } = useSiteData();
  const topics = data.learningTopics;

  return (
    <section id="outcomes" className="relative bg-background py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The Real Bottleneck & Method"
          title="Three moves. One connected"
          highlight="growth strategy."
          description="Growth doesn’t stall for lack of effort — it stalls for lack of strategic leverage. Move from disconnected tactics to a deliberate system for creating and capturing value together."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((topic, index) => (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.3) }}
              className="surface-card surface-card-hover group flex flex-col rounded-2xl p-6"
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary transition group-hover:bg-primary group-hover:text-accent">
                  <IconRenderer name={topic.icon} className="h-5 w-5" />
                </div>
                <span className="rounded-full border border-primary/15 bg-secondary/60 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-primary">
                  {topic.tag}
                </span>
              </div>

              <h3 className="font-display text-2xl leading-snug text-foreground">{topic.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{topic.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
