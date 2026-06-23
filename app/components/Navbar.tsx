'use client';

import { useState, useEffect } from 'react';
import { useLang } from '@/lib/langContext';
import { Menu, X, ChevronDown } from 'lucide-react';

export default function Navbar() {
  const { t, lang, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { key: 'nav.menu', href: '#menu' },
    { key: 'nav.about', href: '#about' },
    { key: 'nav.gallery', href: '#gallery' },
    { key: 'nav.contact', href: '#contact' },
  ];

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: 'all 0.4s ease',
        background: scrolled
          ? 'rgba(10,10,10,0.97)'
          : 'linear-gradient(180deg, rgba(10,10,10,0.8) 0%, transparent 100%)',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
        {/* Logo */}
        <a href="#home" style={{ textDecoration: 'none' }}>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
            <span style={{
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: '0.25em',
              color: '#fff',
              fontFamily: 'Georgia, serif',
              textTransform: 'uppercase',
            }}>KANZAS</span>
            <span style={{ fontSize: 8, letterSpacing: '0.35em', color: 'var(--accent)', textTransform: 'uppercase', marginTop: 2 }}>
              STEAKHOUSE
            </span>
          </div>
        </a>

        {/* Desktop nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 40 }} className="desktop-nav">
          {navLinks.map(link => (
            <a key={link.key} href={link.href} className="nav-link">{t(link.key)}</a>
          ))}
        </div>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {/* Language switcher */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setLangOpen(!langOpen)}
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid var(--border)',
                color: 'var(--muted)',
                padding: '6px 12px',
                fontSize: 11,
                letterSpacing: '0.1em',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                textTransform: 'uppercase',
              }}
            >
              {lang === 'ru' ? 'RU' : 'KZ'}
              <ChevronDown size={12} />
            </button>
            {langOpen && (
              <div style={{
                position: 'absolute',
                top: '110%',
                right: 0,
                background: 'var(--card)',
                border: '1px solid var(--border)',
                minWidth: 100,
                zIndex: 200,
              }}>
                {(['ru', 'kz'] as const).map(l => (
                  <button
                    key={l}
                    onClick={() => { setLang(l); setLangOpen(false); }}
                    style={{
                      display: 'block',
                      width: '100%',
                      padding: '10px 14px',
                      background: 'none',
                      border: 'none',
                      color: l === lang ? 'var(--accent)' : 'var(--muted)',
                      fontSize: 12,
                      letterSpacing: '0.1em',
                      cursor: 'pointer',
                      textAlign: 'left',
                      textTransform: 'uppercase',
                    }}
                  >
                    {t(`language.${l}`)}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Book button */}
          <a href="#contact" className="btn-primary" style={{ padding: '10px 22px', fontSize: 11 }}>
            {t('nav.book')}
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', display: 'none' }}
            className="mobile-menu-btn"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{
          background: 'rgba(10,10,10,0.98)',
          borderTop: '1px solid var(--border)',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}>
          {navLinks.map(link => (
            <a
              key={link.key}
              href={link.href}
              className="nav-link"
              onClick={() => setMobileOpen(false)}
              style={{ fontSize: 13, padding: '8px 0', borderBottom: '1px solid var(--border)' }}
            >
              {t(link.key)}
            </a>
          ))}
          <div style={{ display: 'flex', gap: 12 }}>
            {(['ru', 'kz'] as const).map(l => (
              <button
                key={l}
                onClick={() => { setLang(l); setMobileOpen(false); }}
                style={{
                  padding: '8px 16px',
                  background: l === lang ? 'var(--accent)' : 'transparent',
                  border: '1px solid var(--border)',
                  color: l === lang ? '#000' : 'var(--muted)',
                  fontSize: 11,
                  letterSpacing: '0.1em',
                  cursor: 'pointer',
                  textTransform: 'uppercase',
                }}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
