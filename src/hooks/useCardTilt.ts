import { useRef, useState, MouseEvent } from 'react';
import { useAnimation } from 'framer-motion';

interface TiltConfig {
  maxRotation?: number;
  scale?: number;
  transitionDuration?: number;
}

export function useCardTilt({
  maxRotation = 15,
  scale = 1.02,
  transitionDuration = 0.2,
}: TiltConfig = {}) {
  const cardRef = useRef<HTMLElement>(null);
  const controls = useAnimation();
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!cardRef.current) return;

    const card = cardRef.current;
    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -maxRotation;
    const rotateY = ((x - centerX) / centerX) * maxRotation;

    controls.start({
      rotateX,
      rotateY,
      transition: { duration: transitionDuration, ease: 'easeOut' },
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    controls.start({
      scale,
      transition: { duration: 0.3 },
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    controls.start({
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      transition: { duration: 0.5, ease: 'easeOut' },
    });
  };

  return {
    cardRef,
    controls,
    isHovered,
    handleMouseMove,
    handleMouseEnter,
    handleMouseLeave,
  };
}
