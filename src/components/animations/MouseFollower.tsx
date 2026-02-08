'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function MouseFollower() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if device has fine pointer (non-touch device)
    const hasFinePoi = window.matchMedia('(pointer: fine)').matches;
    setIsVisible(hasFinePoi);

    if (!hasFinePoi) return;

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', updateMousePosition);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <motion.div
      className="mouse-follower"
      animate={{
        x: mousePosition.x - 20,
        y: mousePosition.y - 20,
      }}
      transition={{
        type: 'spring',
        damping: 30,
        stiffness: 200,
        mass: 0.5,
      }}
      style={{
        position: 'fixed',
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, #FF6B35 0%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 9999,
        boxShadow: `
          0 0 20px rgba(255, 107, 53, 0.6),
          0 0 40px rgba(255, 107, 53, 0.4),
          0 0 60px rgba(255, 107, 53, 0.2)
        `,
      }}
    />
  );
}
