import React from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';

export async function renderPage(Page, behaviors) {
  const root = createRoot(document.getElementById('root'));
  flushSync(() => root.render(<Page />));
  for (const start of behaviors) await start();

  if (location.hash) {
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }
}
