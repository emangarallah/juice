import React, { useState, useRef } from 'react';
import { Sparkles, Citrus, Droplets, Volume2, VolumeX } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Language } from '../types';
import { soundEffects } from '../services/soundEffects';
import { JuiceSplashCanvas, JuiceSplashCanvasRef } from './JuiceSplashCanvas';

interface CinematicHeroSceneProps {
  lang: Language;
}

export const CinematicHeroScene: React.FC<CinematicHeroSceneProps> = ({ lang }) => {
  const [isSipping, setIsSipping] = useState(false);
  const [sipCount, setSipCount] = useState(0);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [speechBubble, setSpeechBubble] = useState<string | null>(null);
  const splashRef = useRef<JuiceSplashCanvasRef | null>(null);
  const [isMuted, setIsMuted] = useState(() => soundEffects.isMuted());

  const heroImage = '/src/assets/images/hero_commercial_drinking_1797763585618.jpg';

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const y = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setMouseOffset({ x: Math.max(-1, Math.min(1, x)), y: Math.max(-1, Math.min(1, y)) });
  };

  const handleMouseLeave = () => {
    setMouseOffset({ x: 0, y: 0 });
  };

  const triggerInteractiveSip = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isSipping) return;

    setIsSipping(true);
    setSipCount(prev => prev + 1);
    soundEffects.playSip();

    const rect = e.currentTarget.getBoundingClientRect();
    if (splashRef.current) {
      splashRef.current.burst(rect.width * 0.46, rect.height * 0.65, '#ea580c', 28);
    }

    confetti({
      particleCount: 22,
      spread: 50,
      origin: { y: 0.6 },
      colors: ['#ea580c', '#facc15', '#ffffff']
    });

    const messagesAr = [
      'يا له من انتعاش استوائي! 🍹',
      'فيتامين سي طبيعي 100%! 🍊',
      'طاقة حيوية تدوم طوال اليوم! ⚡',
      'طعم البرتقال والمانجو الخارق! 🥭'
    ];
    const messagesEn = [
      'Incredible tropical refreshment! 🍹',
      '100% pure cold-pressed vitamin C! 🍊',
      'Invigorating natural energy! ⚡',
      'Unmatched orchard zest! 🥭'
    ];

    const pick = lang === 'ar'
      ? messagesAr[Math.floor(Math.random() * messagesAr.length)]
      : messagesEn[Math.floor(Math.random() * messagesEn.length)];

    setSpeechBubble(pick);

    setTimeout(() => {
      soundEffects.playSplash();
    }, 180);

    setTimeout(() => {
      setIsSipping(false);
    }, 1100);

    setTimeout(() => {
      setSpeechBubble(null);
    }, 2800);
  };

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    const muted = soundEffects.toggleMute();
    setIsMuted(muted);
  };

  return (
    <div 
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={triggerInteractiveSip}
      className="relative rounded-3xl overflow-hidden shadow-2xl shadow-orange-950/20 border-4 border-white bg-slate-900 group select-none cursor-pointer"
      style={{
        transform: `perspective(1000px) rotateY(${mouseOffset.x * 5}deg) rotateX(${-mouseOffset.y * 4}deg)`,
        transition: 'transform 0.15s ease-out'
      }}
      title={lang === 'ar' ? 'انقر للشرب والاستمتاع بالانتعاش!' : 'Click to take a fresh sip!'}
    >
      
      {/* Splash Canvas Droplets */}
      <JuiceSplashCanvas ref={splashRef} autoInteractive={false} />

      {/* Main Commercial Image Layer */}
      <div className="relative w-full h-[380px] sm:h-[450px] lg:h-[490px] overflow-hidden">
        <img
          src={heroImage}
          alt="Juice Time Commercial Experience"
          className={`w-full h-full object-cover transition-transform duration-700 ${
            isSipping ? 'scale-105 brightness-105' : 'group-hover:scale-102'
          }`}
          referrerPolicy="no-referrer"
          loading="eager"
        />

        {/* Ambient Sunflare glow */}
        <div 
          className="absolute -top-10 -right-10 w-48 h-48 bg-amber-400/30 rounded-full blur-3xl pointer-events-none transition-transform"
          style={{
            transform: `translate(${mouseOffset.x * 20}px, ${mouseOffset.y * 20}px)`
          }}
        />

        {/* Parallax Floating 3D Fruit Layer: Orange Slice */}
        <div 
          className="absolute top-[25%] left-[20%] rtl:left-auto rtl:right-[20%] text-4xl sm:text-5xl pointer-events-none drop-shadow-xl animate-fruit-drift"
          style={{
            transform: `translate(${mouseOffset.x * -35}px, ${mouseOffset.y * -25}px)`
          }}
        >
          🍊
        </div>

        {/* Parallax Floating 3D Fruit Layer: Mint Leaf */}
        <div 
          className="absolute top-[35%] right-[22%] rtl:right-auto rtl:left-[22%] text-3xl pointer-events-none drop-shadow-lg animate-fruit-drift-reverse"
          style={{
            transform: `translate(${mouseOffset.x * 30}px, ${mouseOffset.y * 30}px)`
          }}
        >
          🌿
        </div>

        {/* Parallax Floating 3D Fruit Layer: Strawberry */}
        <div 
          className="absolute bottom-[30%] left-[15%] rtl:left-auto rtl:right-[15%] text-3xl pointer-events-none drop-shadow-md animate-fruit-drift-slow"
          style={{
            transform: `translate(${mouseOffset.x * -20}px, ${mouseOffset.y * 20}px)`
          }}
        >
          🍓
        </div>

        {/* Animated Straw Stream (Bubbles rising up when sipping) */}
        {isSipping && (
          <div className="absolute top-[48%] left-[49%] -translate-x-1/2 w-2 h-14 bg-gradient-to-t from-orange-500 to-amber-300 rounded-full blur-[1px] animate-pulse pointer-events-none flex flex-col items-center justify-between py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
            <span className="w-1 h-1 rounded-full bg-white/80 animate-ping delay-75" />
          </div>
        )}

        {/* Speech/Reaction Comic Bubble */}
        {speechBubble && (
          <div className="absolute top-12 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl shadow-2xl border-2 border-orange-300 text-xs font-black text-orange-950 flex items-center gap-2 animate-bounce z-30">
            <Sparkles className="w-4 h-4 text-orange-500 animate-spin" />
            <span>{speechBubble}</span>
          </div>
        )}

        {/* Cinematic Scrim & Narrative Title */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-6 z-20">
          
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-600/90 text-white text-[11px] font-black uppercase tracking-wider shadow-sm">
              <Citrus className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
              <span>{lang === 'ar' ? 'إعلان سينمائي تفاعلي' : 'Cinematic Commercial'}</span>
            </div>

            {/* Sound toggle button */}
            <button
              onClick={toggleSound}
              className={`p-2 rounded-xl backdrop-blur-md border text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                !isMuted 
                  ? 'bg-orange-600 text-white border-orange-400' 
                  : 'bg-black/40 text-white/80 hover:bg-black/60 border-white/20'
              }`}
              title={isMuted ? (lang === 'ar' ? 'تفعيل الصوت' : 'Unmute') : (lang === 'ar' ? 'كتم الصوت' : 'Mute')}
            >
              {!isMuted ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span className="text-[10px] hidden sm:inline">
                {!isMuted ? (lang === 'ar' ? 'الصوت مفعّل' : 'Sound ON') : (lang === 'ar' ? 'صوت' : 'Sound')}
              </span>
            </button>
          </div>

          <h3 className="text-xl sm:text-2xl font-black text-white leading-tight">
            {lang === 'ar' ? 'انتعاش يبهر حواسك في كل رشفة' : 'Refreshment that Captivates Every Sense'}
          </h3>

          <p className="text-xs text-orange-200 mt-1 flex items-center gap-2">
            <Droplets className="w-3.5 h-3.5 text-amber-300 animate-bounce" />
            <span>
              {lang === 'ar' 
                ? 'انقر على المشهد لتجربة رشفة الانتعاش وتناثر قطرات العصير!' 
                : 'Click scene to take a fresh sip with splash droplets!'}
            </span>
            {sipCount > 0 && (
              <span className="bg-white/20 px-2 py-0.5 rounded-full text-white font-bold tabular-nums text-[10px]">
                {sipCount} {lang === 'ar' ? 'رشفة' : 'sips'}
              </span>
            )}
          </p>

        </div>

      </div>

    </div>
  );
};
