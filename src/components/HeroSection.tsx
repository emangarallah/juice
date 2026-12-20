import React from 'react';
import { Language } from '../types';
import { CinematicHeroScene } from './CinematicHeroScene';

interface HeroSectionProps {
  lang: Language;
  onOrderNow: () => void;
  onOpenMixStudio: () => void;
}

/**
 * Full-bleed landing hero. The commercial image now owns the complete
 * first viewport instead of being trapped in the old two-column card.
 */
export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  onOrderNow,
  onOpenMixStudio
}) => (
  <section className="relative w-full">
    <CinematicHeroScene
      lang={lang}
      onOrderNow={onOrderNow}
      onOpenMixStudio={onOpenMixStudio}
    />
  </section>
);
