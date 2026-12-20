import React, { useState } from 'react';
import { Heart, Plus, Star, Citrus, Flame } from 'lucide-react';
import { Product, Language } from '../types';
import { translations } from '../i18n/translations';

interface ProductCardProps {
  product: Product;
  lang: Language;
  isFavorite: boolean;
  onToggleFavorite: (productId: string) => void;
  onOpenCustomize: (product: Product) => void;
  onQuickAddToCart: (product: Product, origin?: { x: number; y: number }) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  lang,
  isFavorite,
  onToggleFavorite,
  onOpenCustomize,
  onQuickAddToCart
}) => {
  const [imgError, setImgError] = useState(false);
  const t = translations[lang];

  const handleImagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -12;
    e.currentTarget.style.setProperty('--product-tilt-x', `${x.toFixed(2)}deg`);
    e.currentTarget.style.setProperty('--product-tilt-y', `${y.toFixed(2)}deg`);
  };

  const resetImagePointer = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty('--product-tilt-x', '0deg');
    e.currentTarget.style.setProperty('--product-tilt-y', '0deg');
  };

  return (
    <div className="group bg-white rounded-3xl border border-slate-100/90 shadow-sm hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.015] hover:border-orange-200 transition-all duration-300 flex flex-col overflow-hidden relative">
      
      {/* Product Image Area */}
      <div 
        onClick={() => onOpenCustomize(product)}
        onPointerMove={handleImagePointerMove}
        onPointerLeave={resetImagePointer}
        className="product-image-frame relative w-full h-48 sm:h-52 bg-gradient-to-tr from-amber-50 to-orange-50 overflow-hidden cursor-pointer"
      >
        {!imgError && product.image ? (
          <div className="product-card__art">
            <img
              src={product.image}
              alt={lang === 'ar' ? product.nameAr : product.nameEn}
              onError={() => setImgError(true)}
              className="product-card__photo w-full h-full object-cover"
              referrerPolicy="no-referrer"
              loading="lazy"
              draggable={false}
            />
          </div>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-orange-400 bg-orange-50/70">
            <Citrus className="w-14 h-14 mb-2 animate-bounce" />
            <span className="text-xs font-bold text-orange-600">
              {lang === 'ar' ? product.nameAr : product.nameEn}
            </span>
          </div>
        )}

        <span className="product-image-shine" aria-hidden="true" />
        <span className="product-image-hint" aria-hidden="true">{lang === 'ar' ? 'اضغط للتخصيص' : 'Tap to customize'}</span>

        {/* Favorite Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(product.id);
          }}
          className={`absolute top-3 right-3 rtl:right-auto rtl:left-3 w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center transition-transform active:scale-90 shadow-xs cursor-pointer ${
            isFavorite
              ? 'bg-rose-500 text-white'
              : 'bg-white/85 text-slate-600 hover:text-rose-500 hover:bg-white'
          }`}
          title={isFavorite ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>

        {/* Badges */}
        <div className="absolute top-3 left-3 rtl:left-auto rtl:right-3 flex flex-col gap-1.5">
          {product.isBestSeller && (
            <span className="px-2.5 py-1 rounded-lg bg-orange-600/95 backdrop-blur-xs text-white text-[11px] font-extrabold tracking-wide shadow-xs flex items-center gap-1">
              <Flame className="w-3 h-3 fill-current" />
              <span>{t.bestSellerBadge}</span>
            </span>
          )}
          {product.isNew && (
            <span className="px-2.5 py-1 rounded-lg bg-lime-600/95 backdrop-blur-xs text-white text-[11px] font-extrabold tracking-wide shadow-xs">
              {t.newBadge}
            </span>
          )}
        </div>

        {/* Calories Chip */}
        {product.calories > 0 && (
          <div className="absolute bottom-2.5 left-3 rtl:left-auto rtl:right-3 px-2 py-0.5 rounded-md bg-black/50 backdrop-blur-xs text-white text-[10px] font-medium">
            <span className="tabular-nums">{product.calories}</span> {t.calories}
          </div>
        )}
      </div>

      {/* Product Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        
        <div>
          {/* Rating */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1.5">
            <div className="flex items-center text-amber-500">
              <Star className="w-3.5 h-3.5 fill-current" />
            </div>
            <span className="font-bold text-slate-800 tabular-nums">{product.rating.toFixed(1)}</span>
            <span className="text-slate-400">·</span>
            <span className="text-[11px] text-slate-400 tabular-nums">({product.reviewsCount})</span>
          </div>

          {/* Title */}
          <h3 
            onClick={() => onOpenCustomize(product)}
            className="font-extrabold text-base text-slate-900 group-hover:text-orange-600 transition-colors line-clamp-1 cursor-pointer"
          >
            {lang === 'ar' ? product.nameAr : product.nameEn}
          </h3>

          {/* Description */}
          <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
            {lang === 'ar' ? product.descriptionAr : product.descriptionEn}
          </p>
        </div>

        {/* Footer: Price & Add-To-Cart */}
        <div className="pt-4 mt-2 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <span className="text-xs text-slate-400 block -mb-0.5">
              {lang === 'ar' ? 'السعر يبدأ من' : 'Starting at'}
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-black text-slate-900 tabular-nums">
                {product.basePrice}
              </span>
              <span className="text-xs font-bold text-orange-600">
                {t.currency}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Quick Add with defaults */}
            <button
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                onQuickAddToCart(product, {
                  x: rect.left + rect.width / 2,
                  y: rect.top + rect.height / 2
                });
              }}
              className="p-2.5 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-600 hover:text-orange-700 transition-colors cursor-pointer"
              title={lang === 'ar' ? 'إضافة سريعة' : 'Quick add'}
            >
              <Plus className="w-4 h-4" />
            </button>

            {/* Customize / Select button */}
            <button
              onClick={() => onOpenCustomize(product)}
              className="px-3.5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 active:scale-95 text-white text-xs font-bold shadow-xs hover:shadow-md transition-all cursor-pointer whitespace-nowrap"
            >
              {t.customization}
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
