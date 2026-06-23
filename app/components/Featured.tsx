'use client';

import { useLang } from '@/lib/langContext';

const featuredDishes = [
  {
    id: 'steak-kanzas',
    name_ru: 'Стейк KANZAS',
    name_kz: 'KANZAS стейкі',
    desc_ru: 'Фирменный стейк из KazBeef с соусом из красного вина',
    desc_kz: 'Қызыл шарап соусымен KazBeef фирмалық стейкі',
    price: 8500,
    badge: 'Хит',
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=800&q=85&auto=format&fit=crop',
  },
  {
    id: 'hanger',
    name_ru: 'Хангер Стейк',
    name_kz: 'Хангер Стейк',
    desc_ru: 'Мраморная говядина с соусом Чимичурри',
    desc_kz: 'Чимичурри соусымен мәрмәр сиыр еті',
    price: 7200,
    image: 'https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=800&q=85&auto=format&fit=crop',
  },
  {
    id: 'striploin',
    name_ru: 'Стриплойн Choice',
    name_kz: 'Стриплойн Чойс',
    desc_ru: 'Нежная вырезка с перечным соусом',
    desc_kz: 'Бұрыш соусымен нәзік вырезка',
    price: 9800,
    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&q=85&auto=format&fit=crop',
  },
  {
    id: 'ribeye',
    name_ru: 'Рибай на кости',
    name_kz: 'Сүйекте рибай',
    desc_ru: 'Рибай на кости с чесночным маслом',
    desc_kz: 'Сарымсақ майымен сүйекте рибай',
    price: 12500,
    badge: 'Premium',
    image: 'https://images.unsplash.com/photo-1607116667981-ff2c478d5ebb?w=800&q=85&auto=format&fit=crop',
  },
  {
    id: 'flambe',
    name_ru: 'Говядина Фламбе',
    name_kz: 'Сиыр Фламбе',
    desc_ru: 'Говядина в коньячном фламбе',
    desc_kz: 'Коньяк фламбесіндегі сиыр еті',
    price: 11000,
    image: 'https://images.unsplash.com/photo-1574615093297-c7b3c0fc06e7?w=800&q=85&auto=format&fit=crop',
  },
  {
    id: 'burger',
    name_ru: 'Бургер KANZAS',
    name_kz: 'KANZAS бургері',
    desc_ru: '200г говяжья котлета, чеддер, BBQ соус',
    desc_kz: '200г сиыр котлеті, чеддер, BBQ соус',
    price: 3600,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=85&auto=format&fit=crop',
  },
  {
    id: 'seafood',
    name_ru: 'Морской сет',
    name_kz: 'Теңіз сеті',
    desc_ru: 'Лосось, дорадо, тигровые креветки',
    desc_kz: 'Лосось, дорадо, жолбарыс асшаяны',
    price: 9800,
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=85&auto=format&fit=crop',
  },
  {
    id: 'meatset',
    name_ru: 'Мясной сет',
    name_kz: 'Ет сеті',
    desc_ru: 'Платтер для компании: стейки + BBQ',
    desc_kz: 'Компания үшін: стейктер + BBQ',
    price: 22000,
    badge: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=85&auto=format&fit=crop',
  },
];

export default function Featured() {
  const { t, lang } = useLang();

  return (
    <section style={{ padding: '100px 0', background: 'linear-gradient(180deg, var(--bg) 0%, #0a0a0a 100%)' }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="section-label" style={{ justifyContent: 'center', marginBottom: 16 }}>
            {t('featured.label')}
          </div>
          <h2 style={{
            fontSize: 'clamp(28px, 4vw, 48px)',
            fontWeight: 700,
            fontFamily: 'Georgia, serif',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: 16,
            color: '#fff',
          }}>
            {t('featured.title')}
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: 15 }}>{t('featured.subtitle')}</p>
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 24,
        }}>
          {featuredDishes.map((dish) => (
            <div key={dish.id} className="card" style={{ overflow: 'hidden', cursor: 'pointer' }}>
              {/* Image */}
              <div className="img-zoom" style={{ height: 220, position: 'relative' }}>
                <img
                  src={dish.image}
                  alt={lang === 'ru' ? dish.name_ru : dish.name_kz}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                {/* Gradient overlay */}
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '50%',
                  background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                }} />
                {dish.badge && (
                  <div className="badge" style={{ position: 'absolute', top: 12, right: 12 }}>
                    {dish.badge}
                  </div>
                )}
              </div>

              {/* Info */}
              <div style={{ padding: '20px 20px 24px' }}>
                <h3 style={{
                  fontSize: 16,
                  fontWeight: 700,
                  fontFamily: 'Georgia, serif',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  marginBottom: 8,
                  color: '#fff',
                }}>
                  {lang === 'ru' ? dish.name_ru : dish.name_kz}
                </h3>
                <p style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6, marginBottom: 16 }}>
                  {lang === 'ru' ? dish.desc_ru : dish.desc_kz}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span className="price-tag">
                    {dish.price.toLocaleString()} ₸
                  </span>
                  <a
                    href={`https://wa.me/77084445212?text=${encodeURIComponent(`Хочу заказать: ${dish.name_ru}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontSize: 10,
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      color: 'var(--accent)',
                      textDecoration: 'none',
                      borderBottom: '1px solid rgba(198,139,44,0.3)',
                      paddingBottom: 2,
                    }}
                  >
                    {t('featured.order')} →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
