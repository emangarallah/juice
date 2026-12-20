import React from 'react';
import { Citrus, Sparkles, Flame, Zap, Droplets, Heart } from 'lucide-react';
import { Language } from '../types';

interface MarqueeTickerProps {
  lang: Language;
  variant?: 'orange' | 'dark' | 'lime';
}

export const MarqueeTicker: React.FC<MarqueeTickerProps> = ({ lang, variant = 'orange' }) => {
  const items = lang === 'ar' ? [
    { text: 'طبيعي 100% معصور على البارد', icon: Citrus },
    { text: 'توصيل مثلج وسريع لجميع الأحياء', icon: Zap },
    { text: 'اصنع خلطتك الخاصة خطوة بخطوة', icon: Sparkles },
    { text: 'فواكه طازجة يومياً بدون سكر مضاف', icon: Droplets },
    { text: 'عصير تايم: انتعاشك يبدأ من هنا', icon: Flame },
    { text: 'خصم 20% على أول طلب كود JUICE20', icon: Heart }
  ] : [
    { text: '100% Pure Cold-Pressed Juices', icon: Citrus },
    { text: 'Express Chilled Delivery to Your Door', icon: Zap },
    { text: 'Craft Your Own Signature Blend', icon: Sparkles },
    { text: 'Fresh Orchard Fruits Daily', icon: Droplets },
    { text: 'JUICE TIME: Pure Vitality & Taste', icon: Flame },
    { text: '20% OFF First Order with JUICE20', icon: Heart }
  ];

  const getVariantStyles = () => {
    switch (variant) {
      case 'dark':
        return 'bg-slate-950 text-white border-y border-slate-800';
      case 'lime':
        return 'bg-gradient-to-r from-lime-600 via-emerald-600 to-lime-600 text-white border-y border-lime-500/40';
      default:
        return 'bg-gradient-to-r from-orange-600 via-amber-500 to-orange-600 text-white border-y border-orange-400/40 shadow-inner';
    }
  };

  return (
    <div className={`overflow-hidden py-3 select-none relative ${getVariantStyles()}`}>
      {/* Visual edge gradient masks */}
      <div className="absolute top-0 bottom-0 left-0 w-16 bg-gradient-to-r from-black/20 to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-16 bg-gradient-to-l from-black/20 to-transparent z-10 pointer-events-none" />

      <div className="animate-marquee flex items-center gap-8 text-xs font-black tracking-wide uppercase">
        {/* Render twice for continuous infinite seamless looping */}
        {[...items, ...items, ...items].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="flex items-center gap-3 shrink-0">
              <div className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center">
                <Icon className="w-3.5 h-3.5" />
              </div>
              <span className="whitespace-nowrap">{item.text}</span>
              <span className="text-white/40">✦</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
