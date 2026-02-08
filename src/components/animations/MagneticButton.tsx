import { forwardRef, ButtonHTMLAttributes, MouseEvent } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useMagneticEffect } from '@/hooks/useMagneticEffect';
import { useRipple } from '@/hooks/useRipple';
import { RippleEffect } from './RippleEffect';

export interface MagneticButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onAnimationStart' | 'onDragStart' | 'onDragEnd' | 'onDrag'> {
  strength?: number;
  maxDistance?: number;
  rippleColor?: string;
}

const MagneticButton = forwardRef<HTMLButtonElement, MagneticButtonProps>(
  ({ className, strength, maxDistance, rippleColor, onClick, children, ...props }, ref) => {
    const { elementRef, x, y, handleMouseMove, handleMouseLeave } = useMagneticEffect({
      strength,
      maxDistance,
    });
    const { ripples, createRipple } = useRipple();

    const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
      createRipple(e, elementRef.current);
      if (onClick) {
        onClick(e);
      }
    };

    return (
      <motion.button
        ref={(node) => {
          elementRef.current = node;
          if (typeof ref === 'function') {
            ref(node);
          } else if (ref) {
            ref.current = node;
          }
        }}
        className={cn('relative overflow-hidden', className)}
        style={{
          x,
          y,
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        {...(props as HTMLMotionProps<'button'>)}
      >
        <RippleEffect ripples={ripples} color={rippleColor} />
        {children}
      </motion.button>
    );
  }
);

MagneticButton.displayName = 'MagneticButton';

export default MagneticButton;
