import React, { useEffect, useState } from 'react';
import { Citrus, Sparkles } from 'lucide-react';
import { Language } from '../types';

interface SplashScreenProps {
  lang: Language;
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ lang, onFinish }) => {
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadingOut(true);
      setTimeout(onFinish, 450);
    }, 1500);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div 
      onClick={() => {
        setFadingOut(true);
        setTimeout(onFinish, 200);
      }}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-orange-600 via-amber-500 to-lime-600 text-white transition-opacity duration-500 cursor-pointer ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center text-center p-6 space-y-6">
        
        {/* Animated Emblem */}
        <div className="relative">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center shadow-2xl shadow-orange-950/20 animate-bounce">
            <Citrus className="w-14 h-14 sm:w-16 sm:h-16 text-white" />
          </div>
          <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-lime-400 border-2 border-white flex items-center justify-center animate-spin" style={{ animationDuration: '6s' }}>
            <Sparkles className="w-4 h-4 text-emerald-900" />
          </div>
        </div>

        {/* Brand Text */}
        <div className="space-y-1">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white drop-shadow-md">
            {lang === 'ar' ? 'عصير تايم' : 'JUICE TIME'}
          </h1>
          <p className="text-xs sm:text-sm font-bold text-orange-100 uppercase tracking-widest">
            {lang === 'ar' ? 'انتعاشك يبدأ من هنا!' : 'Your Refreshment Starts Here!'}
          </p>
        </div>

        {/* Loading Spinner Dots */}
        <div className="flex items-center gap-1.5 pt-4">
          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
          <span className="w-2 h-2 rounded-full bg-white/70 animate-pulse delay-100" />
          <span className="w-2 h-2 rounded-full bg-white/40 animate-pulse delay-200" />
        </div>

        <span className="text-[10px] text-white/70">
          {lang === 'ar' ? 'انقر في أي مكان للدخول السريع' : 'Tap anywhere to enter'}
        </span>

      </div>
    </div>
  );
};
