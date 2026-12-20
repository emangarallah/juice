import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  Tag, 
  ShoppingBag, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft,
  Truck,
  Edit2
} from 'lucide-react';
import { CartItem, Language } from '../types';
import { translations } from '../i18n/translations';
import { storeService } from '../services/storeService';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  lang: Language;
  onUpdateQuantity: (cartItemId: string, newQty: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onEditCustomMix?: (item: CartItem) => void;
  onProceedToCheckout: (discountAmount: number, couponCode?: string) => void;
  onExploreMenu: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  lang,
  onUpdateQuantity,
  onRemoveItem,
  onEditCustomMix,
  onProceedToCheckout,
  onExploreMenu
}) => {
  const t = translations[lang];
  const settings = storeService.getSettings();
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>('JUICE20');
  const [couponDiscount, setCouponDiscount] = useState<number>(0);
  const [couponMessage, setCouponMessage] = useState<{ text: string; isError: boolean } | null>(null);

  // Subtotal calculation
  const subtotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);

  // Re-calculate coupon discount when subtotal changes
  React.useEffect(() => {
    if (appliedCoupon && subtotal > 0) {
      const res = storeService.validateCoupon(appliedCoupon, subtotal);
      if (res.valid) {
        setCouponDiscount(res.discount);
      } else {
        setAppliedCoupon(null);
        setCouponDiscount(0);
      }
    } else {
      setCouponDiscount(0);
    }
  }, [subtotal, appliedCoupon]);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;

    const res = storeService.validateCoupon(couponCode, subtotal);
    if (res.valid) {
      setAppliedCoupon(res.coupon!.code);
      setCouponDiscount(res.discount);
      setCouponMessage({
        text: lang === 'ar' ? res.messageAr : res.messageEn,
        isError: false
      });
      setCouponCode('');
    } else {
      setCouponMessage({
        text: lang === 'ar' ? res.messageAr : res.messageEn,
        isError: true
      });
    }
  };

  const isFreeDelivery = subtotal >= settings.freeDeliveryThreshold;
  const deliveryFee = isFreeDelivery ? 0 : settings.deliveryFee;
  const grandTotal = Math.max(0, subtotal - couponDiscount + (subtotal > 0 ? deliveryFee : 0));
  const remainingForFreeDelivery = Math.max(0, settings.freeDeliveryThreshold - subtotal);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-fade-in">
      
      {/* Background backdrop click to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Cart Drawer Panel */}
      <div 
        className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10 transition-transform duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Drawer Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900">
                {t.cartTitle}
              </h2>
              <span className="text-xs text-slate-500 tabular-nums">
                {cart.length} {lang === 'ar' ? 'أصناف مختارة' : 'items selected'}
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Delivery Visual Progress Bar */}
        {cart.length > 0 && (
          <div className="bg-amber-50/90 border-b border-amber-100 px-5 py-3">
            <div className="flex items-center justify-between text-xs font-bold text-amber-900 mb-1.5">
              <span className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-orange-600" />
                <span>
                  {isFreeDelivery 
                    ? t.freeDeliveryEligible 
                    : t.freeDeliveryRemaining.replace('{amount}', remainingForFreeDelivery.toString())}
                </span>
              </span>
              <span className="tabular-nums">
                {Math.min(100, Math.round((subtotal / settings.freeDeliveryThreshold) * 100))}%
              </span>
            </div>
            <div className="w-full h-1.5 bg-amber-200/70 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-orange-500 to-lime-500 transition-all duration-500"
                style={{ width: `${Math.min(100, (subtotal / settings.freeDeliveryThreshold) * 100)}%` }}
              />
            </div>
          </div>
        )}

        {/* Drawer Scrollable Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-20 h-20 rounded-3xl bg-orange-50 text-orange-400 flex items-center justify-center">
                <ShoppingBag className="w-10 h-10 animate-pulse" />
              </div>
              <h3 className="font-extrabold text-lg text-slate-900">
                {t.emptyCartTitle}
              </h3>
              <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                {t.emptyCartSubtitle}
              </p>
              <button
                onClick={() => {
                  onClose();
                  onExploreMenu();
                }}
                className="px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
              >
                {t.exploreMenu}
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-orange-200 transition-colors space-y-3"
              >
                <div className="flex items-start gap-3">
                  
                  {/* Thumbnail */}
                  <div className="w-16 h-16 rounded-xl bg-orange-50 overflow-hidden shrink-0 border border-orange-100">
                    <img
                      src={item.productImage}
                      alt={lang === 'ar' ? item.productNameAr : item.productNameEn}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <h4 className="font-extrabold text-sm text-slate-900 truncate">
                        {lang === 'ar' ? item.productNameAr : item.productNameEn}
                      </h4>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-slate-400 hover:text-rose-500 p-1 rounded-lg transition-colors cursor-pointer"
                        title={t.delete}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Customization Pills */}
                    <div className="flex flex-wrap gap-1 mt-1">
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                        {lang === 'ar' ? item.size.nameAr : item.size.nameEn}
                      </span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-amber-50 text-amber-800">
                        {item.sugarLevel} {lang === 'ar' ? 'سكر' : 'Sugar'}
                      </span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-sky-50 text-sky-800">
                        {item.iceLevel === 'none' ? (lang === 'ar' ? 'بدون ثلج' : 'No ice') : (lang === 'ar' ? 'ثلج' : 'Ice')}
                      </span>
                      {item.isCustomMix && (
                        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 flex items-center gap-1">
                          <Sparkles className="w-2.5 h-2.5" />
                          <span>{lang === 'ar' ? 'خلطة مخصصة' : 'Custom Mix'}</span>
                        </span>
                      )}
                    </div>

                    {/* Add-ons list if any */}
                    {item.selectedAddOns.length > 0 && (
                      <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">
                        + {item.selectedAddOns.map(a => lang === 'ar' ? a.nameAr : a.nameEn).join(', ')}
                      </p>
                    )}

                    {/* Special Notes if any */}
                    {item.specialNotes && (
                      <p className="text-[10px] text-orange-700 italic mt-0.5 line-clamp-1">
                        "{item.specialNotes}"
                      </p>
                    )}
                  </div>
                </div>

                {/* Card Item Stepper & Price */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    {/* Stepper */}
                    <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg p-0.5">
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="w-6 h-6 flex items-center justify-center text-slate-600 hover:text-slate-900 rounded-md hover:bg-white cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-xs font-bold text-slate-900 tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="w-6 h-6 flex items-center justify-center text-slate-600 hover:text-slate-900 rounded-md hover:bg-white cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Edit Custom Mix Button if applicable */}
                    {item.isCustomMix && onEditCustomMix && (
                      <button
                        onClick={() => onEditCustomMix(item)}
                        className="text-[11px] text-orange-600 hover:underline flex items-center gap-1 cursor-pointer font-bold px-1.5"
                      >
                        <Edit2 className="w-3 h-3" />
                        <span>{t.edit}</span>
                      </button>
                    )}
                  </div>

                  {/* Price */}
                  <div className="text-end">
                    <span className="text-sm font-black text-slate-900 tabular-nums">
                      {item.totalPrice}
                    </span>
                    <span className="text-[11px] font-bold text-orange-600 ms-1">
                      {t.currency}
                    </span>
                  </div>
                </div>

              </div>
            ))
          )}
        </div>

        {/* Drawer Bottom: Coupons & Checkout Summary */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-slate-200 bg-slate-50/80 space-y-4">
            
            {/* Coupon Code Section */}
            <div>
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder={t.couponPlaceholder}
                    className="w-full pl-8 pr-3 py-2 text-xs font-bold uppercase rounded-xl border border-slate-200 bg-white focus:border-orange-500 outline-none"
                  />
                  <Tag className="w-3.5 h-3.5 text-slate-400 absolute top-1/2 -translate-y-1/2 left-2.5 rtl:left-auto rtl:right-2.5 pointer-events-none" />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
                >
                  {t.applyCoupon}
                </button>
              </form>

              {/* Coupon message */}
              {couponMessage && (
                <p className={`text-[11px] font-semibold mt-1.5 ${couponMessage.isError ? 'text-rose-600' : 'text-emerald-600'}`}>
                  {couponMessage.text}
                </p>
              )}

              {appliedCoupon && !couponMessage && (
                <div className="flex items-center justify-between text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg mt-1.5">
                  <span>كوبون مفعّل: {appliedCoupon}</span>
                  <span className="tabular-nums">-{couponDiscount} {t.currency}</span>
                </div>
              )}
            </div>

            {/* Price Calculations */}
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-slate-600">
                <span>{t.subtotal}</span>
                <span className="font-bold text-slate-900 tabular-nums">{subtotal} {t.currency}</span>
              </div>

              {couponDiscount > 0 && (
                <div className="flex items-center justify-between text-emerald-600 font-bold">
                  <span>{t.discount} ({appliedCoupon})</span>
                  <span className="tabular-nums">-{couponDiscount} {t.currency}</span>
                </div>
              )}

              <div className="flex items-center justify-between text-slate-600">
                <span>{t.deliveryFee}</span>
                <span className={`font-bold tabular-nums ${deliveryFee === 0 ? 'text-lime-700' : 'text-slate-900'}`}>
                  {deliveryFee === 0 ? (lang === 'ar' ? 'مجاني' : 'Free') : `${deliveryFee} ${t.currency}`}
                </span>
              </div>

              <div className="flex items-center justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-200">
                <span>{t.finalTotal}</span>
                <span className="text-xl text-orange-600 tabular-nums">
                  {grandTotal} {t.currency}
                </span>
              </div>
            </div>

            {/* Checkout Action Button */}
            <button
              onClick={() => onProceedToCheckout(couponDiscount, appliedCoupon || undefined)}
              className="w-full py-4 rounded-2xl bg-orange-600 hover:bg-orange-700 active:scale-98 text-white font-black text-sm shadow-xl shadow-orange-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span>{t.proceedToCheckout}</span>
              <ArrowIcon className="w-4 h-4" />
            </button>

          </div>
        )}

      </div>
    </div>
  );
};
