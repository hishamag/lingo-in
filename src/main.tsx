import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { WhatsAppButton } from './components/WhatsAppButton';
import { WhatsAppContactUpdater } from './components/WhatsAppContactUpdater';
import './index.css';

if (typeof window !== 'undefined') {
  const isBrowserExtensionError = (source?: string, stack?: string, message?: string, raw?: unknown): boolean => {
    const rawText = raw == null ? '' : String(raw);
    const haystack = `${source ?? ''}\n${stack ?? ''}\n${message ?? ''}\n${rawText}`;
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
      const err = event.error as { stack?: string; message?: string } | null | undefined;
      if (isBrowserExtensionError(event.filename, err?.stack, event.message || err?.message, err)) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    },
    { capture: true }
  );

  window.addEventListener(
    'unhandledrejection',
    (event) => {
      const reason = event.reason as { stack?: string; message?: string } | string | null | undefined;
      const stack = reason && typeof reason === 'object' ? reason.stack : undefined;
      const message = reason && typeof reason === 'object' ? reason.message : undefined;
      if (isBrowserExtensionError(undefined, stack, message, reason)) {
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
