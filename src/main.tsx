import {StrictMode} from 'react';
import {createRoot, hydrateRoot} from 'react-dom/client';
import {BrowserRouter} from 'react-router-dom';
import App from './App.tsx';
import './index.css';

// Preserve bookmarks from the former hash router.
const { location, history } = window;
if (/^#\/(?![\\/])/.test(location.hash)) {
  const destination = new URL(location.origin + location.hash.slice(1));
  destination.search = [destination.search.slice(1), location.search.slice(1)].filter(Boolean).join('&');
  history.replaceState(history.state, '', destination);
}

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App showIntro={!root.dataset.prerenderPath} />
    </BrowserRouter>
  </StrictMode>
);

if (root.dataset.prerenderPath === location.pathname) hydrateRoot(root, app);
else createRoot(root).render(app);
