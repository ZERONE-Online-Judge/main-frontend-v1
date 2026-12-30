import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import NoticesPage from '@/pages/public/NoticesPage';
import SupportGuidePage from '@/pages/public/SupportGuidePage';
import './styles/ProductExperience.css';
import './base.css';

function SupportPageTitle() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    const requested = path.split('/')[2] || new URLSearchParams(search).get('tab');
    const supportPage = path.startsWith('/support')
      ? (['help', 'contact', 'privacy'].includes(requested ?? '') ? requested : 'help')
      : null;
    if (supportPage) {
      const title = supportPage === 'contact' ? '서비스 문의'
        : supportPage === 'privacy' ? '개인정보처리방침'
          : path === '/support/help' ? '자주 묻는 질문' : '도움말';
      document.title = `ZOJ Home | ${title}`;
    }
  }, [pathname, search]);
  return null;
}

export default function PublicPages() {
  const [client] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={client}>
      <SupportPageTitle />
      <Routes>
        <Route path="/notices/:noticeId?" element={<NoticesPage />} />
        <Route path="/support/*" element={<SupportGuidePage />} />
      </Routes>
    </QueryClientProvider>
  );
}
