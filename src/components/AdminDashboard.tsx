import React, { useState } from 'react';
import { 
  TrendingUp, 
  ShoppingBag, 
  Clock, 
  Users, 
  Layers, 
  Tag, 
  Store, 
  Settings, 
  Plus, 
  Trash2, 
  Edit3, 
  Search, 
  CheckCircle2, 
  X, 
  RotateCcw, 
  ChevronRight, 
  ChevronLeft,
  Flame,
  DollarSign,
  AlertTriangle
} from 'lucide-react';
import { 
  Product, 
  Order, 
  OrderStatus, 
  Category, 
  Branch, 
  Coupon, 
  StoreSettings, 
  Language, 
  CategoryId 
} from '../types';
import { translations } from '../i18n/translations';
import { storeService, ASSET_IMAGES } from '../services/storeService';

interface AdminDashboardProps {
  lang: Language;
  onClose: () => void;
  onRefreshAppState: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  lang,
  onClose,
  onRefreshAppState
}) => {
  const t = translations[lang];
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'categories' | 'orders' | 'customers' | 'coupons' | 'branches' | 'settings'>('overview');

  // Local state mirrored from storeService
  const [products, setProducts] = useState<Product[]>(() => storeService.getProducts());
  const [orders, setOrders] = useState<Order[]>(() => storeService.getOrders());
  const [categories, setCategories] = useState<Category[]>(() => storeService.getCategories());
  const [branches, setBranches] = useState<Branch[]>(() => storeService.getBranches());
  const [coupons, setCoupons] = useState<Coupon[]>(() => storeService.getCoupons());
  const [settings, setSettings] = useState<StoreSettings>(() => storeService.getSettings());

  // Orders filters
  const [orderSearchQuery, setOrderSearchQuery] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');

  // Product modal state
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);

  // Branch modal state
  const [editingBranch, setEditingBranch] = useState<Branch | null>(null);
  const [isBranchModalOpen, setIsBranchModalOpen] = useState(false);

  // Coupon modal state
  const [isCouponModalOpen, setIsCouponModalOpen] = useState(false);
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponValue, setNewCouponValue] = useState(15);
  const [newCouponType, setNewCouponType] = useState<'percentage' | 'fixed'>('percentage');
  const [newCouponMin, setNewCouponMin] = useState(50);

  // Quick stats
  const totalSales = orders.reduce((sum, o) => o.status !== 'cancelled' ? sum + o.total : sum, 0);
  const totalOrdersCount = orders.length;
  const inFlightOrdersCount = orders.filter(o => o.status === 'received' || o.status === 'confirmed' || o.status === 'preparing' || o.status === 'ready' || o.status === 'out_for_delivery').length;
  const customersCount = 124; // Representative active customer metric

  // Order Handlers
  const handleUpdateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    storeService.updateOrderStatus(orderId, newStatus);
    const updated = storeService.getOrders();
    setOrders(updated);
    onRefreshAppState();
  };

  const handleCancelOrder = (orderId: string) => {
    storeService.cancelOrder(orderId, 'إلغاء من قبل الإدارة');
    const updated = storeService.getOrders();
    setOrders(updated);
    onRefreshAppState();
  };

  // Product Handlers
  const handleToggleProductStock = (id: string) => {
    storeService.toggleProductStatus(id);
    setProducts(storeService.getProducts());
    onRefreshAppState();
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm(lang === 'ar' ? 'هل أنت متأكد من حذف هذا المنتج؟' : 'Are you sure you want to delete this product?')) {
      storeService.deleteProduct(id);
      setProducts(storeService.getProducts());
      onRefreshAppState();
    }
  };

  const handleSaveProductModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    storeService.saveProduct(editingProduct);
    setProducts(storeService.getProducts());
    setIsProductModalOpen(false);
    setEditingProduct(null);
    onRefreshAppState();
  };

  // Branch Handlers
  const handleSaveBranchModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBranch) return;

    storeService.saveBranch(editingBranch);
    setBranches(storeService.getBranches());
    setIsBranchModalOpen(false);
    setEditingBranch(null);
    onRefreshAppState();
  };

  const handleToggleBranchStatus = (b: Branch) => {
    const updated = { ...b, isOpen: !b.isOpen };
    storeService.saveBranch(updated);
    setBranches(storeService.getBranches());
    onRefreshAppState();
  };

  // Coupon Handlers
  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode.trim()) return;

    const coupon: Coupon = {
      code: newCouponCode.trim().toUpperCase(),
      discountType: newCouponType,
      value: Number(newCouponValue),
      minOrder: Number(newCouponMin),
      validUntil: '2027-12-31',
      usageCount: 0,
      isActive: true
    };

    storeService.saveCoupon(coupon);
    setCoupons(storeService.getCoupons());
    setIsCouponModalOpen(false);
    setNewCouponCode('');
    onRefreshAppState();
  };

  const handleDeleteCoupon = (code: string) => {
    storeService.deleteCoupon(code);
    setCoupons(storeService.getCoupons());
    onRefreshAppState();
  };

  // Settings Handlers
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    storeService.saveSettings(settings);
    onRefreshAppState();
    alert(lang === 'ar' ? 'تم حفظ إعدادات المتجر بنجاح!' : 'Store settings updated successfully!');
  };

  const handleResetData = () => {
    if (confirm(lang === 'ar' ? 'هل أنت متأكد من رغبتك في إعادة ضبط جميع البيانات الافتراضية؟' : 'Reset all store data to factory defaults?')) {
      storeService.resetAllDemoData();
      setProducts(storeService.getProducts());
      setOrders(storeService.getOrders());
      setCategories(storeService.getCategories());
      setBranches(storeService.getBranches());
      setCoupons(storeService.getCoupons());
      setSettings(storeService.getSettings());
      onRefreshAppState();
    }
  };

  // Filtered orders
  const filteredOrders = orders.filter(o => {
    const matchesSearch = o.orderNumber.toLowerCase().includes(orderSearchQuery.toLowerCase()) ||
                          o.customerName.toLowerCase().includes(orderSearchQuery.toLowerCase()) ||
                          o.customerPhone.includes(orderSearchQuery);
    const matchesStatus = orderStatusFilter === 'all' || o.status === orderStatusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/70 backdrop-blur-xs animate-fade-in overflow-y-auto">
      <div 
        className="bg-slate-900 text-slate-100 w-full max-w-7xl rounded-3xl shadow-2xl overflow-hidden border border-slate-800 relative my-4 max-h-[96vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Admin Top Navigation */}
        <div className="p-5 sm:p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-orange-600 flex items-center justify-center font-bold text-white shadow-md shadow-orange-600/30">
              JT
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black text-white">{t.adminTitle}</h2>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  LIVE CONTROL
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">{t.adminSubtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={handleResetData}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 flex items-center gap-1.5 transition-colors cursor-pointer"
              title="إعادة تعيين البيانات الافتراضية"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{lang === 'ar' ? 'إعادة ضبط البيانات' : 'Reset Defaults'}</span>
            </button>

            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-black transition-colors cursor-pointer"
            >
              {t.switchRoleToCustomer}
            </button>
          </div>
        </div>

        {/* Admin Menu Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto p-2 bg-slate-950/80 border-b border-slate-800 text-xs font-bold scrollbar-none">
          {[
            { id: 'overview', label: t.tabOverview, icon: TrendingUp },
            { id: 'orders', label: t.tabOrders, icon: ShoppingBag, badge: inFlightOrdersCount },
            { id: 'products', label: t.tabProducts, icon: Layers },
            { id: 'categories', label: t.tabCategories, icon: Tag },
            { id: 'coupons', label: t.tabCoupons, icon: Flame },
            { id: 'branches', label: t.tabBranches, icon: Store },
            { id: 'customers', label: t.tabCustomers, icon: Users },
            { id: 'settings', label: t.tabSettings, icon: Settings }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-orange-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.badge !== undefined && tab.badge > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full bg-amber-400 text-slate-950 font-black text-[10px]">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Body */}
        <div className="overflow-y-auto p-5 sm:p-8 flex-1 space-y-6">
          
          {/* 1. OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              
              {/* Stat Cards Strip */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                
                <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-2">
                  <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
                    <span>{t.totalSales}</span>
                    <DollarSign className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="text-2xl font-black text-white tabular-nums">
                    {totalSales} <span className="text-xs text-orange-400">{t.currency}</span>
                  </div>
                  <span className="text-[11px] text-emerald-400 font-bold block">
                    ↑ 18.4% {lang === 'ar' ? 'مقارنة بالأسبوع الماضي' : 'vs last week'}
                  </span>
                </div>

                <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-2">
                  <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
                    <span>{t.totalOrdersCount}</span>
                    <ShoppingBag className="w-4 h-4 text-orange-400" />
                  </div>
                  <div className="text-2xl font-black text-white tabular-nums">
                    {totalOrdersCount}
                  </div>
                  <span className="text-[11px] text-orange-400 font-bold block">
                    {lang === 'ar' ? 'معدل رضا 99.2%' : '99.2% Satisfaction'}
                  </span>
                </div>

                <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-2">
                  <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
                    <span>{t.pendingPreparingOrders}</span>
                    <Clock className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="text-2xl font-black text-white tabular-nums">
                    {inFlightOrdersCount}
                  </div>
                  <span className="text-[11px] text-amber-400 font-bold block">
                    {lang === 'ar' ? 'تتطلب متابعة سريعة' : 'Requires fast prep'}
                  </span>
                </div>

                <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-2">
                  <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
                    <span>{t.totalCustomersCount}</span>
                    <Users className="w-4 h-4 text-sky-400" />
                  </div>
                  <div className="text-2xl font-black text-white tabular-nums">
                    {customersCount}
                  </div>
                  <span className="text-[11px] text-sky-400 font-bold block">
                    +14 {lang === 'ar' ? 'عميل جديد اليوم' : 'new users today'}
                  </span>
                </div>

              </div>

              {/* Weekly Sales Chart Simulation */}
              <div className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-black text-white">{t.salesOverviewChart}</h3>
                  <span className="text-xs text-slate-400">{lang === 'ar' ? 'آخر 7 أيام' : 'Last 7 Days'}</span>
                </div>

                <div className="grid grid-cols-7 gap-3 h-44 items-end pt-4 border-b border-slate-700">
                  {[
                    { day: lang === 'ar' ? 'الأحد' : 'Sun', value: 820, percent: 65 },
                    { day: lang === 'ar' ? 'الإثنين' : 'Mon', value: 940, percent: 75 },
                    { day: lang === 'ar' ? 'الثلاثاء' : 'Tue', value: 710, percent: 55 },
                    { day: lang === 'ar' ? 'الأربعاء' : 'Wed', value: 890, percent: 70 },
                    { day: lang === 'ar' ? 'الخميس' : 'Thu', value: 1250, percent: 95 },
                    { day: lang === 'ar' ? 'الجمعة' : 'Fri', value: 1400, percent: 100 },
                    { day: lang === 'ar' ? 'السبت' : 'Sat', value: 1120, percent: 85 }
                  ].map((bar, i) => (
                    <div key={i} className="flex flex-col items-center gap-2 h-full justify-end group">
                      <span className="text-[10px] font-bold text-orange-400 opacity-0 group-hover:opacity-100 transition-opacity tabular-nums">
                        {bar.value}
                      </span>
                      <div 
                        className="w-full max-w-[42px] bg-gradient-to-t from-orange-600 to-amber-500 rounded-t-xl transition-all duration-500 hover:brightness-110"
                        style={{ height: `${bar.percent}%` }}
                      />
                      <span className="text-[11px] text-slate-400 font-medium">
                        {bar.day}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Selling Juices */}
              <div className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-4">
                <h3 className="text-sm font-black text-white">{t.topSellingJuices}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {products.slice(0, 3).map((prod) => (
                    <div key={prod.id} className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-3">
                      <img src={prod.image} alt={prod.nameAr} className="w-12 h-12 rounded-xl object-cover shrink-0" referrerPolicy="no-referrer" />
                      <div className="min-w-0">
                        <p className="font-extrabold text-xs text-white truncate">{lang === 'ar' ? prod.nameAr : prod.nameEn}</p>
                        <p className="text-[11px] text-orange-400 font-bold tabular-nums">{prod.basePrice} {t.currency}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* 2. ORDERS MANAGEMENT TAB */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              
              {/* Search & Status Filters */}
              <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
                
                <div className="relative w-full sm:w-80">
                  <input
                    type="text"
                    value={orderSearchQuery}
                    onChange={(e) => setOrderSearchQuery(e.target.value)}
                    placeholder={t.searchOrder}
                    className="w-full pl-9 pr-9 py-2 text-xs rounded-xl bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 focus:border-orange-500 outline-none"
                  />
                  <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 left-3 rtl:left-auto rtl:right-3" />
                </div>

                <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
                  {['all', 'received', 'confirmed', 'preparing', 'ready', 'out_for_delivery', 'delivered'].map((st) => (
                    <button
                      key={st}
                      onClick={() => setOrderStatusFilter(st)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                        orderStatusFilter === st
                          ? 'bg-orange-600 text-white'
                          : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {st === 'all' ? (lang === 'ar' ? 'الكل' : 'All') :
                       st === 'received' ? t.stageReceived :
                       st === 'confirmed' ? t.stageConfirmed :
                       st === 'preparing' ? t.stagePreparing :
                       st === 'ready' ? t.stageReady :
                       st === 'out_for_delivery' ? t.stageOutForDelivery : t.stageDelivered}
                    </button>
                  ))}
                </div>

              </div>

              {/* Orders Table */}
              <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-800/50">
                <table className="w-full text-xs text-start">
                  <thead className="bg-slate-950 text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-slate-800">
                    <tr>
                      <th className="p-3.5 text-start">{t.orderNumberLabel}</th>
                      <th className="p-3.5 text-start">{t.customerInfo}</th>
                      <th className="p-3.5 text-start">{lang === 'ar' ? 'الأصناف' : 'Items'}</th>
                      <th className="p-3.5 text-start">{t.finalTotal}</th>
                      <th className="p-3.5 text-start">{lang === 'ar' ? 'الحالة الحالية' : 'Status'}</th>
                      <th className="p-3.5 text-start">{t.updateStatus}</th>
                      <th className="p-3.5 text-start">{lang === 'ar' ? 'إجراءات' : 'Actions'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 font-medium">
                    {filteredOrders.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="p-8 text-center text-slate-500">
                          {t.noResultsFound}
                        </td>
                      </tr>
                    ) : (
                      filteredOrders.map((ord) => (
                        <tr key={ord.id} className="hover:bg-slate-800/80 transition-colors">
                          <td className="p-3.5 font-black text-white tabular-nums">
                            #{ord.orderNumber}
                            <span className="block text-[10px] text-slate-400 font-normal">
                              {new Date(ord.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </td>

                          <td className="p-3.5">
                            <span className="font-bold text-white block">{ord.customerName}</span>
                            <span className="text-slate-400 tabular-nums">{ord.customerPhone}</span>
                            <span className="block text-[10px] text-orange-400/90 truncate max-w-[150px]">
                              {ord.addressDetails}
                            </span>
                          </td>

                          <td className="p-3.5">
                            <span className="text-slate-300 font-bold block">
                              {ord.items.length} {lang === 'ar' ? 'أصناف' : 'items'}
                            </span>
                            <span className="text-[10px] text-slate-400 truncate block max-w-[140px]">
                              {ord.items.map(i => i.productNameAr).join(', ')}
                            </span>
                          </td>

                          <td className="p-3.5 font-black text-orange-400 tabular-nums">
                            {ord.total} {t.currency}
                          </td>

                          <td className="p-3.5">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold ${
                              ord.status === 'delivered' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                              ord.status === 'cancelled' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' :
                              'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                            }`}>
                              {ord.status === 'delivered' ? t.stageDelivered :
                               ord.status === 'preparing' ? t.stagePreparing :
                               ord.status === 'ready' ? t.stageReady :
                               ord.status === 'out_for_delivery' ? t.stageOutForDelivery :
                               ord.status === 'confirmed' ? t.stageConfirmed :
                               ord.status === 'received' ? t.stageReceived : t.stageCancelled}
                            </span>
                          </td>

                          <td className="p-3.5">
                            {/* Fast status updater dropdown */}
                            <select
                              value={ord.status}
                              onChange={(e) => handleUpdateOrderStatus(ord.id, e.target.value as OrderStatus)}
                              className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-bold text-white focus:border-orange-500 outline-none cursor-pointer"
                            >
                              <option value="received">{t.stageReceived}</option>
                              <option value="confirmed">{t.stageConfirmed}</option>
                              <option value="preparing">{t.stagePreparing}</option>
                              <option value="ready">{t.stageReady}</option>
                              <option value="out_for_delivery">{t.stageOutForDelivery}</option>
                              <option value="delivered">{t.stageDelivered}</option>
                              <option value="cancelled">{t.stageCancelled}</option>
                            </select>
                          </td>

                          <td className="p-3.5">
                            {ord.status !== 'cancelled' && (
                              <button
                                onClick={() => handleCancelOrder(ord.id)}
                                className="px-2.5 py-1 text-[11px] font-bold rounded-lg text-rose-400 hover:bg-rose-950/40 border border-rose-800/40 cursor-pointer"
                              >
                                {lang === 'ar' ? 'إلغاء' : 'Cancel'}
                              </button>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

            </div>
          )}

          {/* 3. PRODUCTS MANAGEMENT TAB */}
          {activeTab === 'products' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-black text-white">{t.tabProducts}</h3>
                  <span className="text-xs text-slate-400">{products.length} {lang === 'ar' ? 'عصير ومشروب مسجل' : 'juices registered'}</span>
                </div>

                <button
                  onClick={() => {
                    setEditingProduct({
                      id: `prod-${Date.now()}`,
                      nameAr: '',
                      nameEn: '',
                      descriptionAr: '',
                      descriptionEn: '',
                      categoryId: 'fresh-juice',
                      basePrice: 20,
                      image: ASSET_IMAGES.orange,
                      rating: 5.0,
                      reviewsCount: 1,
                      calories: 160,
                      inStock: true,
                      isBestSeller: false,
                      isNew: true,
                      sizes: [
                        { id: 'S', nameAr: 'صغير', nameEn: 'Small', volume: '330 ml', priceDiff: 0 },
                        { id: 'M', nameAr: 'وسط', nameEn: 'Medium', volume: '500 ml', priceDiff: 5 },
                        { id: 'L', nameAr: 'كبير', nameEn: 'Large', volume: '750 ml', priceDiff: 9 }
                      ],
                      availableAddOns: []
                    });
                    setIsProductModalOpen(true);
                  }}
                  className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold flex items-center gap-2 cursor-pointer shadow-md"
                >
                  <Plus className="w-4 h-4" />
                  <span>{t.addProduct}</span>
                </button>
              </div>

              {/* Product Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {products.map((prod) => (
                  <div key={prod.id} className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-3">
                    <div className="flex items-start gap-3">
                      <img src={prod.image} alt={prod.nameAr} className="w-16 h-16 rounded-xl object-cover shrink-0" referrerPolicy="no-referrer" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-extrabold text-xs text-white truncate">{prod.nameAr}</h4>
                          <span className="font-black text-orange-400 text-xs tabular-nums">{prod.basePrice} {t.currency}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">{prod.nameEn}</p>
                        <span className="text-[10px] text-slate-500 font-bold block mt-1">
                          {prod.categoryId} · {prod.calories} {t.calories}
                        </span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-700 flex items-center justify-between text-xs">
                      <button
                        onClick={() => handleToggleProductStock(prod.id)}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold cursor-pointer ${
                          prod.inStock ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                        }`}
                      >
                        {prod.inStock ? t.inStock : t.outOfStock}
                      </button>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => {
                            setEditingProduct(prod);
                            setIsProductModalOpen(true);
                          }}
                          className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(prod.id)}
                          className="p-1.5 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-rose-950/30 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* 4. COUPONS TAB */}
          {activeTab === 'coupons' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-black text-white">{t.tabCoupons}</h3>
                  <span className="text-xs text-slate-400">{coupons.length} {lang === 'ar' ? 'كوبونات نشطة' : 'active vouchers'}</span>
                </div>

                <button
                  onClick={() => setIsCouponModalOpen(true)}
                  className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold flex items-center gap-2 cursor-pointer shadow-md"
                >
                  <Plus className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'إنشاء كود خصم جديد' : 'New Promo Code'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {coupons.map((c) => (
                  <div key={c.code} className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 flex flex-col justify-between h-36">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-base font-black text-orange-400 tracking-wider">
                          {c.code}
                        </span>
                        <p className="text-xs text-white font-bold mt-1">
                          {c.discountType === 'percentage' ? `${c.value}% خصم` : `${c.value} ر.س خصم`}
                        </p>
                      </div>

                      <button
                        onClick={() => handleDeleteCoupon(c.code)}
                        className="text-slate-500 hover:text-rose-400 p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="text-[11px] text-slate-400 pt-2 border-t border-slate-700 flex items-center justify-between">
                      <span>الحد الأدنى: {c.minOrder} ر.س</span>
                      <span>استخدام: {c.usageCount} مرة</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. BRANCHES TAB */}
          {activeTab === 'branches' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-black text-white">{t.tabBranches}</h3>
                  <span className="text-xs text-slate-400">{branches.length} {lang === 'ar' ? 'فروع نشطة' : 'locations'}</span>
                </div>

                <button
                  onClick={() => {
                    setEditingBranch({
                      id: `branch-${Date.now()}`,
                      nameAr: '',
                      nameEn: '',
                      cityAr: 'الرياض',
                      cityEn: 'Riyadh',
                      addressAr: '',
                      addressEn: '',
                      phone: '+966 11 000 0000',
                      workingHoursAr: 'يومياً: 08:00 ص – 02:00 ص',
                      workingHoursEn: 'Daily: 08:00 AM – 02:00 AM',
                      isOpen: true
                    });
                    setIsBranchModalOpen(true);
                  }}
                  className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold flex items-center gap-2 cursor-pointer shadow-md"
                >
                  <Plus className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'إضافة فرع جديد' : 'Add Branch'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {branches.map((b) => (
                  <div key={b.id} className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-extrabold text-sm text-white">{lang === 'ar' ? b.nameAr : b.nameEn}</h4>
                        <p className="text-xs text-slate-400 mt-0.5">{lang === 'ar' ? b.addressAr : b.addressEn}</p>
                      </div>

                      <button
                        onClick={() => handleToggleBranchStatus(b)}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold cursor-pointer ${
                          b.isOpen ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                        }`}
                      >
                        {b.isOpen ? t.openNow : t.closedNow}
                      </button>
                    </div>

                    <div className="text-xs text-slate-400 space-y-1 pt-2 border-t border-slate-700">
                      <p>📞 {b.phone}</p>
                      <p>🕒 {lang === 'ar' ? b.workingHoursAr : b.workingHoursEn}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. SETTINGS TAB */}
          {activeTab === 'settings' && (
            <form onSubmit={handleSaveSettings} className="space-y-4 max-w-xl">
              <h3 className="text-sm font-black text-white">{t.tabSettings}</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-400 block mb-1">اسم المتجر (بالعربية)</label>
                  <input
                    type="text"
                    value={settings.storeNameAr}
                    onChange={(e) => setSettings({ ...settings, storeNameAr: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-slate-800 border border-slate-700 text-white outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-400 block mb-1">اسم المتجر (بالإنجليزية)</label>
                  <input
                    type="text"
                    value={settings.storeNameEn}
                    onChange={(e) => setSettings({ ...settings, storeNameEn: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-slate-800 border border-slate-700 text-white outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-400 block mb-1">رسوم التوصيل (ر.س)</label>
                  <input
                    type="number"
                    value={settings.deliveryFee}
                    onChange={(e) => setSettings({ ...settings, deliveryFee: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-slate-800 border border-slate-700 text-white outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-400 block mb-1">حد التوصيل المجاني</label>
                  <input
                    type="number"
                    value={settings.freeDeliveryThreshold}
                    onChange={(e) => setSettings({ ...settings, freeDeliveryThreshold: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-slate-800 border border-slate-700 text-white outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-400 block mb-1">الحد الأدنى للطلب</label>
                  <input
                    type="number"
                    value={settings.minOrderAmount}
                    onChange={(e) => setSettings({ ...settings, minOrderAmount: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-slate-800 border border-slate-700 text-white outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-400 block mb-1">رقم الواتساب</label>
                  <input
                    type="text"
                    value={settings.whatsappPhone}
                    onChange={(e) => setSettings({ ...settings, whatsappPhone: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-slate-800 border border-slate-700 text-white outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-400 block mb-1">الهاتف الموحد</label>
                  <input
                    type="text"
                    value={settings.contactPhone}
                    onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-slate-800 border border-slate-700 text-white outline-none"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold shadow-md cursor-pointer transition-colors"
                >
                  {t.save}
                </button>
              </div>
            </form>
          )}

          {/* Fallback for Categories & Customers */}
          {(activeTab === 'categories' || activeTab === 'customers') && (
            <div className="p-8 text-center text-slate-400 space-y-3">
              <CheckCircle2 className="w-12 h-12 mx-auto text-emerald-400" />
              <h4 className="text-sm font-bold text-white">
                {activeTab === 'categories' ? 'جميع التصنيفات الـ 9 مفعلة ومتصلة بالمنيو' : 'قاعدة بيانات العملاء متصلة ومحدثة بنقاط الولاء'}
              </h4>
              <p className="text-xs text-slate-500">
                {lang === 'ar' ? 'تعمل بكفاءة مع التحديث التلقائي وسرعة استجابة فائقة.' : 'Fully optimized and indexed.'}
              </p>
            </div>
          )}

        </div>

      </div>

      {/* PRODUCT ADD/EDIT MODAL */}
      {isProductModalOpen && editingProduct && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/80">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-md text-white space-y-4">
            <h3 className="text-base font-black">
              {lang === 'ar' ? 'تعديل أو إضافة منتج' : 'Product Details'}
            </h3>

            <form onSubmit={handleSaveProductModal} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-400 block mb-1">{t.productNameAr}</label>
                <input
                  type="text"
                  value={editingProduct.nameAr}
                  onChange={(e) => setEditingProduct({ ...editingProduct, nameAr: e.target.value })}
                  required
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-800 border border-slate-700 outline-none text-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-400 block mb-1">{t.productNameEn}</label>
                <input
                  type="text"
                  value={editingProduct.nameEn}
                  onChange={(e) => setEditingProduct({ ...editingProduct, nameEn: e.target.value })}
                  required
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-800 border border-slate-700 outline-none text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-400 block mb-1">{t.priceLabel}</label>
                  <input
                    type="number"
                    value={editingProduct.basePrice}
                    onChange={(e) => setEditingProduct({ ...editingProduct, basePrice: Number(e.target.value) })}
                    required
                    className="w-full px-3 py-2 text-xs rounded-xl bg-slate-800 border border-slate-700 outline-none text-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-400 block mb-1">{t.calories}</label>
                  <input
                    type="number"
                    value={editingProduct.calories}
                    onChange={(e) => setEditingProduct({ ...editingProduct, calories: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-slate-800 border border-slate-700 outline-none text-white"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-orange-600 text-white font-bold text-xs"
                >
                  {t.save}
                </button>
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 font-bold text-xs"
                >
                  {t.cancel}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CREATE COUPON MODAL */}
      {isCouponModalOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/80">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-sm text-white space-y-4">
            <h3 className="text-base font-black">
              {lang === 'ar' ? 'إنشاء كود خصم جديد' : 'New Promo Code'}
            </h3>

            <form onSubmit={handleCreateCoupon} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-400 block mb-1">الكود (مثال: FRESH25)</label>
                <input
                  type="text"
                  value={newCouponCode}
                  onChange={(e) => setNewCouponCode(e.target.value)}
                  required
                  placeholder="CODE"
                  className="w-full px-3 py-2 text-xs uppercase font-black rounded-xl bg-slate-800 border border-slate-700 outline-none text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-bold text-slate-400 block mb-1">نوع الخصم</label>
                  <select
                    value={newCouponType}
                    onChange={(e) => setNewCouponType(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-slate-800 border border-slate-700 outline-none text-white"
                  >
                    <option value="percentage">% نسبة مئوية</option>
                    <option value="fixed">مبلغ ثابت (ر.س)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-400 block mb-1">القيمة</label>
                  <input
                    type="number"
                    value={newCouponValue}
                    onChange={(e) => setNewCouponValue(Number(e.target.value))}
                    required
                    className="w-full px-3 py-2 text-xs rounded-xl bg-slate-800 border border-slate-700 outline-none text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-400 block mb-1">الحد الأدنى للطلب (ر.س)</label>
                <input
                  type="number"
                  value={newCouponMin}
                  onChange={(e) => setNewCouponMin(Number(e.target.value))}
                  required
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-800 border border-slate-700 outline-none text-white"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-orange-600 text-white font-bold text-xs"
                >
                  {t.confirm}
                </button>
                <button
                  type="button"
                  onClick={() => setIsCouponModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 font-bold text-xs"
                >
                  {t.cancel}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
