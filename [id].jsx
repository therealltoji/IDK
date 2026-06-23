// pages/watch/[id].jsx
// صفحة مشاهدة الحلقة — تُفتح عبر: /watch/1 أو /watch/2 ...

import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import Navbar from '../../components/Navbar';

// ✅ نستورد VideoPlayer بشكل ديناميكي (بدون SSR) لأنه يعتمد على APIs المتصفح
const VideoPlayer = dynamic(() => import('../../components/VideoPlayer'), {
  ssr: false,
  loading: () => (
    <div style={{
      width: '100%',
      paddingTop: '56.25%', // نسبة 16:9
      background: '#0a0a12',
      borderRadius: '12px',
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <p style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        color: '#9999BB',
      }}>⏳ جاري تحميل المشغل...</p>
    </div>
  ),
});

// ── بيانات تجريبية للأنمي والحلقات ─────────────────────────────
const ANIME_DATA = {
  title: 'سيف الفجر',
  titleEn: 'Sword of Dawn',
  description: 'في عالم تحكمه الجمعيات السرية، يكتشف بطلنا قوة خفية تسكن روحه وتُغير مصير المملكة إلى الأبد.',
  genre: ['حركة', 'مغامرة', 'خيال'],
  year: 2024,
  episodes: [
    {
      id: 1,
      title: 'البداية',
      description: 'يستيقظ بطلنا في عالم لا يعرفه، ويكتشف قدرة جديدة.',
      // ✅ رابط .m3u8 تجريبي مجاني (Apple Streaming Test)
      videoUrl: 'https://devstreaming-cdn.apple.com/videos/streaming/examples/img_bipbop_adv_example_fmp4/master.m3u8',
      duration: '24 د',
      thumbnail: 'https://picsum.photos/seed/ep1/320/180',
    },
    {
      id: 2,
      title: 'الكشف',
      description: 'تتضح ملامح العدو ويتحالف بطلنا مع رفاق جدد.',
      videoUrl: 'https://devstreaming-cdn.apple.com/videos/streaming/examples/img_bipbop_adv_example_fmp4/master.m3u8',
      duration: '23 د',
      thumbnail: 'https://picsum.photos/seed/ep2/320/180',
    },
    {
      id: 3,
      title: 'المعركة الأولى',
      description: 'أولى المعارك الحقيقية تكشف عن قوى مجهولة.',
      videoUrl: 'https://devstreaming-cdn.apple.com/videos/streaming/examples/img_bipbop_adv_example_fmp4/master.m3u8',
      duration: '25 د',
      thumbnail: 'https://picsum.photos/seed/ep3/320/180',
    },
    {
      id: 4,
      title: 'الحلفاء',
      description: 'تنكشف أسرار جماعة الظل وتبدأ رحلة التدريب.',
      videoUrl: 'https://devstreaming-cdn.apple.com/videos/streaming/examples/img_bipbop_adv_example_fmp4/master.m3u8',
      duration: '24 د',
      thumbnail: 'https://picsum.photos/seed/ep4/320/180',
    },
    {
      id: 5,
      title: 'الاختبار',
      description: 'امتحان قاسٍ يكشف الحدود الحقيقية للقوة.',
      videoUrl: 'https://devstreaming-cdn.apple.com/videos/streaming/examples/img_bipbop_adv_example_fmp4/master.m3u8',
      duration: '26 د',
      thumbnail: 'https://picsum.photos/seed/ep5/320/180',
    },
  ],
};

