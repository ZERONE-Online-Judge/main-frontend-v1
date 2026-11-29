import { hydrateRoot } from 'react-dom/client';
import Home from './Home';

const home = document.getElementById('home-app');
if (home) hydrateRoot(home, <Home />);
