import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="container" style={{ minHeight: '70vh', display: 'grid', alignContent: 'center', maxWidth: 720 }}>
      <span className="eyebrow">404 · Page not found</span>
      <h1 style={{ color: 'var(--yew)', fontSize: 'clamp(2.5rem, 7vw, 4rem)', lineHeight: 1.05, margin: '1rem 0' }}>
        Looks like this path has grown over.
      </h1>
      <p style={{ color: 'var(--ink-muted)', fontSize: '1.1rem' }}>
        The page you’re looking for isn’t here. Head back to GreenScape and explore the services.
      </p>
      <Link className="button-primary" href="/" style={{ justifySelf: 'start', marginTop: '1.5rem' }}>Back to home</Link>
    </main>
  );
}