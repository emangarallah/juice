import React, { useState, useEffect, useMemo } from 'react';
import { 
  Citrus, 
  Sparkles, 
  Flame, 
  Star, 
  Filter, 
  ShoppingBag, 
  Heart, 
  Search, 
  ArrowLeft, 
  ArrowRight,
  TrendingUp,
  Award
} from 'lucide-react';
import { 
  Product, 
  Category, 
  CategoryId, 
  CartItem, 
  Order, 
  Language 
} from './types';
import { translations } from './i18n/translations';
import { storeService } from './services/storeService';

// Component imports
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { HeroSection } from './components/HeroSection';
import { CategoryFilter } from './components/CategoryFilter';
import { ProductCard } from './components/ProductCard';
import { JuiceMoodFinder } from './components/JuiceMoodFinder';
import { MixJuiceStudio } from './components/MixJuiceStudio';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderTrackerModal } from './components/OrderTrackerModal';
import { CustomerAccountModal } from './components/CustomerAccountModal';
import { AdminDashboard } from './components/AdminDashboard';
import { FeaturesSection } from './components/FeaturesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BranchesSection } from './components/BranchesSection';
import { Footer } from './components/Footer';
import { SplashScreen } from './components/SplashScreen';
import { Toast, ToastMessage } from './components/Toast';
import { ScrollReveal } from './components/ScrollReveal';
import { FloatingFruitParticles } from './components/FloatingFruitParticles';
import { MarqueeTicker } from './components/MarqueeTicker';
import { ScrollAcrobatCompanion } from './components/ScrollAcrobatCompanion';
import { FlavorExplorerSection } from './components/FlavorExplorerSection';
import { FlyToCartAnimation, FlyItemEvent } from './components/FlyToCartAnimation';

