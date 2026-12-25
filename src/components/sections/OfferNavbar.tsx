import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Shield, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { OFFER_COPY } from '../../data/offerContent';
import { BrandLogo } from '../ui/BrandLogo';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Work With Me', to: '/work-with-me' },
  { label: 'About', to: '/#about' },
  { label: 'Questions', to: '/#questions' },
];

export function OfferNavbar({ onBookCall }: { onBookCall: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'border-border/90 bg-background/95 backdrop-blur-xl'
          : 'border-border/60 bg-background/88 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="focus:outline-none">
          <BrandLogo brandName="Product Rise" tagline="by Priyanka" />
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isHash = item.to.includes('#');
            const active = !isHash && location.pathname === item.to;
            return isHash ? (
              <a
                key={item.to}
                href={item.to.replace('/#', '#')}
                className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.to}
                to={item.to}
                className={`text-sm font-semibold transition-colors ${
                  active ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-semibold text-muted-foreground transition hover:border-primary/35 hover:text-foreground"
          >
            <Shield className="h-3.5 w-3.5 text-primary" />
            Admin
          </Link>
          <button
            type="button"
            onClick={onBookCall}
            className="btn-plum group inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold"
          >
            {OFFER_COPY.home.primaryCta}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground md:hidden"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-border bg-background md:hidden"
          >
            <div className="space-y-1 px-4 pb-5 pt-3">
              <Link to="/" onClick={() => setMobileOpen(false)} className="block rounded-xl px-3.5 py-2.5 text-base font-semibold hover:bg-secondary">
                Home
              </Link>
              <Link to="/work-with-me" onClick={() => setMobileOpen(false)} className="block rounded-xl px-3.5 py-2.5 text-base font-semibold hover:bg-secondary">
                Work With Me
              </Link>
              <a href="#about" onClick={() => setMobileOpen(false)} className="block rounded-xl px-3.5 py-2.5 text-base font-semibold hover:bg-secondary">
                About
              </a>
              <a href="#questions" onClick={() => setMobileOpen(false)} className="block rounded-xl px-3.5 py-2.5 text-base font-semibold hover:bg-secondary">
                Questions
              </a>
              <Link to="/admin" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-base font-semibold text-primary hover:bg-secondary">
                <Shield className="h-4 w-4" /> Admin
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookCall();
                }}
                className="btn-plum mt-3 flex w-full cursor-pointer items-center justify-between rounded-full px-5 py-3.5 text-sm font-bold"
              >
                {OFFER_COPY.home.primaryCta}
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
