'use client';

import { useState } from 'react';
import { useLang } from '@/lib/langContext';
import { menuData } from '@/lib/menuData';

export default function Menu() {
  const { t, lang } = useLang();
  const [activeTab, setActiveTab] = useState('steaks');

  const categories = [
    { id: 'breakfasts', emoji: '🍳' },
    { id: 'cold_appetizers', emoji: '🥗' },
    { id: 'hot_appetizers', emoji: '🔥' },
    { id: 'beer_snacks', emoji: '🍺' },
    { id: 'salads', emoji: '🥙' },
    { id: 'soups', emoji: '🍲' },
    { id: 'steaks', emoji: '🥩' },
    { id: 'bbq', emoji: '🍖' },
    { id: 'wok', emoji: '🫕' },
    { id: 'pasta', emoji: '🍝' },
    { id: 'chicken', emoji: '🍗' },
    { id: 'fish', emoji: '🐟' },
    { id: 'fast_food', emoji: '🍔' },
    { id: 'pizza', emoji: '🍕' },
    { id: 'sets', emoji: '🍽️' },
    { id: 'desserts', emoji: '🍰' },
    { id: 'drinks', emoji: '🥤' },
  ];

  const activeCategory = menuData.find(c => c.id === activeTab);

  return (
    <section id="menu" className="section" style={{ background: '#0a0a0a' }}>
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: 52 }}>
          <div className="section-label" style={{ marginBottom: 16 }}>
            {t('menu.label')}
          </div>
          <h2 style={{
            fontSize: 'clamp(28px, 4vw, 48px)',
            fontWeight: 700,
            fontFamily: 'Georgia, serif',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: 12,
          }}>
            {t('menu.title')}
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: 15 }}>{t('menu.subtitle')}</p>
        </div>

        {/* Category tabs — horizontal scroll */}
        <div style={{
          display: 'flex',
          gap: 4,
          overflowX: 'auto',
          paddingBottom: 2,
          marginBottom: 48,
          borderBottom: '1px solid var(--border)',
          scrollbarWidth: 'none',
        }}>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              style={{
                background: 'none',
                border: 'none',
                padding: '12px 16px',
                fontSize: 11,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: activeTab === cat.id ? 'var(--accent)' : 'var(--muted)',
                borderBottom: activeTab === cat.id ? '2px solid var(--accent)' : '2px solid transparent',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s',
                marginBottom: -1,
              }}
            >
              <span style={{ marginRight: 6 }}>{cat.emoji}</span>
              {t(`menu.categories.${cat.id}`)}
            </button>
          ))}
        </div>

        {/* Menu items */}
        {activeCategory && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: 16,
          }}>
            {activeCategory.items.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: 16,
                  padding: '20px 24px',
                  background: 'var(--card)',
                  border: '1px solid var(--border)',
                  transition: 'border-color 0.2s',
                  position: 'relative',
                }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--border-accent)')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
              >
                {item.badge && (
                  <div className="badge" style={{ position: 'absolute', top: 12, right: 12 }}>
                    {item.badge}
                  </div>
                )}
                <div style={{ flex: 1 }}>
                  <div style={{
                    fontSize: 14,
                    fontWeight: 700,
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    marginBottom: 6,
                    color: '#fff',
                    paddingRight: item.badge ? 64 : 0,
                  }}>
                    {lang === 'ru' ? item.name_ru : item.name_kz}
                  </div>
                  {(item.description_ru || item.description_kz) && (
                    <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.5 }}>
                      {lang === 'ru' ? item.description_ru : item.description_kz}
                    </div>
                  )}
                  {item.weight && (
                    <div style={{ fontSize: 11, color: '#555', marginTop: 6, letterSpacing: '0.05em' }}>
                      {item.weight}
                    </div>
                  )}
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div className="price-tag" style={{ fontSize: 16 }}>
                    {item.price.toLocaleString()} ₸
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CTA */}
        <div style={{ textAlign: 'center', marginTop: 60 }}>
          <a
            href="https://wa.me/77084445212"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            {t('contact.whatsapp')}
          </a>
        </div>
      </div>
    </section>
  );
}
