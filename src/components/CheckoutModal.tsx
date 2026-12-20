import React, { useState } from 'react';
import { 
  X, 
  MapPin, 
  Store, 
  Banknote, 
  CheckCircle2, 
  Clock, 
  Truck, 
  ShieldCheck, 
  ChevronRight, 
  ChevronLeft,
  AlertCircle,
  MessageCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CartItem, Order, Language, Branch } from '../types';
import { translations } from '../i18n/translations';
import { storeService } from '../services/storeService';
import { BlenderPreparationAnimation } from './BlenderPreparationAnimation';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  discountAmount: number;
  couponCode?: string;
  lang: Language;
  onOrderCreated: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cart,
  discountAmount,
  couponCode,
  lang,
  onOrderCreated
}) => {
  const t = translations[lang];
  const settings = storeService.getSettings();
  const branches = storeService.getBranches();
  const user = storeService.getUser();

  const [deliveryType, setDeliveryType] = useState<'delivery' | 'pickup'>('delivery');
  const [selectedBranchId, setSelectedBranchId] = useState<string>(branches[0]?.id || 'branch-1');
  const [customerName, setCustomerName] = useState(user.name || '');
  const [customerPhone, setCustomerPhone] = useState(user.phone || '');
  const [city, setCity] = useState(user.city || (lang === 'ar' ? 'الرياض' : 'Riyadh'));
  const [district, setDistrict] = useState(user.district || (lang === 'ar' ? 'حطين' : 'Hittin'));
  const [addressDetails, setAddressDetails] = useState(user.addressDetails || '');
  const [deliveryNotes, setDeliveryNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cash_on_delivery' | 'pay_at_branch'>('cash_on_delivery');
  
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
  const isFreeDelivery = deliveryType === 'pickup' || subtotal >= settings.freeDeliveryThreshold;
  const deliveryFee = deliveryType === 'pickup' ? 0 : (isFreeDelivery ? 0 : settings.deliveryFee);
  const grandTotal = Math.max(0, subtotal - discountAmount + deliveryFee);

  const whatsappPhone = (settings.whatsappPhone || '').replace(/\D/g, '');
  const isDemoWhatsappNumber = whatsappPhone === '966500123456';
  const canSendOrderToWhatsApp = whatsappPhone.length >= 8 && !isDemoWhatsappNumber;

  const handleSendOrderToWhatsApp = () => {
    if (!confirmedOrder || !canSendOrderToWhatsApp) return;

    const itemLines = confirmedOrder.items.map((item, index) => {
      const addOns = item.selectedAddOns.map(addOn => addOn.nameAr).join('، ');
      return [
        `${index + 1}) ${item.productNameAr}`,
        `   الحجم: ${item.size.nameAr} (${item.size.volume})`,
        `   الكمية: ${item.quantity}`,
        `   السكر: ${item.sugarLevel} | الثلج: ${item.iceLevel}`,
        addOns ? `   الإضافات: ${addOns}` : '',
        item.specialNotes ? `   ملاحظات: ${item.specialNotes}` : '',
        `   السعر: ${item.totalPrice} ${settings.currencyAr}`
      ].filter(Boolean).join('\n');
    });

    const message = [
      `طلب جديد من ${settings.storeNameAr}`,
      `رقم الطلب: ${confirmedOrder.orderNumber}`,
      `العميل: ${confirmedOrder.customerName}`,
      `رقم العميل: ${confirmedOrder.customerPhone}`,
      '',
      'تفاصيل الطلب:',
      ...itemLines,
      '',
      `طريقة الاستلام: ${confirmedOrder.deliveryType === 'delivery' ? 'توصيل' : 'استلام من الفرع'}`,
      `العنوان / الفرع: ${confirmedOrder.addressDetails}`,
      confirmedOrder.deliveryNotes ? `تعليمات: ${confirmedOrder.deliveryNotes}` : '',
      `الإجمالي: ${confirmedOrder.total} ${settings.currencyAr}`
    ].filter(Boolean).join('\n');

    const url = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Validation
    if (!customerName.trim() || !customerPhone.trim()) {
      setErrorMessage(lang === 'ar' ? 'يرجى إدخال اسم العميل ورقم الجوال للتواصل.' : 'Please enter full name and phone number.');
      return;
    }

    if (deliveryType === 'delivery') {
      if (!city.trim() || !district.trim() || !addressDetails.trim()) {
        setErrorMessage(lang === 'ar' ? 'يرجى استكمال بيانات العنوان التفصيلي للتوصيل.' : 'Please provide complete delivery address details.');
        return;
      }
    } else {
      if (!selectedBranchId) {
        setErrorMessage(lang === 'ar' ? 'يرجى اختيار الفرع المراد الاستلام منه.' : 'Please select a pickup branch.');
        return;
      }
    }

    setIsSubmitting(true);

    try {
      const selectedBranch = branches.find(b => b.id === selectedBranchId);

      const order = storeService.createOrder({
        customerId: user.id,
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        deliveryType,
        city: deliveryType === 'delivery' ? city.trim() : (selectedBranch ? selectedBranch.cityAr : 'الرياض'),
        district: deliveryType === 'delivery' ? district.trim() : '',
        addressDetails: deliveryType === 'delivery' 
          ? addressDetails.trim() 
          : (selectedBranch ? `${selectedBranch.nameAr} - ${selectedBranch.addressAr}` : 'استلام من الفرع'),
        deliveryNotes: deliveryNotes.trim() || undefined,
        branchId: deliveryType === 'pickup' ? selectedBranchId : undefined,
        paymentMethod: deliveryType === 'pickup' ? 'pay_at_branch' : paymentMethod,
        items: cart,
        subtotal,
        discount: discountAmount,
        deliveryFee,
        total: grandTotal,
        couponCode,
        status: 'received',
        estimatedPreparationMinutes: deliveryType === 'delivery' ? 25 : 15
      });

      // Fire celebratory confetti!
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });

      setConfirmedOrder(order);
      setIsSubmitting(false);
    } catch (err) {
      console.error(err);
      setErrorMessage(lang === 'ar' ? 'حدث خطأ أثناء حفظ الطلب. حاول مرة أخرى.' : 'Error placing order. Please try again.');
      setIsSubmitting(false);
    }
  };

  const handleFinishAndTrack = () => {
    if (confirmedOrder) {
      onOrderCreated(confirmedOrder);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs animate-fade-in overflow-y-auto">
      
      <div 
        className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border border-slate-100 relative my-6 max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-orange-600 to-amber-600 text-white flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black">
              {confirmedOrder ? t.orderConfirmedTitle : t.checkoutTitle}
            </h2>
            <p className="text-xs text-orange-100 mt-0.5">
              {confirmedOrder 
                ? (lang === 'ar' ? 'طلبك قيد المعالجة الآن في المطبخ' : 'Your order is being queued in our orchard bar')
                : (lang === 'ar' ? 'أكمل بياناتك لاستلام أشهى العصائر المثلجة' : 'Complete your details for express fulfillment')}
            </p>
          </div>

          {!confirmedOrder && (
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-6 sm:p-8">
          
          {/* SUCCESS SCREEN */}
          {confirmedOrder ? (
            <div className="text-center py-6 space-y-6">
              
              <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md animate-bounce">
                <CheckCircle2 className="w-12 h-12" />
              </div>

              <div>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block">
                  {t.orderNumberLabel}
                </span>
                <h3 className="text-3xl font-black text-slate-900 mt-1 tabular-nums">
                  #{confirmedOrder.orderNumber}
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto mt-2">
                  {lang === 'ar'
                    ? `شكراً لك يا ${confirmedOrder.customerName}! تم تسجيل طلبك. أرسل تفاصيله للمحل عبر واتساب لتأكيد التنفيذ.`
                    : `Thank you, ${confirmedOrder.customerName}! Your order is saved. Send its details to the shop on WhatsApp to confirm fulfillment.`}
                </p>
              </div>

              {confirmedOrder.items.some(item => item.isCustomMix || !item.productId.startsWith('prod-coffee-')) && (
                <BlenderPreparationAnimation lang={lang} status={confirmedOrder.status} />
              )}

              {/* Order Info Card */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80 max-w-md mx-auto text-start space-y-2.5 text-xs">
                <div className="flex items-center justify-between text-slate-600">
                  <span className="flex items-center gap-1.5 font-bold">
                    <Clock className="w-4 h-4 text-orange-600" />
                    <span>{t.estimatedTimeLabel}</span>
                  </span>
                  <span className="font-extrabold text-slate-900 tabular-nums">
                    {confirmedOrder.estimatedPreparationMinutes} {t.minutes}
                  </span>
                </div>

                <div className="flex items-center justify-between text-slate-600">
                  <span>{t.deliveryMethod}:</span>
                  <span className="font-bold text-slate-900">
                    {confirmedOrder.deliveryType === 'delivery' ? t.homeDelivery : t.branchPickup}
                  </span>
                </div>

                <div className="flex items-center justify-between text-slate-600 pt-2 border-t border-slate-200 font-extrabold text-sm">
                  <span>{t.finalTotal}:</span>
                  <span className="text-orange-600 tabular-nums">
                    {confirmedOrder.total} {t.currency}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
                {canSendOrderToWhatsApp ? (
                  <button
                    type="button"
                    onClick={handleSendOrderToWhatsApp}
                    className="w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-extrabold text-sm shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>{lang === 'ar' ? 'إرسال الطلب للمحل عبر واتساب' : 'Send order to the shop on WhatsApp'}</span>
                  </button>
                ) : (
                  <p className="text-[11px] leading-5 text-amber-800 bg-amber-50 border border-amber-200 rounded-xl p-3 text-center">
                    {lang === 'ar'
                      ? 'لتفعيل إرسال الطلب للمحل، أدخل رقم واتساب الحقيقي مع مفتاح الدولة في إعدادات المتجر. الطلبات هنا تُحفظ محلياً فقط.'
                      : 'To send orders to the shop, add its real WhatsApp number with country code in Store Settings. Orders in this demo are stored locally only.'}
                  </p>
                )}
                <button
                  onClick={handleFinishAndTrack}
                  className="w-full py-4 rounded-2xl bg-orange-600 hover:bg-orange-700 active:scale-95 text-white font-extrabold text-sm shadow-lg shadow-orange-600/30 flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <span>{t.trackOrderBtn}</span>
                  {lang === 'ar' ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
              </div>

            </div>
          ) : (
            /* CHECKOUT FORM */
            <form onSubmit={handleSubmitOrder} className="space-y-6">
              
              {errorMessage && (
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* 1. Fulfillment Method Toggle */}
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-900 block">
                  {t.deliveryMethod}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDeliveryType('delivery')}
                    className={`p-3.5 rounded-2xl border text-center font-bold text-xs transition-all flex items-center justify-center gap-2.5 cursor-pointer ${
                      deliveryType === 'delivery'
                        ? 'border-orange-500 bg-orange-50 text-orange-700 shadow-sm ring-2 ring-orange-300'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Truck className="w-4 h-4" />
                    <span>{t.homeDelivery}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryType('pickup')}
                    className={`p-3.5 rounded-2xl border text-center font-bold text-xs transition-all flex items-center justify-center gap-2.5 cursor-pointer ${
                      deliveryType === 'pickup'
                        ? 'border-orange-500 bg-orange-50 text-orange-700 shadow-sm ring-2 ring-orange-300'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Store className="w-4 h-4" />
                    <span>{t.branchPickup}</span>
                  </button>
                </div>
              </div>

              {/* 2. Pickup Branch Selection IF Pickup */}
              {deliveryType === 'pickup' ? (
                <div className="space-y-2.5 bg-amber-50/60 p-4 rounded-2xl border border-amber-200/80">
                  <label className="text-xs font-black text-amber-950 block">
                    {t.selectBranch}
                  </label>
                  <div className="space-y-2">
                    {branches.map(b => (
                      <label
                        key={b.id}
                        className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                          selectedBranchId === b.id
                            ? 'bg-white border-orange-500 shadow-xs ring-1 ring-orange-300'
                            : 'bg-white/80 border-slate-200 hover:border-amber-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="pickupBranch"
                            checked={selectedBranchId === b.id}
                            onChange={() => setSelectedBranchId(b.id)}
                            className="text-orange-600 focus:ring-orange-500"
                          />
                          <div>
                            <p className="font-extrabold text-xs text-slate-900">
                              {lang === 'ar' ? b.nameAr : b.nameEn}
                            </p>
                            <p className="text-[11px] text-slate-500">
                              {lang === 'ar' ? b.addressAr : b.addressEn}
                            </p>
                          </div>
                        </div>

                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800">
                          {b.isOpen ? t.openNow : t.closedNow}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              ) : (
                /* Delivery Address Fields IF Delivery */
                <div className="space-y-3.5 bg-slate-50/80 p-4 rounded-2xl border border-slate-200/80">
                  <h4 className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-orange-600" />
                    <span>{lang === 'ar' ? 'عنوان التوصيل' : 'Delivery Address'}</span>
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] font-bold text-slate-600 block mb-1">
                        {t.city} *
                      </label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        required
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:border-orange-500 outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-600 block mb-1">
                        {t.district} *
                      </label>
                      <input
                        type="text"
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                        required
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:border-orange-500 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-600 block mb-1">
                      {t.addressDetails} *
                    </label>
                    <input
                      type="text"
                      value={addressDetails}
                      onChange={(e) => setAddressDetails(e.target.value)}
                      placeholder={lang === 'ar' ? 'مثال: شارع الملك فهد، عمارة الأفق، الدور 3، شقة 12' : 'Street name, building no, floor/apt'}
                      required
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:border-orange-500 outline-none"
                    />
                  </div>
                </div>
              )}

              {/* 3. Customer Contact Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    {t.fullName} *
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white focus:border-orange-500 outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    {t.phone} *
                  </label>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white focus:border-orange-500 outline-none"
                  />
                </div>
              </div>

              {/* Delivery Notes */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  {t.deliveryInstructions}
                </label>
                <input
                  type="text"
                  value={deliveryNotes}
                  onChange={(e) => setDeliveryNotes(e.target.value)}
                  placeholder={lang === 'ar' ? 'مثال: رن الجرس بلطف، لا تتصل إلا عند الوصول' : 'e.g. Ring bell gently, call upon arrival'}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white focus:border-orange-500 outline-none"
                />
              </div>

              {/* 4. Payment Method */}
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-900 block">
                  {t.paymentMethod}
                </label>
                <div className="p-3.5 rounded-2xl border border-orange-500 bg-orange-50/70 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Banknote className="w-5 h-5 text-orange-600" />
                    <div>
                      <p className="font-extrabold text-xs text-slate-900">
                        {deliveryType === 'pickup' ? t.payAtBranch : t.cashOnDelivery}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {lang === 'ar' ? 'الدفع نقداً أو عبر بطاقة مدى عند استلام المشروبات' : 'Pay via cash or card upon receiving drinks'}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
                    {lang === 'ar' ? 'متاح ومضمون' : 'Active'}
                  </span>
                </div>
              </div>

              {/* Order Final Summary Strip */}
              <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-500 block">{t.finalTotal}</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-black text-slate-900 tabular-nums">
                      {grandTotal}
                    </span>
                    <span className="text-xs font-bold text-orange-600">{t.currency}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-4 rounded-2xl bg-orange-600 hover:bg-orange-700 active:scale-95 text-white font-extrabold text-sm shadow-xl shadow-orange-600/30 flex items-center gap-2 cursor-pointer transition-all disabled:opacity-50"
                >
                  <ShieldCheck className="w-5 h-5" />
                  <span>{isSubmitting ? t.processingOrder : t.placeOrder}</span>
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
};
