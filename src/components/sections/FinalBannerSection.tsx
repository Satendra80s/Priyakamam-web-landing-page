import { ArrowUpRight } from 'lucide-react';
import { OFFER_COPY } from '../../data/offerContent';

export function FinalBannerSection({ onBookCall }: { onBookCall: () => void }) {
  return (
    <section className="bg-background pb-20 pt-4 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="plum-card flex flex-col items-center justify-between gap-6 rounded-[2rem] px-7 py-12 text-center sm:px-12 md:flex-row md:text-left">
          <h2 className="font-display text-3xl leading-tight text-primary-foreground sm:text-4xl lg:text-5xl">
            {OFFER_COPY.finalBanner.headline}
          </h2>
          <button
            type="button"
            onClick={onBookCall}
            className="btn-gold group inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 text-sm font-extrabold sm:text-base"
          >
            {OFFER_COPY.finalBanner.buttonText}
            <ArrowUpRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
