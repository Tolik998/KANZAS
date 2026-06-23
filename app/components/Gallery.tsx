'use client';

import { useState } from 'react';
import { useLang } from '@/lib/langContext';
import { X } from 'lucide-react';

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1558030006-450675393462?w=900&q=85&auto=format&fit=crop',
    alt: 'Ribeye steak on grill',
    span: 2,
  },
  {
    src: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=85&auto=format&fit=crop',
    alt: 'Grill fire',
    span: 1,
  },
  {
    src: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=800&q=85&auto=format&fit=crop',
    alt: 'Steak close up',
    span: 1,
  },
  {
    src: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=800&q=85&auto=format&fit=crop',
    alt: 'BBQ ribs',
    span: 1,
  },
  {
    src: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=85&auto=format&fit=crop',
    alt: 'Premium burger',
    span: 1,
  },
  {
    src: 'https://images.unsplash.com/photo-1607116667981-ff2c478d5ebb?w=800&q=85&auto=format&fit=crop',
    alt: 'Tomahawk steak',
    span: 1,
  },
  {
    src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=900&q=85&auto=format&fit=crop',
    alt: 'Meat platter',
    span: 2,
  },
  {
    src: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&q=85&auto=format&fit=crop',
    alt: 'Grilled meat',
    span: 1,
  },
  {
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=85&auto=format&fit=crop',
    alt: 'Seafood platter',
    span: 1,
  },
  {
    src: 'https://images.unsplash.com/photo-1574615093297-c7b3c0fc06e7?w=800&q=85&auto=format&fit=crop',
    alt: 'Smoked meat',
    span: 1,
  },
  {
    src: 'https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=800&q=85&auto=format&fit=crop',
    alt: 'Steak with sauce',
    span: 1,
  },
  {
    src: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&q=85&auto=format&fit=crop',
    alt: 'Restaurant interior',
    span: 1,
  },
];

export default function Gallery() {
  const { t } = useLang();
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <section id="gallery" className="section">
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <div className="section-label" style={{ justifyContent: 'center', marginBottom: 16 }}>
            {t('gallery.label')}
          </div>
          <h2 style={{
            fontSize: 'clamp(28px, 4vw, 48px)',
            fontWeight: 700,
            fontFamily: 'Georgia, serif',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: 12,
          }}>
            {t('gallery.title')}
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: 15 }}>{t('gallery.subtitle')}</p>
        </div>

        {/* Masonry grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridAutoRows: '220px',
          gap: 12,
        }} className="gallery-grid">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className="img-zoom"
              onClick={() => setLightbox(img.src)}
              style={{
                gridColumn: img.span === 2 ? 'span 2' : 'span 1',
                overflow: 'hidden',
                cursor: 'pointer',
                position: 'relative',
              }}
            >
              <img
                src={img.src}
                alt={img.alt}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                loading="lazy"
              />
              {/* Hover overlay */}
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(198,139,44,0.0)',
                transition: 'background 0.3s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(198,139,44,0.12)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'rgba(198,139,44,0.0)')}
              >
                <span style={{
                  fontSize: 11,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: '#fff',
                  opacity: 0,
                  transition: 'opacity 0.3s',
                  background: 'rgba(0,0,0,0.6)',
                  padding: '8px 16px',
                }}
                  className="gallery-hover-text"
                >
                  View
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.95)',
            zIndex: 999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
          }}
        >
          <button
            onClick={() => setLightbox(null)}
            style={{
              position: 'absolute',
              top: 24,
              right: 24,
              background: 'rgba(255,255,255,0.1)',
              border: 'none',
              color: '#fff',
              cursor: 'pointer',
              width: 44,
              height: 44,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={20} />
          </button>
          <img
            src={lightbox}
            alt="Gallery"
            style={{
              maxWidth: '90vw',
              maxHeight: '85vh',
              objectFit: 'contain',
            }}
            onClick={e => e.stopPropagation()}
          />
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            grid-auto-rows: 160px !important;
          }
        }
        @media (max-width: 480px) {
          .gallery-grid {
            grid-template-columns: 1fr !important;
            grid-auto-rows: 200px !important;
          }
          .gallery-grid > div { grid-column: span 1 !important; }
        }
      `}</style>
    </section>
  );
}