// ── الصفحة الرئيسية ─────────────────────────────────────────────
export default function WatchPage({ episodeId }) {
  // الحلقة الحالية (الأولى كافتراضي)
  const [currentEpId, setCurrentEpId] = useState(episodeId || 1);

  // البحث عن بيانات الحلقة الحالية
  const currentEp = ANIME_DATA.episodes.find((ep) => ep.id === currentEpId)
    || ANIME_DATA.episodes[0];

  return (
    <>
      <Head>
        <title>{`${ANIME_DATA.title} - الحلقة ${currentEp.id}: ${currentEp.title}`}</title>
        <meta name="description" content={currentEp.description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* خط Cairo العربي من Google Fonts */}
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
      </Head>

      <Navbar />

      <main className="main-container">

        {/* ── مسار التنقل (Breadcrumb) ── */}
        <nav style={{ marginBottom: '1.25rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          <Link href="/" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>الرئيسية</Link>
          {' ← '}
          <Link href="/anime" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>الأنمي</Link>
          {' ← '}
          <span style={{ color: 'var(--accent-primary)' }}>{ANIME_DATA.title}</span>
        </nav>

        {/* ── تخطيط الصفحة: عمودان ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 320px',
          gap: '1.75rem',
          alignItems: 'start',
        }}>

          {/* ════ العمود الأيمن: المشغل + المعلومات ════ */}
          <div>

            {/* مشغل الفيديو */}
            <VideoPlayer
              src={currentEp.videoUrl}
              poster={currentEp.thumbnail}
              title={currentEp.title}
            />

            {/* معلومات الحلقة الحالية */}
            <div style={{
              marginTop: '1.25rem',
              padding: '1.25rem',
              background: 'var(--bg-card)',
              borderRadius: '12px',
              border: '1px solid var(--border-color)',
            }}>
              {/* عنوان الحلقة */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                <span className="badge badge-new">الحلقة {currentEp.id}</span>
                <h1 style={{ fontSize: '1.25rem', fontWeight: '700' }}>
                  {currentEp.title}
                </h1>
              </div>

              {/* وصف الحلقة */}
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', marginBottom: '1rem' }}>
                {currentEp.description}
              </p>

              {/* تفاصيل الأنمي */}
              <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  ⏱ المدة: <strong style={{ color: 'var(--text-primary)' }}>{currentEp.duration}</strong>
                </span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  📅 سنة: <strong style={{ color: 'var(--text-primary)' }}>{ANIME_DATA.year}</strong>
                </span>
                {ANIME_DATA.genre.map((g) => (
                  <span key={g} className="badge badge-new">{g}</span>
                ))}
              </div>
            </div>

            {/* أزرار التنقل بين الحلقات */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: '1rem',
              gap: '1rem',
            }}>
              {/* الحلقة السابقة */}
              <button
                onClick={() => currentEpId > 1 && setCurrentEpId(currentEpId - 1)}
                disabled={currentEpId <= 1}
                style={{
                  flex: 1,
                  padding: '0.75rem',
                  background: currentEpId <= 1 ? 'rgba(255,255,255,0.05)' : 'var(--bg-card)',
                  color: currentEpId <= 1 ? 'var(--text-secondary)' : 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '8px',
                  cursor: currentEpId <= 1 ? 'not-allowed' : 'pointer',
                  fontFamily: 'inherit',
                  fontSize: '0.9rem',
                  transition: 'all 0.2s',
                }}
              >
                ← الحلقة السابقة
              </button>

              {/* الحلقة التالية */}
              <button
                onClick={() => currentEpId < ANIME_DATA.episodes.length && setCurrentEpId(currentEpId + 1)}
                disabled={currentEpId >= ANIME_DATA.episodes.length}
                style={{
                  flex: 1,
                  padding: '0.75rem',
                  background: currentEpId >= ANIME_DATA.episodes.length
                    ? 'rgba(255,255,255,0.05)'
                    : 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: currentEpId >= ANIME_DATA.episodes.length ? 'not-allowed' : 'pointer',
                  fontFamily: 'inherit',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  transition: 'all 0.2s',
                }}
              >
                الحلقة التالية ←
              </button>
            </div>
          </div>

          {/* ════ العمود الأيسر: قائمة الحلقات ════ */}
          <div>
            {/* عنوان الأنمي */}
            <div style={{ marginBottom: '1rem' }}>
              <h2 style={{
                fontSize: '1.1rem',
                fontWeight: '800',
                background: 'linear-gradient(135deg, #C026D3, #7C3AED)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginBottom: '0.25rem',
              }}>
                {ANIME_DATA.title}
              </h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {ANIME_DATA.episodes.length} حلقات
              </p>
            </div>

            {/* قائمة الحلقات */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {ANIME_DATA.episodes.map((ep) => (
                <button
                  key={ep.id}
                  onClick={() => setCurrentEpId(ep.id)}
                  className={`episode-card ${ep.id === currentEpId ? 'active' : ''}`}
                  style={{
                    background: 'none',
                    fontFamily: 'inherit',
                    textAlign: 'right',
                    width: '100%',
                  }}
                >
                  {/* صورة مصغرة */}
                  <img
                    src={ep.thumbnail}
                    alt={ep.title}
                    style={{
                      width: '72px',
                      height: '44px',
                      borderRadius: '6px',
                      objectFit: 'cover',
                      flexShrink: 0,
                    }}
                  />

                  {/* نص */}
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontSize: '0.85rem',
                      fontWeight: ep.id === currentEpId ? '700' : '500',
                      color: ep.id === currentEpId ? 'var(--accent-primary)' : 'var(--text-primary)',
                      marginBottom: '0.1rem',
                    }}>
                      {ep.id}. {ep.title}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      {ep.duration}
                    </div>
                  </div>

                  {/* مؤشر التشغيل الحالي */}
                  {ep.id === currentEpId && (
                    <span style={{ fontSize: '0.8rem', color: 'var(--accent-primary)' }}>▶</span>
                  )}
                </button>
              ))}
            </div>
          </div>

        </div>
      </main>
    </>
  );
}

// ── جلب البيانات من الخادم ─────────────────────────────────────
// getServerSideProps تُرسل رقم الحلقة من الـ URL إلى الصفحة
export async function getServerSideProps({ params }) {
  const episodeId = parseInt(params?.id) || 1;
  return {
    props: { episodeId },
  };
}
