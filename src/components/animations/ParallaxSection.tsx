import { ReactNode, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export interface ParallaxSectionProps {
  children: ReactNode;
  speed?: number;
  direction?: 'up' | 'down';
  className?: string;
}

export const ParallaxSection = ({
  children,
  speed = 50,
  direction = 'up',
  className = '',
}: ParallaxSectionProps) => {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const multiplier = direction === 'up' ? -1 : 1;
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [-speed * multiplier, speed * multiplier]
  );

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{
          y,
          willChange: 'transform',
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};
