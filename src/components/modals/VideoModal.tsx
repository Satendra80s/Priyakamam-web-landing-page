import { AnimatePresence, motion } from 'framer-motion';
import { Play, Sparkles, X } from 'lucide-react';
import { useEffect } from 'react';
import { getVideoEmbedUrl } from '../../lib/utils';

interface VideoModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  url?: string;
  poster?: string;
  subtitle?: string;
  onEnroll?: () => void;
}

export function VideoModal({ open, onClose, title, url, poster, subtitle, onEnroll }: VideoModalProps) {
  const embed = getVideoEmbedUrl(url);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-primary-deep/85 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.22 }}
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-primary-foreground/20 bg-primary-deep shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-primary-foreground/12 px-5 py-3.5">
              <div className="min-w-0 pr-4">
                <h3 className="truncate font-display text-2xl text-primary-foreground">{title}</h3>
                {subtitle && <p className="truncate text-xs text-primary-foreground/65">{subtitle}</p>}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary-foreground/20 text-primary-foreground/80 transition hover:bg-primary-foreground/10 hover:text-white"
                aria-label="Close video preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative aspect-video w-full bg-primary-deep">
              {embed.type === 'iframe' && (
                <iframe
                  src={embed.src}
                  title={title}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}

              {embed.type === 'video' && (
                <video src={embed.src} poster={poster} controls autoPlay className="h-full w-full object-cover" />
              )}

              {embed.type === 'none' && (
                <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-6 text-center">
                  {poster && (
                    <img
                      src={poster}
                      alt={title}
                      className="absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-luminosity"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-deep via-primary-deep/80 to-primary/50" />
                  <div className="relative z-10 max-w-lg">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-[0_0_40px_rgba(245,200,59,0.45)]">
                      <Play className="ml-0.5 h-7 w-7 fill-accent-foreground" />
                    </div>
                    <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-accent/35 bg-accent/15 px-3 py-1 font-mono text-[11px] font-bold text-accent">
                      <Sparkles className="h-3.5 w-3.5" />
                      Preview Video Slot Ready
                    </div>
                    <h4 className="font-display text-3xl text-primary-foreground">{title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-primary-foreground/75">
                      Add any YouTube, Vimeo, or MP4 video URL inside the Admin Dashboard to enable live video playback here immediately.
                    </p>
                    {onEnroll && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onEnroll();
                        }}
                        className="btn-gold mt-6 cursor-pointer rounded-full px-6 py-2.5 text-sm font-extrabold"
                      >
                        Reserve a Free Seat
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
