import React, { useState } from 'react';
import { 
  X, 
  User, 
  Clock, 
  Heart, 
  Sparkles, 
  Gift, 
  RotateCcw, 
  Trash2, 
  ShoppingBag, 
  Check, 
  Award,
  LogOut,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CustomerUser, Order, Language, CartItem } from '../types';
import { translations } from '../i18n/translations';
import { storeService } from '../services/storeService';

interface CustomerAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onTrackOrder: (orderId: string) => void;
  onReorder: (items: CartItem[]) => void;
  onAddToCartFromFavs: (productId: string) => void;
}

export const CustomerAccountModal: React.FC<CustomerAccountModalProps> = ({
  isOpen,
  onClose,
  lang,
  onTrackOrder,
  onReorder,
  onAddToCartFromFavs
}) => {
  const t = translations[lang];
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'favorites' | 'loyalty'>('orders');
  
  // User state
  const [user, setUser] = useState<CustomerUser>(() => storeService.getUser());
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [email, setEmail] = useState(user.email);
  const [city, setCity] = useState(user.city);
  const [district, setDistrict] = useState(user.district);
  const [addressDetails, setAddressDetails] = useState(user.addressDetails);
  const [profileSaved, setProfileSaved] = useState(false);
  const [redeemSuccessMsg, setRedeemSuccessMsg] = useState<string | null>(null);

  // Orders
  const orders = storeService.getOrders();
  const products = storeService.getProducts();

  if (!isOpen) return null;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = {
      ...user,
      name,
      phone,
      email,
      city,
      district,
      addressDetails
    };
    storeService.saveUser(updated);
    setUser(updated);
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2500);
  };

  const handleRedeemPoints = (pointsRequired: number, discountAmount: number) => {
    try {
      const newCoupon = storeService.redeemPoints(pointsRequired, discountAmount);
      setUser(storeService.getUser());
      
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.5 }
      });

      setRedeemSuccessMsg(
        lang === 'ar'
          ? `مبروك! تم إنشاء كوبون الخصم ${newCoupon.code} بقيمة ${discountAmount} ر.س!`
          : `Success! Voucher ${newCoupon.code} generated for ${discountAmount} SAR!`
      );
      setTimeout(() => setRedeemSuccessMsg(null), 5000);
    } catch (e) {
      alert(lang === 'ar' ? 'رصيد نقاطك غير كافٍ لهذا الخصم' : 'Insufficient points for this reward');
    }
  };

  const handleRemoveFavorite = (productId: string) => {
    storeService.toggleFavorite(productId);
    setUser(storeService.getUser());
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs animate-fade-in overflow-y-auto">
      <div 
        className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden border border-slate-100 relative my-6 max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-orange-600 via-amber-600 to-lime-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center font-black text-xl text-white">
              {user.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-xl font-black">{user.name}</h2>
              <div className="flex items-center gap-2 text-xs text-orange-100">
                <span>{user.phone}</span>
                <span>·</span>
                <span className="bg-white/20 px-2 py-0.5 rounded-full font-bold">
                  {user.loyaltyPoints} {t.pointsUnit}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Controls */}
        <div className="grid grid-cols-4 border-b border-slate-100 bg-slate-50 text-xs font-bold text-slate-600">
          <button
            onClick={() => setActiveTab('orders')}
            className={`py-3.5 px-2 flex items-center justify-center gap-2 cursor-pointer transition-colors ${
              activeTab === 'orders' ? 'bg-white text-orange-600 border-b-2 border-orange-600' : 'hover:text-slate-900'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>{t.ordersHistoryTab}</span>
          </button>

          <button
            onClick={() => setActiveTab('loyalty')}
            className={`py-3.5 px-2 flex items-center justify-center gap-2 cursor-pointer transition-colors ${
              activeTab === 'loyalty' ? 'bg-white text-orange-600 border-b-2 border-orange-600' : 'hover:text-slate-900'
            }`}
          >
            <Gift className="w-4 h-4" />
            <span>{t.loyaltyTab}</span>
          </button>

          <button
            onClick={() => setActiveTab('favorites')}
            className={`py-3.5 px-2 flex items-center justify-center gap-2 cursor-pointer transition-colors ${
              activeTab === 'favorites' ? 'bg-white text-orange-600 border-b-2 border-orange-600' : 'hover:text-slate-900'
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>{t.favoritesTab}</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`py-3.5 px-2 flex items-center justify-center gap-2 cursor-pointer transition-colors ${
              activeTab === 'profile' ? 'bg-white text-orange-600 border-b-2 border-orange-600' : 'hover:text-slate-900'
            }`}
          >
            <User className="w-4 h-4" />
            <span>{t.profileTab}</span>
          </button>
        </div>

        {/* Tab Body */}
        <div className="overflow-y-auto p-6 sm:p-8 flex-1">
          
          {/* TAB 1: ORDERS HISTORY */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-black text-slate-900">
                  {lang === 'ar' ? 'طلباتك السابقة والحالية' : 'Past & In-Flight Orders'}
                </h3>
                <span className="text-xs text-slate-500 tabular-nums">
                  {orders.length} {lang === 'ar' ? 'طلب' : 'orders'}
                </span>
              </div>

              {orders.length === 0 ? (
                <div className="py-12 text-center text-slate-400 space-y-2">
                  <ShoppingBag className="w-12 h-12 mx-auto text-slate-300" />
                  <p className="text-sm font-bold text-slate-700">
                    {lang === 'ar' ? 'لا توجد طلبات سابقة بعد' : 'No previous orders yet'}
                  </p>
                </div>
              ) : (
                orders.map((ord) => (
                  <div 
                    key={ord.id}
                    className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-orange-200 transition-colors space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-black text-slate-900 text-sm tabular-nums">
                            #{ord.orderNumber}
                          </span>
                          <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                            ord.status === 'delivered' ? 'bg-emerald-100 text-emerald-800' :
                            ord.status === 'cancelled' ? 'bg-rose-100 text-rose-800' :
                            'bg-orange-100 text-orange-800 animate-pulse'
                          }`}>
                            {ord.status === 'delivered' ? t.stageDelivered :
                             ord.status === 'preparing' ? t.stagePreparing :
                             ord.status === 'ready' ? t.stageReady :
                             ord.status === 'out_for_delivery' ? t.stageOutForDelivery :
                             ord.status === 'confirmed' ? t.stageConfirmed :
                             ord.status === 'received' ? t.stageReceived : t.stageCancelled}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-400 block mt-0.5">
                          {new Date(ord.createdAt).toLocaleDateString(lang === 'ar' ? 'ar-SA' : 'en-US')}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {/* Track Order Button */}
                        <button
                          onClick={() => {
                            onTrackOrder(ord.id);
                            onClose();
                          }}
                          className="px-3.5 py-1.5 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-700 text-xs font-bold transition-colors cursor-pointer"
                        >
                          {t.trackOrderBtn}
                        </button>

                        {/* Reorder Button */}
                        <button
                          onClick={() => {
                            onReorder(ord.items);
                            onClose();
                          }}
                          className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>{t.reorderBtn}</span>
                        </button>
                      </div>
                    </div>

                    {/* Items preview list */}
                    <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-2 text-xs text-slate-600">
                      {ord.items.map(it => (
                        <span key={it.id} className="bg-slate-50 px-2 py-1 rounded-md">
                          {it.quantity}× {lang === 'ar' ? it.productNameAr : it.productNameEn}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-xs font-bold pt-1">
                      <span className="text-slate-500">{t.finalTotal}:</span>
                      <span className="text-orange-600 font-black tabular-nums">
                        {ord.total} {t.currency}
                      </span>
                    </div>

                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB 2: LOYALTY REWARDS */}
          {activeTab === 'loyalty' && (
            <div className="space-y-6">
              
              {/* Points Balance Banner */}
              <div className="p-6 rounded-3xl bg-gradient-to-r from-amber-500 to-orange-600 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg shadow-orange-500/20">
                <div className="text-center sm:text-start">
                  <span className="text-xs font-bold text-amber-100 uppercase tracking-widest block">
                    {t.currentPoints}
                  </span>
                  <div className="flex items-baseline gap-2 mt-1 justify-center sm:justify-start">
                    <span className="text-4xl sm:text-5xl font-black tabular-nums">
                      {user.loyaltyPoints}
                    </span>
                    <span className="text-sm font-bold text-amber-100">
                      {t.pointsUnit}
                    </span>
                  </div>
                  <p className="text-xs text-amber-100 mt-2 max-w-sm">
                    {t.earnPointsRule}
                  </p>
                </div>

                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <Award className="w-9 h-9 text-white animate-bounce" />
                </div>
              </div>

              {redeemSuccessMsg && (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>{redeemSuccessMsg}</span>
                </div>
              )}

              {/* Redeem Vouchers Cards */}
              <div className="space-y-3">
                <h4 className="text-sm font-black text-slate-900">
                  {t.redeemRewardsTitle}
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { points: 100, discount: 10, titleAr: 'خصم 10 ر.س', titleEn: '10 SAR Voucher' },
                    { points: 200, discount: 25, titleAr: 'خصم 25 ر.س', titleEn: '25 SAR Voucher' },
                    { points: 300, discount: 45, titleAr: 'خصم 45 ر.س', titleEn: '45 SAR Voucher' }
                  ].map((reward) => {
                    const canRedeem = user.loyaltyPoints >= reward.points;
                    return (
                      <div
                        key={reward.points}
                        className={`p-4 rounded-2xl border text-center flex flex-col justify-between h-40 transition-all ${
                          canRedeem
                            ? 'border-orange-300 bg-orange-50/50 shadow-xs'
                            : 'border-slate-200 bg-slate-50 opacity-60'
                        }`}
                      >
                        <div>
                          <span className="text-2xl block mb-1">🎁</span>
                          <h5 className="font-black text-sm text-slate-900">
                            {lang === 'ar' ? reward.titleAr : reward.titleEn}
                          </h5>
                          <span className="text-xs font-extrabold text-orange-600 block mt-0.5 tabular-nums">
                            {reward.points} {t.pointsUnit}
                          </span>
                        </div>

                        <button
                          onClick={() => handleRedeemPoints(reward.points, reward.discount)}
                          disabled={!canRedeem}
                          className={`w-full py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                            canRedeem
                              ? 'bg-orange-600 hover:bg-orange-700 text-white shadow-md active:scale-95'
                              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                          }`}
                        >
                          {t.redeemBtn}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Points History Log */}
              <div className="space-y-3 pt-4 border-t border-slate-100">
                <h4 className="text-xs font-black text-slate-900">
                  {t.pointsHistoryTitle}
                </h4>
                <div className="space-y-2">
                  {user.pointsHistory.map((rec) => (
                    <div key={rec.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
                      <div>
                        <p className="font-bold text-slate-800">
                          {lang === 'ar' ? rec.descriptionAr : rec.descriptionEn}
                        </p>
                        <span className="text-[10px] text-slate-400">{rec.date}</span>
                      </div>
                      <span className={`font-black tabular-nums ${rec.type === 'earned' ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {rec.type === 'earned' ? `+${rec.points}` : `-${rec.points}`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: FAVORITES */}
          {activeTab === 'favorites' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-black text-slate-900">
                  {lang === 'ar' ? 'العصائر المفضلة لديك' : 'Your Favorite Juices'}
                </h3>
                <span className="text-xs text-slate-500 tabular-nums">
                  {user.favoriteProductIds.length} {lang === 'ar' ? 'عنصر' : 'items'}
                </span>
              </div>

              {user.favoriteProductIds.length === 0 ? (
                <div className="py-12 text-center text-slate-400 space-y-2">
                  <Heart className="w-12 h-12 mx-auto text-slate-300" />
                  <p className="text-sm font-bold text-slate-700">
                    {lang === 'ar' ? 'لم تضف أي عصائر للمفضلة بعد' : 'No favorite drinks added yet'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {user.favoriteProductIds.map((pid) => {
                    const prod = products.find(p => p.id === pid);
                    if (!prod) return null;
                    return (
                      <div key={pid} className="p-3.5 rounded-2xl bg-white border border-slate-200/80 flex items-center justify-between gap-3 shadow-xs">
                        <div className="flex items-center gap-3">
                          <img
                            src={prod.image}
                            alt={prod.nameAr}
                            className="w-12 h-12 rounded-xl object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <h4 className="font-extrabold text-xs text-slate-900 line-clamp-1">
                              {lang === 'ar' ? prod.nameAr : prod.nameEn}
                            </h4>
                            <span className="text-[11px] font-bold text-orange-600 tabular-nums">
                              {prod.basePrice} {t.currency}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => {
                              onAddToCartFromFavs(prod.id);
                              onClose();
                            }}
                            className="p-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white transition-colors cursor-pointer"
                            title={t.addToCart}
                          >
                            <ShoppingBag className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleRemoveFavorite(prod.id)}
                            className="p-2 rounded-xl text-slate-400 hover:text-rose-500 transition-colors cursor-pointer"
                            title={t.delete}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: PROFILE */}
          {activeTab === 'profile' && (
            <form onSubmit={handleSaveProfile} className="space-y-4 max-w-lg mx-auto">
              {profileSaved && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'تم حفظ التعديلات بنجاح!' : 'Profile updated successfully!'}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">{t.fullName}</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:border-orange-500 outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">{t.phone}</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:border-orange-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">البريد الإلكتروني</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:border-orange-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">{t.city}</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:border-orange-500 outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">{t.district}</label>
                  <input
                    type="text"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:border-orange-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">{t.addressDetails}</label>
                <input
                  type="text"
                  value={addressDetails}
                  onChange={(e) => setAddressDetails(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:border-orange-500 outline-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs shadow-md transition-all cursor-pointer"
                >
                  {t.save}
                </button>
              </div>
            </form>
          )}

        </div>

      </div>
    </div>
  );
};
