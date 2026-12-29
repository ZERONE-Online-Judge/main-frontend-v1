import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import PublicPages from './PublicPages';

const root = document.getElementById('legacy-public');
if (root) {
  // Notice search is controlled by the URL. Keep each keystroke and filter change synchronous.
  const isNotices = /^\/notices(?:\/|$)/.test(window.location.pathname);
  createRoot(root).render(
    <BrowserRouter useTransitions={isNotices ? false : undefined}>
      <PublicPages />
    </BrowserRouter>,
  );
}
