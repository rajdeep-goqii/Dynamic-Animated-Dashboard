import { forwardRef, HTMLAttributes, MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useCardTilt } from '@/hooks/useCardTilt';
import { useRipple } from '@/hooks/useRipple';
import { RippleEffect } from '../animations/RippleEffect';

export interface InteractiveCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onAnimationStart' | 'onDragStart' | 'onDragEnd' | 'onDrag'> {
  padding?: 'none' | 'sm' | 'md' | 'lg';
  maxRotation?: number;
  scale?: number;
  enableRipple?: boolean;
  rippleColor?: string;
}

const InteractiveCard = forwardRef<HTMLDivElement, InteractiveCardProps>(
  ({ 
    className, 
    padding = 'md', 
    maxRotation, 
    scale, 
    enableRipple = true,
    rippleColor = 'bg-fire/20',
    children,
    onClick,
    ...props 
  }, ref) => {
    const { cardRef, controls, isHovered, handleMouseMove, handleMouseEnter, handleMouseLeave } = useCardTilt({
      maxRotation,
      scale,
    });
    const { ripples, createRipple } = useRipple();

    const paddingStyles = {
      none: '',
      sm: 'p-3',
      md: 'p-6',
      lg: 'p-8',
    };

    const handleClick = (e: MouseEvent<HTMLDivElement>) => {
      if (enableRipple) {
        createRipple(e, cardRef.current);
      }
      if (onClick) {
        onClick(e);
      }
    };

    const hoverSpringConfig = { stiffness: 300, damping: 30 };

    return (
      <motion.div
        ref={(node) => {
          cardRef.current = node;
          if (typeof ref === 'function') {
            ref(node);
          } else if (ref) {
            ref.current = node;
          }
        }}
        className={cn(
          'relative rounded-lg overflow-hidden',
          'border border-[rgba(255,107,53,0.3)]',
          'bg-[rgba(26,26,26,0.5)]',
          '[backdrop-filter:blur(16px)]',
          'transform-gpu [transform-style:preserve-3d]',
          'cursor-pointer',
          paddingStyles[padding],
          'data-custom-cursor-mount',
          className
        )}
        data-custom-cursor-mount
        animate={controls}
        whileHover={{
          boxShadow: '0 0 30px rgba(255, 107, 53, 0.5), 0 0 60px rgba(255, 107, 53, 0.2)',
        }}
        transition={hoverSpringConfig}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        style={{
          perspective: '1000px',
        }}
        {...props}
      >
        {isHovered && (
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              background: 'radial-gradient(circle at 50% 50%, rgba(255, 107, 53, 0.15), transparent 60%)',
            }}
          />
        )}
        {enableRipple && <RippleEffect ripples={ripples} color={rippleColor} />}
        <div className="relative z-10">
          {children}
        </div>
      </motion.div>
    );
  }
);

InteractiveCard.displayName = 'InteractiveCard';

export default InteractiveCard;
