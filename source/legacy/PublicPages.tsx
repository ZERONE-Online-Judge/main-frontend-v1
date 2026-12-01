import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import AboutPage from '@/pages/public/AboutPage';
import ContestAboutPage from '@/pages/public/ContestAboutPage';
import EditorAboutPage from '@/pages/public/EditorAboutPage';
import NoticesPage from '@/pages/public/NoticesPage';
import SupportGuidePage from '@/pages/public/SupportGuidePage';
import { PublicEggContext } from '@/components/public/easterEggs/context';
import Confetti from '@/components/public/easterEggs/Confetti';
import './styles/ProductExperience.css';
import './base.css';

function HeaderCurrentPage() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    const requested = path.split('/')[2] || new URLSearchParams(search).get('tab');
    const supportPage = path.startsWith('/support')
      ? (['help', 'contact', 'privacy'].includes(requested ?? '') ? requested : 'help')
      : null;
    const current = supportPage
      ? `/support/${supportPage}`
      : path === '/editor' ? '/services/editor'
        : path.startsWith('/notices/') ? '/notices' : path;
    for (const link of document.querySelectorAll<HTMLAnchorElement>('.zoj-header .zoj-header__item')) {
      const target = new URL(link.href).pathname.replace(/\/+$/, '') || '/';
      if (target === current) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    if (supportPage) {
      const title = supportPage === 'contact' ? '서비스 문의'
        : supportPage === 'privacy' ? '개인정보처리방침'
          : path === '/support/help' ? '자주 묻는 질문' : '도움말';
      document.title = `ZOJ Home | ${title}`;
    }
    document.querySelector<HTMLDetailsElement>('.zoj-header__mobile-menu')?.removeAttribute('open');
  }, [pathname, search]);
  return null;
}

function AboutExperience({ children }: { children: ReactNode }) {
  const [celebration, setCelebration] = useState(0);
  const [visible, setVisible] = useState(false);
  const finish = useCallback(() => setVisible(false), []);
  return (
    <PublicEggContext.Provider value={{
      snakeActive: false,
      openSnake: () => {},
      openTyping: () => {},
      tapSpotlight: () => {},
      celebrate: () => {
        setCelebration((current) => current + 1);
        setVisible(true);
      },
    }}>
      {children}
      {visible && <Confetti key={celebration} onFinish={finish} />}
    </PublicEggContext.Provider>
  );
}

export default function PublicPages() {
  const [client] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={client}>
      <HeaderCurrentPage />
      <Routes>
        <Route path="/about" element={<AboutExperience><AboutPage /></AboutExperience>} />
        <Route path="/services/contest" element={<ContestAboutPage />} />
        <Route path="/editor" element={<EditorAboutPage />} />
        <Route path="/services/editor" element={<EditorAboutPage />} />
        <Route path="/notices/:noticeId?" element={<NoticesPage />} />
        <Route path="/support/*" element={<SupportGuidePage />} />
      </Routes>
    </QueryClientProvider>
  );
}
