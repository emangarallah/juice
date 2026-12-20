import React, { useState, useMemo } from 'react';
import { 
  Sparkles, 
  Check, 
  ShoppingBag, 
  RotateCcw, 
  Flame, 
  Zap, 
  Droplets,
  Plus
} from 'lucide-react';
import { 
  Language, 
  CustomMixIngredient, 
  ProductSize, 
  AddOnOption, 
  CartItem, 
  CustomMixConfiguration 
} from '../types';
import { translations } from '../i18n/translations';
import { 
  MIX_BASE_INGREDIENTS, 
  MIX_FRUIT_INGREDIENTS, 
  AVAILABLE_ADDONS,
  ASSET_IMAGES 
} from '../services/storeService';

interface MixJuiceStudioProps {
  lang: Language;
  onAddToCart: (item: CartItem) => void;
  onClose?: () => void;
  initialMixToEdit?: CartItem;
}

const CUP_SIZES: ProductSize[] = [
  { id: 'S', nameAr: 'صغير (330 مل)', nameEn: 'Small (330ml)', volume: '330 ml', priceDiff: 0 },
  { id: 'M', nameAr: 'وسط (500 مل)', nameEn: 'Medium (500ml)', volume: '500 ml', priceDiff: 6 },
  { id: 'L', nameAr: 'كبير (750 مل)', nameEn: 'Large (750ml)', volume: '750 ml', priceDiff: 11 }
];

