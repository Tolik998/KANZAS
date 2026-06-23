'use client';

import { useLang } from '@/lib/langContext';
import { MapPin, Phone, Clock, Link2, MessageCircle } from "lucide-react";

export default function Contact() {
  const { t } = useLang();

  return (
    <section id="contact" className="section" style={{ background: '#0a0a0a' }}>
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: 60 }}>
          <div className="section-label" style={{ marginBottom: 16 }}>
            {t('contact.label')}
          </div>
          <h2 style={{
            fontSize: 'clamp(28px, 4vw, 48px)',
            fontWeight: 700,
            fontFamily: 'Georgia, serif',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}>
            {t('contact.title')}
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 60,
          alignItems: 'start',
        }} className="contact-grid">
          {/* Left: Info */}
          <div>
            {/* Info cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2, marginBottom: 40 }}>
              <div style={{
                display: 'flex',
                gap: 20,
                padding: '24px',
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderLeft: '2px solid var(--accent)',
              }}>
                <div style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }}>
                  <MapPin size={20} />
                </div>
                <div>
                  <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 8 }}>
                    {t('contact.address_label')}
                  </div>
                  <div style={{ color: '#fff', fontSize: 15, lineHeight: 1.5 }}>{t('contact.address')}</div>
                </div>
              </div>

              <div style={{
                display: 'flex',
                gap: 20,
                padding: '24px',
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderLeft: '2px solid var(--accent)',
              }}>
                <div style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }}>
                  <Phone size={20} />
                </div>
                <div>
                  <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 8 }}>
                    {t('contact.phone_label')}
                  </div>
                  <a
                    href="tel:+77084445212"
                    style={{ color: '#fff', fontSize: 18, fontWeight: 700, textDecoration: 'none', letterSpacing: '0.05em' }}
                  >
                    +7 708 444 52 12
                  </a>
                </div>
              </div>

              <div style={{
                display: 'flex',
                gap: 20,
                padding: '24px',
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderLeft: '2px solid var(--accent)',
              }}>
                <div style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }}>
                  <Clock size={20} />
                </div>
                <div>
                  <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 8 }}>
                    {t('contact.hours_label')}
                  </div>
                  <div style={{ color: '#fff', fontSize: 15 }}>{t('contact.hours')}</div>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div style={{ marginBottom: 40 }}>
              <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 16 }}>
                {t('contact.social_label')}
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <a
                  href="https://www.instagram.com/kanzas.kokshetau"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '12px 20px',
                    background: 'linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)',
                    color: '#fff',
                    textDecoration: 'none',
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                  }}
                >
                  <Link2 size={16} />
                  @kanzas.kokshetau
                </a>
                <a
                  href="https://wa.me/77084445212"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '12px 20px',
                    background: '#25D366',
                    color: '#000',
                    textDecoration: 'none',
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                  }}
                >
                  <MessageCircle size={16} />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Book table CTA */}
            <div style={{
              padding: '32px',
              background: 'linear-gradient(135deg, rgba(198,139,44,0.15) 0%, rgba(138,90,31,0.08) 100%)',
              border: '1px solid var(--border-accent)',
            }}>
              <h3 style={{
                fontSize: 20,
                fontWeight: 700,
                fontFamily: 'Georgia, serif',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: 12,
              }}>
                {t('contact.book_title')}
              </h3>
              <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 24, lineHeight: 1.6 }}>
                {t('contact.book_desc')}
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a
                  href="https://wa.me/77084445212?text=Хочу забронировать столик"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <MessageCircle size={14} />
                  {t('contact.whatsapp')}
                </a>
                <a href="tel:+77084445212" className="btn-outline">
                  <Phone size={14} />
                  {t('contact.call')}
                </a>
              </div>
            </div>
          </div>

          {/* Right: Map */}
          <div>
            <div style={{
              width: '100%',
              height: 460,
              border: '1px solid var(--border)',
              overflow: 'hidden',
              position: 'relative',
            }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2543.7658!2d69.39459!3d53.27694!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTPCsDE2JzM3LjAiTiA2OcKwMjMnNDAuNiJF!5e0!3m2!1sru!2skz!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(100%) invert(90%) contrast(85%)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="KANZAS на карте"
              />
            </div>
            {/* Map label */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '16px 20px',
              background: 'var(--card)',
              border: '1px solid var(--border)',
              borderTop: '2px solid var(--accent)',
            }}>
              <MapPin size={16} color="var(--accent)" />
              <span style={{ fontSize: 13, color: 'var(--muted)' }}>
                KANZAS Steakhouse — ул. Абая 89, Кокшетау
              </span>
              <a
                href="https://maps.google.com/?q=ул.+Абая+89,+Кокшетау,+Казахстан"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  marginLeft: 'auto',
                  fontSize: 11,
                  color: 'var(--accent)',
                  textDecoration: 'none',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                }}
              >
                Google Maps →
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
