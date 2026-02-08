import { ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface PageTransitionProps {
  children: ReactNode;
  duration?: number;
  stiffness?: number;
  damping?: number;
  mass?: number;
  initialY?: number;
  exitY?: number;
  className?: string;
  mode?: 'wait' | 'sync' | 'popLayout';
}

export const PageTransition = ({
  children,
  duration = 0.6,
  stiffness = 100,
  damping = 20,
  mass = 1,
  initialY = 20,
  exitY = -20,
  className = '',
  mode = 'wait',
}: PageTransitionProps) => {
  return (
    <AnimatePresence mode={mode}>
      <motion.div
        initial={{ opacity: 0, y: initialY }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: exitY }}
        transition={{
          type: 'spring',
          stiffness,
          damping,
          mass,
          duration,
        }}
        className={className}
        style={{ willChange: 'opacity, transform' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};
