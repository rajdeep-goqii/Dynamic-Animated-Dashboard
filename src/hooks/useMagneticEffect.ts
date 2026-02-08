import { useRef, MouseEvent } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';

interface MagneticConfig {
  strength?: number;
  maxDistance?: number;
  springConfig?: {
    damping?: number;
    stiffness?: number;
    mass?: number;
  };
}

export function useMagneticEffect({
  strength = 0.3,
  maxDistance = 100,
  springConfig = { damping: 15, stiffness: 150, mass: 0.1 },
}: MagneticConfig = {}) {
  const elementRef = useRef<HTMLElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!elementRef.current) return;

    const element = elementRef.current;
    const rect = element.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distance = Math.sqrt(
      Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2)
    );

    if (distance < maxDistance) {
      const deltaX = (e.clientX - centerX) * strength;
      const deltaY = (e.clientY - centerY) * strength;
      x.set(deltaX);
      y.set(deltaY);
    } else {
      x.set(0);
      y.set(0);
    }
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return {
    elementRef,
    x: springX,
    y: springY,
    handleMouseMove,
    handleMouseLeave,
  };
}
