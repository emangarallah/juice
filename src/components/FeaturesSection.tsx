import React from 'react';
import { Citrus, Sparkles, ShieldCheck, Zap } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../i18n/translations';

interface FeaturesSectionProps {
  lang: Language;
}

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({ lang }) => {
  const t = translations[lang];

  const features = [
    {
      icon: Citrus,
      title: t.feature1Title,
      desc: t.feature1Desc,
      bg: 'bg-orange-50',
      iconColor: 'text-orange-600',
      borderColor: 'border-orange-100'
    },
    {
      icon: ShieldCheck,
      title: t.feature2Title,
      desc: t.feature2Desc,
      bg: 'bg-lime-50',
      iconColor: 'text-lime-700',
      borderColor: 'border-lime-100'
    },
    {
      icon: Zap,
      title: t.feature3Title,
      desc: t.feature3Desc,
      bg: 'bg-amber-50',
      iconColor: 'text-amber-600',
      borderColor: 'border-amber-100'
    },
    {
      icon: Sparkles,
      title: t.feature4Title,
      desc: t.feature4Desc,
      bg: 'bg-emerald-50',
      iconColor: 'text-emerald-700',
      borderColor: 'border-emerald-100'
    }
  ];

  return (
    <section className="py-16 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-extrabold text-orange-600 uppercase tracking-widest block mb-1">
            {lang === 'ar' ? 'معايير الجودة الفائقة' : 'Highest Quality Standards'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            {t.whyChooseUs}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            {lang === 'ar' 
              ? 'نحرص على تقديم تجربة مذاق استثنائية تنعش يومك بأعلى درجات العناية والنظافة' 
              : 'Dedicated to delivering exceptional pure taste with hygiene and daily fresh ingredients'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className={`group p-6 rounded-3xl ${feat.bg} border ${feat.borderColor} transition-all duration-300 hover:-translate-y-2 hover:shadow-xl space-y-3 cursor-pointer`}
              >
                <div className={`w-12 h-12 rounded-2xl bg-white shadow-xs flex items-center justify-center ${feat.iconColor} group-hover:scale-115 group-hover:rotate-6 transition-transform duration-300`}>
                  <Icon className="w-6 h-6 animate-pulse" />
                </div>
                <h3 className="font-extrabold text-base text-slate-900 group-hover:text-orange-600 transition-colors">
                  {feat.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
