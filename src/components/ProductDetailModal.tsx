import React, { useState, useMemo } from 'react';
import { 
  X, 
  Minus, 
  Plus, 
  ShoppingBag, 
  Check, 
  Star, 
  Citrus, 
  Flame 
} from 'lucide-react';
import { Product, ProductSize, AddOnOption, CartItem, Language } from '../types';
import { translations } from '../i18n/translations';

interface ProductDetailModalProps {
  product: Product;
  lang: Language;
  onClose: () => void;
  onAddToCart: (item: CartItem) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  lang,
  onClose,
  onAddToCart
}) => {
  const t = translations[lang];

  // Default selections
  const [selectedSize, setSelectedSize] = useState<ProductSize>(
    product.sizes[0] || { id: 'M', nameAr: 'وسط', nameEn: 'Medium', volume: '500 ml', priceDiff: 0 }
  );
  const [sugarLevel, setSugarLevel] = useState<'0%' | '25%' | '50%' | '100%'>(
    product.allowedSugarLevels ? product.allowedSugarLevels[1] || '50%' : '50%'
  );
  const [iceLevel, setIceLevel] = useState<'none' | 'light' | 'normal'>(
    product.allowedIceLevels ? product.allowedIceLevels[1] || 'normal' : 'normal'
  );
  const [selectedAddOns, setSelectedAddOns] = useState<AddOnOption[]>([]);
  const [specialNotes, setSpecialNotes] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isSuccessAnimated, setIsSuccessAnimated] = useState(false);

  // Unit Price Calculation
  const unitPrice = useMemo(() => {
    let p = product.basePrice + (selectedSize.priceDiff || 0);
    selectedAddOns.forEach(a => {
      p += a.price;
    });
    return p;
  }, [product.basePrice, selectedSize, selectedAddOns]);

  const totalPrice = unitPrice * quantity;

  const toggleAddOn = (addon: AddOnOption) => {
    if (selectedAddOns.some(a => a.id === addon.id)) {
      setSelectedAddOns(selectedAddOns.filter(a => a.id !== addon.id));
    } else {
      setSelectedAddOns([...selectedAddOns, addon]);
    }
  };

  const handleAddToCart = () => {
    const cartItem: CartItem = {
      id: `ci-${Date.now()}`,
      productId: product.id,
      productNameAr: product.nameAr,
      productNameEn: product.nameEn,
      productImage: product.image,
      size: selectedSize,
      sugarLevel,
      iceLevel,
      selectedAddOns,
      specialNotes: specialNotes.trim() || undefined,
      unitPrice,
      quantity,
      totalPrice
    };

    setIsSuccessAnimated(true);
    setTimeout(() => {
      onAddToCart(cartItem);
      setIsSuccessAnimated(false);
      onClose();
    }, 450);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div 
        className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border border-slate-100 relative my-6 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rtl:right-auto rtl:left-4 z-20 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md text-slate-700 hover:bg-slate-100 flex items-center justify-center shadow-md transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          
          {/* Header Image and Meta */}
          <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
            <div className="product-detail__photo w-full sm:w-36 h-36 rounded-2xl overflow-hidden bg-orange-50 shrink-0 relative border border-orange-100 shadow-sm">
              {product.image ? (
                <img
                  src={product.image}
                  alt={lang === 'ar' ? product.nameAr : product.nameEn}
                  className="product-detail__photo-image w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-orange-400">
                  <Citrus className="w-12 h-12" />
                </div>
              )}
            </div>

            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-2">
                {product.isBestSeller && (
                  <span className="px-2 py-0.5 rounded-md bg-orange-100 text-orange-700 text-[10px] font-extrabold flex items-center gap-1">
                    <Flame className="w-3 h-3 fill-current" />
                    <span>{t.bestSellerBadge}</span>
                  </span>
                )}
                <div className="flex items-center gap-1 text-xs text-amber-500 font-bold">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>{product.rating.toFixed(1)}</span>
                  <span className="text-slate-400 font-normal">({product.reviewsCount})</span>
                </div>
                {product.calories > 0 && (
                  <span className="text-[11px] text-slate-400 font-medium">
                    · {product.calories} {t.calories}
                  </span>
                )}
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                {lang === 'ar' ? product.nameAr : product.nameEn}
              </h2>

              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                {lang === 'ar' ? product.descriptionAr : product.descriptionEn}
              </p>
            </div>
          </div>

          {/* Size Selection */}
          {product.sizes.length > 0 && (
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <label className="text-xs font-extrabold text-slate-800 block">
                {t.selectSize}
              </label>
              <div className="grid grid-cols-3 gap-3">
                {product.sizes.map((s) => {
                  const isSelected = selectedSize.id === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSelectedSize(s)}
                      className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                        isSelected
                          ? 'border-orange-500 bg-orange-50 shadow-sm ring-2 ring-orange-400/30'
                          : 'border-slate-200 hover:border-orange-200 bg-white'
                      }`}
                    >
                      <span className="font-extrabold text-xs text-slate-900 block">
                        {lang === 'ar' ? s.nameAr : s.nameEn}
                      </span>
                      <span className="text-[11px] font-bold text-orange-600 block mt-0.5">
                        {s.priceDiff > 0 ? `+${s.priceDiff} ${t.currency}` : (lang === 'ar' ? 'السعر الأساسي' : 'Base')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Sugar Sweetness Selector */}
          {product.allowedSugarLevels && product.allowedSugarLevels.length > 0 && (
            <div className="space-y-3 pt-3 border-t border-slate-100">
              <label className="text-xs font-extrabold text-slate-800 block">
                {t.selectSugar}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {product.allowedSugarLevels.map((lvl) => {
                  const isSelected = sugarLevel === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setSugarLevel(lvl)}
                      className={`p-2.5 rounded-xl border text-center text-xs font-bold transition-all cursor-pointer ${
                        isSelected
                          ? 'border-orange-500 bg-orange-50 text-orange-700 shadow-xs'
                          : 'border-slate-200 text-slate-700 hover:border-orange-200'
                      }`}
                    >
                      {lvl === '0%' ? t.sugar0 : lvl === '25%' ? t.sugar25 : lvl === '50%' ? t.sugar50 : t.sugar100}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Ice Level Selector */}
          {product.allowedIceLevels && product.allowedIceLevels.length > 0 && (
            <div className="space-y-3 pt-3 border-t border-slate-100">
              <label className="text-xs font-extrabold text-slate-800 block">
                {t.selectIce}
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {product.allowedIceLevels.map((ice) => {
                  const isSelected = iceLevel === ice;
                  return (
                    <button
                      key={ice}
                      type="button"
                      onClick={() => setIceLevel(ice)}
                      className={`p-2.5 rounded-xl border text-center text-xs font-bold transition-all cursor-pointer ${
                        isSelected
                          ? 'border-sky-500 bg-sky-50 text-sky-800 shadow-xs'
                          : 'border-slate-200 text-slate-700 hover:border-sky-200'
                      }`}
                    >
                      {ice === 'none' ? t.iceNone : ice === 'light' ? t.iceLight : t.iceNormal}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Gourmet Add-ons */}
          {product.availableAddOns && product.availableAddOns.length > 0 && (
            <div className="space-y-3 pt-3 border-t border-slate-100">
              <label className="text-xs font-extrabold text-slate-800 block">
                {t.selectAddOns}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {product.availableAddOns.map((addon) => {
                  const isSelected = selectedAddOns.some(a => a.id === addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddOn(addon)}
                      className={`p-3 rounded-xl border text-start transition-all cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? 'border-amber-500 bg-amber-50/80 shadow-xs'
                          : 'border-slate-200 hover:border-amber-200 bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className={`w-4 h-4 rounded-sm flex items-center justify-center text-[10px] ${
                          isSelected ? 'bg-amber-600 text-white' : 'border border-slate-300'
                        }`}>
                          {isSelected && <Check className="w-3 h-3" />}
                        </span>
                        <span className="text-xs font-bold text-slate-900">
                          {lang === 'ar' ? addon.nameAr : addon.nameEn}
                        </span>
                      </div>
                      <span className="text-xs font-extrabold text-amber-700">
                        +{addon.price} {t.currency}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Barista Notes */}
          <div className="pt-3 border-t border-slate-100">
            <label className="text-xs font-extrabold text-slate-800 block mb-1">
              {t.specialNotes}
            </label>
            <input
              type="text"
              value={specialNotes}
              onChange={(e) => setSpecialNotes(e.target.value)}
              placeholder={t.specialNotesPlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs focus:bg-white focus:border-orange-500 outline-none"
            />
          </div>

        </div>

        {/* Modal Sticky Bottom Action Bar */}
        <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-4">
          
          {/* Quantity Stepper */}
          <div className="flex items-center gap-2.5 bg-white px-2 py-1.5 rounded-xl border border-slate-200 shadow-xs">
            <button
              type="button"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-6 text-center text-sm font-extrabold text-slate-900 tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity(quantity + 1)}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Total & Add To Cart Button */}
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={isSuccessAnimated}
            className={`flex-1 py-3.5 px-6 rounded-2xl text-white font-extrabold text-sm shadow-lg flex items-center justify-between transition-all active:scale-95 cursor-pointer ${
              isSuccessAnimated ? 'bg-emerald-600 shadow-emerald-600/30' : 'bg-orange-600 hover:bg-orange-700 shadow-orange-600/30'
            }`}
          >
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              <span>
                {isSuccessAnimated ? (lang === 'ar' ? 'تمت الإضافة بنجاح!' : 'Added!') : t.addToCart}
              </span>
            </div>

            <span className="flex flex-col items-end">
              <span className="text-[10px] font-bold text-white/80">
                {lang === 'ar' ? 'السعر يتحدث حسب اختياراتك' : 'Live price'}
              </span>
              <span className="text-sm font-black tabular-nums">
                {totalPrice} {t.currency}
              </span>
            </span>
          </button>

        </div>

      </div>
    </div>
  );
};
