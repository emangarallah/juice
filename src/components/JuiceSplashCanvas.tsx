import React, { useEffect, useRef, useImperativeHandle, forwardRef } from 'react';

export interface JuiceSplashCanvasRef {
  burst: (x: number, y: number, color?: string, count?: number) => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  decay: number;
  gravity: number;
}

interface JuiceSplashCanvasProps {
  className?: string;
  autoInteractive?: boolean;
}

export const JuiceSplashCanvas = forwardRef<JuiceSplashCanvasRef, JuiceSplashCanvasProps>(
  ({ className = '', autoInteractive = true }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const particlesRef = useRef<Particle[]>([]);
    const animIdRef = useRef<number | null>(null);

    const colors = ['#ea580c', '#f97316', '#facc15', '#f43f5e', '#ffffff'];

    const spawnSplash = (startX: number, startY: number, customColor?: string, count: number = 24) => {
      const particles = particlesRef.current;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 7 + 2;
        particles.push({
          x: startX,
          y: startY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.5, // upward bias
          radius: Math.random() * 4.5 + 2,
          color: customColor || colors[Math.floor(Math.random() * colors.length)],
          alpha: 1,
          decay: Math.random() * 0.02 + 0.015,
          gravity: 0.18
        });
      }

      if (!animIdRef.current) {
        animate();
      }
    };

    useImperativeHandle(ref, () => ({
      burst: (x, y, color, count) => {
        spawnSplash(x, y, color, count);
      }
    }));

    const animate = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const particles = particlesRef.current;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (particles.length > 0) {
        animIdRef.current = requestAnimationFrame(animate);
      } else {
        animIdRef.current = null;
      }
    };

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const handleResize = () => {
        canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
        canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
      };

      handleResize();
      window.addEventListener('resize', handleResize);

      const handlePointerMove = (e: MouseEvent) => {
        if (!autoInteractive) return;
        if (Math.random() < 0.06) {
          const rect = canvas.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          if (x >= 0 && x <= canvas.width && y >= 0 && y <= canvas.height) {
            spawnSplash(x, y, undefined, 4);
          }
        }
      };

      if (autoInteractive) {
        window.addEventListener('mousemove', handlePointerMove);
      }

      return () => {
        window.removeEventListener('resize', handleResize);
        if (autoInteractive) {
          window.removeEventListener('mousemove', handlePointerMove);
        }
        if (animIdRef.current) {
          cancelAnimationFrame(animIdRef.current);
        }
      };
    }, [autoInteractive]);

    return (
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 pointer-events-none z-20 ${className}`}
      />
    );
  }
);
JuiceSplashCanvas.displayName = 'JuiceSplashCanvas';