export default function App() {
  // 1. Language state
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('juicetime_lang');
      return (saved === 'ar' || saved === 'en') ? saved : 'ar';
    } catch {
      return 'ar';
    }
  });

  const t = translations[lang];

  useEffect(() => {
    try {
      localStorage.setItem('juicetime_lang', lang);
    } catch (e) {
      console.warn(e);
    }
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const toggleLanguage = () => {
    setLang(prev => (prev === 'ar' ? 'en' : 'ar'));
  };

  // 2. Splash Screen state
  const [showSplash, setShowSplash] = useState(true);

  // 3. Store State
  const [products, setProducts] = useState<Product[]>(() => storeService.getProducts());
  const [categories, setCategories] = useState<Category[]>(() => storeService.getCategories());
  const [branches, setBranches] = useState(() => storeService.getBranches());
  const [cart, setCart] = useState<CartItem[]>(() => storeService.getCart());
  const [user, setUser] = useState(() => storeService.getUser());

  // 4. UI Filters & Navigation State
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileTab, setMobileTab] = useState<'home' | 'menu' | 'mix' | 'favorites' | 'account'>('home');

  // 5. Modals & Drawers State
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutDiscount, setCheckoutDiscount] = useState(0);
  const [checkoutCouponCode, setCheckoutCouponCode] = useState<string | undefined>(undefined);

  const [activeTrackingOrderId, setActiveTrackingOrderId] = useState<string | null>(null);
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [selectedProductForDetail, setSelectedProductForDetail] = useState<Product | null>(null);
  const [editingMixInStudio, setEditingMixInStudio] = useState<CartItem | undefined>(undefined);
  const [showMixStudioSection, setShowMixStudioSection] = useState(false);
  const [flyEvent, setFlyEvent] = useState<FlyItemEvent | null>(null);

  // 6. Toast Notification State
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = (type: 'success' | 'info' | 'error', title: string, description?: string) => {
    setToast({
      id: `toast-${Date.now()}`,
      type,
      title,
      description
    });
  };

  // Refresh App State helper
  const handleRefreshData = () => {
    setProducts(storeService.getProducts());
    setCategories(storeService.getCategories());
    setBranches(storeService.getBranches());
    setCart(storeService.getCart());
    setUser(storeService.getUser());
  };

  // Cart actions
  const handleAddToCart = (item: CartItem, origin?: { x: number; y: number }) => {
    const updated = storeService.addToCart(item);
    setCart([...updated]);

    // Trigger Flying thumbnail toward cart
    setFlyEvent({
      id: `fly-${Date.now()}`,
      image: item.productImage,
      startX: origin?.x ?? (window.innerWidth > 640 ? window.innerWidth / 2 : window.innerWidth * 0.45),
      startY: origin?.y ?? window.innerHeight * 0.55
    });

    showToast(
      'success',
      lang === 'ar' ? 'تمت الإضافة إلى السلة بنجاح!' : 'Added to cart!',
      lang === 'ar' ? `${item.productNameAr} (${item.quantity}×)` : `${item.productNameEn} (${item.quantity}×)`
    );
  };

  const handleUpdateCartQuantity = (id: string, qty: number) => {
    const updated = storeService.updateCartQuantity(id, qty);
    setCart([...updated]);
  };

  const handleRemoveCartItem = (id: string) => {
    const updated = storeService.removeCartItem(id);
    setCart([...updated]);
    showToast('info', lang === 'ar' ? 'تم حذف العنصر من السلة' : 'Item removed from cart');
  };

  const handleQuickAdd = (product: Product, origin?: { x: number; y: number }) => {
    const cartItem: CartItem = {
      id: `ci-${Date.now()}`,
      productId: product.id,
      productNameAr: product.nameAr,
      productNameEn: product.nameEn,
      productImage: product.image,
      size: product.sizes[0] || { id: 'M', nameAr: 'وسط', nameEn: 'Medium', volume: '500 ml', priceDiff: 0 },
      sugarLevel: '50%',
      iceLevel: 'normal',
      selectedAddOns: [],
      unitPrice: product.basePrice,
      quantity: 1,
      totalPrice: product.basePrice
    };
    handleAddToCart(cartItem, origin);
  };

  const handleToggleFavorite = (productId: string) => {
    const isFav = storeService.toggleFavorite(productId);
    setUser(storeService.getUser());
    showToast(
      'info',
      isFav ? (lang === 'ar' ? 'أُضيف للمفضلة ❤️' : 'Added to favorites ❤️') : (lang === 'ar' ? 'أُزيل من المفضلة' : 'Removed from favorites')
    );
  };

  // Checkout flow
  const handleProceedToCheckout = (discount: number, coupon?: string) => {
    setCheckoutDiscount(discount);
    setCheckoutCouponCode(coupon);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderCreated = (order: Order) => {
    setCart([]);
    setUser(storeService.getUser());
    setActiveTrackingOrderId(order.id);
  };

  // Reorder items from past orders
  const handleReorder = (items: CartItem[]) => {
    items.forEach(it => {
      storeService.addToCart({
        ...it,
        id: `ci-${Date.now()}-${Math.random()}`
      });
    });
    setCart(storeService.getCart());
    setIsCartOpen(true);
    showToast(
      'success',
      lang === 'ar' ? 'تمت إضافة عناصر الطلب السابق إلى السلة!' : 'Previous order items added to cart!'
    );
  };

  // Filtered Products
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      // Category match
      if (selectedCategory !== 'all' && p.categoryId !== selectedCategory) {
        return false;
      }
      // Search match
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesAr = p.nameAr.toLowerCase().includes(q) || p.descriptionAr.toLowerCase().includes(q);
        const matchesEn = p.nameEn.toLowerCase().includes(q) || p.descriptionEn.toLowerCase().includes(q);
        return matchesAr || matchesEn;
      }
      return true;
    });
  }, [products, selectedCategory, searchQuery]);

  // Featured sections
  const bestSellers = useMemo(() => products.filter(p => p.isBestSeller), [products]);
  const newArrivals = useMemo(() => products.filter(p => p.isNew), [products]);

  // Navigation handlers
  const scrollToMenu = () => {
    setSelectedCategory('all');
    setShowMixStudioSection(false);
    const el = document.getElementById('menu-catalog-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNavigateToMix = () => {
    setShowMixStudioSection(true);
    const el = document.getElementById('mix-juice-studio-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectMobileTab = (tab: 'home' | 'menu' | 'mix' | 'favorites' | 'account') => {
    setMobileTab(tab);
    if (tab === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (tab === 'menu') {
      scrollToMenu();
    } else if (tab === 'mix') {
      handleNavigateToMix();
    } else if (tab === 'favorites') {
      setIsAccountModalOpen(true);
    } else if (tab === 'account') {
      setIsAccountModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf9f6] text-slate-800 font-sans selection:bg-orange-500 selection:text-white relative overflow-x-hidden">
      
      {/* Ambient Floating Fruits Particles drifting with scroll */}
      <FloatingFruitParticles />

      {/* 1. Splash Screen on initial visit */}
      {showSplash && (
        <SplashScreen
          lang={lang}
          onFinish={() => setShowSplash(false)}
        />
      )}

      {/* 2. Top Navigation Bar */}
      <Header
        lang={lang}
        onToggleLang={toggleLanguage}
        cartCount={cart.reduce((sum, i) => sum + i.quantity, 0)}
        favoritesCount={user.favoriteProductIds.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenFavorites={() => setIsAccountModalOpen(true)}
        onOpenAccount={() => setIsAccountModalOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        isAdminMode={isAdminOpen}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onNavigateToMix={handleNavigateToMix}
        onNavigateHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onNavigateMenu={scrollToMenu}
      />

      {/* 3. Hero Section */}
      <HeroSection
        lang={lang}
        onOrderNow={scrollToMenu}
        onOpenMixStudio={handleNavigateToMix}
      />

      {/* High-Energy Animated Marquee Ribbon 1 */}
      <MarqueeTicker lang={lang} variant="orange" />

      {/* Help customers discover a drink that matches their mood */}
      <ScrollReveal animation="up" delay={90}>
        <JuiceMoodFinder
          products={products}
          lang={lang}
          onSelectProduct={setSelectedProductForDetail}
        />
      </ScrollReveal>

      {/* 4. Mix Your Own Juice Interactive Studio Showcase */}
      <ScrollReveal animation="scale" delay={100}>
        <section id="mix-juice-studio-section" className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative z-10">
          <MixJuiceStudio
            lang={lang}
            onAddToCart={handleAddToCart}
            initialMixToEdit={editingMixInStudio}
            onClose={editingMixInStudio ? () => setEditingMixInStudio(undefined) : undefined}
          />
        </section>
      </ScrollReveal>

      {/* 5. Best Sellers Section */}
      {bestSellers.length > 0 && !searchQuery && selectedCategory === 'all' && (
        <ScrollReveal animation="up" delay={150}>
          <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold animate-pulse">
                  <Flame className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                    {lang === 'ar' ? 'المشروبات الأكثر طلباً' : 'Best Sellers'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {lang === 'ar' ? 'المشروبات التي نالت أعلى تقييمات من عملائنا' : 'Customer favorites and top-rated refreshment picks'}
                  </p>
                </div>
              </div>

              <button
                onClick={scrollToMenu}
                className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1 cursor-pointer"
              >
                <span>{lang === 'ar' ? 'عرض الكل' : 'View all'}</span>
                {lang === 'ar' ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {bestSellers.slice(0, 4).map((product, idx) => (
                <ScrollReveal key={product.id} animation="up" delay={idx * 80}>
                  <ProductCard
                    product={product}
                    lang={lang}
                    isFavorite={user.favoriteProductIds.includes(product.id)}
                    onToggleFavorite={handleToggleFavorite}
                    onOpenCustomize={setSelectedProductForDetail}
                    onQuickAddToCart={handleQuickAdd}
                  />
                </ScrollReveal>
              ))}
            </div>
          </section>
        </ScrollReveal>
      )}

      {/* Flavor Explorer Discovery Odyssey */}
      <ScrollReveal animation="scale" delay={120}>
        <FlavorExplorerSection
          lang={lang}
          onAddToCart={handleAddToCart}
        />
      </ScrollReveal>

      {/* 6. Main Interactive Menu & Category Filter Section */}
      <ScrollReveal animation="up" delay={100}>
        <section id="menu-catalog-section" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 relative z-10">
          
          {/* Section Heading */}
          <div className="text-center sm:text-start mb-6">
            <span className="text-xs font-extrabold text-orange-600 uppercase tracking-widest block mb-1">
              {lang === 'ar' ? 'منيو العصائر والقهوة' : 'Juice & Coffee Menu'}
            </span>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                {searchQuery 
                  ? (lang === 'ar' ? `نتائج البحث عن: "${searchQuery}"` : `Search results for: "${searchQuery}"`)
                  : (lang === 'ar' ? 'اكتشف مجموعتنا الكاملة' : 'Explore Complete Menu')}
              </h2>
              <span className="text-xs font-bold text-slate-500 tabular-nums">
                {filteredProducts.length} {lang === 'ar' ? 'منتج متوفر' : 'items available'}
              </span>
            </div>
          </div>

          {/* Category Pills Filter */}
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            lang={lang}
          />

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="py-16 text-center space-y-4 bg-white rounded-3xl border border-slate-200/80 p-8 my-6">
              <div className="w-16 h-16 rounded-2xl bg-orange-50 text-orange-400 flex items-center justify-center mx-auto">
                <Citrus className="w-8 h-8 animate-spin" />
              </div>
              <h3 className="font-extrabold text-base text-slate-900">
                {t.noResultsFound}
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                {lang === 'ar' ? 'جرب البحث بكلمة مختلفة أو تصفح الأقسام الأخرى' : 'Try searching for something else or reset filters.'}
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="px-5 py-2.5 rounded-xl bg-orange-600 text-white font-bold text-xs"
              >
                {lang === 'ar' ? 'إعادة ضبط البحث' : 'Reset search'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
              {filteredProducts.map((product, idx) => (
                <ScrollReveal key={product.id} animation="up" delay={(idx % 4) * 60}>
                  <ProductCard
                    product={product}
                    lang={lang}
                    isFavorite={user.favoriteProductIds.includes(product.id)}
                    onToggleFavorite={handleToggleFavorite}
                    onOpenCustomize={setSelectedProductForDetail}
                    onQuickAddToCart={handleQuickAdd}
                  />
                </ScrollReveal>
              ))}
            </div>
          )}

        </section>
      </ScrollReveal>

      {/* Fresh Lime Animated Marquee Ribbon 2 */}
      <MarqueeTicker lang={lang} variant="lime" />

      {/* 7. Why Choose Us Section */}
      <ScrollReveal animation="left" delay={120}>
        <div className="relative z-10">
          <FeaturesSection lang={lang} />
        </div>
      </ScrollReveal>

      {/* 8. Customer Reviews & Social Proof */}
      <ScrollReveal animation="right" delay={120}>
        <div className="relative z-10">
          <TestimonialsSection lang={lang} />
        </div>
      </ScrollReveal>

      {/* 9. Branches & Contact */}
      <ScrollReveal animation="scale" delay={150}>
        <div className="relative z-10">
          <BranchesSection branches={branches} lang={lang} />
        </div>
      </ScrollReveal>

      {/* 10. Footer */}
      <Footer
        lang={lang}
        onNavigateMenu={scrollToMenu}
        onNavigateMix={handleNavigateToMix}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* 11. Mobile Bottom Navigation */}
      <BottomNav
        lang={lang}
        activeTab={mobileTab}
        onSelectTab={handleSelectMobileTab}
        cartCount={cart.reduce((sum, i) => sum + i.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* 12. Floating Scroll Acrobat Companion & Scroll-To-Top Widget */}
      <ScrollAcrobatCompanion lang={lang} />

      {/* MODAL 1: Product Customization Modal */}
      {selectedProductForDetail && (
        <ProductDetailModal
          product={selectedProductForDetail}
          lang={lang}
          onClose={() => setSelectedProductForDetail(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* MODAL 2: Cart Slide-Over Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        lang={lang}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onEditCustomMix={(item) => {
          setIsCartOpen(false);
          setEditingMixInStudio(item);
          handleNavigateToMix();
        }}
        onProceedToCheckout={handleProceedToCheckout}
        onExploreMenu={scrollToMenu}
      />

      {/* MODAL 3: Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        discountAmount={checkoutDiscount}
        couponCode={checkoutCouponCode}
        lang={lang}
        onOrderCreated={handleOrderCreated}
      />

      {/* MODAL 4: Order Tracker Modal */}
      {activeTrackingOrderId && (
        <OrderTrackerModal
          orderId={activeTrackingOrderId}
          lang={lang}
          onClose={() => setActiveTrackingOrderId(null)}
        />
      )}

      {/* MODAL 5: Customer Account & Loyalty Modal */}
      <CustomerAccountModal
        isOpen={isAccountModalOpen}
        onClose={() => setIsAccountModalOpen(false)}
        lang={lang}
        onTrackOrder={(orderId) => setActiveTrackingOrderId(orderId)}
        onReorder={handleReorder}
        onAddToCartFromFavs={(productId) => {
          const prod = products.find(p => p.id === productId);
          if (prod) handleQuickAdd(prod);
        }}
      />

      {/* MODAL 6: Admin Management Console */}
      {isAdminOpen && (
        <AdminDashboard
          lang={lang}
          onClose={() => setIsAdminOpen(false)}
          onRefreshAppState={handleRefreshData}
        />
      )}

      {/* Live Toast Notification */}
      <Toast toast={toast} onClose={() => setToast(null)} />

      {/* Parabolic Flying Product Animation to Cart */}
      <FlyToCartAnimation
        flyEvent={flyEvent}
        onAnimationEnd={() => setFlyEvent(null)}
      />

    </div>
  );
}
