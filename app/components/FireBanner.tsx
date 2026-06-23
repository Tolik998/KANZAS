'use client';

import { useLang } from '@/lib/langContext';

export default function FireBanner() {
  const { t } = useLang();

  const stats = [
    { value: '10+', label_ru: 'лет опыта', label_kz: 'жыл тәжірибе' },
    { value: '50+', label_ru: 'блюд в меню', label_kz: 'мәзір тағамдары' },
    { value: '269', label_ru: 'отзывов', label_kz: 'пікір' },
    { value: '4.5★', label_ru: 'рейтинг', label_kz: 'рейтинг' },
  ];

  return (
    <div style={{ position: 'relative', overflow: 'hidden', height: 320 }}>
      {/* Background fire image */}
      <img
        src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1600&q=80&auto=format&fit=crop"
        alt="Steakhouse atmosphere"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center 40%',
        }}
      />
      {/* Dark overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(0,0,0,0.78)',
      }} />
      {/* Amber glow */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse at 50% 100%, rgba(198,139,44,0.18) 0%, transparent 60%)',
      }} />

      {/* Stats */}
      <div className="container" style={{
        position: 'relative',
        zIndex: 2,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 32,
        textAlign: 'center',
      }}>
        <div style={{
          fontSize: 11,
          letterSpacing: '0.35em',
          textTransform: 'uppercase',
          color: 'var(--accent)',
        }}>
          KANZAS STEAKHOUSE · KOKSHETAU
        </div>

        <div style={{
          display: 'flex',
          gap: 0,
          justifyContent: 'center',
          flexWrap: 'wrap',
        }}>
          {stats.map((stat, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{
                padding: '20px 48px',
                textAlign: 'center',
                borderRight: i < stats.length - 1 ? '1px solid rgba(255,255,255,0.1)' : 'none',
              }}>
                <div style={{
                  fontSize: 'clamp(28px, 4vw, 44px)',
                  fontWeight: 700,
                  fontFamily: 'Georgia, serif',
                  color: 'var(--accent)',
                  lineHeight: 1,
                  marginBottom: 8,
                }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)' }}>
                  {stat.label_ru}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
