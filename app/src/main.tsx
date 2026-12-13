import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

// Old links to the project archive (#modern, #first, #other) now live on the
// older projects page.
const oldHash = window.location.hash.slice(1);
if (['modern', 'first', 'other', 'archive'].includes(oldHash)) {
  window.location.replace(`projects.html#${oldHash}`);
}

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);
