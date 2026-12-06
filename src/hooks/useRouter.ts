import { useCallback, useEffect, useState } from 'react';
import type { RoutePath } from '../types/portfolio';

const VALID_ROUTES = new Set<string>([
  '/',
  '/okullar',
  '/sertifikalar',
  '/is-deneyimi',
  '/projeler',
  '/iletisim',
  '/cv',
  '/gelecek-planlarim',
  '/hobilerim',
]);

const ROUTE_TITLES: Record<RoutePath, string> = {
  '/': 'Ahmet Enes Güntekin — Kişisel Portföy & Dijital Özgeçmiş',
  '/okullar': 'Okuduğum Okullar — Ahmet Enes Güntekin',
  '/sertifikalar': 'Sertifikalarım — Ahmet Enes Güntekin',
  '/is-deneyimi': 'Çalıştığım İşler — Ahmet Enes Güntekin',
  '/projeler': 'Projelerim — Ahmet Enes Güntekin',
  '/iletisim': 'İletişim — Ahmet Enes Güntekin',
  '/cv': 'Özgeçmiş (CV) — Ahmet Enes Güntekin',
  '/gelecek-planlarim': 'Gelecek Planlarım — Ahmet Enes Güntekin',
  '/hobilerim': 'Hobilerim — Ahmet Enes Güntekin',
};

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

export function useRouter() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );

  useEffect(() => {
    const handlePopState = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (VALID_ROUTES.has(pathname)) {
      document.title = ROUTE_TITLES[pathname as RoutePath];
    } else {
      document.title = 'Sayfa Bulunamadı (404) — Ahmet Enes Güntekin';
    }
  }, [pathname]);

  const navigate = useCallback((to: string) => {
    const target = normalizePath(to);
    if (target === pathname) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState({}, '', target);
    setPathname(target);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  const isNotFound = !VALID_ROUTES.has(pathname);

  return { pathname, navigate, isNotFound };
}
