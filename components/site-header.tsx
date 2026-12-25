'use client';
import { useEffect, useRef, useState } from 'react';
import { Leaf, Menu, X } from 'lucide-react';

const links = [
  { href: '#services', label: 'Services' },
  { href: '#approach', label: 'Our approach' },
  { href: '#contact', label: 'Contact' },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    function handleResize() {
      if (window.innerWidth >= 768) setMenuOpen(false);
    }

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label="GreenScape home" onClick={closeMenu}>
          <span className="brand-mark"><Leaf size={22} aria-hidden="true" /></span>
          <span><span className="brand-name">GreenScape</span><span className="brand-tagline">Landscaping services</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => <a className="nav-link" href={link.href} key={link.href}>{link.label}</a>)}
          <a className="nav-cta" href="#contact">Request a quote</a>
        </nav>
        <button
          ref={menuButtonRef}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls={menuOpen ? "mobile-navigation" : undefined}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>
      {menuOpen && (
        <nav className="mobile-nav container" id="mobile-navigation" aria-label="Mobile navigation">
          {links.map((link) => <a href={link.href} key={link.href} onClick={closeMenu}>{link.label}</a>)}
          <a className="mobile-cta" href="#contact" onClick={closeMenu}>Request a quote</a>
        </nav>
      )}
    </header>
  );
}