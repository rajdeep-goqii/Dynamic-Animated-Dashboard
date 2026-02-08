import { useState, MouseEvent, useCallback } from 'react';

interface Ripple {
  x: number;
  y: number;
  id: number;
}

export function useRipple() {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const createRipple = useCallback((event: MouseEvent<HTMLElement>, element: HTMLElement | null) => {
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const rippleX = event.clientX - rect.left;
    const rippleY = event.clientY - rect.top;
    const rippleId = Date.now();

    setRipples((prev) => [...prev, { x: rippleX, y: rippleY, id: rippleId }]);

    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== rippleId));
    }, 600);
  }, []);

  return { ripples, createRipple };
}
