import React, { useState, useEffect } from 'react';
import { ArrowUp, Sparkles, Citrus } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Language } from '../types';

interface ScrollAcrobatCompanionProps {
  lang: Language;
}

export const ScrollAcrobatCompanion: React.FC<ScrollAcrobatCompanionProps> = ({ lang }) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showWidget, setShowWidget] = useState(false);
  const [isSomersaulting, setIsSomersaulting] = useState(false);
  const [speech, setSpeech] = useState<string | null>(null);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = Math.min(100, Math.round((window.scrollY / totalHeight) * 100));
        setScrollProgress(progress);
        setShowWidget(window.scrollY > 240);

        // Fun reactive somersault on quick scroll
        if (Math.random() < 0.08 && !isSomersaulting) {
          setIsSomersaulting(true);
          clearTimeout(timeout);
          timeout = setTimeout(() => setIsSomersaulting(false), 900);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timeout);
    };
  }, [isSomersaulting]);

  const handleCompanionClick = () => {
    setIsSomersaulting(true);
    confetti({
      particleCount: 20,
      spread: 40,
      origin: { y: 0.85 }
    });

    const quotesAr = [
      'شقلبة انتعاش خارقة! 🤸‍♂️',
      'عصير تايم معك في كل تمريرة! 🍊',
      'طاقة وفيتامينات لا تنتهي! ⚡',
      'يا له من تدفق منعش! 🍹'
    ];
    const quotesEn = [
      'Epic refreshment flip! 🤸‍♂️',
      'Juice Time scrolls with you! 🍊',
      'Endless vitamins & energy! ⚡',
      'Refreshing scroll stream! 🍹'
    ];

    const pick = lang === 'ar'
      ? quotesAr[Math.floor(Math.random() * quotesAr.length)]
      : quotesEn[Math.floor(Math.random() * quotesEn.length)];

    setSpeech(pick);
    setTimeout(() => setSpeech(null), 2500);
    setTimeout(() => setIsSomersaulting(false), 1000);
  };

  const scrollToTop = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!showWidget) return null;

  return (
    <aside 
      aria-label="Scroll Acrobat Companion"
      className="fixed bottom-24 lg:bottom-8 left-4 rtl:left-auto rtl:right-4 z-40 flex flex-col items-center gap-2 select-none animate-fade-in"
    >
      
      {/* Speech Bubble */}
      {speech && (
        <div className="bg-slate-900 text-white text-[10px] font-extrabold px-3 py-1.5 rounded-xl shadow-lg border border-slate-700 max-w-[160px] text-center mb-1 animate-bounce">
          {speech}
        </div>
      )}

      {/* The Floating Acrobatic Mascot Trigger */}
      <button
        onClick={handleCompanionClick}
        className={`relative w-12 h-12 rounded-2xl bg-gradient-to-tr from-orange-600 via-amber-500 to-lime-500 text-white shadow-xl shadow-orange-600/30 border-2 border-white flex items-center justify-center cursor-pointer transition-transform ${
          isSomersaulting ? 'animate-acrobatic-flip' : 'hover:scale-110 active:scale-95 animate-float'
        }`}
        title={lang === 'ar' ? 'انقر للشقلبة البهلوانية!' : 'Click to flip!'}
      >
        <span className="text-xl">🍹</span>

        {/* Circular Progress Ring */}
        <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none p-0.5">
          <circle
            cx="22"
            cy="22"
            r="20"
            fill="none"
            stroke="rgba(255, 255, 255, 0.2)"
            strokeWidth="3"
          />
          <circle
            cx="22"
            cy="22"
            r="20"
            fill="none"
            stroke="#ffffff"
            strokeWidth="3"
            strokeDasharray="125"
            strokeDashoffset={125 - (125 * scrollProgress) / 100}
            strokeLinecap="round"
            className="transition-all duration-200"
          />
        </svg>

        {/* Mini percentage badge */}
        <span className="absolute -top-1.5 -right-1.5 rtl:-right-auto rtl:-left-1.5 bg-slate-950 text-white text-[9px] font-black px-1.5 py-0.2 rounded-full tabular-nums border border-orange-300">
          {scrollProgress}%
        </span>
      </button>

      {/* Quick Scroll To Top Button */}
      <button
        onClick={scrollToTop}
        className="w-8 h-8 rounded-full bg-white/95 backdrop-blur-md text-slate-700 hover:text-orange-600 hover:bg-white shadow-md border border-slate-200 flex items-center justify-center transition-all hover:scale-110 cursor-pointer"
        title={lang === 'ar' ? 'العودة للأعلى' : 'Scroll to top'}
      >
        <ArrowUp className="w-4 h-4" />
      </button>

    </aside>
  );
};
