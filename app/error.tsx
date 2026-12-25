'use client';

import { useEffect } from 'react';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('GreenScape page error:', error);
  }, [error]);

  return (
    <main className="container" style={{ minHeight: '70vh', display: 'grid', alignContent: 'center', maxWidth: 720 }}>
      <span className="eyebrow">Something went wrong</span>
      <h1 style={{ color: 'var(--yew)', fontSize: 'clamp(2.5rem, 7vw, 4rem)', lineHeight: 1.05, margin: '1rem 0' }}>
        Let’s try that again.
      </h1>
      <p style={{ color: 'var(--ink-muted)', fontSize: '1.1rem' }}>
        This page could not be loaded just now. Please try again.
      </p>
      <button className="button-primary" type="button" onClick={reset} style={{ justifySelf: 'start', marginTop: '1.5rem' }}>
        Try again
      </button>
    </main>
  );
}