import React from 'react';
import { Store, MapPin, Phone, Clock, ExternalLink } from 'lucide-react';
import { Branch, Language } from '../types';
import { translations } from '../i18n/translations';

interface BranchesSectionProps {
  branches: Branch[];
  lang: Language;
}

export const BranchesSection: React.FC<BranchesSectionProps> = ({ branches, lang }) => {
  const t = translations[lang];

  return (
    <section className="py-16 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-extrabold text-orange-600 uppercase tracking-widest block mb-1">
            {lang === 'ar' ? 'أقرب فرع إليك' : 'Nearest Branches'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            {t.branchesTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            {t.branchesSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {branches.map((b) => (
            <div
              key={b.id}
              className="p-6 rounded-3xl bg-slate-50/70 border border-slate-200/80 shadow-xs hover:border-orange-200 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
                    <Store className="w-5 h-5" />
                  </div>

                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                    b.isOpen ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                  }`}>
                    {b.isOpen ? t.openNow : t.closedNow}
                  </span>
                </div>

                <h3 className="font-extrabold text-base text-slate-900">
                  {lang === 'ar' ? b.nameAr : b.nameEn}
                </h3>

                <p className="text-xs text-slate-500 mt-1 flex items-start gap-1.5 leading-relaxed">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                  <span>{lang === 'ar' ? b.addressAr : b.addressEn}</span>
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200/80 space-y-2 text-xs">
                <div className="flex items-center gap-2 text-slate-600">
                  <Clock className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                  <span className="text-[11px] font-medium">
                    {lang === 'ar' ? b.workingHoursAr : b.workingHoursEn}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <a
                    href={`tel:${b.phone.replace(/\s+/g, '')}`}
                    className="text-orange-600 hover:text-orange-700 font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span className="tabular-nums text-xs">{b.phone}</span>
                  </a>

                  <span className="text-[10px] font-bold text-slate-400 bg-white px-2 py-0.5 rounded-md border border-slate-200">
                    {lang === 'ar' ? b.cityAr : b.cityEn}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
