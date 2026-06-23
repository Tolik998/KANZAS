'use client';

import { useLang } from '@/lib/langContext';
import { Star, Clock, ChevronDown } from 'lucide-react';

export default function Hero() {
  const { t } = useLang();

  return (
    <section
      id="home"
      style={{
        position: 'relative',
        height: '100vh',
        minHeight: 700,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        overflow: 'hidden',
      }}
    >
      {/* Background image */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <img
          src="https://images.unsplash.com/photo-1558030006-450675393462?w=1920&q=85&auto=format&fit=crop"
          alt="Premium steakhouse grill"
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
        />
        <div className="hero-overlay" style={{ position: 'absolute', inset: 0 }} />
      </div>

      {/* Ember particles effect */}
      <div style={{
        position: 'absolute',
        inset: 0,
        zIndex: 1,
        background: 'radial-gradient(ellipse at 50% 80%, rgba(198,139,44,0.08) 0%, transparent 70%)',
      }} />

      {/* Content */}
      <div className="container" style={{ position: 'relative', zIndex: 2, paddingBottom: 100 }}>
        {/* Badge */}
        <div style={{ marginBottom: 24 }}>
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: 'rgba(198,139,44,0.15)',
            border: '1px solid rgba(198,139,44,0.3)',
            color: 'var(--accent)',
            fontSize: 10,
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            padding: '6px 16px',
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block' }} />
            {t('hero.badge')}
          </span>
        </div>

        {/* Title */}
        <h1 style={{
          fontSize: 'clamp(64px, 12vw, 140px)',
          fontWeight: 700,
          letterSpacing: '0.15em',
          lineHeight: 0.9,
          fontFamily: 'Georgia, serif',
          textTransform: 'uppercase',
          color: '#fff',
          marginBottom: 24,
        }}>
          {t('hero.title')}
        </h1>

        {/* Subtitle */}
        <p style={{
          fontSize: 'clamp(14px, 2vw, 18px)',
          color: 'rgba(255,255,255,0.7)',
          maxWidth: 560,
          lineHeight: 1.7,
          marginBottom: 40,
          fontFamily: 'Georgia, serif',
        }}>
          {t('hero.subtitle')}
        </p>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 56 }}>
          <a href="#menu" className="btn-primary">
            {t('hero.cta_menu')}
          </a>
          <a href="#contact" className="btn-outline">
            {t('hero.cta_book')}
          </a>
        </div>

        {/* Stats bar */}
        <div style={{
          display: 'flex',
          gap: 40,
          flexWrap: 'wrap',
          alignItems: 'center',
        }}>
          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ display: 'flex', gap: 2 }}>
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  fill={i < 4 ? 'var(--accent)' : 'none'}
                  color={i < 5 ? 'var(--accent)' : 'var(--muted)'}
                />
              ))}
            </div>
            <span style={{ fontSize: 20, fontWeight: 700, color: '#fff' }}>4.5</span>
            <span style={{ fontSize: 12, color: 'var(--muted)', letterSpacing: '0.05em' }}>
              {t('hero.rating')}
            </span>
          </div>

          <div style={{ width: 1, height: 30, background: 'rgba(255,255,255,0.15)' }} />

          {/* Reviews */}
          <div>
            <span style={{ fontSize: 20, fontWeight: 700, color: '#fff' }}>269</span>
            <span style={{ fontSize: 12, color: 'var(--muted)', marginLeft: 8, letterSpacing: '0.05em' }}>
              {t('hero.reviews')}
            </span>
          </div>

          <div style={{ width: 1, height: 30, background: 'rgba(255,255,255,0.15)' }} />

          {/* Hours */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Clock size={14} color="var(--accent)" />
            <span style={{ fontSize: 12, color: 'var(--muted)', letterSpacing: '0.05em' }}>
              {t('hero.hours')}
            </span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute',
        bottom: 32,
        right: 40,
        zIndex: 2,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        opacity: 0.5,
      }}>
        <div style={{
          width: 1,
          height: 40,
          background: 'linear-gradient(180deg, transparent, var(--accent))',
        }} />
        <ChevronDown size={16} color="var(--accent)" />
      </div>
    </section>
  );
}
