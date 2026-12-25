import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSiteData } from '../../context/SiteDataContext';
import { isPlaceholderFilled, OFFER_COPY } from '../../data/offerContent';

export function WhyWorkWithMeSection() {
  const { data, isAdminAuthenticated } = useSiteData();
  const portraitUrl = data.settings.instructor.portraitUrl;
  const proofBlock = data.settings.placeholders?.proofBlock || '';
  const hasProof = isPlaceholderFilled(proofBlock);

  return (
    <section id="about" className="bg-secondary/40 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="surface-card mx-auto max-w-sm overflow-hidden rounded-[2rem] p-3 lg:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-primary-deep">
                <img
                  src={portraitUrl}
                  alt="Priyanka Puthran, Founder of Product Rise by Priyanka"
                  className="h-full w-full object-cover object-top"
                />
                {isAdminAuthenticated && (
                  <Link
                    to="/admin/content?tab=media"
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-primary/90 px-3.5 py-2 text-xs font-bold text-primary-foreground shadow-lg backdrop-blur-sm transition hover:bg-primary"
                  >
                    <Camera className="h-3.5 w-3.5 text-accent" />
                    Change photo
                  </Link>
                )}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">
              Why work with me
            </p>
            <h2 className="font-display text-4xl leading-[1.08] text-foreground sm:text-5xl lg:text-[3.35rem]">
              {OFFER_COPY.about.headline}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-foreground/90 sm:text-lg">
              {OFFER_COPY.about.paragraph1}
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {OFFER_COPY.about.paragraph2}
            </p>
            <p className="mt-7 font-display text-2xl italic text-primary">
              {OFFER_COPY.about.signature}
            </p>

            {/* Proof block stays completely hidden from visitors until filled in Admin */}
            {hasProof && (
              <div className="surface-card mt-8 rounded-2xl p-6">
                <p className="text-sm leading-relaxed text-foreground">{proofBlock}</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
