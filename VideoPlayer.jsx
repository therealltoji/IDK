// components/VideoPlayer.jsx
// مشغل الفيديو باستخدام Plyr مع دعم HLS (بث .m3u8)

import { useEffect, useRef } from 'react';

export default function VideoPlayer({ src, poster, title }) {
  const videoRef = useRef(null);   // مرجع لعنصر <video>
  const playerRef = useRef(null);  // مرجع لكائن Plyr

  useEffect(() => {
    // ✅ نستورد المكتبات فقط في المتصفح (ليس أثناء بناء الخادم)
    let Plyr, Hls;

    const initPlayer = async () => {
      // استيراد ديناميكي للمكتبات
      const PlyrModule = await import('plyr');
      const HlsModule = await import('hls.js');
      Plyr = PlyrModule.default;
      Hls = HlsModule.default;

      const video = videoRef.current;
      if (!video) return;

      // ── إعدادات Plyr ─────────────────────────────────
      const plyrOptions = {
        controls: [
          'play-large',   // زر التشغيل الكبير
          'play',         // تشغيل/إيقاف
          'rewind',       // رجوع 10 ثواني
          'fast-forward', // تقديم 10 ثواني
          'progress',     // شريط التقدم
          'current-time', // الوقت الحالي
          'duration',     // المدة الكاملة
          'mute',         // كتم الصوت
          'volume',       // مستوى الصوت
          'settings',     // الإعدادات (الجودة والسرعة)
          'fullscreen',   // ملء الشاشة
        ],
        settings: ['quality', 'speed'],
        speed: {
          selected: 1,
          options: [0.5, 0.75, 1, 1.25, 1.5, 2],
        },
        i18n: {
          // ترجمة عربية لأزرار المشغل
          play: 'تشغيل',
          pause: 'إيقاف مؤقت',
          mute: 'كتم الصوت',
          unmute: 'رفع الصوت',
          enterFullscreen: 'ملء الشاشة',
          exitFullscreen: 'الخروج من ملء الشاشة',
          settings: 'الإعدادات',
          speed: 'السرعة',
          quality: 'الجودة',
          loop: 'تكرار',
        },
      };

      // ── HLS.js: لتشغيل روابط .m3u8 ───────────────────
      if (src.includes('.m3u8')) {
        if (Hls.isSupported()) {
          // المتصفحات التي تدعم HLS.js (Chrome, Firefox, Edge)
          const hls = new Hls({
            enableWorker: true,         // تحسين الأداء
            lowLatencyMode: false,      // وضع الكمون المنخفض
            backBufferLength: 90,       // ثواني الاحتفاظ بالبيانات المؤقتة
          });

          hls.loadSource(src);          // تحميل الرابط
          hls.attachMedia(video);       // ربطه بعنصر الفيديو

          hls.on(Hls.Events.MANIFEST_PARSED, () => {
            // بعد تحميل القائمة، نُنشئ مشغل Plyr
            playerRef.current = new Plyr(video, plyrOptions);
          });

          hls.on(Hls.Events.ERROR, (event, data) => {
            if (data.fatal) {
              console.error('خطأ في تحميل الفيديو:', data.type);
            }
          });

        } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
          // Safari يدعم HLS مباشرة بدون مكتبة
          video.src = src;
          playerRef.current = new Plyr(video, plyrOptions);
        }

      } else {
        // ── روابط عادية (mp4, webm...) ──────────────────
        video.src = src;
        playerRef.current = new Plyr(video, plyrOptions);
      }
    };

    initPlayer();

    // تنظيف: تدمير المشغل عند الخروج من الصفحة
    return () => {
      if (playerRef.current) {
        playerRef.current.destroy();
      }
    };
  }, [src]); // يُعاد التهيئة عند تغيير الرابط

  return (
    <div style={{ borderRadius: '12px', overflow: 'hidden' }}>
      {/* عنصر HTML5 الأساسي — Plyr يتحكم فيه */}
      <video
        ref={videoRef}
        poster={poster}        // صورة الغلاف قبل التشغيل
        playsInline            // تشغيل داخل الصفحة على الموبايل
        crossOrigin="anonymous"
        style={{ width: '100%', display: 'block' }}
      />
    </div>
  );
}
