import { useState, useRef, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  delay?: number;
  className?: string;
}

const Tooltip = ({
  content,
  children,
  position = 'top',
  delay = 200,
  className,
}: TooltipProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = () => {
    timeoutRef.current = setTimeout(() => {
      setIsVisible(true);
    }, delay);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsVisible(false);
  };

  const positionStyles = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
  };

  const arrowPositionStyles = {
    top: 'top-full left-1/2 -translate-x-1/2 -translate-y-1/2 border-t-white/10 border-t-[6px] border-x-transparent border-x-[6px] border-b-0',
    bottom: 'bottom-full left-1/2 -translate-x-1/2 translate-y-1/2 border-b-white/10 border-b-[6px] border-x-transparent border-x-[6px] border-t-0',
    left: 'left-full top-1/2 -translate-y-1/2 -translate-x-1/2 border-l-white/10 border-l-[6px] border-y-transparent border-y-[6px] border-r-0',
    right: 'right-full top-1/2 -translate-y-1/2 translate-x-1/2 border-r-white/10 border-r-[6px] border-y-transparent border-y-[6px] border-l-0',
  };

  const animationVariants = {
    initial: {
      opacity: 0,
      scale: 0.85,
      ...(position === 'top' && { y: 5 }),
      ...(position === 'bottom' && { y: -5 }),
      ...(position === 'left' && { x: 5 }),
      ...(position === 'right' && { x: -5 }),
    },
    animate: {
      opacity: 1,
      scale: 1,
      x: 0,
      y: 0,
    },
    exit: {
      opacity: 0,
      scale: 0.85,
      ...(position === 'top' && { y: 5 }),
      ...(position === 'bottom' && { y: -5 }),
      ...(position === 'left' && { x: 5 }),
      ...(position === 'right' && { x: -5 }),
    },
  };

  const hoverSpringConfig = { stiffness: 300, damping: 30 };

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            className={cn(
              'absolute z-50 pointer-events-none',
              positionStyles[position]
            )}
            variants={animationVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={hoverSpringConfig}
          >
            <motion.div
              className={cn(
                'glass-card px-3 py-2 text-sm text-white shadow-xl border-fire/20',
                'max-w-xs whitespace-nowrap',
                className
              )}
              whileHover={{
                boxShadow: '0 0 20px rgba(255, 107, 53, 0.4), 0 10px 40px rgba(0, 0, 0, 0.5)',
              }}
              transition={hoverSpringConfig}
            >
              {content}
            </motion.div>
            <div
              className={cn(
                'absolute w-0 h-0 border-solid',
                arrowPositionStyles[position]
              )}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Tooltip;
