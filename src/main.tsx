import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/oswald/latin-400.css';
import '@fontsource/oswald/latin-500.css';
import '@fontsource/oswald/latin-600.css';
import '@fontsource/oswald/latin-700.css';
import '@fontsource/oswald/latin-ext-700.css';
import '@fontsource/space-mono/latin-400.css';
import '@fontsource/space-mono/latin-700.css';
import '@fontsource/space-mono/latin-ext-400.css';
import '@fontsource/space-mono/latin-ext-700.css';
import './styles/tokens.css';
import './styles/global.css';
import './styles/motion.css';
import App from './App';
import { prefersReducedMotion } from './lib/viewport';

if (!prefersReducedMotion()) document.documentElement.classList.add('motion');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
