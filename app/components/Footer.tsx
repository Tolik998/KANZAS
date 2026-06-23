'use client';

import { useLang } from '@/lib/langContext';
import { Link2, MessageCircle, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer style={{
      background: '#080808',
      borderTop: '1px solid var(--border)',
    }}>
      {/* Top section */}
      <div className="container" style={{ padding: '64px 24px 48px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr',
          gap: 60,
        }} className="footer-grid">
          {/* Brand */}
          <div>
            <div style={{ marginBottom: 20 }}>
              <div style={{
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: '0.25em',
                fontFamily: 'Georgia, serif',
                textTransform: 'uppercase',
                color: '#fff',
                lineHeight: 1,
              }}>KANZAS</div>
              <div style={{ fontSize: 9, letterSpacing: '0.4em', color: 'var(--accent)', textTransform: 'uppercase', marginTop: 4 }}>
                STEAKHOUSE
              </div>
            </div>
            <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, maxWidth: 280, marginBottom: 28 }}>
              {t('footer.tagline')}
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              <a
                href="https://www.instagram.com/kanzas.kokshetau"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: 38,
                  height: 38,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid var(--border)',
                  color: 'var(--muted)',
                  transition: 'all 0.2s',
                  textDecoration: 'none',
                }}
                onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.borderColor = 'var(--border-accent)'; }}
                onMouseLeave={e => { e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
              >
                <Link2 size={16} />
              </a>
              <a
                href="https://wa.me/77084445212"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: 38,
                  height: 38,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid var(--border)',
                  color: 'var(--muted)',
                  transition: 'all 0.2s',
                  textDecoration: 'none',
                }}
                onMouseEnter={e => { e.currentTarget.style.color = '#25D366'; e.currentTarget.style.borderColor = 'rgba(37,211,102,0.3)'; }}
                onMouseLeave={e => { e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
              >
                <MessageCircle size={16} />
              </a>
              <a
                href="tel:+77084445212"
                style={{
                  width: 38,
                  height: 38,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid var(--border)',
                  color: 'var(--muted)',
                  transition: 'all 0.2s',
                  textDecoration: 'none',
                }}
                onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.borderColor = 'var(--border-accent)'; }}
                onMouseLeave={e => { e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
              >
                <Phone size={16} />
              </a>
            </div>
          </div>

          {/* Nav */}
          <div>
            <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 24 }}>
              {t('footer.nav_title')}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                { label: t('nav.menu'), href: '#menu' },
                { label: t('nav.about'), href: '#about' },
                { label: t('nav.gallery'), href: '#gallery' },
                { label: t('nav.contact'), href: '#contact' },
              ].map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  style={{
                    fontSize: 13,
                    color: 'var(--muted)',
                    textDecoration: 'none',
                    letterSpacing: '0.05em',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 24 }}>
              {t('footer.contact_title')}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <MapPin size={14} color="var(--accent)" style={{ flexShrink: 0, marginTop: 2 }} />
                <span style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.5 }}>
                  ул. Абая 89,<br />Кокшетау, Казахстан
                </span>
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <Phone size={14} color="var(--accent)" style={{ flexShrink: 0 }} />
                <a href="tel:+77084445212" style={{ fontSize: 13, color: 'var(--muted)', textDecoration: 'none' }}>
                  +7 708 444 52 12
                </a>
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <span style={{ fontSize: 13, color: 'var(--accent)', flexShrink: 0 }}>⏰</span>
                <span style={{ fontSize: 13, color: 'var(--muted)' }}>12:00 – 01:00</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid var(--border)' }}>
        <div className="container" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px 24px',
          flexWrap: 'wrap',
          gap: 12,
        }}>
          <span style={{ fontSize: 12, color: '#444', letterSpacing: '0.05em' }}>
            © {year} KANZAS Steakhouse. {t('footer.rights')}.
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: '#22c55e',
              boxShadow: '0 0 6px #22c55e',
            }} />
            <span style={{ fontSize: 11, color: '#444', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Open · 12:00 – 01:00
            </span>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 40px !important; }
        }
        @media (max-width: 560px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
