import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import PublicPages from './PublicPages';

const root = document.getElementById('legacy-public');
if (root) {
  createRoot(root).render(<BrowserRouter><PublicPages /></BrowserRouter>);
}
