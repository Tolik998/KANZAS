'use client';

import { useLang } from '@/lib/langContext';
import { Flame, Wind, Award, Users } from 'lucide-react';

export default function About() {
  const { t } = useLang();

  const features = [
    { key: 'feature1', icon: <Award size={20} /> },
    { key: 'feature2', icon: <Flame size={20} /> },
    { key: 'feature3', icon: <Wind size={20} /> },
    { key: 'feature4', icon: <Users size={20} /> },
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 80,
          alignItems: 'center',
        }}
          className="about-grid"
        >
          {/* Left: Images */}
          <div style={{ position: 'relative' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gridTemplateRows: 'auto auto',
              gap: 12,
            }}>
              <div
                className="img-zoom"
                style={{ gridColumn: '1 / 3', height: 320, overflow: 'hidden' }}
              >
                <img
                  src="https://images.unsplash.com/photo-1544025162-d76694265947?w=900&q=85&auto=format&fit=crop"
                  alt="Grill fire cooking"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div className="img-zoom" style={{ height: 200, overflow: 'hidden' }}>
                <img
                  src="https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=600&q=80&auto=format&fit=crop"
                  alt="Premium steak"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div className="img-zoom" style={{ height: 200, overflow: 'hidden' }}>
                <img
                  src="https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=600&q=80&auto=format&fit=crop"
                  alt="BBQ ribs"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            </div>

            {/* Floating badge */}
            <div style={{
              position: 'absolute',
              bottom: -24,
              left: -24,
              background: 'var(--accent)',
              color: '#000',
              padding: '20px 24px',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: 32, fontWeight: 700, fontFamily: 'Georgia, serif', lineHeight: 1 }}>4.5</div>
              <div style={{ fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', marginTop: 4 }}>Rating</div>
            </div>
          </div>

          {/* Right: Text */}
          <div>
            <div className="section-label" style={{ marginBottom: 20 }}>
              {t('about.label')}
            </div>

            <h2 style={{
              fontSize: 'clamp(32px, 4vw, 52px)',
              fontWeight: 700,
              fontFamily: 'Georgia, serif',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              lineHeight: 1.1,
              marginBottom: 28,
              color: '#fff',
            }}>
              {t('about.title')}
            </h2>

            <p style={{ color: 'var(--muted)', lineHeight: 1.8, marginBottom: 20, fontSize: 15 }}>
              {t('about.description1')}
            </p>
            <p style={{ color: 'var(--muted)', lineHeight: 1.8, marginBottom: 44, fontSize: 15 }}>
              {t('about.description2')}
            </p>

            {/* Features grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 20,
            }}>
              {features.map(f => (
                <div key={f.key} style={{
                  padding: '20px',
                  background: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderLeft: '2px solid var(--accent)',
                }}>
                  <div style={{ color: 'var(--accent)', marginBottom: 10 }}>{f.icon}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.05em', marginBottom: 6, textTransform: 'uppercase', color: '#fff' }}>
                    {t(`about.${f.key}_title`)}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>
                    {t(`about.${f.key}_desc`)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </section>
  );
}
