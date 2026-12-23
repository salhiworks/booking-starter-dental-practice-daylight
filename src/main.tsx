import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Self-hosted type (ASSETS.md): the browser downloads only the faces and subsets in use.
import '@fontsource-variable/wix-madefor-display/wght.css';
import '@fontsource-variable/wix-madefor-text/wght.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/site.css';
import './styles/booking.css';
import { App } from './App';
import { engine } from './lib/engine';
import type { DemoEngine } from './demo/engine';

if (__BOOKING_DEMO__) void import('./demo/engine/DemoBar').then((m) => m.mountDemoBar(engine as DemoEngine, 'site'));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
