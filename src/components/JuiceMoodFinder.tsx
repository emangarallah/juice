import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Coffee, Heart, Leaf, Sparkles, Sun, Waves } from 'lucide-react';
import { Product, Language } from '../types';

type Mood = 'energy' | 'refresh' | 'light' | 'sweet';

interface JuiceMoodFinderProps {
  products: Product[];
  lang: Language;
  onSelectProduct: (product: Product) => void;
}

const moodOptions: Array<{
  id: Mood;
  icon: React.ReactNode;
  emoji: string;
  titleAr: string;
  titleEn: string;
  helperAr: string;
  helperEn: string;
  categories: Product['categoryId'][];
  keywords: string[];
}> = [
  {
    id: 'energy',
    icon: <Coffee className="h-5 w-5" />,
    emoji: '⚡',
    titleAr: 'أحتاج طاقة',
    titleEn: 'Need a boost',
    helperAr: 'قهوة أو مشروب يمنحك بداية نشيطة.',
    helperEn: 'Coffee or a vibrant drink to energize your day.',
    categories: ['coffee', 'fresh-juice'],
    keywords: ['قهوة', 'مانجو', 'برتقال', 'energy', 'coffee', 'mango', 'orange']
  },
  {
    id: 'refresh',
    icon: <Waves className="h-5 w-5" />,
    emoji: '🍊',
    titleAr: 'أريد انتعاش',
    titleEn: 'Feel refreshed',
    helperAr: 'نكهات فاكهية باردة ومنعشة.',
    helperEn: 'Cool, fruity flavors for an instant refresh.',
    categories: ['fresh-juice', 'cocktails'],
    keywords: ['ليمون', 'برتقال', 'نعناع', 'بطيخ', 'orange', 'lemon', 'mint', 'watermelon']
  },
  {
    id: 'light',
    icon: <Leaf className="h-5 w-5" />,
    emoji: '🌿',
    titleAr: 'شيء خفيف',
    titleEn: 'Keep it light',
    helperAr: 'خيارات فاكهية لطيفة وخفيفة.',
    helperEn: 'Gentle fruit-forward choices.',
    categories: ['natural-pure', 'smoothies', 'fresh-juice'],
    keywords: ['طبيعي', 'كيوي', 'تفاح', 'خفيف', 'natural', 'kiwi', 'apple', 'light']
  },
  {
    id: 'sweet',
    icon: <Heart className="h-5 w-5" />,
    emoji: '🍓',
    titleAr: 'أريد شيئاً حلواً',
    titleEn: 'Craving something sweet',
    helperAr: 'ميلك شيك أو سموذي بطعم غني.',
    helperEn: 'Rich milkshakes and smooth, sweet blends.',
    categories: ['milkshakes', 'smoothies', 'cocktails'],
    keywords: ['فراولة', 'شوكولاتة', 'حليب', 'مانجو', 'strawberry', 'chocolate', 'milk', 'mango']
  }
];

