import React from 'react';
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  User, 
  ShieldCheck, 
  Globe, 
  Sparkles,
  Citrus
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../i18n/translations';

interface HeaderProps {
  lang: Language;
  onToggleLang: () => void;
  cartCount: number;
  favoritesCount: number;
  onOpenCart: () => void;
  onOpenFavorites: () => void;
  onOpenAccount: () => void;
  onOpenAdmin: () => void;
  isAdminMode: boolean;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onNavigateToMix: () => void;
  onNavigateHome: () => void;
  onNavigateMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLang,
  cartCount,
  favoritesCount,
  onOpenCart,
  onOpenFavorites,
  onOpenAccount,
  onOpenAdmin,
  isAdminMode,
  searchQuery,
  onSearchChange,
  onNavigateToMix,
  onNavigateHome,
  onNavigateMenu
}) => {
  const t = translations[lang];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-orange-100 shadow-xs transition-colors">
      {/* Top micro announcement bar */}
      <div className="bg-gradient-to-r from-orange-500 via-amber-500 to-lime-600 text-white text-xs py-1.5 px-4 text-center font-medium flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
        <span>
          {lang === 'ar' 
            ? 'خصم 20% على طلبك الأول عبر الكود JUICE20 | توصيل مجاني للطلبات فوق 75 ر.س' 
            : 'Get 20% OFF your first order with code JUICE20 | Free delivery on orders over 75 SAR'}
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Brand Logo Zone */}
          <button 
            onClick={onNavigateHome}
            className="flex items-center gap-3 text-start group cursor-pointer focus:outline-none"
            title="JUICE TIME"
          >
            <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-tr from-orange-600 to-amber-400 flex items-center justify-center shadow-md shadow-orange-500/20 group-hover:scale-105 transition-transform duration-200">
              <Citrus className="w-7 h-7 text-white animate-pulse-glow" />
              <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-lime-500 border-2 border-white flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
              </div>
            </div>
            
            <div className="flex flex-col">
              <div className="flex items-baseline gap-1.5">
                <span className="font-extrabold text-2xl tracking-tight text-slate-900 group-hover:text-orange-600 transition-colors">
                  {lang === 'ar' ? 'عصير تايم' : 'JUICE TIME'}
                </span>
                <span className="text-xs font-semibold text-orange-600 uppercase tracking-widest hidden sm:inline">
                  {lang === 'ar' ? 'JUICE TIME' : 'عصير تايم'}
                </span>
              </div>
              <span className="text-[11px] font-medium text-emerald-800 -mt-0.5 hidden sm:inline">
                {lang === 'ar' ? 'عصائر طبيعية فريش 100%' : '100% Fresh Cold-Pressed'}
              </span>
            </div>
          </button>

          {/* Search Input Bar (Visible on tablet & desktop) */}
          <div className="hidden md:flex flex-1 max-w-md mx-2">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 bg-slate-50/80 text-sm focus:bg-white focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all placeholder:text-slate-400"
              />
              <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 left-3 rtl:left-auto rtl:right-3 pointer-events-none" />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute top-1/2 -translate-y-1/2 right-3 rtl:right-auto rtl:left-3 text-xs text-slate-400 hover:text-slate-600 px-1 py-0.5 rounded-md"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Quick Nav Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-700">
            <button 
              onClick={onNavigateHome}
              className="hover:text-orange-600 transition-colors cursor-pointer py-1"
            >
              {t.navHome}
            </button>
            <button 
              onClick={onNavigateMenu}
              className="hover:text-orange-600 transition-colors cursor-pointer py-1"
            >
              {t.navMenu}
            </button>
            <button 
              onClick={onNavigateToMix}
              className="flex items-center gap-1.5 text-orange-600 hover:text-orange-700 font-bold px-3 py-1.5 rounded-lg bg-orange-50 hover:bg-orange-100 transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>{t.navMixStudio}</span>
            </button>
          </nav>

          {/* Actions & Utilities Zone */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Language Switcher */}
            <button
              onClick={onToggleLang}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer"
              title="تغيير اللغة / Change Language"
            >
              <Globe className="w-4 h-4 text-orange-600" />
              <span>{lang === 'ar' ? 'English' : 'عربي'}</span>
            </button>

            {/* Admin Toggle Button */}
            <button
              onClick={onOpenAdmin}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                isAdminMode 
                  ? 'bg-emerald-600 text-white shadow-sm hover:bg-emerald-700' 
                  : 'text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 border border-slate-200'
              }`}
              title={isAdminMode ? t.switchRoleToCustomer : t.switchRoleToAdmin}
            >
              <ShieldCheck className="w-4 h-4" />
              <span className="hidden sm:inline">
                {isAdminMode ? (lang === 'ar' ? 'لوحة المدير ✓' : 'Admin Panel ✓') : (lang === 'ar' ? 'المدير' : 'Admin')}
              </span>
            </button>

            {/* Favorites Icon */}
            <button
              onClick={onOpenFavorites}
              className="relative p-2.5 rounded-xl text-slate-700 hover:bg-orange-50 hover:text-orange-600 border border-slate-200 transition-colors cursor-pointer"
              title={t.navFavorites}
            >
              <Heart className="w-5 h-5" />
              {favoritesCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 rtl:-right-auto rtl:-left-1.5 min-w-[20px] h-5 px-1 bg-rose-500 text-white text-[11px] font-bold rounded-full flex items-center justify-center shadow-xs">
                  {favoritesCount}
                </span>
              )}
            </button>

            {/* Customer Account */}
            <button
              onClick={onOpenAccount}
              className="hidden sm:flex items-center gap-1.5 p-2.5 rounded-xl text-slate-700 hover:bg-orange-50 hover:text-orange-600 border border-slate-200 transition-colors cursor-pointer"
              title={t.navAccount}
            >
              <User className="w-5 h-5" />
            </button>

            {/* Shopping Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-md shadow-orange-600/20 active:scale-95 transition-all cursor-pointer"
              title={t.navCart}
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="hidden sm:inline">{t.navCart}</span>
              <span className="min-w-[22px] h-[22px] px-1 bg-white text-orange-700 text-xs font-extrabold rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            </button>
          </div>

        </div>

        {/* Mobile Search Bar (under header for small screens) */}
        <div className="md:hidden pb-3 pt-1">
          <div className="relative w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:bg-white focus:border-orange-500 outline-none placeholder:text-slate-400"
            />
            <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 left-3 rtl:left-auto rtl:right-3 pointer-events-none" />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute top-1/2 -translate-y-1/2 right-3 rtl:right-auto rtl:left-3 text-xs text-slate-400 px-1 py-0.5"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
