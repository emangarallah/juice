import React, { useState, useEffect } from 'react';
import { 
  X, 
  Clock, 
  CheckCircle2, 
  Truck, 
  Store, 
  Sparkles, 
  PhoneCall, 
  RotateCw,
  ShoppingBag,
  ChefHat,
  PackageCheck
} from 'lucide-react';
import { Order, OrderStatus, Language } from '../types';
import { translations } from '../i18n/translations';
import { storeService } from '../services/storeService';
import { BlenderPreparationAnimation } from './BlenderPreparationAnimation';

interface OrderTrackerModalProps {
  orderId: string;
  lang: Language;
  onClose: () => void;
}

const STAGES: { key: OrderStatus; icon: any; titleAr: string; titleEn: string; descAr: string; descEn: string }[] = [
  {
    key: 'received',
    icon: ShoppingBag,
    titleAr: 'تم استلام الطلب',
    titleEn: 'Order Received',
    descAr: 'تم تسجيل طلبك وتمريره إلى كادر عصير تايم',
    descEn: 'Order logged and routed to Juice Time team'
  },
  {
    key: 'confirmed',
    icon: CheckCircle2,
    titleAr: 'تم تأكيد الطلب',
    titleEn: 'Order Confirmed',
    descAr: 'تم اختيار الفواكه الطازجة وتأكيد الوصفات',
    descEn: 'Fresh orchard fruits inspected and selected'
  },
  {
    key: 'preparing',
    icon: ChefHat,
    titleAr: 'قيد التحضير والخلط',
    titleEn: 'Juicing & Blending',
    descAr: 'الباريستا يقوم بالعصر على البارد وإضافة النكهات',
    descEn: 'Barista is cold-pressing and crafting your blends'
  },
  {
    key: 'ready',
    icon: PackageCheck,
    titleAr: 'الطلب جاهز',
    titleEn: 'Order Ready',
    descAr: 'العصائر مثلجة ومحكمة الإغلاق وجاهزة للتسليم',
    descEn: 'Chilled, sealed and ready for dispatch'
  },
  {
    key: 'out_for_delivery',
    icon: Truck,
    titleAr: 'خرج للتوصيل',
    titleEn: 'Out for Delivery',
    descAr: 'الكابتن في طريقه إليك بعبوات عازلة للحرارة',
    descEn: 'Courier is en route with thermal cold-carriers'
  },
  {
    key: 'delivered',
    icon: Sparkles,
    titleAr: 'تم التسليم بنجاح',
    titleEn: 'Delivered',
    descAr: 'بالصحة والعافية! نرجو أن تستمتع بانتعاشك',
    descEn: 'Enjoy your refreshing cold-pressed juice!'
  }
];

