import PublicEasterEggs from '@/components/public/easterEggs/PublicEasterEggs';
import MainPage from '@/pages/main/MainPage';
import '@/shared/ui/Modal.css';
import './home-base.css';

export default function Home() {
  return (
    <PublicEasterEggs>
      <MainPage />
    </PublicEasterEggs>
  );
}
