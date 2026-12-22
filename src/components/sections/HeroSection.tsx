import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Clock,
  GraduationCap,
  Play,
  Sparkles,
  Users,
  Video,
} from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';

export function HeroSection({
  onEnroll,
  onPlayVideo,
}: {
  onEnroll: () => void;
  onPlayVideo: () => void;
}) {
  const { data } = useSiteData();
  const { hero, instructor } = data.settings;

  return (
    <section id="top" className="relative overflow-hidden bg-background pb-20 pt-14 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
      {/* Subtle paper grid & warm gold orbit glow */}
      <div className="pointer-events-none absolute inset-0 bg-editorial-grid bg-radial-mask" aria-hidden="true" />
      <div
        className="orbit-glow pointer-events-none absolute -top-20 right-[8%] h-[520px] w-[520px] rounded-full opacity-75 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-[340px] w-[340px] rounded-full bg-secondary/90 blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-primary/18 bg-card px-4 py-1.5 shadow-sm"
            >
              <span className="pulse-dot relative inline-flex h-2 w-2 rounded-full bg-accent text-accent" />
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                {hero.badgeText}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.06 }}
              className="font-display text-5xl font-normal leading-[1.03] tracking-[-0.025em] text-foreground sm:text-6xl lg:text-[4.55rem]"
            >
              {hero.headline}{' '}
              <span className="block italic text-primary">{hero.headlineHighlight}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.14 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {hero.description}
            </motion.p>

            {/* Trainer Trust Pill */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 inline-flex flex-wrap items-center gap-3.5 rounded-2xl border border-border bg-card px-4 py-2.5 shadow-sm"
            >
              <img
                src={instructor.portraitUrl}
                alt={instructor.fullName}
                className="h-11 w-11 rounded-full border-2 border-accent object-cover object-top"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-extrabold text-foreground">{instructor.fullName}</span>
                  <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                    Founder &amp; Trainer
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">{instructor.designation}</p>
              </div>
            </motion.div>

            {/* Dual CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={onEnroll}
                className="btn-plum group inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold sm:text-base"
              >
                {hero.primaryCtaText}
                <ArrowUpRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <a
                href="#curriculum"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-sm font-bold text-foreground transition hover:border-primary/40 hover:bg-secondary/50 sm:text-base"
              >
                <Sparkles className="h-4 w-4 text-primary" />
                {hero.secondaryCtaText}
              </a>
            </motion.div>

            {/* Metadata Strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-9 grid grid-cols-1 gap-4 border-t border-border pt-6 sm:grid-cols-3"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Clock className="h-4.5 w-4.5" />
                </div>
                <div>
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Duration
                  </div>
                  <div className="text-sm font-bold text-foreground">{hero.duration}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <GraduationCap className="h-4.5 w-4.5" />
                </div>
                <div>
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Designed For
                  </div>
                  <div className="text-sm font-bold text-foreground">{hero.level}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Video className="h-4.5 w-4.5" />
                </div>
                <div>
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Format
                  </div>
                  <div className="text-sm font-bold text-foreground">{hero.format}</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Ecosystem Video Preview Frame (Deep Royal Plum + Gold Orbit) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="lg:col-span-5"
          >
            <div className="plum-card relative overflow-hidden rounded-[2rem] p-4 sm:p-5">
              {/* Subtle internal gold ambient glow */}
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-accent/20 blur-3xl"
                aria-hidden="true"
              />

              {/* Video Preview Trigger */}
              <button
                type="button"
                onClick={onPlayVideo}
                className="group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-primary-foreground/15 bg-primary-deep text-left focus:outline-none focus:ring-2 focus:ring-accent"
                aria-label={`Play preview: ${hero.heroVideoTitle}`}
              >
                <img
                  src={hero.heroVideoThumbnail}
                  alt={hero.heroVideoTitle}
                  className="h-full w-full object-cover opacity-55 mix-blend-luminosity transition duration-500 group-hover:scale-105 group-hover:opacity-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-deep via-primary/45 to-primary/25" />

                <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-primary-deep/85 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent backdrop-blur-md">
                    Ecosystem Connected
                  </span>
                  <span className="rounded-full border border-primary-foreground/20 bg-primary-deep/80 px-2.5 py-1 font-mono text-[10px] text-primary-foreground backdrop-blur-md">
                    {hero.heroVideoDuration}
                  </span>
                </div>

                {/* Center Gold Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative flex h-18 w-18 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-[0_0_45px_rgba(245,200,59,0.5)] transition duration-300 group-hover:scale-110">
                    <span
                      className="absolute inset-0 animate-ping rounded-full bg-accent/35"
                      style={{ animationDuration: '2.6s' }}
                    />
                    <Play className="relative ml-1 h-7 w-7 fill-accent-foreground" />
                  </div>
                </div>

                {/* Bottom Instructor Caption */}
                <div className="absolute inset-x-3.5 bottom-3.5 flex items-center gap-3 rounded-xl border border-primary-foreground/15 bg-primary-deep/88 p-2.5 backdrop-blur-md">
                  <img
                    src={instructor.portraitUrl}
                    alt={instructor.fullName}
                    className="h-10 w-10 shrink-0 rounded-lg border border-accent/60 object-cover object-top"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-extrabold text-primary-foreground sm:text-sm">
                      {hero.heroVideoTitle}
                    </div>
                    <div className="truncate text-[11px] text-primary-foreground/65">
                      Hosted by {instructor.fullName} · Customers · Channels · Alliances
                    </div>
                  </div>
                </div>
              </button>

              {/* Key Highlights */}
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                {hero.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-primary-foreground/12 bg-primary-foreground/6 px-3 py-2.5 text-center"
                  >
                    <div className="font-display text-2xl leading-none text-accent">{item.value}</div>
                    <div className="mt-1 text-[10px] font-semibold text-primary-foreground/70">{item.label}</div>
                  </div>
                ))}
              </div>

              {/* Ecosystem Strip */}
              <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-accent/25 bg-accent/10 px-3.5 py-2.5 text-xs">
                <span className="flex items-center gap-2 font-semibold text-primary-foreground">
                  <Users className="h-3.5 w-3.5 text-accent" />
                  {hero.cohortStart}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Designed For Strip (directly from reference site) */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-7 sm:flex-row">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
            Designed for leaders shaping
          </span>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {['B2B technology ventures', 'Services and agencies', 'Adjacent B2B businesses'].map((item) => (
              <span
                key={item}
                className="rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold text-foreground"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
