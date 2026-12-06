import { ArrowUp, Mail, Phone } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import {
  GitHubIcon,
  InstagramGradientIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from './SocialIcons';

interface FooterProps {
  onNavigate: (path: string) => void;
  onNotify?: (message: string) => void;
}

export function Footer({ onNavigate, onNotify }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkedInClick = () => {
    if (portfolioData.contact.linkedinUrl) {
      window.open(portfolioData.contact.linkedinUrl, '_blank', 'noopener,noreferrer');
    } else if (onNotify) {
      onNotify('LinkedIn bağlantısı yakında eklenecektir.');
    }
  };

  return (
    <footer className="no-print border-t border-slate-200/80 bg-white/70 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#070A12]/80">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-base font-semibold text-slate-950 dark:text-white">
              {portfolioData.site.brandName}
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              © {portfolioData.site.copyrightYear} {portfolioData.site.brandName}. Tüm hakları saklıdır.
            </p>
          </div>

          {/* Quick links */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a
              href={portfolioData.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-slate-950 dark:hover:text-white"
            >
              GitHub
            </a>
            {portfolioData.contact.linkedinUrl ? (
              <a
                href={portfolioData.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-slate-950 dark:hover:text-white"
              >
                LinkedIn
              </a>
            ) : (
              <button
                type="button"
                onClick={handleLinkedInClick}
                className="cursor-pointer transition-colors hover:text-slate-950 dark:hover:text-white"
                title="LinkedIn bağlantısı sonradan eklenecektir"
              >
                LinkedIn
              </button>
            )}
            <a
              href={`mailto:${portfolioData.contact.email}`}
              className="transition-colors hover:text-slate-950 dark:hover:text-white"
            >
              E-posta
            </a>
            <a
              href="/cv"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/cv');
              }}
              className="transition-colors hover:text-slate-950 dark:hover:text-white"
            >
              CV
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex cursor-pointer items-center gap-1.5 text-blue-600 transition-colors hover:text-blue-700 dark:text-violet-400 dark:hover:text-violet-300"
            >
              <ArrowUp className="h-4 w-4" />
              <span>Sayfanın Başına Dön</span>
            </button>
          </div>
        </div>

        {/* Social icon row */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/70 pt-6 dark:border-slate-800/70">
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={portfolioData.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              title="WhatsApp"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-[#25D366] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
            <a
              href={portfolioData.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram (@enes_gntkn1903)"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <InstagramGradientIcon className="h-5 w-5" />
            </a>
            <a
              href={portfolioData.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-900 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-white"
            >
              <GitHubIcon className="h-5 w-5" />
            </a>
            {portfolioData.contact.showPhoneNumber && (
              <a
                href={portfolioData.contact.phoneHref}
                aria-label="Telefon"
                title={portfolioData.contact.phoneDisplay}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-blue-600 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-blue-400"
              >
                <Phone className="h-4 w-4" />
              </a>
            )}
            <a
              href={`mailto:${portfolioData.contact.email}`}
              aria-label="E-posta"
              title={portfolioData.contact.email}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            >
              <Mail className="h-4 w-4" />
            </a>
            {portfolioData.contact.linkedinUrl ? (
              <a
                href={portfolioData.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-[#0A66C2] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>
            ) : (
              <button
                type="button"
                onClick={handleLinkedInClick}
                aria-label="LinkedIn"
                title="LinkedIn (Yakında eklenecek)"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200/80 bg-white text-[#0A66C2] opacity-75 transition-all duration-200 hover:-translate-y-0.5 hover:opacity-100 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <LinkedInIcon className="h-5 w-5" />
              </button>
            )}
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            {portfolioData.profile.location} · {portfolioData.site.domain}
          </p>
        </div>
      </div>
    </footer>
  );
}
