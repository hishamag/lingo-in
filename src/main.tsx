import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { WhatsAppButton } from './components/WhatsAppButton';
import { WhatsAppContactUpdater } from './components/WhatsAppContactUpdater';
import './index.css';

if (typeof window !== 'undefined') {
  const isBrowserExtensionError = (source?: string, stack?: string, message?: string): boolean => {
    const haystack = `${source ?? ''}\n${stack ?? ''}\n${message ?? ''}`;
    return (
      haystack.includes('chrome-extension://') ||
      haystack.includes('moz-extension://') ||
      haystack.includes('safari-extension://') ||
      haystack.includes('Failed to connect to MetaMask')
    );
  };

  window.addEventListener(
    'error',
    (event) => {
      const err = event.error as Error | undefined;
      if (isBrowserExtensionError(event.filename, err?.stack, event.message || err?.message)) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    },
    { capture: true }
  );

  window.addEventListener(
    'unhandledrejection',
    (event) => {
      const reason = event.reason as { stack?: string; message?: string } | string | undefined;
      const stack = typeof reason === 'object' ? reason?.stack : undefined;
      const message = typeof reason === 'object' ? reason?.message : String(reason ?? '');
      if (isBrowserExtensionError(undefined, stack, message)) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    },
    { capture: true }
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <>
      <App />
      <WhatsAppButton />
      <WhatsAppContactUpdater />
    </>
  </StrictMode>
);
