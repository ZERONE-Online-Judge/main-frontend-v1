import { useEffect } from 'react';
import PublicEasterEggs from '@/components/public/easterEggs/PublicEasterEggs';
import MainPage from '@/pages/main/MainPage';
import '@/shared/ui/Modal.css';
import './home-base.css';

export default function Home() {
  // Keep the server markup intact until React owns the text nodes.
  useEffect(() => {
    document.getElementById('home-app')?.removeAttribute('data-no-i18n');
  }, []);

  return (
    <PublicEasterEggs>
      <MainPage />
    </PublicEasterEggs>
  );
}
