import React from 'react';
import { 
  Citrus, 
  GlassWater, 
  Sparkles, 
  CupSoda, 
  Leaf, 
  Wand2, 
  Apple, 
  Package, 
  Flame, 
  Coffee,
  Layers 
} from 'lucide-react';
import { Category, CategoryId, Language } from '../types';

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: CategoryId | 'all';
  onSelectCategory: (id: CategoryId | 'all') => void;
  lang: Language;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  lang
}) => {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Citrus': return <Citrus className="w-4 h-4" />;
      case 'GlassWater': return <GlassWater className="w-4 h-4" />;
      case 'Sparkles': return <Sparkles className="w-4 h-4" />;
      case 'CupSoda': return <CupSoda className="w-4 h-4" />;
      case 'Leaf': return <Leaf className="w-4 h-4" />;
      case 'Wand2': return <Wand2 className="w-4 h-4" />;
      case 'Apple': return <Apple className="w-4 h-4" />;
      case 'Package': return <Package className="w-4 h-4" />;
      case 'Flame': return <Flame className="w-4 h-4" />;
      case 'Coffee': return <Coffee className="w-4 h-4" />;
      default: return <Citrus className="w-4 h-4" />;
    }
  };

  return (
    <div className="relative py-4">
      {/* Horizontal smooth scroll strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none px-1">
        
        {/* All Categories Option */}
        <button
          onClick={() => onSelectCategory('all')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-orange-600 text-white shadow-md shadow-orange-600/25 scale-[1.02]'
              : 'bg-white text-slate-700 hover:bg-orange-50 border border-slate-200 hover:border-orange-200'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>{lang === 'ar' ? 'جميع الأقسام' : 'All Menu'}</span>
        </button>

        {/* Categories */}
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                isSelected
                  ? 'bg-orange-600 text-white shadow-md shadow-orange-600/25 scale-[1.02]'
                  : 'bg-white text-slate-700 hover:bg-orange-50 border border-slate-200 hover:border-orange-200'
              }`}
            >
              <span className={isSelected ? 'text-white' : 'text-orange-500'}>
                {getCategoryIcon(cat.iconName)}
              </span>
              <span>{lang === 'ar' ? cat.nameAr : cat.nameEn}</span>
            </button>
          );
        })}

      </div>
    </div>
  );
};
