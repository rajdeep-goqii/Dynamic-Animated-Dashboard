import { ReactNode, useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

export interface ParallaxSectionProps {
  children: ReactNode;
  speed?: number;
  direction?: 'up' | 'down';
  offset?: number;
  className?: string;
  style?: React.CSSProperties;
}

export const ParallaxSection = ({
  children,
  speed = 0.5,
  direction = 'up',
  offset = 0,
  className = '',
  style = {},
}: ParallaxSectionProps) => {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const multiplier = direction === 'up' ? -1 : 1;
  const outputRange = [offset - 100 * speed * multiplier, offset + 100 * speed * multiplier];
  
  const y: MotionValue<number> = useTransform(
    scrollYProgress,
    [0, 1],
    outputRange
  );

  return (
    <div ref={ref} className={className} style={style}>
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
