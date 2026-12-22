import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';

export function ToastBanner() {
  const { toast } = useSiteData();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-6 right-6 z-[100] flex max-w-sm items-center gap-3 rounded-xl border border-primary/20 bg-primary px-4 py-3 text-sm text-primary-foreground shadow-2xl"
          role="status"
          aria-live="polite"
        >
          {toast.type === 'success' && <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-accent" />}
          {toast.type === 'error' && <AlertCircle className="h-4.5 w-4.5 shrink-0 text-rose-300" />}
          {toast.type === 'info' && <Info className="h-4.5 w-4.5 shrink-0 text-accent" />}
          <span className="leading-snug">{toast.message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
