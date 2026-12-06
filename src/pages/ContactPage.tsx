import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import {
  GitHubIcon,
  InstagramGradientIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from '../components/SocialIcons';

interface ContactPageProps {
  onNotify: (message: string) => void;
}

export function ContactPage({ onNotify }: ContactPageProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleCopy = async (text: string, field: 'email' | 'phone', label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      onNotify(`${label} panoya kopyalandı.`);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      onNotify('Kopyalama işlemi tarayıcı tarafından engellendi.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      formData.subject.trim() || `Portföy İletişim — ${formData.name.trim()}`
    );
    const body = encodeURIComponent(
      `Ad Soyad: ${formData.name.trim()}\nE-posta: ${formData.email.trim()}\n\nMesaj:\n${formData.message.trim()}`
    );
    window.location.href = `mailto:${portfolioData.contact.email}?subject=${subject}&body=${body}`;
    onNotify('E-posta uygulamanız mesaj taslağıyla açılıyor.');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header */}
      <div className="max-w-3xl">
        <p className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-blue-600 dark:text-violet-400">
          <MapPin className="h-3.5 w-3.5" />
          <span>{portfolioData.contact.location}</span>
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          {portfolioData.contact.pageTitle}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {portfolioData.contact.pageDescription}
        </p>
      </div>

      {/* Contact Channel Cards */}
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {/* WhatsApp Card */}
        <motion.article
          whileHover={{ y: -4 }}
          transition={{ duration: 0.2 }}
          className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-xs backdrop-blur-sm transition-shadow hover:border-emerald-300 hover:shadow-md dark:border-slate-800/90 dark:bg-slate-900/60 dark:hover:border-emerald-500/40"
        >
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#25D366]/15 text-[#25D366]">
              <WhatsAppIcon className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-lg font-bold text-slate-950 dark:text-white">
              WhatsApp
            </h2>
            <p className="mt-1 font-mono-tabular text-sm font-medium text-slate-700 dark:text-slate-200">
              {portfolioData.contact.whatsappDisplay}
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Kullanıcı adı: {portfolioData.contact.whatsappUsername}
            </p>
          </div>
          <a
            href={portfolioData.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#1ebe5b]"
          >
            <span>Mesaj Gönder</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </motion.article>

        {/* Phone Card */}
        {portfolioData.contact.showPhoneNumber && (
          <motion.article
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-xs backdrop-blur-sm transition-shadow hover:border-blue-300 hover:shadow-md dark:border-slate-800/90 dark:bg-slate-900/60 dark:hover:border-blue-500/40"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
                <Phone className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-slate-950 dark:text-white">
                Telefon
              </h2>
              <p className="mt-1 font-mono-tabular text-sm font-medium text-slate-700 dark:text-slate-200">
                {portfolioData.contact.phoneDisplay}
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Doğrudan arama veya kopyalama
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2">
              <a
                href={portfolioData.contact.phoneHref}
                className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Beni Ara</span>
              </a>
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    portfolioData.contact.phoneDisplay,
                    'phone',
                    'Telefon numarası'
                  )
                }
                aria-label="Telefon numarasını kopyala"
                title="Numarayı Kopyala"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                {copiedField === 'phone' ? (
                  <Check className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>
          </motion.article>
        )}

        {/* Instagram Card */}
        <motion.article
          whileHover={{ y: -4 }}
          transition={{ duration: 0.2 }}
          className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-xs backdrop-blur-sm transition-shadow hover:border-pink-300 hover:shadow-md dark:border-slate-800/90 dark:bg-slate-900/60 dark:hover:border-pink-500/40"
        >
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pink-50 dark:bg-pink-500/10">
              <InstagramGradientIcon className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-lg font-bold text-slate-950 dark:text-white">
              Instagram
            </h2>
            <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-200">
              {portfolioData.contact.instagramUsername}
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Sosyal medya profili
            </p>
          </div>
          <a
            href={portfolioData.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] px-4 text-xs font-semibold text-white transition-opacity hover:opacity-90"
          >
            <span>Profilimi Görüntüle</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </motion.article>

        {/* GitHub Card */}
        <motion.article
          whileHover={{ y: -4 }}
          transition={{ duration: 0.2 }}
          className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-xs backdrop-blur-sm transition-shadow hover:border-slate-400 hover:shadow-md dark:border-slate-800/90 dark:bg-slate-900/60 dark:hover:border-slate-600"
        >
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white">
              <GitHubIcon className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-lg font-bold text-slate-950 dark:text-white">
              GitHub
            </h2>
            <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-200">
              {portfolioData.contact.githubUsername}
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Açık kaynak çalışmalar ve depolar
            </p>
          </div>
          <a
            href={portfolioData.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
          >
            <span>Projelerimi İncele</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </motion.article>

        {/* Email Card */}
        <motion.article
          whileHover={{ y: -4 }}
          transition={{ duration: 0.2 }}
          className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-xs backdrop-blur-sm transition-shadow hover:border-violet-300 hover:shadow-md dark:border-slate-800/90 dark:bg-slate-900/60 dark:hover:border-violet-500/40"
        >
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300">
              <Mail className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-lg font-bold text-slate-950 dark:text-white">
              E-posta
            </h2>
            <p className="mt-1 truncate text-sm font-medium text-slate-700 dark:text-slate-200">
              {portfolioData.contact.email}
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Resmî yazışmalar ve iş teklifleri
            </p>
          </div>
          <div className="mt-6 flex items-center gap-2">
            <a
              href={`mailto:${portfolioData.contact.email}`}
              className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white transition-colors hover:bg-blue-600 dark:bg-violet-600 dark:hover:bg-violet-500"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>E-posta Gönder</span>
            </a>
            <button
              type="button"
              onClick={() =>
                handleCopy(portfolioData.contact.email, 'email', 'E-posta adresi')
              }
              aria-label="E-posta adresini kopyala"
              title="E-postayı Kopyala"
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {copiedField === 'email' ? (
                <Check className="h-4 w-4 text-emerald-600" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </button>
          </div>
        </motion.article>

        {/* LinkedIn Card */}
        <motion.article
          whileHover={{ y: -4 }}
          transition={{ duration: 0.2 }}
          className={`flex flex-col justify-between rounded-2xl p-6 backdrop-blur-sm transition-shadow ${
            portfolioData.contact.linkedinUrl
              ? 'border border-slate-200/90 bg-white/85 shadow-xs hover:border-[#0A66C2]/50 hover:shadow-md dark:border-slate-800/90 dark:bg-slate-900/60 dark:hover:border-[#0A66C2]/50'
              : 'border border-dashed border-slate-300/90 bg-white/70 dark:border-slate-700 dark:bg-slate-900/40'
          }`}
        >
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0A66C2]/10 text-[#0A66C2]">
              <LinkedInIcon className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-lg font-bold text-slate-950 dark:text-white">
              LinkedIn
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {portfolioData.contact.linkedinUrl
                ? 'Profesyonel LinkedIn profilim'
                : 'Yakında eklenecek'}
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {portfolioData.contact.linkedinUrl
                ? 'Kariyer ve ağ bağlantıları'
                : 'src/data/portfolio.ts içerisinden tek satırda aktif edilebilir.'}
            </p>
          </div>
          {portfolioData.contact.linkedinUrl ? (
            <a
              href={portfolioData.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#0A66C2] px-4 text-xs font-semibold text-white hover:opacity-90"
            >
              <span>Profilimi Görüntüle</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onNotify('LinkedIn profil bağlantısı henüz eklenmemiştir.')}
              className="mt-6 inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-4 text-xs font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400"
            >
              Sonradan Eklenecek
            </button>
          )}
        </motion.article>
      </div>

      {/* Contact Form (Honest mailto launcher) */}
      <section
        aria-labelledby="contact-form-heading"
        className="mt-12 rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-xs backdrop-blur-sm sm:p-8 dark:border-slate-800/90 dark:bg-slate-900/60"
      >
        <div className="max-w-2xl">
          <h2
            id="contact-form-heading"
            className="font-display text-2xl font-bold text-slate-950 dark:text-white"
          >
            Doğrudan E-posta Mesajı Hazırla
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Aşağıdaki formu doldurup gönderdiğinizde cihazınızdaki varsayılan e-posta uygulaması,
            mesajınız hazır şekilde{' '}
            <span className="font-medium text-slate-900 dark:text-white">
              {portfolioData.contact.email}
            </span>{' '}
            adresine yönlendirilir.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              Ad Soyad
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Adınız ve soyadınız"
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition-colors focus:border-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:focus:border-violet-400"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              E-posta
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="ornek@firma.com"
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition-colors focus:border-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:focus:border-violet-400"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="contact-subject"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              Konu
            </label>
            <input
              id="contact-subject"
              type="text"
              required
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              placeholder="İş fırsatı, proje iş birliği veya tanışma"
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition-colors focus:border-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:focus:border-violet-400"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="contact-message"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              Mesaj
            </label>
            <textarea
              id="contact-message"
              rows={5}
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Mesajınızı buraya yazabilirsiniz..."
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-900 outline-none transition-colors focus:border-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:focus:border-violet-400"
            />
          </div>

          <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Form doğrudan e-posta uygulamanızı (`mailto:`) açarak çalışır.
            </p>
            <button
              type="submit"
              className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-slate-950 px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-violet-400"
            >
              <Send className="h-4 w-4" />
              <span>Mesaj Gönder</span>
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
