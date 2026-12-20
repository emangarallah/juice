import React from 'react';
import { Star, CheckCircle, Quote } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../i18n/translations';

interface TestimonialsSectionProps {
  lang: Language;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ lang }) => {
  const t = translations[lang];

  const testimonials = [
    {
      nameAr: 'سارة القحطاني',
      nameEn: 'Sarah Al-Qahtani',
      cityAr: 'الرياض',
      cityEn: 'Riyadh',
      rating: 5,
      date: '2026-12-14',
      quoteAr: 'عصير البرتقال والرمان لا يُعلى عليه! فريش حقيقي وبدون ماء ولا سكر زائد. ميزة اصنع عصيرك بنفسك عبقرية جداً.',
      quoteEn: 'The fresh orange and pomegranate juices are unmatched! Real natural fruit without added water or extra sugar. Mix your own feature is incredible.',
      drink: 'عصير برتقال طازج + كوكتيل تايم'
    },
    {
      nameAr: 'م. خالد الدوسري',
      nameEn: 'Eng. Khalid Al-Dawsari',
      cityAr: 'جدة',
      cityEn: 'Jeddah',
      rating: 5,
      date: '2026-12-16',
      quoteAr: 'بوكس الجمعات فك أزمة في اجتماع العمل اليوم! العبوات وصلت مثلجة ومحكمة الإغلاق مع الأكواب والثلج. كفاءة وسرعة يشكرون عليها.',
      quoteEn: 'The Family Gathering Box was a massive hit at our corporate team meeting! Delivered ice-cold and impeccably packaged. Outstanding speed!',
      drink: 'بوكس الجمعات 10 قوارير'
    },
    {
      nameAr: 'نورة الشمري',
      nameEn: 'Noura Al-Shammari',
      cityAr: 'الدمام',
      cityEn: 'Dammam',
      rating: 5,
      date: '2026-12-18',
      quoteAr: 'سموذي التوت مع بذور الشيا صار روتيني اليومي بعد الجيم! نكهة غنية تشبع وتنعش، وخدمة التوصيل دائماً قبل الوقت المقدر.',
      quoteEn: 'Wild Berry Smoothie with chia seeds is my go-to post-workout refresher. Deep wholesome flavor and delivery is always ahead of schedule.',
      drink: 'سموذي التوت المشكل'
    }
  ];

  return (
    <section className="py-16 bg-[#faf9f6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-extrabold text-orange-600 uppercase tracking-widest block mb-1">
            {lang === 'ar' ? 'تجارب حقيقية موثقة' : 'Verified Experiences'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            {t.customerReviewsTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            {t.customerReviewsSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow relative flex flex-col justify-between"
            >
              <Quote className="w-8 h-8 text-orange-200 absolute top-5 right-5 rtl:right-auto rtl:left-5 pointer-events-none" />

              <div className="space-y-3">
                {/* Stars */}
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Quote text */}
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                  "{lang === 'ar' ? item.quoteAr : item.quoteEn}"
                </p>
              </div>

              {/* Author Strip */}
              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="font-extrabold text-xs text-slate-900 flex items-center gap-1.5">
                    <span>{lang === 'ar' ? item.nameAr : item.nameEn}</span>
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                  </h4>
                  <span className="text-[10px] text-slate-400">
                    {lang === 'ar' ? item.cityAr : item.cityEn} · {lang === 'ar' ? 'طلب موثق' : 'Verified Order'}
                  </span>
                </div>

                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-orange-50 text-orange-700">
                  {item.drink}
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
