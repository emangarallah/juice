import React from 'react';
import { Citrus, Phone, MessageSquare, MapPin, Heart, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../i18n/translations';
import { storeService } from '../services/storeService';

interface FooterProps {
  lang: Language;
  onNavigateMenu: () => void;
  onNavigateMix: () => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onNavigateMenu,
  onNavigateMix,
  onOpenAdmin
}) => {
  const t = translations[lang];
  const settings = storeService.getSettings();

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-24 lg:pb-16 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-900">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-orange-600 flex items-center justify-center text-white font-black shadow-md shadow-orange-600/30">
                <Citrus className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <span className="font-extrabold text-xl text-white block">
                  {lang === 'ar' ? 'عصير تايم' : 'JUICE TIME'}
                </span>
                <span className="text-[11px] font-bold text-orange-400">
                  {lang === 'ar' ? 'انتعاشك يبدأ من هنا' : 'Your Refreshment Starts Here'}
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              {lang === 'ar'
                ? 'علامة رائدة في تقديم العصائر والسموذي والخلطات الطبيعية 100% المعصورة على البارد يومياً بأعلى معايير النظافة والجودة.'
                : 'A leading premium destination for 100% cold-pressed fresh juices, signature smoothies and interactive custom mixes prepared to order.'}
            </p>

            <div className="flex items-center gap-3 pt-2 text-xs font-bold text-slate-300">
              <a
                href={`https://wa.me/${settings.whatsappPhone.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-emerald-950 hover:text-emerald-400 border border-slate-800 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-500" />
                <span>واتساب</span>
              </a>

              <a
                href={`tel:${settings.contactPhone}`}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-orange-950 hover:text-orange-400 border border-slate-800 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-orange-500" />
                <span className="tabular-nums">{settings.contactPhone}</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">
              {lang === 'ar' ? 'روابط سريعة' : 'Quick Links'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={onNavigateMenu} className="hover:text-orange-400 transition-colors cursor-pointer">
                  {t.navMenu}
                </button>
              </li>
              <li>
                <button onClick={onNavigateMix} className="hover:text-orange-400 transition-colors cursor-pointer flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-orange-500" />
                  <span>{t.mixStudioTitle}</span>
                </button>
              </li>
              <li>
                <a href="#special-offers" className="hover:text-orange-400 transition-colors">
                  {lang === 'ar' ? 'العروض الخاصة' : 'Special Offers'}
                </a>
              </li>
              <li>
                <button onClick={onOpenAdmin} className="text-slate-500 hover:text-slate-300 transition-colors cursor-pointer text-[11px]">
                  {t.adminTitle}
                </button>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">
              {lang === 'ar' ? 'الأقسام' : 'Categories'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>{lang === 'ar' ? 'العصائر الطازجة' : 'Fresh Juices'}</li>
              <li>{lang === 'ar' ? 'الكوكتيلات الملكية' : 'Signature Cocktails'}</li>
              <li>{lang === 'ar' ? 'السموذي المثلج' : 'Chilled Smoothies'}</li>
              <li>{lang === 'ar' ? 'سلطات الفواكه' : 'Fruit Salads'}</li>
              <li>{lang === 'ar' ? 'بوكسات الجمعات' : 'Gathering Boxes'}</li>
            </ul>
          </div>

          {/* Working Hours */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">
              {lang === 'ar' ? 'أوقات العمل' : 'Opening Hours'}
            </h4>
            <p className="text-xs leading-relaxed text-slate-400">
              {lang === 'ar' ? 'نستقبل طلباتكم يومياً على مدار الأسبوع من 08:00 صباحاً حتى 02:30 بعد منتصف الليل.' : 'Open daily 7 days a week from 08:00 AM to 02:30 AM for delivery & pickup.'}
            </p>
            <div className="pt-2 text-[11px] font-bold text-orange-400 flex items-center gap-1">
              <span>●</span>
              <span>{lang === 'ar' ? 'جميع فروعنا جاهزة لخدمتكم' : 'All branches ready to serve'}</span>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {lang === 'ar' ? 'عصير تايم (JUICE TIME). جميع الحقوق محفوظة.' : 'JUICE TIME. All rights reserved.'}
          </p>

          <p className="flex items-center gap-1 text-[11px]">
            <span>{lang === 'ar' ? 'صُنع بكل حب وانتعاش' : 'Crafted with passion & freshness'}</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" />
          </p>
        </div>

      </div>
    </footer>
  );
};
