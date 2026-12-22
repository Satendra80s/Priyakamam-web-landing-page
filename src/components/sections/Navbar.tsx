import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Shield, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSiteData } from '../../context/SiteDataContext';
import { BrandLogo } from '../ui/BrandLogo';

const NAV_LINKS = [
  { label: 'About', href: '#instructor' },
  { label: 'The Strategy', href: '#outcomes' },
  { label: 'Masterclass', href: '#curriculum' },
  { label: 'Frameworks', href: '#projects' },
  { label: 'Programs', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({ onEnroll }: { onEnroll: () => void }) {
  const { data } = useSiteData();
  const { hero } = data.settings;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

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
          ? 'border-border/90 bg-background/92 backdrop-blur-xl'
          : 'border-border/60 bg-background/85 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="focus:outline-none">
          <BrandLogo brandName={hero.brandName} tagline={hero.brandTagline} />
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-semibold text-muted-foreground transition hover:border-primary/35 hover:text-foreground"
          >
            <Shield className="h-3.5 w-3.5 text-primary" />
            Admin
          </Link>
          <button
            type="button"
            onClick={onEnroll}
            className="btn-plum group inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold"
          >
            {hero.primaryCtaText}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground lg:hidden"
          aria-label="Toggle navigation menu"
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
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-border bg-background lg:hidden"
          >
            <div className="space-y-1 px-4 pb-5 pt-3">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-3.5 py-2.5 text-base font-semibold text-foreground hover:bg-secondary"
                >
                  {item.label}
                </a>
              ))}
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-base font-semibold text-primary hover:bg-secondary"
              >
                <Shield className="h-4 w-4" />
                Admin Dashboard
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onEnroll();
                }}
                className="btn-plum mt-3 flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-3.5 text-sm font-bold"
              >
                {hero.primaryCtaText}
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
