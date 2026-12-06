import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { useTheme } from './hooks/useTheme';
import { useRouter } from './hooks/useRouter';
import { Header } from './components/Header';
import { ProfileSidebar, type AvatarMode } from './components/ProfileSidebar';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HomePage } from './pages/HomePage';
import { EducationPage } from './pages/EducationPage';
import { CertificatesPage } from './pages/CertificatesPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { CvPage } from './pages/CvPage';
import { FuturePlansPage } from './pages/FuturePlansPage';
import { HobbiesPage } from './pages/HobbiesPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

const AVATAR_STORAGE_KEY = 'aeg_avatar_mode';

function getInitialAvatarMode(): AvatarMode {
  if (typeof window === 'undefined') return 'photo';
  try {
    const saved = window.localStorage.getItem(AVATAR_STORAGE_KEY);
    if (saved === 'photo' || saved === 'avatar') return saved;
  } catch {
    // ignore
  }
  return 'photo';
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { pathname, navigate, isNotFound } = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [avatarMode, setAvatarMode] = useState<AvatarMode>(getInitialAvatarMode);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(AVATAR_STORAGE_KEY, avatarMode);
    } catch {
      // ignore
    }
  }, [avatarMode]);

  const showNotification = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === message ? null : curr));
    }, 3400);
  };

  const renderPage = () => {
    if (isNotFound) return <NotFoundPage onNavigate={navigate} />;

    switch (pathname) {
      case '/':
        return (
          <HomePage
            onNavigate={navigate}
            avatarMode={avatarMode}
            onChangeAvatarMode={setAvatarMode}
            onNotify={showNotification}
          />
        );
      case '/okullar':
        return <EducationPage />;
      case '/sertifikalar':
        return <CertificatesPage onNotify={showNotification} />;
      case '/is-deneyimi':
        return <ExperiencePage />;
      case '/projeler':
        return <ProjectsPage />;
      case '/cv':
        return <CvPage onNotify={showNotification} />;
      case '/gelecek-planlarim':
        return <FuturePlansPage />;
      case '/hobilerim':
        return <HobbiesPage />;
      case '/iletisim':
        return <ContactPage onNotify={showNotification} />;
      default:
        return <NotFoundPage onNavigate={navigate} />;
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-[#F8F9FB] text-slate-900 transition-colors duration-300 dark:bg-[#070A12] dark:text-slate-100">
      {/* Subtle Ambient Background Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-blue-200/35 via-sky-100/30 to-indigo-100/30 blur-3xl dark:from-violet-900/20 dark:via-indigo-950/20 dark:to-blue-900/15" />
      </div>

      <Header
        currentPath={pathname}
        onNavigate={navigate}
        onOpenSidebar={() => setSidebarOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <ProfileSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onOpen={() => setSidebarOpen(true)}
        currentPath={pathname}
        onNavigate={navigate}
        avatarMode={avatarMode}
        onChangeAvatarMode={setAvatarMode}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigate} onNotify={showNotification} />
      <FloatingWhatsApp />

      {/* Non-blocking Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="no-print fixed bottom-20 right-5 z-50 flex max-w-sm items-center gap-2.5 rounded-xl border border-slate-200 bg-white/95 px-4 py-3 text-xs font-medium text-slate-800 shadow-lg backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95 dark:text-slate-100"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600 dark:text-violet-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
