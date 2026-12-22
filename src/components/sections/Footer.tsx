import { Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSiteData } from '../../context/SiteDataContext';
import { BrandLogo } from '../ui/BrandLogo';

export function Footer() {
  const { data } = useSiteData();
  const { hero, footer } = data.settings;

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 border-b border-primary-foreground/15 pb-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BrandLogo brandName={hero.brandName} tagline={hero.brandTagline} inverse />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-primary-foreground/70">
              {footer.instructorBlurb}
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

          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-accent">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/75">
              <li><a href="#outcomes" className="transition hover:text-accent">The Strategy</a></li>
              <li><a href="#curriculum" className="transition hover:text-accent">Free Masterclass</a></li>
              <li><a href="#projects" className="transition hover:text-accent">Workbooks</a></li>
              <li><a href="#pricing" className="transition hover:text-accent">Programs</a></li>
              <li><a href="#faq" className="transition hover:text-accent">FAQs</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-accent">
              Resources
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/75">
              <li><a href="#instructor" className="transition hover:text-accent">About Priyanka</a></li>
              <li><a href="#testimonials" className="transition hover:text-accent">Leader Stories</a></li>
              <li><Link to="/privacy" className="transition hover:text-accent">Privacy Policy</Link></li>
              <li><Link to="/terms" className="transition hover:text-accent">Terms &amp; Conditions</Link></li>
              <li><Link to="/admin" className="transition hover:text-accent">Admin Dashboard</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-accent">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/75">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <a href={`mailto:${footer.email}`} className="break-all transition hover:text-accent">
                  {footer.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{footer.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{footer.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-6 text-xs text-primary-foreground/55 sm:flex-row">
          <p>© {new Date().getFullYear()} {footer.copyrightName}. Grow together.</p>
          <p>Business strategy for ecosystem-led growth.</p>
        </div>
      </div>
    </footer>
  );
}
