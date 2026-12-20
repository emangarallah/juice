import React from 'react';
import { Home, Utensils, Sparkles, Heart, User, ShoppingBag } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../i18n/translations';

interface BottomNavProps {
  lang: Language;
  activeTab: 'home' | 'menu' | 'mix' | 'favorites' | 'account';
  onSelectTab: (tab: 'home' | 'menu' | 'mix' | 'favorites' | 'account') => void;
  cartCount: number;
  onOpenCart: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  lang,
  activeTab,
  onSelectTab,
  cartCount,
  onOpenCart
}) => {
  const t = translations[lang];

  return (
    <>
      {/* Floating Cart Button for Mobile when cart has items */}
      {cartCount > 0 && (
        <aside 
          aria-label={t.navCart}
          className="fixed bottom-20 left-4 right-4 z-40 lg:hidden flex justify-center pointer-events-none"
        >
          <button
            onClick={onOpenCart}
            className="pointer-events-auto w-full max-w-sm bg-gradient-to-r from-orange-600 to-amber-600 text-white p-3.5 rounded-2xl shadow-xl shadow-orange-600/30 flex items-center justify-between active:scale-98 transition-transform font-bold text-sm cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
                <ShoppingBag className="w-4 h-4 text-white" />
              </div>
              <span>{t.navCart}</span>
              <span className="bg-white text-orange-600 text-xs px-2 py-0.5 rounded-full font-extrabold">
                {cartCount}
              </span>
            </div>
            <span className="text-xs bg-black/15 px-3 py-1.5 rounded-xl text-white/95">
              {lang === 'ar' ? 'عرض السلة ←' : 'View Cart →'}
            </span>
          </button>
        </aside>
      )}

      {/* Bottom Navigation Bar */}
      <nav 
        aria-label="Mobile Navigation"
        className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200/80 shadow-lg lg:hidden"
      >
        <div className="grid grid-cols-5 items-center h-16 max-w-md mx-auto px-2">
          
          {/* Home */}
          <button
            onClick={() => onSelectTab('home')}
            className={`flex flex-col items-center justify-center w-full h-full cursor-pointer transition-colors ${
              activeTab === 'home' ? 'text-orange-600' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[10px] font-semibold tracking-tight mt-1">
              {t.navHome}
            </span>
          </button>

          {/* Menu */}
          <button
            onClick={() => onSelectTab('menu')}
            className={`flex flex-col items-center justify-center w-full h-full cursor-pointer transition-colors ${
              activeTab === 'menu' ? 'text-orange-600' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Utensils className="w-5 h-5" />
            <span className="text-[10px] font-semibold tracking-tight mt-1">
              {t.navMenu}
            </span>
          </button>

          {/* Mix Your Own Juice - Centerpiece */}
          <button
            onClick={() => onSelectTab('mix')}
            className="flex flex-col items-center justify-center w-full h-full -mt-4 cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-orange-600 to-amber-400 text-white flex items-center justify-center shadow-lg shadow-orange-500/30 group-active:scale-95 transition-transform">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <span className="text-[10px] font-bold text-orange-600 tracking-tight mt-1">
              {t.navMixStudio}
            </span>
          </button>

          {/* Favorites */}
          <button
            onClick={() => onSelectTab('favorites')}
            className={`flex flex-col items-center justify-center w-full h-full cursor-pointer transition-colors ${
              activeTab === 'favorites' ? 'text-orange-600' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Heart className="w-5 h-5" />
            <span className="text-[10px] font-semibold tracking-tight mt-1">
              {t.navFavorites}
            </span>
          </button>

          {/* Account */}
          <button
            onClick={() => onSelectTab('account')}
            className={`flex flex-col items-center justify-center w-full h-full cursor-pointer transition-colors ${
              activeTab === 'account' ? 'text-orange-600' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-[10px] font-semibold tracking-tight mt-1">
              {t.navAccount}
            </span>
          </button>

        </div>
      </nav>
    </>
  );
};
