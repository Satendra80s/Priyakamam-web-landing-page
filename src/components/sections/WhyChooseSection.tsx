import { motion } from 'framer-motion';
import { useSiteData } from '../../context/SiteDataContext';
import { IconRenderer } from '../ui/IconRenderer';
import { SectionHeading } from '../ui/SectionHeading';

export function WhyChooseSection() {
  const { data } = useSiteData();
  const items = data.settings.whyChoose;

  return (
    <section id="benefits" className="relative bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Product Rise with PRiyanka"
          title="Built for strategic clarity,"
          highlight="not busywork."
          description="Practical frameworks, working sessions, and a clear 30-day sprint rhythm built for founders and lean B2B teams."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.25) }}
              className="surface-card surface-card-hover rounded-2xl p-6"
            >
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-accent">
                <IconRenderer name={item.icon} className="h-5 w-5" />
              </div>
              <h3 className="font-display text-2xl leading-snug text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
