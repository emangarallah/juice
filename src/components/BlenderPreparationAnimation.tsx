import React, { useState } from 'react';
import { OrderStatus } from '../types';

interface BlenderPreparationAnimationProps {
  lang: 'ar' | 'en';
  status?: OrderStatus;
}

/**
 * Lightweight CSS/SVG scene shown while a juice order is being prepared.
 * It is deliberately self-contained so it does not add video or animation
 * dependencies to the storefront.
 */
export const BlenderPreparationAnimation: React.FC<BlenderPreparationAnimationProps> = ({
  lang,
  status = 'preparing'
}) => {
  const isArabic = lang === 'ar';
  const [isPlaying, setIsPlaying] = useState(true);
  const [sceneKey, setSceneKey] = useState(0);
  const [showRecipe, setShowRecipe] = useState(false);
  const statusCopy = status === 'received'
    ? (isArabic ? 'وصل طلبك! نجهّز الفواكه الطازجة الآن.' : 'Your order is in! We are preparing the fresh fruit.')
    : status === 'confirmed'
      ? (isArabic ? 'تم تجهيز المكونات — حان وقت الخلط!' : 'Ingredients are ready — time to blend!')
      : (isArabic ? 'الخلاط يعمل! نمزج عصيرك طازجًا الآن.' : 'Blender on! Your juice is being freshly blended.');

  return (
    <section className="blender-showcase" dir={isArabic ? 'rtl' : 'ltr'} aria-live="polite">
      <div className="blender-showcase__heading">
        <span className="blender-showcase__eyebrow">
          <span className="blender-showcase__live-dot" />
          {isArabic ? 'تحضير طازج أمامك' : 'FRESHLY MADE FOR YOU'}
        </span>
        <h3>{isArabic ? 'من الفاكهة إلى كوبك 🍹' : 'From fresh fruit to your cup 🍹'}</h3>
        <p>{statusCopy}</p>
      </div>

      <div key={sceneKey} className={`blender-showcase__stage ${isPlaying ? 'is-playing' : 'is-paused'}`} role="img" aria-label={isArabic ? 'رسوم متحركة لخلاط يمزج الفواكه ويصب العصير في كوب' : 'Animated blender mixing fruit and pouring juice into a cup'}>
        <span className="blender-showcase__fruit blender-showcase__fruit--orange" aria-hidden="true">🍊</span>
        <span className="blender-showcase__fruit blender-showcase__fruit--strawberry" aria-hidden="true">🍓</span>
        <span className="blender-showcase__fruit blender-showcase__fruit--mango" aria-hidden="true">🥭</span>
        <span className="blender-showcase__fruit blender-showcase__fruit--leaf" aria-hidden="true">🌿</span>

        <svg className="blender-showcase__illustration" viewBox="0 0 420 250" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="blenderGlass" x1="92" y1="28" x2="188" y2="165" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" stopOpacity=".82" />
              <stop offset="1" stopColor="#CFFAFE" stopOpacity=".24" />
            </linearGradient>
            <linearGradient id="blenderJuice" x1="108" y1="86" x2="173" y2="158" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FDE047" />
              <stop offset=".52" stopColor="#FB923C" />
              <stop offset="1" stopColor="#EA580C" />
            </linearGradient>
            <linearGradient id="blenderBase" x1="103" y1="165" x2="183" y2="230" gradientUnits="userSpaceOnUse">
              <stop stopColor="#475569" />
              <stop offset="1" stopColor="#0F172A" />
            </linearGradient>
            <linearGradient id="blenderCupJuice" x1="270" y1="148" x2="320" y2="220" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FDBA3B" />
              <stop offset="1" stopColor="#EA580C" />
            </linearGradient>
            <clipPath id="blenderJarClip">
              <path d="M103 36H174L166 151C165.2 160.2 158.7 167 149.5 167H127.5C118.3 167 111.1 160.2 110.5 151L103 36Z" />
            </clipPath>
          </defs>

          {/* Blender jar */}
          <path d="M100 30H177L169 153C168 166 159 176 146 176H128C115 176 107 166 106 153L100 30Z" fill="url(#blenderGlass)" stroke="#E2E8F0" strokeWidth="4" />
          <g clipPath="url(#blenderJarClip)">
            <path className="blender-showcase__liquid" d="M105 93C119 83 132 101 145 92C157 84 166 93 173 89L169 178H107L105 93Z" fill="url(#blenderJuice)" />
            <path className="blender-showcase__liquid-wave" d="M106 97C121 87 132 105 146 96C158 88 166 97 172 93" stroke="#FFF7D6" strokeWidth="4" strokeLinecap="round" />
            <circle cx="124" cy="117" r="5" fill="#FFE8A3" fillOpacity=".8" />
            <circle cx="151" cy="134" r="4" fill="#FFF7D6" fillOpacity=".75" />
            <circle cx="137" cy="148" r="3" fill="#FFF7D6" fillOpacity=".7" />
            <g className="blender-showcase__blades">
              <path d="M123 145L154 140" stroke="#F8FAFC" strokeWidth="5" strokeLinecap="round" />
              <path d="M137 131L141 153" stroke="#F8FAFC" strokeWidth="4" strokeLinecap="round" />
            </g>
          </g>
          <path d="M96 24C96 19 100 15 105 15H172C177 15 181 19 181 24V34H96V24Z" fill="#334155" />
          <path d="M108 39V137" stroke="white" strokeOpacity=".68" strokeWidth="5" strokeLinecap="round" />
          <path d="M116 178H160L170 190H106L116 178Z" fill="#64748B" />
          <rect x="103" y="189" width="70" height="43" rx="12" fill="url(#blenderBase)" />
          <rect x="113" y="198" width="50" height="8" rx="4" fill="#94A3B8" fillOpacity=".55" />
          <circle cx="138" cy="217" r="7" fill="#FB923C" />
          <circle cx="138" cy="217" r="3" fill="#FFF7ED" />
          <path d="M178 58L194 73L177 89" stroke="#CBD5E1" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />

          {/* Pouring stream */}
          <path className="blender-showcase__pour" d="M184 89C218 87 225 116 267 147" stroke="#FB923C" strokeWidth="8" strokeLinecap="round" />
          <path d="M184 89C218 87 225 116 267 147" stroke="#FDE68A" strokeWidth="3" strokeLinecap="round" strokeDasharray="7 12" />

          {/* Serving cup */}
          <path d="M270 143H332L324 222C323.2 229 318 234 311 234H292C285 234 280 229 279 222L270 143Z" fill="url(#blenderGlass)" stroke="#E2E8F0" strokeWidth="4" />
          <path className="blender-showcase__cup-fill" d="M277 179C291 170 306 184 326 175L321 222C320 227 316 230 311 230H292C287 230 283 227 282 222L277 179Z" fill="url(#blenderCupJuice)" />
          <path d="M283 184C296 176 309 190 323 181" stroke="#FFF7D6" strokeWidth="3" strokeLinecap="round" />
          <path d="M300 138L317 112" stroke="#F8FAFC" strokeWidth="7" strokeLinecap="round" />
          <path d="M267 140H335" stroke="#F8FAFC" strokeWidth="5" strokeLinecap="round" />
          <circle className="blender-showcase__sparkle" cx="353" cy="76" r="5" fill="#FBBF24" />
          <path className="blender-showcase__sparkle" d="M366 111V127M358 119H374" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
          <path className="blender-showcase__sparkle" d="M238 190V204M231 197H245" stroke="#84CC16" strokeWidth="3" strokeLinecap="round" />
        </svg>

        <span className="blender-showcase__bubble blender-showcase__bubble--one" />
        <span className="blender-showcase__bubble blender-showcase__bubble--two" />
        <span className="blender-showcase__bubble blender-showcase__bubble--three" />
      </div>

      <div className="blender-showcase__controls">
        <button type="button" onClick={() => setIsPlaying((value) => !value)} className="blender-showcase__control">
          {isPlaying ? 'Ⅱ' : '▶'} <span>{isArabic ? (isPlaying ? 'إيقاف الحركة' : 'تشغيل الحركة') : (isPlaying ? 'Pause' : 'Play')}</span>
        </button>
        <button type="button" onClick={() => { setSceneKey((value) => value + 1); setIsPlaying(true); }} className="blender-showcase__control blender-showcase__control--primary">
          ↻ <span>{isArabic ? 'أعد التحضير' : 'Replay'}</span>
        </button>
        <button type="button" onClick={() => setShowRecipe((value) => !value)} className="blender-showcase__control">
          ✨ <span>{isArabic ? (showRecipe ? 'إخفاء المكونات' : 'شاهد المكونات') : (showRecipe ? 'Hide scene' : 'See scene')}</span>
        </button>
      </div>
      {showRecipe && (
        <div className="blender-showcase__ingredients">
          <strong>{isArabic ? 'عناصر توضيحية في مشهد التحضير' : 'Illustrative ingredients in this scene'}</strong>
          <span>🍊 {isArabic ? 'برتقال' : 'Orange'}</span>
          <span>🍓 {isArabic ? 'فراولة' : 'Strawberry'}</span>
          <span>🥭 {isArabic ? 'مانجو' : 'Mango'}</span>
          <span>🌿 {isArabic ? 'نعناع' : 'Mint'}</span>
        </div>
      )}

      <div className="blender-showcase__steps" aria-hidden="true">
        <span className="blender-showcase__step blender-showcase__step--active">
          <b>1</b><span>{isArabic ? 'فاكهة طازجة' : 'Fresh fruit'}</span>
        </span>
        <i />
        <span className="blender-showcase__step blender-showcase__step--mixing">
          <b>2</b><span>{isArabic ? 'خلط بالخلاط' : 'Blending'}</span>
        </span>
        <i />
        <span className="blender-showcase__step blender-showcase__step--serve">
          <b>3</b><span>{isArabic ? 'صب وتقديم' : 'Pour & serve'}</span>
        </span>
      </div>
    </section>
  );
};
