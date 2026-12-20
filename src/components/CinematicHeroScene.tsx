import React, { useState, useRef } from 'react';
import { Sparkles, Citrus, Droplets, Volume2, VolumeX, ArrowLeft, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Language } from '../types';
import { soundEffects } from '../services/soundEffects';
import { JuiceSplashCanvas, JuiceSplashCanvasRef } from './JuiceSplashCanvas';
import heroImage from '../assets/images/hero_commercial_drinking_1797763585618.jpg';

interface CinematicHeroSceneProps {
  lang: Language;
  onOrderNow: () => void;
  onOpenMixStudio: () => void;
}

export const CinematicHeroScene: React.FC<CinematicHeroSceneProps> = ({
  lang,
  onOrderNow,
  onOpenMixStudio
}) => {
  const [isSipping, setIsSipping] = useState(false);
  const [sipCount, setSipCount] = useState(0);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [speechBubble, setSpeechBubble] = useState<string | null>(null);
  const splashRef = useRef<JuiceSplashCanvasRef | null>(null);
  const [isMuted, setIsMuted] = useState(() => soundEffects.isMuted());
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const y = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setMouseOffset({ x: Math.max(-1, Math.min(1, x)), y: Math.max(-1, Math.min(1, y)) });
  };

  const triggerInteractiveSip = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isSipping) return;

    setIsSipping(true);
    setSipCount(prev => prev + 1);
    soundEffects.playSip();

    const rect = e.currentTarget.getBoundingClientRect();
    splashRef.current?.burst(rect.width * 0.55, rect.height * 0.62, '#ea580c', 34);

    confetti({
      particleCount: 26,
      spread: 58,
      origin: { x: 0.52, y: 0.62 },
      colors: ['#ea580c', '#facc15', '#ffffff', '#84cc16']
    });

    const messagesAr = [
      'يا له من انتعاش استوائي! 🍹',
      'رشفة مليئة بالطاقة! 🍊',
      'طعم طبيعي ينعش يومك! ⚡',
      'انتعاش المانجو والبرتقال! 🥭'
    ];
    const messagesEn = [
      'Incredible tropical refreshment! 🍹',
      'A sip full of energy! 🍊',
      'Fresh flavor for your day! ⚡',
      'Mango and orange perfection! 🥭'
    ];

    const messages = lang === 'ar' ? messagesAr : messagesEn;
    setSpeechBubble(messages[Math.floor(Math.random() * messages.length)]);

    window.setTimeout(() => soundEffects.playSplash(), 180);
    window.setTimeout(() => setIsSipping(false), 1250);
    window.setTimeout(() => setSpeechBubble(null), 2800);
  };

  const toggleSound = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setIsMuted(soundEffects.toggleMute());
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMouseOffset({ x: 0, y: 0 })}
      onClick={triggerInteractiveSip}
      className={`juice-hero relative isolate w-full min-h-[680px] h-[calc(100svh-76px)] max-h-[980px] overflow-hidden bg-[#172014] text-white select-none cursor-pointer ${isSipping ? 'is-sipping' : ''}`}
      style={{
        '--hero-parallax-x': `${mouseOffset.x * 10}px`,
        '--hero-parallax-y': `${mouseOffset.y * 8}px`
      } as React.CSSProperties}
      title={lang === 'ar' ? 'انقر على المشهد لتجربة رشفة العصير' : 'Click the scene to take a refreshing sip'}
    >
      <img
        src={heroImage}
        alt={lang === 'ar' ? 'شابة تستمتع بشرب عصير طازج من عصير تايم' : 'A woman enjoying a fresh Juice Time drink'}
        className="juice-hero__photo absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: 'center 42%' }}
        loading="eager"
        fetchPriority="high"
        draggable={false}
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/20 to-transparent rtl:bg-gradient-to-l rtl:from-black/65 rtl:via-black/20 rtl:to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />

      <div className="juice-hero__sun absolute -top-24 right-[12%] h-72 w-72 rounded-full bg-orange-400/30 blur-[90px] pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <span className="juice-hero-fruit juice-hero-fruit--orange absolute left-[8%] top-[20%] text-5xl sm:text-7xl">🍊</span>
        <span className="juice-hero-fruit juice-hero-fruit--mango absolute right-[12%] top-[24%] text-4xl sm:text-6xl">🥭</span>
        <span className="juice-hero-fruit juice-hero-fruit--berry absolute left-[18%] bottom-[22%] text-3xl sm:text-5xl">🍓</span>
        <span className="juice-hero-fruit juice-hero-fruit--leaf absolute right-[28%] bottom-[18%] text-3xl sm:text-4xl">🌿</span>
      </div>

      <JuiceSplashCanvas ref={splashRef} autoInteractive={false} />

      <div className="absolute inset-0 z-30 flex items-center px-5 py-16 sm:px-10 lg:px-20">
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-2xl text-center rtl:mr-0 rtl:ml-auto ltr:ml-0 ltr:mr-auto sm:text-start">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/25 px-4 py-2 text-xs font-extrabold tracking-wide text-white shadow-lg backdrop-blur-md">
              <Citrus className="h-4 w-4 text-lime-300 animate-spin" style={{ animationDuration: '7s' }} />
              <span>{lang === 'ar' ? 'طازج كل يوم • طبيعي بكل رشفة' : 'Fresh every day • Natural in every sip'}</span>
            </div>

            <h1 className="mt-6 text-4xl font-black leading-[1.18] tracking-tight text-white drop-shadow-2xl sm:text-6xl lg:text-7xl">
              {lang === 'ar' ? 'لحظات من الانتعاش' : 'A Moment of'}
              <span className="mt-2 block bg-gradient-to-r from-amber-300 via-orange-300 to-lime-200 bg-clip-text text-transparent">
                {lang === 'ar' ? 'تستحق أن تعيشها' : 'Pure Refreshment'}
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-white/90 drop-shadow-lg sm:mx-0 sm:text-lg">
              {lang === 'ar'
                ? 'فاكهة طازجة، نكهات تحبها، وتجربة عصير تايم التي تجعل كل يوم ألذ.'
                : 'Fresh fruit, flavors you love, and the Juice Time experience that makes every day taste better.'}
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:justify-start">
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); onOrderNow(); }}
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-orange-600 px-8 py-4 text-base font-black text-white shadow-xl shadow-orange-950/30 transition duration-300 hover:-translate-y-1 hover:bg-orange-500 active:scale-95"
              >
                {lang === 'ar' ? 'اطلب الآن' : 'Order now'}
                <ArrowIcon className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); onOpenMixStudio(); }}
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-white/55 bg-white/15 px-7 py-4 text-base font-extrabold text-white shadow-lg backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white/25 active:scale-95"
              >
                <Sparkles className="h-5 w-5 text-amber-300" />
                {lang === 'ar' ? 'اصنع عصيرك بنفسك' : 'Create your own juice'}
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-bold text-white/85 sm:justify-start">
              <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-lime-300 shadow-[0_0_12px_#bef264]" />{lang === 'ar' ? 'فواكه مختارة بعناية' : 'Carefully selected fruit'}</span>
              <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-orange-300 shadow-[0_0_12px_#fdba74]" />{lang === 'ar' ? 'تحضير طازج عند الطلب' : 'Freshly made to order'}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-5 left-5 right-5 z-40 flex items-end justify-between gap-3 sm:bottom-8 sm:left-10 sm:right-10 lg:left-20 lg:right-20">
        <div className="max-w-[70%]">
          {speechBubble ? (
            <div className="mb-2 inline-flex items-center gap-2 rounded-2xl border border-orange-200/60 bg-white/95 px-4 py-3 text-sm font-black text-orange-950 shadow-2xl animate-bounce">
              <Sparkles className="h-4 w-4 text-orange-500" />
              {speechBubble}
            </div>
          ) : (
            <p className="text-[11px] font-bold text-white/80 drop-shadow sm:text-xs">
              <Droplets className="mr-1 inline h-4 w-4 text-amber-300" />
              {lang === 'ar' ? 'المس المشهد لتجربة رشفة تفاعلية' : 'Tap the scene for an interactive sip'}
              {sipCount > 0 && <span className="ms-2 rounded-full bg-white/20 px-2 py-1 tabular-nums">{sipCount} {lang === 'ar' ? 'رشفة' : 'sips'}</span>}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={toggleSound}
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/30 bg-black/35 px-3 py-2 text-xs font-bold text-white backdrop-blur-md transition hover:bg-black/55"
          aria-label={isMuted ? (lang === 'ar' ? 'تفعيل الصوت' : 'Enable sound') : (lang === 'ar' ? 'كتم الصوت' : 'Mute sound')}
        >
          {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          <span className="hidden sm:inline">{isMuted ? (lang === 'ar' ? 'الصوت مكتوم' : 'Muted') : (lang === 'ar' ? 'الصوت يعمل' : 'Sound on')}</span>
        </button>
      </div>
    </div>
  );
};
