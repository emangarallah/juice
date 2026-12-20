import React, { useState } from 'react';
import { Sparkles, ShoppingBag, ArrowRight, ArrowLeft, Check, Flame } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Language, CartItem } from '../types';
import { soundEffects } from '../services/soundEffects';
import { ASSET_IMAGES } from '../services/storeService';

interface FlavorExplorerSectionProps {
  lang: Language;
  onAddToCart: (item: CartItem) => void;
}

interface FlavorWorld {
  id: string;
  nameAr: string;
  nameEn: string;
  icon: string;
  accentGradient: string;
  bgAtmosphere: string;
  textColor: string;
  image: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  price: number;
  stats: { labelAr: string; labelEn: string; value: string; percent: number }[];
  fallingEmoji: string;
}

export const FlavorExplorerSection: React.FC<FlavorExplorerSectionProps> = ({
  lang,
  onAddToCart
}) => {
  const flavorWorlds: FlavorWorld[] = [
    {
      id: 'mango',
      nameAr: 'مانجو فرغلي',
      nameEn: 'Tropical Mango',
      icon: '🥭',
      accentGradient: 'from-amber-500 via-orange-500 to-yellow-600',
      bgAtmosphere: 'bg-gradient-to-br from-amber-950/90 via-orange-950/80 to-amber-900/90',
      textColor: 'text-amber-400',
      image: ASSET_IMAGES.mangoCocktail,
      titleAr: 'عصير مانجو فرغلي مصري أصلي 100%',
      titleEn: '100% Authentic Farghali Mango Nectar',
      descAr: 'قوام حريري كثيف بنكهة المانجو الاستوائية الطبيعية الساحرة، معصور بدون قطرة ماء إضافية لنقاء استثنائي.',
      descEn: 'Velvety, unadulterated tropical mango puree celebrated for its deep sweet aroma and rich mouthfeel.',
      price: 19,
      stats: [
        { labelAr: 'حلاوة طبيعية', labelEn: 'Natural Sweetness', value: '95%', percent: 95 },
        { labelAr: 'فيتامين أ', labelEn: 'Vitamin A', value: '88%', percent: 88 },
        { labelAr: 'انتعاش فوري', labelEn: 'Instant Energy', value: '92%', percent: 92 }
      ],
      fallingEmoji: '🥭'
    },
    {
      id: 'strawberry',
      nameAr: 'فراولة بلدي',
      nameEn: 'Wild Strawberry',
      icon: '🍓',
      accentGradient: 'from-rose-600 via-red-500 to-pink-600',
      bgAtmosphere: 'bg-gradient-to-br from-rose-950/90 via-red-950/80 to-pink-950/90',
      textColor: 'text-rose-400',
      image: ASSET_IMAGES.hero,
      titleAr: 'فراولة بلدي مثلجة فائقة الانتعاش',
      titleEn: 'Chilled Ruby Strawberry Blast',
      descAr: 'فراولة طازجة منتقاة حبة بحبة، معصورة على البارد مع قطع الثلج ولمسة عسل جبلي خفيفة.',
      descEn: 'Hand-sorted farm strawberries cold-pressed with crystal ice and a kiss of natural mountain honey.',
      price: 21,
      stats: [
        { labelAr: 'مضادات أكسدة', labelEn: 'Antioxidants', value: '96%', percent: 96 },
        { labelAr: 'حلاوة متوازنة', labelEn: 'Balanced Tartness', value: '85%', percent: 85 },
        { labelAr: 'فيتامين سي', labelEn: 'Vitamin C', value: '90%', percent: 90 }
      ],
      fallingEmoji: '🍓'
    },
    {
      id: 'orange',
      nameAr: 'برتقال فالنسيا',
      nameEn: 'Valencia Orange',
      icon: '🍊',
      accentGradient: 'from-orange-500 via-amber-500 to-orange-600',
      bgAtmosphere: 'bg-gradient-to-br from-orange-950/90 via-amber-950/80 to-orange-900/90',
      textColor: 'text-orange-400',
      image: ASSET_IMAGES.orange,
      titleAr: 'برتقال فالنسيا معصور على البارد لحظياً',
      titleEn: 'Cold-Pressed Valencia Orange Juice',
      descAr: 'برتقال نقي 100% غني بالألياف والفيتامينات، يعطيك طاقة إيجابية فورية من أول رشفة.',
      descEn: '100% freshly pressed Valencia citrus bursting with live enzymes and natural sunshine vitamins.',
      price: 16,
      stats: [
        { labelAr: 'فيتامين سي نقي', labelEn: 'Pure Vitamin C', value: '100%', percent: 100 },
        { labelAr: 'طاقة حيوية', labelEn: 'Vitality Score', value: '95%', percent: 95 },
        { labelAr: 'سكر مضاف', labelEn: 'Added Sugar', value: '0%', percent: 5 }
      ],
      fallingEmoji: '🍊'
    },
    {
      id: 'pineapple',
      nameAr: 'أناناس استوائي',
      nameEn: 'Exotic Pineapple',
      icon: '🍍',
      accentGradient: 'from-yellow-500 via-amber-400 to-lime-600',
      bgAtmosphere: 'bg-gradient-to-br from-yellow-950/90 via-amber-950/80 to-lime-950/90',
      textColor: 'text-yellow-400',
      image: ASSET_IMAGES.fruitSalad,
      titleAr: 'عصير أناناس استوائي مثلج مع النعناع',
      titleEn: 'Tropical Chilled Pineapple & Mint',
      descAr: 'مستخلص الأناناس الاستوائي البارد مع لمسة نعناع بلدي، خفيف على المعدة ومنعش لأبعد الحدود.',
      descEn: 'Zesty golden pineapple cold-pressed with aromatic fresh mint for a deeply refreshing digestion boost.',
      price: 22,
      stats: [
        { labelAr: 'إنزيمات هضمية', labelEn: 'Bromelain Enzymes', value: '98%', percent: 98 },
        { labelAr: 'ترطيب عميق', labelEn: 'Hydration Power', value: '94%', percent: 94 },
        { labelAr: 'سعرات خفيفة', labelEn: 'Calorie Rating', value: '120 kcal', percent: 60 }
      ],
      fallingEmoji: '🍍'
    },
    {
      id: 'kiwi',
      nameAr: 'كيوي ذهبي',
      nameEn: 'Golden Kiwi',
      icon: '🥝',
      accentGradient: 'from-lime-600 via-emerald-600 to-teal-700',
      bgAtmosphere: 'bg-gradient-to-br from-emerald-950/90 via-lime-950/80 to-teal-950/90',
      textColor: 'text-lime-400',
      image: ASSET_IMAGES.fruitSalad,
      titleAr: 'كيوي ذهبي منعش مع التفاح الأخضر',
      titleEn: 'Golden Kiwi & Crisp Green Apple Blend',
      descAr: 'مزيج الديتوكس الأخضر الفاخر بتركيز عالي من الفيتامينات والمعادن لصحة ونشاط دائم.',
      descEn: 'Ultra-healthy emerald detox blend of golden kiwi, tart green apple and clean mountain minerals.',
      price: 23,
      stats: [
        { labelAr: 'مؤشر الديتوكس', labelEn: 'Detox Index', value: '99%', percent: 99 },
        { labelAr: 'فيتامين سي مضاعف', labelEn: 'Double Vit C', value: '100%', percent: 100 },
        { labelAr: 'ألياف طبيعية', labelEn: 'Active Fiber', value: '90%', percent: 90 }
      ],
      fallingEmoji: '🥝'
    },
    {
      id: 'wildberry',
      nameAr: 'توت بري',
      nameEn: 'Wild Berry',
      icon: '🫐',
      accentGradient: 'from-purple-600 via-fuchsia-600 to-indigo-800',
      bgAtmosphere: 'bg-gradient-to-br from-purple-950/90 via-indigo-950/80 to-fuchsia-950/90',
      textColor: 'text-purple-300',
      image: ASSET_IMAGES.berrySmoothie,
      titleAr: 'سموذي التوت البري الملكي مع الشيا',
      titleEn: 'Royal Wild Berry Smoothie with Chia',
      descAr: 'عالم من التوت الأزرق، التوت الأسود والفراولة ممزوج مع بذور الشيا لمذاق غني وفاخر.',
      descEn: 'A dark antioxidant powerhouse of wild blueberries, blackberries and organic chia seeds.',
      price: 26,
      stats: [
        { labelAr: 'مضادات أكسدة خارقة', labelEn: 'Super Antioxidants', value: '100%', percent: 100 },
        { labelAr: 'قوام سموذي كريمي', labelEn: 'Velvet Thickness', value: '92%', percent: 92 },
        { labelAr: 'طاقة ونشاط', labelEn: 'Cognitive Boost', value: '94%', percent: 94 }
      ],
      fallingEmoji: '🫐'
    }
  ];

  const [activeFlavor, setActiveFlavor] = useState<FlavorWorld>(flavorWorlds[0]);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [addedSuccess, setAddedSuccess] = useState(false);

  const selectFlavor = (flavor: FlavorWorld) => {
    if (activeFlavor.id === flavor.id) return;
    setIsTransitioning(true);
    soundEffects.playPop();

    setTimeout(() => {
      setActiveFlavor(flavor);
      setIsTransitioning(false);
      soundEffects.playSplash();
    }, 200);
  };

  const handleOrderFlavor = () => {
    const item: CartItem = {
      id: `ci-flavor-${activeFlavor.id}-${Date.now()}`,
      productId: `prod-flavor-${activeFlavor.id}`,
      productNameAr: activeFlavor.titleAr,
      productNameEn: activeFlavor.titleEn,
      productImage: activeFlavor.image,
      size: { id: 'M', nameAr: 'وسط (500 ml)', nameEn: 'Medium (500 ml)', volume: '500 ml', priceDiff: 0 },
      sugarLevel: '50%',
      iceLevel: 'normal',
      selectedAddOns: [],
      unitPrice: activeFlavor.price,
      quantity: 1,
      totalPrice: activeFlavor.price
    };

    soundEffects.playChime();
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.7 }
    });

    setAddedSuccess(true);
    onAddToCart(item);
    setTimeout(() => setAddedSuccess(false), 2000);
  };

  return (
    <section 
      id="flavor-explorer-section"
      className={`relative py-16 lg:py-24 transition-colors duration-700 overflow-hidden text-white ${activeFlavor.bgAtmosphere}`}
    >
      
      {/* Falling Fruit Chunks Particles (Drops into scene) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-10">
        <div className="absolute top-[8%] left-[10%] text-5xl opacity-40 animate-bounce" style={{ animationDuration: '4s' }}>
          {activeFlavor.fallingEmoji}
        </div>
        <div className="absolute top-[18%] right-[12%] text-4xl opacity-35 animate-bounce" style={{ animationDuration: '5s', animationDelay: '1s' }}>
          {activeFlavor.fallingEmoji}
        </div>
        <div className="absolute bottom-[20%] left-[8%] text-4xl opacity-30 animate-bounce" style={{ animationDuration: '4.5s', animationDelay: '0.5s' }}>
          {activeFlavor.fallingEmoji}
        </div>
        <div className="absolute bottom-[15%] right-[10%] text-5xl opacity-35 animate-bounce" style={{ animationDuration: '5.5s', animationDelay: '1.5s' }}>
          {activeFlavor.fallingEmoji}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-white text-xs font-black uppercase tracking-wider mb-2 border border-white/20">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin" />
            <span>{lang === 'ar' ? 'رحلة حسية في عالم النكهات' : 'Sensory Flavor Odyssey'}</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight drop-shadow-md">
            {lang === 'ar' ? 'اكتشف عالم النكهات الطبيعية' : 'Explore Vibrant Flavor Worlds'}
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-xl mx-auto leading-relaxed">
            {lang === 'ar'
              ? 'اختر فاكهتك المفضلة وانغمس في عالمها المتكامل من الألوان والمذاق الاستوائي المنعش.'
              : 'Tap your favorite fruit and immerse yourself in its dynamic color world, taste profile and pure orchard energy.'}
          </p>
        </div>

        {/* Flavor Selector Tabs */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-12">
          {flavorWorlds.map((flavor) => {
            const isSelected = activeFlavor.id === flavor.id;
            return (
              <button
                key={flavor.id}
                onClick={() => selectFlavor(flavor)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
                  isSelected
                    ? `bg-white text-slate-950 shadow-xl scale-105 border-2 border-white`
                    : `bg-white/10 hover:bg-white/20 text-white/90 border border-white/10 backdrop-blur-md`
                }`}
              >
                <span className="text-lg">{flavor.icon}</span>
                <span>{lang === 'ar' ? flavor.nameAr : flavor.nameEn}</span>
              </button>
            );
          })}
        </div>

        {/* Active Flavor Showcase Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-black/30 backdrop-blur-xl rounded-3xl p-6 sm:p-10 border border-white/15 shadow-2xl">
          
          {/* Left Column: Zoomed Beverage Glass + Liquid Splash */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center">
            
            <div className={`relative w-full max-w-sm h-72 sm:h-96 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/40 transition-all duration-500 ${
              isTransitioning ? 'scale-90 opacity-40 rotate-3' : 'scale-100 opacity-100 rotate-0'
            }`}>
              <img
                src={activeFlavor.image}
                alt={activeFlavor.titleAr}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />

              {/* Dynamic Theme Gradient Scrim */}
              <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6`} />

              {/* Corner Badge */}
              <div className="absolute top-4 right-4 rtl:right-auto rtl:left-4 px-3 py-1 rounded-xl bg-black/60 backdrop-blur-md text-white font-extrabold text-xs flex items-center gap-1.5 border border-white/20">
                <Flame className="w-3.5 h-3.5 text-amber-400 fill-current" />
                <span>{lang === 'ar' ? 'معصور على البارد' : 'Cold-Pressed'}</span>
              </div>
            </div>

            {/* Glowing Floor Light */}
            <div className="w-48 h-6 bg-white/20 rounded-full blur-xl -mt-3" />

          </div>

          {/* Right Column: Narrative, Taste Radar & Instant Add */}
          <div className="lg:col-span-6 space-y-6 text-start">
            
            <div className="space-y-2">
              <span className={`text-xs font-black uppercase tracking-widest ${activeFlavor.textColor}`}>
                {activeFlavor.icon} {lang === 'ar' ? 'المذاق الملكي المختار' : 'Featured Royal Blend'}
              </span>

              <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                {lang === 'ar' ? activeFlavor.titleAr : activeFlavor.titleEn}
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {lang === 'ar' ? activeFlavor.descAr : activeFlavor.descEn}
              </p>
            </div>

            {/* Taste Radar & Micronutrient Meters */}
            <div className="space-y-3 p-4 rounded-2xl bg-white/5 border border-white/10">
              <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider block mb-1">
                {lang === 'ar' ? 'مؤشرات النكهة والقيمة الغذائية:' : 'Flavor Profile & Nutrients:'}
              </span>

              <div className="space-y-2.5">
                {activeFlavor.stats.map((st, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-slate-200">{lang === 'ar' ? st.labelAr : st.labelEn}</span>
                      <span className="text-white tabular-nums">{st.value}</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r ${activeFlavor.accentGradient} transition-all duration-700`}
                        style={{ width: `${st.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Price & Action Button */}
            <div className="pt-2 flex items-center justify-between gap-4">
              <div>
                <span className="text-xs text-slate-400 block">{lang === 'ar' ? 'السعر' : 'Price'}</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-white tabular-nums">
                    {activeFlavor.price}
                  </span>
                  <span className="text-sm font-bold text-amber-400">
                    {lang === 'ar' ? 'ر.س' : 'SAR'}
                  </span>
                </div>
              </div>

              <button
                onClick={handleOrderFlavor}
                className={`py-4 px-8 rounded-2xl font-black text-sm shadow-xl flex items-center gap-2.5 transition-all cursor-pointer active:scale-95 ${
                  addedSuccess
                    ? 'bg-emerald-600 text-white shadow-emerald-600/40'
                    : 'bg-white hover:bg-orange-50 text-slate-950 shadow-white/20'
                }`}
              >
                {addedSuccess ? (
                  <>
                    <Check className="w-5 h-5 text-white animate-scale" />
                    <span>{lang === 'ar' ? 'تمت الإضافة بنجاح!' : 'Added to Cart!'}</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5 text-orange-600" />
                    <span>{lang === 'ar' ? 'أضف هذا العصير للسلة' : 'Add to Cart'}</span>
                  </>
                )}
              </button>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};