export const OrderTrackerModal: React.FC<OrderTrackerModalProps> = ({
  orderId,
  lang,
  onClose
}) => {
  const t = translations[lang];
  const [order, setOrder] = useState<Order | undefined>(() => storeService.getOrderById(orderId));
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Poll or refresh live status
  const refreshOrder = () => {
    setIsRefreshing(true);
    const updated = storeService.getOrderById(orderId);
    setOrder(updated);
    setTimeout(() => setIsRefreshing(false), 300);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const updated = storeService.getOrderById(orderId);
      if (updated) {
        setOrder(updated);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [orderId]);

  if (!order) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <div className="bg-white rounded-3xl p-6 text-center max-w-sm">
          <p className="text-sm font-bold text-slate-800 mb-4">
            {lang === 'ar' ? 'لم يتم العثور على الطلب' : 'Order not found'}
          </p>
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-xl bg-orange-600 text-white text-xs font-bold"
          >
            {t.close}
          </button>
        </div>
      </div>
    );
  }

  const getStageIndex = (status: OrderStatus): number => {
    switch (status) {
      case 'received': return 0;
      case 'confirmed': return 1;
      case 'preparing': return 2;
      case 'ready': return 3;
      case 'out_for_delivery': return 4;
      case 'delivered': return 5;
      case 'cancelled': return -1;
      default: return 0;
    }
  };

  const currentStageIndex = getStageIndex(order.status);
  const hasJuiceItems = order.items.some(item => item.isCustomMix || !item.productId.startsWith('prod-coffee-'));
  const isJuiceBeingPrepared = ['received', 'confirmed', 'preparing'].includes(order.status);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs animate-fade-in overflow-y-auto">
      <div 
        className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border border-slate-100 relative my-6 max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-orange-600 to-amber-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black">{lang === 'ar' ? 'تتبع الطلب المباشر' : 'Live Order Tracking'}</h2>
                <button
                  onClick={refreshOrder}
                  className={`p-1 text-white/80 hover:text-white rounded-lg transition-transform ${isRefreshing ? 'animate-spin' : ''}`}
                  title="تحديث الحالة"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                </button>
              </div>
              <span className="text-xs font-semibold text-orange-100 tabular-nums">
                {t.orderNumberLabel} #{order.orderNumber}
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          
          {/* Estimated Time Strip */}
          <div className="bg-gradient-to-r from-orange-50 via-amber-50 to-lime-50 p-4 rounded-2xl border border-orange-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                {order.status === 'delivered' 
                  ? (lang === 'ar' ? 'الحالة النهائية' : 'Final Status') 
                  : t.estimatedTimeLabel}
              </span>
              <span className="text-xl font-black text-slate-900 mt-0.5 block">
                {order.status === 'delivered' 
                  ? (lang === 'ar' ? 'تم التسليم بنجاح ✨' : 'Delivered Successfully ✨')
                  : order.status === 'cancelled'
                  ? (lang === 'ar' ? 'تم إلغاء الطلب' : 'Order Cancelled')
                  : `${order.estimatedPreparationMinutes} ${t.minutes}`}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold px-3 py-1.5 rounded-xl bg-orange-600 text-white">
                {order.deliveryType === 'delivery' ? t.homeDelivery : t.branchPickup}
              </span>
            </div>
          </div>

          {hasJuiceItems && isJuiceBeingPrepared && (
            <BlenderPreparationAnimation lang={lang} status={order.status} />
          )}

          {/* 6-Stage Timeline */}
          <div className="space-y-4">
            <h3 className="text-sm font-black text-slate-900">
              {t.orderTimelineTitle}
            </h3>

            <div className="relative pl-6 rtl:pl-0 rtl:pr-6 space-y-6">
              {/* Vertical connector line */}
              <div className="absolute top-3 bottom-3 left-2.5 rtl:left-auto rtl:right-2.5 w-0.5 bg-slate-200" />

              {STAGES.map((stage, idx) => {
                const Icon = stage.icon;
                const isPassed = currentStageIndex >= idx;
                const isCurrent = currentStageIndex === idx;

                return (
                  <div key={stage.key} className="relative flex items-start gap-4">
                    
                    {/* Stage Bullet Indicator */}
                    <div 
                      className={`relative z-10 w-6 h-6 rounded-full flex items-center justify-center shrink-0 -ml-6 rtl:-ml-0 rtl:-mr-6 transition-colors ${
                        isCurrent 
                          ? 'bg-orange-600 text-white ring-4 ring-orange-100'
                          : isPassed 
                          ? 'bg-emerald-600 text-white' 
                          : 'bg-white border-2 border-slate-300 text-slate-300'
                      }`}
                    >
                      {isPassed && !isCurrent ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <Icon className="w-3.5 h-3.5" />
                      )}
                    </div>

                    {/* Stage Text */}
                    <div className="flex-1 -mt-1">
                      <div className="flex items-center justify-between">
                        <h4 className={`text-xs font-black ${isCurrent ? 'text-orange-600 font-extrabold text-sm' : isPassed ? 'text-slate-900' : 'text-slate-400'}`}>
                          {lang === 'ar' ? stage.titleAr : stage.titleEn}
                        </h4>
                        {isCurrent && (
                          <span className="text-[10px] font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-md animate-pulse">
                            {lang === 'ar' ? 'المرحلة الحالية' : 'In Progress'}
                          </span>
                        )}
                      </div>
                      <p className={`text-[11px] mt-0.5 ${isCurrent ? 'text-slate-700 font-medium' : isPassed ? 'text-slate-500' : 'text-slate-400'}`}>
                        {lang === 'ar' ? stage.descAr : stage.descEn}
                      </p>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>

          {/* Ordered Items Summary */}
          <div className="pt-4 border-t border-slate-100 space-y-3">
            <h4 className="text-xs font-bold text-slate-800">
              {lang === 'ar' ? 'الأصناف المشمولة في هذا الطلب' : 'Ordered Items'}
            </h4>
            <div className="space-y-2">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-orange-100 text-orange-700 font-extrabold flex items-center justify-center text-[11px]">
                      {item.quantity}×
                    </span>
                    <span className="font-bold text-slate-900">
                      {lang === 'ar' ? item.productNameAr : item.productNameEn}
                    </span>
                    <span className="text-[10px] text-slate-500">
                      ({lang === 'ar' ? item.size.nameAr : item.size.nameEn})
                    </span>
                  </div>
                  <span className="font-extrabold text-slate-900 tabular-nums">
                    {item.totalPrice} {t.currency}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Total & Support Contact */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <div>
              <span className="text-[11px] text-slate-500 block">{t.finalTotal}</span>
              <span className="text-xl font-black text-slate-900 tabular-nums">
                {order.total} {t.currency}
              </span>
            </div>

            <a
              href="tel:920001234"
              className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold flex items-center gap-2 transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-orange-600" />
              <span>{t.callBranch}</span>
            </a>
          </div>

        </div>

      </div>
    </div>
  );
};
