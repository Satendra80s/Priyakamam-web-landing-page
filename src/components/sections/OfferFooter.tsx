import { Instagram, Linkedin, Mail, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSiteData } from '../../context/SiteDataContext';
import { BrandLogo } from '../ui/BrandLogo';

export function OfferFooter() {
  const { data } = useSiteData();
  const { footer } = data.settings;

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 border-b border-primary-foreground/15 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandLogo brandName="Product Rise" tagline="by Priyanka" inverse />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-primary-foreground/75">
              US readiness and AI product coaching. Work directly with Priyanka.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={footer.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-primary-foreground/20 bg-primary-foreground/8 text-primary-foreground transition hover:border-accent hover:bg-accent hover:text-accent-foreground"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={footer.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-primary-foreground/20 bg-primary-foreground/8 text-primary-foreground transition hover:border-accent hover:bg-accent hover:text-accent-foreground"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={footer.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-primary-foreground/20 bg-primary-foreground/8 text-primary-foreground transition hover:border-accent hover:bg-accent hover:text-accent-foreground"
                aria-label="YouTube"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-accent">Pages</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/75">
              <li><Link to="/" className="transition hover:text-accent">Home</Link></li>
              <li><Link to="/work-with-me" className="transition hover:text-accent">Work With Me</Link></li>
              <li><Link to="/work-with-me#companies" className="transition hover:text-accent">For companies</Link></li>
              <li><Link to="/work-with-me#teams" className="transition hover:text-accent">For teams</Link></li>
              <li><Link to="/work-with-me#founders" className="transition hover:text-accent">For founders</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-accent">Contact</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/75">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-accent" />
                <a href={`mailto:${footer.email}`} className="break-all transition hover:text-accent">
                  {footer.email}
                </a>
              </li>
              <li><Link to="/privacy" className="transition hover:text-accent">Privacy Policy</Link></li>
              <li><Link to="/terms" className="transition hover:text-accent">Terms &amp; Conditions</Link></li>
              <li><Link to="/admin" className="transition hover:text-accent">Admin Dashboard</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 pt-6 text-xs text-primary-foreground/55 sm:flex-row">
          <p>© {new Date().getFullYear()} Product Rise by Priyanka.</p>
          <p>Priyanka Puthran</p>
        </div>
      </div>
    </footer>
  );
}
