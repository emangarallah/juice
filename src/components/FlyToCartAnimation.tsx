import React, { useEffect, useState } from 'react';

export interface FlyItemEvent {
  id: string;
  image: string;
  startX: number;
  startY: number;
}

interface FlyToCartAnimationProps {
  flyEvent: FlyItemEvent | null;
  onAnimationEnd: () => void;
}

export const FlyToCartAnimation: React.FC<FlyToCartAnimationProps> = ({
  flyEvent,
  onAnimationEnd
}) => {
  const [position, setPosition] = useState<{ x: number; y: number; scale: number; opacity: number } | null>(null);

  useEffect(() => {
    if (!flyEvent) {
      setPosition(null);
      return;
    }

    // Start position at clicked element
    setPosition({
      x: flyEvent.startX,
      y: flyEvent.startY,
      scale: 1,
      opacity: 1
    });

    // Destination target (top navigation cart button position, usually top right)
    const targetX = window.innerWidth > 768 
      ? (document.documentElement.dir === 'rtl' ? 120 : window.innerWidth - 120)
      : (window.innerWidth - 50);
    const targetY = 35;

    const timer = setTimeout(() => {
      setPosition({
        x: targetX,
        y: targetY,
        scale: 0.25,
        opacity: 0
      });
    }, 40);

    const cleanup = setTimeout(() => {
      onAnimationEnd();
    }, 750);

    return () => {
      clearTimeout(timer);
      clearTimeout(cleanup);
    };
  }, [flyEvent, onAnimationEnd]);

  if (!flyEvent || !position) return null;

  return (
    <div
      className="fixed z-50 pointer-events-none rounded-2xl overflow-hidden shadow-2xl border-2 border-orange-500 w-16 h-16 bg-white"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: `translate(-50%, -50%) scale(${position.scale})`,
        opacity: position.opacity,
        transition: 'left 0.7s cubic-bezier(0.2, 0.9, 0.3, 1), top 0.7s cubic-bezier(0.5, 0, 0.75, 0), transform 0.7s ease-in-out, opacity 0.7s ease-in'
      }}
    >
      <img
        src={flyEvent.image}
        alt="Adding to cart"
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
    </div>
  );
};
