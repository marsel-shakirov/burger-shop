import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { i18nReady } from '@/shared/i18n';

import { App } from '../app';

await i18nReady;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
