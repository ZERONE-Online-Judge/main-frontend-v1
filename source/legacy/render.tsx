import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import PublicPages from './PublicPages';

export default function renderPage(location: string) {
  return renderToString(<StaticRouter location={location}><PublicPages /></StaticRouter>);
}