export const MixJuiceStudio: React.FC<MixJuiceStudioProps> = ({
  lang,
  onAddToCart,
  onClose,
  initialMixToEdit
}) => {
  const t = translations[lang];

  // Base state
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [selectedBase, setSelectedBase] = useState<CustomMixIngredient>(
    initialMixToEdit?.customMixDetails?.baseIngredient || MIX_BASE_INGREDIENTS[0]
  );
  const [selectedFruits, setSelectedFruits] = useState<CustomMixIngredient[]>(
    initialMixToEdit?.customMixDetails?.selectedFruits || [MIX_FRUIT_INGREDIENTS[0]]
  );
  const [selectedSize, setSelectedSize] = useState<ProductSize>(
    initialMixToEdit?.size || CUP_SIZES[1] // M default
  );
  const [sugarLevel, setSugarLevel] = useState<'0%' | '25%' | '50%' | '100%'>(
    initialMixToEdit?.sugarLevel || '50%'
  );
  const [iceLevel, setIceLevel] = useState<'none' | 'light' | 'normal'>(
    initialMixToEdit?.iceLevel || 'normal'
  );
  const [selectedAddOns, setSelectedAddOns] = useState<AddOnOption[]>(
    initialMixToEdit?.selectedAddOns || []
  );
  const [customName, setCustomName] = useState<string>(
    initialMixToEdit?.customMixDetails?.customName || 
    (lang === 'ar' ? 'خلطة انتعاشي الخاصة' : 'My Signature Blend')
  );
  const [specialNotes, setSpecialNotes] = useState<string>(
    initialMixToEdit?.specialNotes || ''
  );
  const [isSuccessAnimated, setIsSuccessAnimated] = useState(false);

  // Price Calculation
  const BASE_PRICE = 20; // Starting price for base juice
  const finalPrice = useMemo(() => {
    let price = BASE_PRICE;
    price += selectedBase.extraPrice;
    selectedFruits.forEach(f => {
      price += f.extraPrice;
    });
    price += selectedSize.priceDiff;
    selectedAddOns.forEach(a => {
      price += a.price;
    });
    return price;
  }, [selectedBase, selectedFruits, selectedSize, selectedAddOns]);

  // Liquid color computation
  const primaryLiquidColor = selectedBase.color;
  const secondaryFruitColor = selectedFruits.length > 0 ? selectedFruits[0].color : selectedBase.color;

  const toggleFruit = (fruit: CustomMixIngredient) => {
    if (selectedFruits.some(f => f.id === fruit.id)) {
      setSelectedFruits(selectedFruits.filter(f => f.id !== fruit.id));
    } else {
      if (selectedFruits.length >= 4) {
        return; // Max 4 extra fruits
      }
      setSelectedFruits([...selectedFruits, fruit]);
    }
  };

  const toggleAddOn = (addon: AddOnOption) => {
    if (selectedAddOns.some(a => a.id === addon.id)) {
      setSelectedAddOns(selectedAddOns.filter(a => a.id !== addon.id));
    } else {
      setSelectedAddOns([...selectedAddOns, addon]);
    }
  };

  const handleReset = () => {
    setSelectedBase(MIX_BASE_INGREDIENTS[0]);
    setSelectedFruits([MIX_FRUIT_INGREDIENTS[0]]);
    setSelectedSize(CUP_SIZES[1]);
    setSugarLevel('50%');
    setIceLevel('normal');
    setSelectedAddOns([]);
    setCustomName(lang === 'ar' ? 'خلطة انتعاشي الخاصة' : 'My Signature Blend');
    setCurrentStep(1);
  };

  const handleSaveToCart = () => {
    const customConfig: CustomMixConfiguration = {
      customName: customName.trim() || (lang === 'ar' ? 'عصير تايم مكس الخاص' : 'Juice Time Custom Mix'),
      baseIngredient: selectedBase,
      selectedFruits,
      size: selectedSize,
      sugarLevel,
      iceLevel,
      addOns: selectedAddOns,
      calculatedPrice: finalPrice,
      notes: specialNotes
    };

    const cartItem: CartItem = {
      id: initialMixToEdit?.id || `mix-${Date.now()}`,
      productId: 'custom-mix-item',
      productNameAr: customConfig.customName,
      productNameEn: customConfig.customName,
      productImage: ASSET_IMAGES.mangoCocktail,
      size: selectedSize,
      sugarLevel,
      iceLevel,
      selectedAddOns,
      specialNotes,
      unitPrice: finalPrice,
      quantity: 1,
      totalPrice: finalPrice,
      isCustomMix: true,
      customMixDetails: customConfig
    };

    setIsSuccessAnimated(true);
    setTimeout(() => {
      onAddToCart(cartItem);
      setIsSuccessAnimated(false);
      if (onClose) onClose();
    }, 600);
  };

  return (
    <div className="bg-white rounded-3xl border border-orange-100 shadow-xl overflow-hidden max-w-6xl mx-auto my-6">
      
      {/* Studio Header */}
      <div className="bg-gradient-to-r from-orange-600 via-amber-500 to-lime-600 p-6 sm:p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-10 -mt-10 w-44 h-44 rounded-full bg-white/10 blur-xl pointer-events-none" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold mb-2">
              <Sparkles className="w-4 h-4 animate-spin" style={{ animationDuration: '4s' }} />
              <span>{t.mixStudioEnglishTitle}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              {t.mixStudioTitle}
            </h2>
            <p className="text-sm text-orange-50 max-w-xl mt-1 leading-relaxed">
              {t.mixStudioSubtitle}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleReset}
              className="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 active:scale-95 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.resetMix}</span>
            </button>
            {onClose && (
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-black/20 hover:bg-black/30 text-xs font-bold transition-colors cursor-pointer"
              >
                {t.close}
              </button>
            )}
          </div>
        </div>

        {/* Step Navigation Tabs */}
        <div className="grid grid-cols-6 gap-2 mt-6 pt-4 border-t border-white/20 overflow-x-auto text-xs font-bold">
          {[
            { step: 1, title: lang === 'ar' ? '1. القاعدة' : '1. Base' },
            { step: 2, title: lang === 'ar' ? '2. الفواكه' : '2. Fruits' },
            { step: 3, title: lang === 'ar' ? '3. الحجم' : '3. Size' },
            { step: 4, title: lang === 'ar' ? '4. السكر' : '4. Sugar' },
            { step: 5, title: lang === 'ar' ? '5. الثلج' : '5. Ice' },
            { step: 6, title: lang === 'ar' ? '6. الإضافات' : '6. Extras' }
          ].map(s => (
            <button
              key={s.step}
              onClick={() => setCurrentStep(s.step)}
              className={`py-2 px-2.5 rounded-xl transition-all cursor-pointer whitespace-nowrap text-center ${
                currentStep === s.step
                  ? 'bg-white text-orange-700 shadow-md scale-102 font-extrabold'
                  : 'bg-white/15 text-white/90 hover:bg-white/25'
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>
      </div>

      {/* Main Studio Body: Split View (Interactive Visual Cup Simulator on Left/Right + Controls) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8">
        
        {/* Visual Glass Simulation Anchor (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-between bg-gradient-to-b from-slate-50 to-orange-50/50 p-6 rounded-3xl border border-orange-100/80">
          
          <div className="w-full flex items-center justify-between mb-4 text-xs font-bold text-slate-500">
            <span className="flex items-center gap-1.5 text-orange-600">
              <Droplets className="w-4 h-4 animate-bounce" />
              <span>{lang === 'ar' ? 'محاكاة العصير الحي' : 'Live Blend Simulator'}</span>
            </span>
            <span className="bg-white px-2.5 py-1 rounded-lg border border-slate-200">
              {selectedSize.volume}
            </span>
          </div>

          {/* The Animated Glass Container */}
          <div className="relative w-48 h-72 sm:w-56 sm:h-80 my-4 flex items-end justify-center">
            
            {/* Striped Paper Straw */}
            <div 
              className="absolute -top-12 z-20 w-3.5 h-64 rounded-full border border-black/10 shadow-md rotate-12 transform origin-bottom"
              style={{
                background: 'repeating-linear-gradient(45deg, #ea580c, #ea580c 10px, #ffffff 10px, #ffffff 20px)'
              }}
            />

            {/* Glass Rim */}
            <div className="absolute top-0 w-44 sm:w-52 h-4 rounded-full border-2 border-white/90 bg-white/40 backdrop-blur-md shadow-xs z-20" />

            {/* The Glass Cup Shape */}
            <div className="relative w-40 sm:w-48 h-64 sm:h-72 rounded-b-[40px] border-4 border-t-0 border-white/80 bg-white/20 backdrop-blur-xs overflow-hidden shadow-2xl shadow-orange-950/15 flex items-end justify-center">
              
              {/* Glass reflection highlight */}
              <div className="absolute left-3 top-2 w-3 h-full bg-gradient-to-r from-white/60 to-transparent rounded-full z-30 pointer-events-none" />

              {/* Liquid Fill Level (Dynamic height based on size) */}
              <div 
                className="w-full transition-all duration-700 ease-out relative flex flex-col justify-end overflow-hidden"
                style={{
                  height: selectedSize.id === 'S' ? '70%' : selectedSize.id === 'M' ? '84%' : '94%',
                  background: `linear-gradient(to top, ${primaryLiquidColor}, ${secondaryFruitColor})`
                }}
              >
                {/* Surface Foam / Wave */}
                <div 
                  className="w-full h-4 bg-white/30 backdrop-blur-xs absolute top-0 left-0 right-0 animate-pulse"
                />

                {/* Floating Ice Cubes */}
                {iceLevel !== 'none' && (
                  <div className="absolute inset-0 pointer-events-none z-10 flex flex-wrap gap-2 p-3 justify-center items-start">
                    <div className="w-7 h-7 rounded-lg bg-white/50 border border-white/80 backdrop-blur-xs shadow-xs animate-float" />
                    <div className="w-6 h-6 rounded-lg bg-white/45 border border-white/80 backdrop-blur-xs shadow-xs animate-float-delayed" />
                    {iceLevel === 'normal' && (
                      <div className="w-8 h-8 rounded-lg bg-white/50 border border-white/80 backdrop-blur-xs shadow-xs animate-float" />
                    )}
                  </div>
                )}

                {/* Fruit chunks particles effect */}
                <div className="absolute inset-0 pointer-events-none flex flex-wrap items-center justify-around p-4 opacity-80">
                  {selectedFruits.map((fruit, idx) => (
                    <span 
                      key={fruit.id + idx}
                      className="text-lg animate-bounce select-none"
                      style={{ animationDuration: `${2 + idx * 0.5}s` }}
                    >
                      {fruit.icon}
                    </span>
                  ))}
                </div>

                {/* Toppings indicator (honey, nuts, ice cream) */}
                {selectedAddOns.length > 0 && (
                  <div className="absolute top-2 left-0 right-0 flex justify-center gap-1 z-20">
                    {selectedAddOns.map(addon => (
                      <span 
                        key={addon.id} 
                        className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-white/90 text-slate-800 shadow-xs"
                      >
                        {addon.id === 'honey' ? '🍯 عسل' : addon.id === 'icecream' ? '🍦 آيس كريم' : '✨ ' + addon.nameAr.split(' ')[0]}
                      </span>
                    ))}
                  </div>
                )}
              </div>

            </div>
          </div>

          {/* Cup Recipe Summary Pill */}
          <div className="w-full bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-xs space-y-1.5 text-xs">
            <div className="flex items-center justify-between font-bold text-slate-800">
              <span className="text-slate-500">{t.baseLabel}</span>
              <span className="text-orange-600 font-extrabold">{lang === 'ar' ? selectedBase.nameAr : selectedBase.nameEn}</span>
            </div>
            
            <div className="flex items-center justify-between text-slate-600">
              <span className="text-slate-500">{t.fruitsLabel}</span>
              <span className="font-medium text-end">
                {selectedFruits.length > 0 
                  ? selectedFruits.map(f => lang === 'ar' ? f.nameAr : f.nameEn).join(' + ')
                  : (lang === 'ar' ? 'بدون إضافات' : 'None')}
              </span>
            </div>

            <div className="flex items-center justify-between text-slate-600 pt-1 border-t border-slate-100">
              <span>{t.sizeLabel} {selectedSize.nameAr}</span>
              <span>{sugarLevel} {lang === 'ar' ? 'سكر' : 'Sugar'} · {iceLevel === 'none' ? (lang === 'ar' ? 'بدون ثلج' : 'No ice') : (lang === 'ar' ? 'ثلج' : 'Ice')}</span>
            </div>
          </div>

        </div>

        {/* Studio Controls (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          
          {/* Active Step Content */}
          <div className="space-y-6 min-h-[340px]">
            
            {/* STEP 1: BASE JUICE */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900">{t.step1Title}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{t.step1Desc}</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {MIX_BASE_INGREDIENTS.map(base => {
                    const isSelected = selectedBase.id === base.id;
                    return (
                      <button
                        key={base.id}
                        onClick={() => setSelectedBase(base)}
                        className={`p-3.5 rounded-2xl border text-start transition-all cursor-pointer relative flex flex-col justify-between h-28 ${
                          isSelected
                            ? 'border-orange-500 bg-orange-50/70 shadow-md ring-2 ring-orange-400/40'
                            : 'border-slate-200 hover:border-orange-300 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span className="text-2xl">{base.icon}</span>
                          {isSelected && (
                            <span className="w-5 h-5 rounded-full bg-orange-600 text-white flex items-center justify-center">
                              <Check className="w-3 h-3" />
                            </span>
                          )}
                        </div>
                        <div>
                          <p className="font-extrabold text-xs text-slate-900 leading-tight">
                            {lang === 'ar' ? base.nameAr : base.nameEn}
                          </p>
                          <span className="text-[11px] font-bold text-orange-600">
                            {base.extraPrice > 0 ? `+${base.extraPrice} ${t.currency}` : (lang === 'ar' ? 'مشمول' : 'Included')}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 2: MIX-IN FRUITS */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900">{t.step2Title}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{t.step2Desc}</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {MIX_FRUIT_INGREDIENTS.map(fruit => {
                    const isSelected = selectedFruits.some(f => f.id === fruit.id);
                    return (
                      <button
                        key={fruit.id}
                        onClick={() => toggleFruit(fruit)}
                        className={`p-3.5 rounded-2xl border text-start transition-all cursor-pointer relative flex flex-col justify-between h-28 ${
                          isSelected
                            ? 'border-lime-500 bg-lime-50/70 shadow-md ring-2 ring-lime-400/40'
                            : 'border-slate-200 hover:border-lime-300 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span className="text-2xl">{fruit.icon}</span>
                          {isSelected && (
                            <span className="w-5 h-5 rounded-full bg-lime-600 text-white flex items-center justify-center">
                              <Check className="w-3 h-3" />
                            </span>
                          )}
                        </div>
                        <div>
                          <p className="font-extrabold text-xs text-slate-900 leading-tight">
                            {lang === 'ar' ? fruit.nameAr : fruit.nameEn}
                          </p>
                          <span className="text-[11px] font-bold text-lime-700">
                            +{fruit.extraPrice} {t.currency}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 3: CUP SIZE */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900">{t.step3Title}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{lang === 'ar' ? 'حدد حجم العبوة التي تناسب رغبتك وانتعاشك' : 'Choose your desired cup volume'}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {CUP_SIZES.map(size => {
                    const isSelected = selectedSize.id === size.id;
                    return (
                      <button
                        key={size.id}
                        onClick={() => setSelectedSize(size)}
                        className={`p-5 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-2 ${
                          isSelected
                            ? 'border-orange-500 bg-orange-50 shadow-md ring-2 ring-orange-300'
                            : 'border-slate-200 hover:border-orange-300 bg-white'
                        }`}
                      >
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg ${
                          isSelected ? 'bg-orange-600 text-white' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {size.id}
                        </div>
                        <h4 className="font-extrabold text-sm text-slate-900">
                          {lang === 'ar' ? size.nameAr : size.nameEn}
                        </h4>
                        <span className="text-xs font-bold text-orange-600">
                          {size.priceDiff > 0 ? `+${size.priceDiff} ${t.currency}` : (lang === 'ar' ? 'السعر الأساسي' : 'Base Price')}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 4: SUGAR SWEETNESS */}
            {currentStep === 4 && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900">{t.step4Title}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{lang === 'ar' ? 'عصائرنا حلوة بطبيعتها، اختر ما يلائم نمطك الصحي' : 'Naturally sweet fruits; select your preferred sugar level'}</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(['0%', '25%', '50%', '100%'] as const).map(lvl => {
                    const isSelected = sugarLevel === lvl;
                    return (
                      <button
                        key={lvl}
                        onClick={() => setSugarLevel(lvl)}
                        className={`p-4 rounded-2xl border text-center transition-all cursor-pointer ${
                          isSelected
                            ? 'border-orange-500 bg-orange-50 shadow-md ring-2 ring-orange-300 font-extrabold'
                            : 'border-slate-200 hover:border-orange-300 bg-white'
                        }`}
                      >
                        <div className="text-xl mb-1">
                          {lvl === '0%' ? '🍃' : lvl === '25%' ? '🌱' : lvl === '50%' ? '🍯' : '🍬'}
                        </div>
                        <span className="text-sm font-bold text-slate-900 block">
                          {lvl === '0%' ? t.sugar0 : lvl === '25%' ? t.sugar25 : lvl === '50%' ? t.sugar50 : t.sugar100}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 5: ICE LEVEL */}
            {currentStep === 5 && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900">{t.step5Title}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{lang === 'ar' ? 'تحكم بكمية مكعبات الثلج المثلجة المضافة' : 'Control the amount of chilled ice cubes'}</p>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'none', label: t.iceNone, icon: '☀️' },
                    { id: 'light', label: t.iceLight, icon: '🧊' },
                    { id: 'normal', label: t.iceNormal, icon: '❄️' }
                  ].map(ice => {
                    const isSelected = iceLevel === ice.id;
                    return (
                      <button
                        key={ice.id}
                        onClick={() => setIceLevel(ice.id as any)}
                        className={`p-4 rounded-2xl border text-center transition-all cursor-pointer ${
                          isSelected
                            ? 'border-sky-500 bg-sky-50 shadow-md ring-2 ring-sky-300 font-extrabold'
                            : 'border-slate-200 hover:border-sky-300 bg-white'
                        }`}
                      >
                        <div className="text-2xl mb-1">{ice.icon}</div>
                        <span className="text-sm font-bold text-slate-900 block">{ice.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 6: GOURMET EXTRAS */}
            {currentStep === 6 && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900">{t.step6Title}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{lang === 'ar' ? 'ارتقِ بعصيرك إلى مستوى فاخر مع إضافات السوبر فود' : 'Elevate your juice with superfood boosters & toppings'}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {AVAILABLE_ADDONS.map(addon => {
                    const isSelected = selectedAddOns.some(a => a.id === addon.id);
                    return (
                      <button
                        key={addon.id}
                        onClick={() => toggleAddOn(addon)}
                        className={`p-3.5 rounded-2xl border text-start transition-all cursor-pointer flex items-center justify-between ${
                          isSelected
                            ? 'border-amber-500 bg-amber-50 shadow-sm ring-2 ring-amber-300'
                            : 'border-slate-200 hover:border-amber-200 bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className={`w-5 h-5 rounded-md flex items-center justify-center text-xs ${
                            isSelected ? 'bg-amber-600 text-white' : 'border border-slate-300 text-transparent'
                          }`}>
                            <Check className="w-3.5 h-3.5" />
                          </span>
                          <div>
                            <p className="font-extrabold text-xs text-slate-900">
                              {lang === 'ar' ? addon.nameAr : addon.nameEn}
                            </p>
                            <span className="text-[10px] text-slate-400">
                              {addon.calories} {t.calories}
                            </span>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-amber-700">
                          +{addon.price} {t.currency}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

          </div>

          {/* Recipe Name & Notes Input */}
          <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                {t.customNameLabel}
              </label>
              <input
                type="text"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder={t.customNamePlaceholder}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold focus:bg-white focus:border-orange-500 outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                {t.specialNotes}
              </label>
              <input
                type="text"
                value={specialNotes}
                onChange={(e) => setSpecialNotes(e.target.value)}
                placeholder={t.specialNotesPlaceholder}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold focus:bg-white focus:border-orange-500 outline-none"
              />
            </div>
          </div>

          {/* Action Footer: Price + Next / Add To Cart */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
            
            <div>
              <span className="text-xs text-slate-500 block">
                {t.livePrice}
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-black text-slate-900 tabular-nums">
                  {finalPrice}
                </span>
                <span className="text-sm font-bold text-orange-600">
                  {t.currency}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {currentStep > 1 && (
                <button
                  onClick={() => setCurrentStep(currentStep - 1)}
                  className="px-4 py-3 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  {lang === 'ar' ? 'السابق' : 'Previous'}
                </button>
              )}

              {currentStep < 6 ? (
                <button
                  onClick={() => setCurrentStep(currentStep + 1)}
                  className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-md transition-all cursor-pointer"
                >
                  {lang === 'ar' ? 'التالي ←' : 'Next →'}
                </button>
              ) : (
                <button
                  onClick={handleSaveToCart}
                  disabled={isSuccessAnimated}
                  className={`px-6 py-3.5 rounded-2xl text-white font-extrabold text-sm shadow-xl flex items-center gap-2 transition-all active:scale-95 cursor-pointer ${
                    isSuccessAnimated 
                      ? 'bg-emerald-600 shadow-emerald-600/30' 
                      : 'bg-orange-600 hover:bg-orange-700 shadow-orange-600/30'
                  }`}
                >
                  {isSuccessAnimated ? (
                    <>
                      <Check className="w-5 h-5 animate-scale" />
                      <span>{lang === 'ar' ? 'تمت الإضافة بنجاح!' : 'Added!'}</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-5 h-5" />
                      <span>{t.addCustomJuiceToCart}</span>
                    </>
                  )}
                </button>
              )}
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
