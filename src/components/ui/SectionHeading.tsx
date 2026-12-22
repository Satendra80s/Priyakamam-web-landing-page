import { motion } from 'framer-motion';

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
  inverse = false,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: 'center' | 'left';
  inverse?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl text-left'}
    >
      <div
        className={`mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] ${
          inverse
            ? 'border-accent/35 bg-accent/12 text-accent'
            : 'border-primary/18 bg-secondary/80 text-primary'
        }`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${inverse ? 'bg-accent' : 'bg-accent'}`} />
        {eyebrow}
      </div>
      <h2
        className={`font-display text-4xl font-normal leading-[1.08] tracking-[-0.02em] sm:text-5xl lg:text-[3.35rem] ${
          inverse ? 'text-primary-foreground' : 'text-foreground'
        }`}
      >
        {title}{' '}
        {highlight && (
          <span className={`italic ${inverse ? 'text-accent' : 'text-primary'}`}>
            {highlight}
          </span>
        )}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            inverse ? 'text-primary-foreground/75' : 'text-muted-foreground'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
