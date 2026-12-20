import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Volume2, VolumeX, RotateCw, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Language } from '../types';

interface AcrobaticJuiceMascotProps {
  lang: Language;
}

type StuntType = 'flip' | 'tornado' | 'spring' | 'handstand' | 'juggle' | 'idle';

export const AcrobaticJuiceMascot: React.FC<AcrobaticJuiceMascotProps> = ({ lang }) => {
  const [currentStunt, setCurrentStunt] = useState<StuntType>('flip');
  const [isPerforming, setIsPerforming] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [stuntCount, setStuntCount] = useState<number>(1);
  const [speechText, setSpeechText] = useState<string>(
    lang === 'ar' ? 'أهلاً بك! انقر عليّ لأداء حركات بهلوانية خارقة! 🤸‍♂️' : 'Welcome! Click me for acrobatic stunts! 🤸‍♂️'
  );

  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Play soft synthesized web audio sound effects
  const playSoundEffect = (type: 'whoosh' | 'boing' | 'sparkle' | 'tornado') => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      const now = ctx.currentTime;

      if (type === 'boing') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.exponentialRampToValueAtTime(600, now + 0.15);
        osc.frequency.exponentialRampToValueAtTime(300, now + 0.35);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
        osc.start(now);
        osc.stop(now + 0.35);
      } else if (type === 'whoosh') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.exponentialRampToValueAtTime(900, now + 0.15);
        osc.frequency.exponentialRampToValueAtTime(200, now + 0.3);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
      } else if (type === 'tornado') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.linearRampToValueAtTime(480, now + 0.2);
        osc.frequency.linearRampToValueAtTime(260, now + 0.4);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
        osc.start(now);
        osc.stop(now + 0.45);
      } else {
        // sparkle
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(1600, now + 0.25);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
      }
    } catch (e) {
      // Audio not permitted or interrupted
    }
  };

  const performStunt = (stunt: StuntType) => {
    if (isPerforming) return;
    setIsPerforming(true);
    setCurrentStunt(stunt);
    setStuntCount(prev => prev + 1);

    // Dynamic speech feedback
    if (stunt === 'flip') {
      playSoundEffect('whoosh');
      setSpeechText(lang === 'ar' ? 'شقلبة بهلوانية 360° في الهواء! 🌪️' : '360° Aerial Somersault! 🌪️');
    } else if (stunt === 'tornado') {
      playSoundEffect('tornado');
      setSpeechText(lang === 'ar' ? 'إعصار الانتعاش السريع 1080°! 🌀' : '1080° Fresh Tornado Spin! 🌀');
    } else if (stunt === 'spring') {
      playSoundEffect('boing');
      setSpeechText(lang === 'ar' ? 'قفزة الترامبولين الخارقة! 🚀' : 'Super Trampoline Bounce! 🚀');
    } else if (stunt === 'handstand') {
      playSoundEffect('sparkle');
      setSpeechText(lang === 'ar' ? 'توازن بهلواني مقلوب على الشفاطة! 🤸‍♂️' : 'Straw Handstand Balance! 🤸‍♂️');
    } else if (stunt === 'juggle') {
      playSoundEffect('sparkle');
      setSpeechText(lang === 'ar' ? 'ألعاب خفة احترافية بشرائح الفواكه! 🍊🍓' : 'Fruit Juggling Mastery! 🍊🍓');
    }

    // Mini confetti burst for acrobatic celebrations
    if (stunt === 'flip' || stunt === 'tornado') {
      confetti({
        particleCount: 25,
        spread: 45,
        origin: { y: 0.6 },
        colors: ['#ea580c', '#eab308', '#84cc16']
      });
    }

    // Reset to idle state after animation completes
    const duration = stunt === 'handstand' ? 1700 : stunt === 'tornado' ? 1400 : 1300;
    setTimeout(() => {
      setIsPerforming(false);
      setCurrentStunt('idle');
    }, duration);
  };

  // Trigger random stunt
  const triggerRandomStunt = () => {
    const stunts: StuntType[] = ['flip', 'tornado', 'spring', 'handstand', 'juggle'];
    const available = stunts.filter(s => s !== currentStunt);
    const chosen = available[Math.floor(Math.random() * available.length)];
    performStunt(chosen);
  };

  // Periodic playful auto-acrobatics so the mascot comes alive on the page
  useEffect(() => {
    const scheduleNext = () => {
      autoPlayTimerRef.current = setTimeout(() => {
        triggerRandomStunt();
        scheduleNext();
      }, 5500);
    };

    scheduleNext();

    return () => {
      if (autoPlayTimerRef.current) {
        clearTimeout(autoPlayTimerRef.current);
      }
    };
  }, [lang]);

  return (
    <div className="relative w-full max-w-md mx-auto bg-gradient-to-br from-amber-500/10 via-orange-500/10 to-lime-500/10 backdrop-blur-md rounded-3xl p-5 border border-orange-200/80 shadow-xl overflow-hidden group">
      
      {/* Background acrobatic trampoline ring design */}
      <div className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-orange-400/15 blur-2xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-lime-400/15 blur-2xl pointer-events-none" />

      {/* Top Header of the Acrobat Stage */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-orange-600 text-white flex items-center justify-center font-bold text-xs shadow-xs animate-bounce">
            🤸
          </div>
          <div>
            <h4 className="text-xs font-black text-slate-900 flex items-center gap-1.5">
              <span>{lang === 'ar' ? 'بهلوان عصير تايم' : 'Acrobatic Juice Stunt'}</span>
              <span className="text-[10px] font-bold text-orange-600 bg-orange-100 px-1.5 py-0.2 rounded-md tabular-nums">
                #{stuntCount}
              </span>
            </h4>
          </div>
        </div>

        {/* Audio Toggle */}
        <button
          onClick={() => {
            const next = !soundEnabled;
            setSoundEnabled(next);
            if (next) playSoundEffect('sparkle');
          }}
          className={`p-1.5 rounded-lg border transition-colors cursor-pointer text-xs flex items-center gap-1 ${
            soundEnabled 
              ? 'bg-orange-600 text-white border-orange-600' 
              : 'bg-white text-slate-500 hover:text-slate-800 border-slate-200'
          }`}
          title={soundEnabled ? (lang === 'ar' ? 'كتم المؤثرات الصوتية' : 'Mute Sound') : (lang === 'ar' ? 'تفعيل المؤثرات الصوتية' : 'Enable Sound')}
        >
          {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          <span className="text-[10px] hidden sm:inline">
            {soundEnabled ? (lang === 'ar' ? 'صوت مفعل' : 'Sound ON') : (lang === 'ar' ? 'صوت' : 'Sound')}
          </span>
        </button>
      </div>

      {/* Speech Bubble */}
      <div className="relative bg-white/90 backdrop-blur-md rounded-2xl px-3.5 py-2 border border-orange-100 shadow-sm text-center mb-6 transition-all duration-300">
        <p className="text-xs font-extrabold text-orange-800 flex items-center justify-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0 animate-spin" style={{ animationDuration: '6s' }} />
          <span>{speechText}</span>
        </p>
        {/* Speech Bubble Arrow */}
        <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45 border-b border-r border-orange-100" />
      </div>

      {/* Acrobatic Arena (Interactive Mascot Area) */}
      <div 
        onClick={() => triggerRandomStunt()}
        className="relative h-56 flex flex-col items-center justify-end cursor-pointer select-none group"
        title={lang === 'ar' ? 'انقر على العصير لتحدي حركة بهلوانية جديدة!' : 'Click to perform an acrobatic stunt!'}
      >
        
        {/* Juggled Flying Fruits (Shown during juggle stunt) */}
        <div className={`absolute top-2 w-full flex justify-center pointer-events-none transition-opacity duration-300 ${
          currentStunt === 'juggle' ? 'opacity-100' : 'opacity-0'
        }`}>
          {/* Orange Slice */}
          <div className="absolute text-2xl animate-orbit-1">
            🍊
          </div>
          {/* Strawberry */}
          <div className="absolute text-2xl animate-orbit-2">
            🍓
          </div>
          {/* Mint Leaf */}
          <div className="absolute text-xl animate-orbit-3">
            🌿
          </div>
        </div>

        {/* Dynamic Juice Mascot Container */}
        <div 
          className={`relative z-10 transition-transform origin-bottom ${
            currentStunt === 'flip' ? 'animate-acrobatic-flip' :
            currentStunt === 'tornado' ? 'animate-acrobatic-tornado' :
            currentStunt === 'spring' ? 'animate-acrobatic-spring' :
            currentStunt === 'handstand' ? 'animate-acrobatic-handstand' :
            'animate-float'
          }`}
        >
          
          {/* Acrobatic Striped Flexible Straw */}
          <div 
            className="absolute -top-10 left-1/2 -translate-x-1/2 w-3 h-20 rounded-full border border-black/10 shadow-sm -rotate-12 origin-bottom transition-all duration-300"
            style={{
              background: 'repeating-linear-gradient(45deg, #ea580c, #ea580c 8px, #ffffff 8px, #ffffff 16px)'
            }}
          >
            {/* Glowing star on straw tip */}
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-amber-400 border border-white shadow-xs animate-ping" />
          </div>

          {/* Acrobatic Hands (Left and Right) */}
          <div className="absolute top-12 -left-6 z-20 text-xl transform -rotate-45 animate-bounce">
            🧤
          </div>
          <div className="absolute top-12 -right-6 z-20 text-xl transform rotate-45 animate-bounce delay-100">
            🧤
          </div>

          {/* The Juice Cup Body */}
          <div className="relative w-28 h-36 rounded-b-3xl rounded-t-lg border-4 border-white/95 bg-white/20 backdrop-blur-md overflow-hidden shadow-2xl shadow-orange-600/30 flex flex-col justify-end">
            
            {/* Cup Rim Highlight */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-white/70" />

            {/* Juice Liquid with Layer Gradient */}
            <div 
              className="w-full h-28 bg-gradient-to-t from-orange-600 via-amber-500 to-lime-500 relative overflow-hidden transition-all duration-300"
            >
              {/* Animated Liquid Wave Foam */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-white/40 animate-pulse" />

              {/* Expressive Face (Eyes + Sunglasses + Smile) */}
              <div className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none">
                
                {/* Cool Sunglasses */}
                <div className="flex items-center gap-1 mb-1">
                  <div className="w-5 h-4 bg-slate-950 rounded-md border border-slate-700 shadow-xs flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/80 -mt-1 -ml-1"></span>
                  </div>
                  <div className="w-2 h-0.5 bg-slate-950"></div>
                  <div className="w-5 h-4 bg-slate-950 rounded-md border border-slate-700 shadow-xs flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/80 -mt-1 -ml-1"></span>
                  </div>
                </div>

                {/* Blushing Cheeks & Smile */}
                <div className="flex items-center justify-between w-14 px-1">
                  <div className="w-2.5 h-1.5 rounded-full bg-rose-400/80"></div>
                  <div className="w-4 h-2 border-b-2 border-white rounded-full"></div>
                  <div className="w-2.5 h-1.5 rounded-full bg-rose-400/80"></div>
                </div>
              </div>

              {/* Floating Ice Cubes Inside */}
              <div className="absolute inset-0 flex items-center justify-around p-2 pointer-events-none opacity-80">
                <div className="w-4 h-4 rounded-sm bg-white/50 border border-white/60 animate-float" />
                <div className="w-3.5 h-3.5 rounded-sm bg-white/40 border border-white/60 animate-float-delayed" />
              </div>

            </div>

          </div>

          {/* Acrobatic Athletic Sneakers / Feet */}
          <div className="flex justify-between w-24 mx-auto -mt-1 z-20">
            <span className="text-xl transform -rotate-12 select-none">👟</span>
            <span className="text-xl transform rotate-12 select-none">👟</span>
          </div>

        </div>

        {/* Trampoline Pad on Ground with Ripple Wave */}
        <div className="w-36 h-4 rounded-full bg-gradient-to-r from-orange-400 via-amber-300 to-lime-400 shadow-lg border border-white/80 mt-1 flex items-center justify-center">
          <span className="text-[9px] font-black tracking-widest text-orange-950 uppercase opacity-75">
            JUICE TIME STAGE
          </span>
        </div>

        {/* Dynamic Shadow that shrinks during mid-air jumps */}
        <div 
          className={`h-2 bg-orange-950/20 rounded-full blur-xs transition-all duration-300 mt-1 ${
            currentStunt !== 'idle' ? 'w-12 opacity-30' : 'w-28 opacity-60'
          }`}
        />

      </div>

      {/* Acrobatic Stunt Selector Buttons */}
      <div className="mt-4 pt-3 border-t border-orange-200/80">
        <p className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-2 text-center">
          {lang === 'ar' ? 'اختر الحركة البهلوانية:' : 'Trigger Acrobatic Stunts:'}
        </p>

        <div className="grid grid-cols-5 gap-1.5">
          {[
            { id: 'flip', labelAr: 'شقلبة 360°', labelEn: '360° Flip', icon: '🤸' },
            { id: 'tornado', labelAr: 'إعصار', labelEn: 'Tornado', icon: '🌪️' },
            { id: 'spring', labelAr: 'ترامبولين', labelEn: 'Spring', icon: '🚀' },
            { id: 'handstand', labelAr: 'وقوف مقلوب', labelEn: 'Handstand', icon: '🎪' },
            { id: 'juggle', labelAr: 'ألعاب خفة', labelEn: 'Juggle', icon: '🍊' },
          ].map((stunt) => (
            <button
              key={stunt.id}
              onClick={() => performStunt(stunt.id as StuntType)}
              disabled={isPerforming}
              className={`p-2 rounded-xl text-center flex flex-col items-center justify-center transition-all cursor-pointer ${
                currentStunt === stunt.id && isPerforming
                  ? 'bg-orange-600 text-white shadow-md scale-105'
                  : 'bg-white hover:bg-orange-50 text-slate-700 border border-slate-200 hover:border-orange-300'
              } disabled:opacity-60`}
            >
              <span className="text-sm">{stunt.icon}</span>
              <span className="text-[9px] font-bold mt-0.5 truncate w-full">
                {lang === 'ar' ? stunt.labelAr : stunt.labelEn}
              </span>
            </button>
          ))}
        </div>

        {/* Quick Surprise Stunt Action */}
        <div className="mt-2.5 flex items-center justify-center">
          <button
            onClick={triggerRandomStunt}
            disabled={isPerforming}
            className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 active:scale-98 text-white font-extrabold text-xs shadow-md shadow-orange-600/20 flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <Zap className="w-3.5 h-3.5 animate-bounce" />
            <span>{lang === 'ar' ? 'حركة بهلوانية مفاجئة! 🎲' : 'Surprise Stunt! 🎲'}</span>
          </button>
        </div>
      </div>

    </div>
  );
};
