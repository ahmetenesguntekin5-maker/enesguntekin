import { motion } from 'motion/react';
import { portfolioData } from '../data/portfolio';
import { WhatsAppIcon } from './SocialIcons';

export function FloatingWhatsApp() {
  return (
    <motion.a
      href={portfolioData.contact.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp üzerinden mesaj gönder"
      title="WhatsApp ile İletişime Geç"
      initial={{ opacity: 0, scale: 0.85, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.4 }}
      whileHover={{ scale: 1.06, y: -2 }}
      whileTap={{ scale: 0.96 }}
      className="no-print fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.35)] ring-1 ring-black/5 transition-shadow hover:shadow-[0_12px_28px_rgba(37,211,102,0.48)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </motion.a>
  );
}
