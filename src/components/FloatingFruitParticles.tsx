import React, { useEffect, useState } from 'react';

export const FloatingFruitParticles: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      
      {/* Floating Fruit 1: Juicy Orange Slice (Top Right) */}
      <div 
        className="absolute top-[12%] right-[5%] rtl:right-auto rtl:left-[5%] text-4xl sm:text-5xl opacity-40 animate-fruit-drift hover:opacity-90 transition-opacity"
        style={{
          transform: `translateY(${scrollY * 0.08}px) rotate(${scrollY * 0.04}deg)`
        }}
      >
        🍊
      </div>

      {/* Floating Fruit 2: Fresh Strawberry (Top Left) */}
      <div 
        className="absolute top-[22%] left-[4%] rtl:left-auto rtl:right-[4%] text-3xl sm:text-4xl opacity-35 animate-fruit-drift-reverse"
        style={{
          transform: `translateY(${scrollY * -0.06}px) rotate(${scrollY * -0.05}deg)`
        }}
      >
        🍓
      </div>

      {/* Floating Fruit 3: Crisp Kiwi (Middle Right) */}
      <div 
        className="absolute top-[42%] right-[3%] rtl:right-auto rtl:left-[3%] text-3xl sm:text-4xl opacity-30 animate-fruit-drift-slow"
        style={{
          transform: `translateY(${scrollY * 0.05}px) rotate(${scrollY * 0.03}deg)`
        }}
      >
        🥝
      </div>

      {/* Floating Fruit 4: Fresh Mint Leaf (Middle Left) */}
      <div 
        className="absolute top-[54%] left-[6%] rtl:left-auto rtl:right-[6%] text-2xl sm:text-3xl opacity-35 animate-fruit-drift"
        style={{
          transform: `translateY(${scrollY * -0.07}px) rotate(${scrollY * 0.06}deg)`
        }}
      >
        🌿
      </div>

      {/* Floating Fruit 5: Watermelon Slice (Lower Right) */}
      <div 
        className="absolute top-[68%] right-[7%] rtl:right-auto rtl:left-[7%] text-3xl sm:text-4xl opacity-30 animate-fruit-drift-reverse"
        style={{
          transform: `translateY(${scrollY * 0.06}px) rotate(${scrollY * -0.04}deg)`
        }}
      >
        🍉
      </div>

      {/* Floating Fruit 6: Chilled Ice Cube (Lower Left) */}
      <div 
        className="absolute top-[78%] left-[4%] rtl:left-auto rtl:right-[4%] text-2xl sm:text-3xl opacity-35 animate-fruit-drift-slow"
        style={{
          transform: `translateY(${scrollY * -0.05}px)`
        }}
      >
        🧊
      </div>

      {/* Floating Fruit 7: Pineapple (Near Bottom Right) */}
      <div 
        className="absolute top-[88%] right-[5%] rtl:right-auto rtl:left-[5%] text-3xl sm:text-4xl opacity-30 animate-fruit-drift"
        style={{
          transform: `translateY(${scrollY * 0.04}px) rotate(${scrollY * 0.02}deg)`
        }}
      >
        🍍
      </div>

    </div>
  );
};
