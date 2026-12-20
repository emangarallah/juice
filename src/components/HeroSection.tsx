import React, { useState } from 'react';
import { Sparkles, ArrowRight, ArrowLeft, Citrus, Award, Clock3, HeartHandshake } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../i18n/translations';
import { ASSET_IMAGES } from '../services/storeService';
import { AcrobaticJuiceMascot } from './AcrobaticJuiceMascot';
import { CinematicHeroScene } from './CinematicHeroScene';

interface HeroSectionProps {
  lang: Language;
  onOrderNow: () => void;
  onOpenMixStudio: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  onOrderNow,
  onOpenMixStudio
}) => {
  const [heroMode, setHeroMode] = useState<'commercial' | 'acrobat' | 'gallery'>('commercial');
  const t = translations[lang];
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-orange-50/60 via-amber-50/30 to-[#faf9f6] pt-8 pb-16 lg:pt-14 lg:pb-24">
      {/* Decorative ambient blurred blobs */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-orange-300/25 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-40 right-10 w-72 h-72 bg-lime-300/20 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column (Text & CTAs) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-start">
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-800 text-xs font-bold tracking-wide">
              <Citrus className="w-4 h-4 text-orange-600 animate-spin" style={{ animationDuration: '8s' }} />
              <span>{lang === 'ar' ? 'عصائر طبيعية طازجة معصورة يومياً' : 'Daily Fresh Cold-Pressed Juices'}</span>
            </div>

            {/* Slogan */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.15] tracking-tight text-balance">
              <span className="block">{t.tagline}</span>
              <span className="block mt-1 bg-gradient-to-r from-orange-600 via-amber-600 to-lime-600 bg-clip-text text-transparent">
                {lang === 'ar' ? 'طاقة، انتعاش، وطعم يفوق الخيال' : 'Pure Energy, Pure Orchard Taste'}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {t.heroDescription}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onOrderNow}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-orange-600 hover:bg-orange-700 active:scale-95 text-white font-extrabold text-base shadow-lg shadow-orange-600/30 flex items-center justify-center gap-3 transition-all cursor-pointer group"
              >
                <span>{t.orderNow}</span>
                <ArrowIcon className="w-5 h-5 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onOpenMixStudio}
                className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-white hover:bg-orange-50/80 active:scale-95 text-slate-800 font-bold text-base border-2 border-orange-200 hover:border-orange-400 flex items-center justify-center gap-2.5 transition-all cursor-pointer shadow-xs"
              >
                <Sparkles className="w-5 h-5 text-orange-600 animate-pulse" />
                <span>{t.mixStudioTitle}</span>
              </button>
            </div>

            {/* Quick Proof Strip */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-orange-100/80 text-start">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-orange-100/70 text-orange-700 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-slate-900 tabular-nums">100%</h4>
                  <p className="text-[11px] text-slate-700">{lang === 'ar' ? 'فواكه طبيعية' : 'Pure Orchard'}</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-lime-100/70 text-lime-700 flex items-center justify-center shrink-0">
                  <Clock3 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-slate-900 tabular-nums">15 {lang === 'ar' ? 'دقيقة' : 'min'}</h4>
                  <p className="text-[11px] text-slate-700">{lang === 'ar' ? 'متوسط التحضير' : 'Fresh Preparation'}</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-100/70 text-amber-700 flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-slate-900 tabular-nums">+50,000</h4>
                  <p className="text-[11px] text-slate-700">{lang === 'ar' ? 'عميل سعيد' : 'Happy Customers'}</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Cinematic Drinking Scene, Acrobatic Stunts & Photography */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none space-y-3">
              
              {/* Showcase 3-Mode Switcher */}
              <div className="flex items-center justify-center sm:justify-start gap-1 p-1 bg-white/80 backdrop-blur-md rounded-2xl border border-orange-200/80 shadow-xs w-fit mx-auto lg:mx-0">
                <button
                  type="button"
                  onClick={() => setHeroMode('commercial')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                    heroMode === 'commercial'
                      ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-xs scale-102'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span>🎬</span>
                  <span>{lang === 'ar' ? 'المشهد السينمائي' : 'Commercial'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setHeroMode('acrobat')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                    heroMode === 'acrobat'
                      ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-xs scale-102'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span>🤸‍♂️</span>
                  <span>{lang === 'ar' ? 'العصير البهلواني' : 'Acrobatic Stunts'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setHeroMode('gallery')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    heroMode === 'gallery'
                      ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-xs scale-102'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span>📸</span>
                  <span>{lang === 'ar' ? 'المعرض' : 'Gallery'}</span>
                </button>
              </div>

              {/* View 1: Cinematic Commercial Scene (Person happily drinking with straw, parallax & splash) */}
              {heroMode === 'commercial' && (
                <div className="animate-fade-in">
                  <CinematicHeroScene lang={lang} />
                </div>
              )}

              {/* View 2: Acrobatic Juice Mascot Live Stunts */}
              {heroMode === 'acrobat' && (
                <div className="animate-fade-in">
                  <AcrobaticJuiceMascot lang={lang} />
                </div>
              )}

              {/* View 3: High-End Photography Showcase */}
              {heroMode === 'gallery' && (
                <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-orange-950/15 border-4 border-white bg-slate-100 animate-fade-in">
                  <img
                    src={ASSET_IMAGES.hero}
                    alt="Juice Time Fresh Juices and Smoothies"
                    className="w-full h-[360px] sm:h-[420px] lg:h-[460px] object-cover hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    loading="eager"
                  />
                  
                  {/* Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
                    <div className="text-white">
                      <span className="text-xs font-bold text-amber-300 uppercase tracking-widest">
                        {lang === 'ar' ? 'عصائر طازجة تُعصر لحظياً' : 'Freshly Squeezed'}
                      </span>
                      <h3 className="text-xl font-black text-white mt-0.5">
                        {lang === 'ar' ? 'تشكيلة الصيف المنعشة' : 'Summer Refreshment Collection'}
                      </h3>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
