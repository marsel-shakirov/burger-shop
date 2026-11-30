import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

import { i18nReady } from '../i18n';
import { installDomPolyfills } from './dom-polyfills';

await i18nReady;
installDomPolyfills();

afterEach(() => {
  cleanup();
  localStorage.clear();
});
