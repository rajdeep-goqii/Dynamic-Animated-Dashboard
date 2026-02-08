import { ReactNode, useRef, useState, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface RippleData {
  x: number;
  y: number;
  id: number;
}

interface RippleProps {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
}

export const Ripple = ({ children, className = '', disabled = false }: RippleProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [ripples, setRipples] = useState<RippleData[]>([]);

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (disabled || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();

    setRipples((prev) => [...prev, { x, y, id }]);

    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);
  };

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      onMouseDown={handleMouseDown}
    >
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            className="absolute rounded-full pointer-events-none"
            style={{
              left: ripple.x,
              top: ripple.y,
              backgroundColor: 'rgba(255, 107, 53, 0.6)',
            }}
            initial={{
              width: 0,
              height: 0,
              opacity: 0.6,
              x: '-50%',
              y: '-50%',
            }}
            animate={{
              width: 500,
              height: 500,
              opacity: 0,
            }}
            exit={{
              opacity: 0,
            }}
            transition={{
              duration: 0.6,
              ease: 'easeOut',
            }}
          />
        ))}
      </AnimatePresence>
      {children}
    </div>
  );
};

export default Ripple;