export const JuiceMoodFinder: React.FC<JuiceMoodFinderProps> = ({
  products,
  lang,
  onSelectProduct
}) => {
  const [activeMood, setActiveMood] = useState<Mood>('refresh');
  const activeOption = moodOptions.find((option) => option.id === activeMood) ?? moodOptions[1];

  const recommendation = useMemo(() => {
    const available = products.filter((product) => product.inStock);
    if (!available.length) return null;

    const score = (product: Product) => {
      const categoryIndex = activeOption.categories.indexOf(product.categoryId);
      const categoryScore = categoryIndex === -1 ? 0 : (activeOption.categories.length - categoryIndex) * 5;
      const searchableText = [
        product.nameAr,
        product.nameEn,
        product.descriptionAr,
        product.descriptionEn
      ].join(' ').toLowerCase();
      const keywordScore = activeOption.keywords.reduce(
        (total, keyword) => total + (searchableText.includes(keyword.toLowerCase()) ? 3 : 0),
        0
      );
      return categoryScore + keywordScore + (product.isBestSeller ? 1 : 0);
    };

    return [...available].sort((a, b) => score(b) - score(a) || b.rating - a.rating)[0];
  }, [products, activeOption]);

  return (
    <section className="juice-mood-section relative z-10 mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[30px] border border-orange-100 bg-gradient-to-br from-white via-orange-50/80 to-lime-50/70 p-5 shadow-[0_18px_55px_rgba(154,52,18,.08)] sm:p-8 lg:p-10">
        <div className="pointer-events-none absolute -right-12 -top-14 h-44 w-44 rounded-full bg-orange-200/35 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-lime-200/45 blur-3xl" />

        <div className="relative z-10 grid gap-7 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
          <div>
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/80 px-3 py-1.5 text-[11px] font-black text-orange-700 shadow-sm">
              <Sparkles className="h-4 w-4" />
              {lang === 'ar' ? 'مساعد اختيار المشروب' : 'Your drink finder'}
            </span>
            <h2 className="text-2xl font-black leading-tight text-slate-900 sm:text-3xl">
              {lang === 'ar' ? 'ما المشروب الذي يناسب مزاجك اليوم؟' : 'What matches your mood today?'}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-7 text-slate-600">
              {lang === 'ar'
                ? 'اختر إحساسك الآن، وسنقترح لك مشروباً من القائمة المتوفرة.'
                : 'Choose how you feel and we’ll suggest a drink from the available menu.'}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              {moodOptions.map((option) => {
                const selected = option.id === activeMood;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setActiveMood(option.id)}
                    aria-pressed={selected}
                    className={`juice-mood-option flex min-h-[76px] items-center gap-3 rounded-2xl border p-3 text-start transition-all duration-300 active:scale-[.98] ${selected
                      ? 'border-orange-500 bg-orange-600 text-white shadow-lg shadow-orange-600/20'
                      : 'border-white bg-white/85 text-slate-700 shadow-sm hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md'}`}
                  >
                    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${selected ? 'bg-white/15 text-white' : 'bg-orange-50 text-orange-600'}`}>
                      {option.icon}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-black sm:text-sm">{lang === 'ar' ? option.titleAr : option.titleEn}</span>
                      <span className={`mt-1 block text-[10px] font-semibold ${selected ? 'text-orange-50' : 'text-slate-400'}`}>{option.emoji}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative min-h-[300px]">
            {recommendation ? (
              <div key={recommendation.id + activeMood} className="juice-mood-result relative flex h-full min-h-[300px] flex-col overflow-hidden rounded-[26px] border border-white/80 bg-white/90 p-4 shadow-xl sm:flex-row sm:items-center sm:p-5">
                <div className="juice-mood-photo-wrap relative h-52 shrink-0 overflow-hidden rounded-2xl bg-orange-50 sm:h-64 sm:w-[48%]">
                  {recommendation.image ? (
                    <img
                      src={recommendation.image}
                      alt={lang === 'ar' ? recommendation.nameAr : recommendation.nameEn}
                      className="juice-mood-photo h-full w-full object-cover"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      draggable={false}
                    />
                  ) : (
                    <div className="grid h-full place-items-center text-5xl">{activeOption.emoji}</div>
                  )}
                  <span className="pointer-events-none absolute -right-2 top-4 animate-bounce text-3xl">{activeOption.emoji}</span>
                  <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/50 px-3 py-1 text-[10px] font-black text-white backdrop-blur">{lang === 'ar' ? 'اختيار مقترح' : 'Picked for you'}</span>
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-center py-4 sm:px-5 sm:py-2">
                  <span className="text-xs font-black text-orange-600">{lang === 'ar' ? activeOption.titleAr : activeOption.titleEn}</span>
                  <h3 className="mt-2 text-xl font-black text-slate-900">{lang === 'ar' ? recommendation.nameAr : recommendation.nameEn}</h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-6 text-slate-500">{lang === 'ar' ? recommendation.descriptionAr : recommendation.descriptionEn}</p>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <div>
                      <span className="block text-[10px] font-bold text-slate-400">{lang === 'ar' ? 'يبدأ من' : 'Starting at'}</span>
                      <strong className="text-2xl font-black tabular-nums text-slate-900">{recommendation.basePrice} <span className="text-xs text-orange-600">{lang === 'ar' ? 'ر.س' : 'SAR'}</span></strong>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(recommendation)}
                      className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-4 py-3 text-xs font-black text-white shadow-lg shadow-orange-600/20 transition hover:-translate-y-1 hover:bg-orange-700 active:scale-95"
                    >
                      {lang === 'ar' ? 'خصص مشروبك' : 'Customize drink'}
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-3 text-[10px] font-semibold text-slate-400">{lang === 'ar' ? activeOption.helperAr : activeOption.helperEn}</p>
                </div>
              </div>
            ) : (
              <div className="grid min-h-[300px] place-items-center rounded-[26px] border border-dashed border-orange-200 bg-white/70 p-6 text-center">
                <div>
                  <Sun className="mx-auto h-10 w-10 text-orange-400" />
                  <p className="mt-3 text-sm font-black text-slate-700">{lang === 'ar' ? 'لا توجد مشروبات متاحة حالياً' : 'No drinks are available right now'}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
