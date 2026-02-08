'use client';

import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function MouseFollower() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Check if device has fine pointer (non-touch device)
    const hasFinePoi = window.matchMedia('(pointer: fine)').matches;
    
    if (!hasFinePoi) return;

    const updateMousePosition = (e: MouseEvent) => {
      cursorX.set(e.clientX - 20);
      cursorY.set(e.clientY - 20);
    };

    window.addEventListener('mousemove', updateMousePosition);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, [cursorX, cursorY]);

  return (
    <motion.div
      className="pointer-events-none fixed z-[9999] h-10 w-10 rounded-full"
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
        background: 'radial-gradient(circle, rgba(255, 107, 53, 0.8) 0%, rgba(255, 107, 53, 0.4) 40%, transparent 70%)',
        boxShadow: `
          0 0 20px rgba(255, 107, 53, 0.6),
          0 0 40px rgba(255, 107, 53, 0.4),
          0 0 60px rgba(255, 107, 53, 0.2)
        `,
      }}
    />
  );
}
