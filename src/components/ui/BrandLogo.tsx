export function BrandLogo({
  brandName,
  tagline,
  compact = false,
  inverse = false,
}: {
  brandName: string;
  tagline?: string;
  compact?: boolean;
  inverse?: boolean;
}) {
  return (
    <div className="group inline-flex items-center gap-2.5 select-none">
      {/* Orbital 3-dot emblem matching Product Rise with PRiyanka */}
      <span
        className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-transform duration-300 group-hover:rotate-12 ${
          inverse ? 'border-primary-foreground/30 bg-primary-foreground/5' : 'border-primary/25 bg-primary/5'
        }`}
        aria-hidden="true"
      >
        <span className="absolute left-[7px] top-[7px] h-1.5 w-1.5 rounded-full bg-accent" />
        <span
          className={`absolute bottom-[7px] left-[7px] h-1.5 w-1.5 rounded-full ${
            inverse ? 'bg-primary-foreground' : 'bg-primary'
          }`}
        />
        <span
          className={`absolute right-[7px] top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full ${
            inverse ? 'bg-primary-foreground' : 'bg-primary'
          }`}
        />
        <span
          className={`h-px w-3.5 -rotate-45 ${
            inverse ? 'bg-primary-foreground/50' : 'bg-primary/40'
          }`}
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-[18px] font-extrabold tracking-[-0.04em] ${
            inverse ? 'text-primary-foreground' : 'text-foreground'
          }`}
        >
          {brandName}
        </span>
        {!compact && tagline && (
          <span
            className={`mt-1 text-[9px] font-extrabold uppercase tracking-[0.18em] ${
              inverse ? 'text-accent' : 'text-primary'
            }`}
          >
            {tagline}
          </span>
        )}
      </span>
    </div>
  );
}
