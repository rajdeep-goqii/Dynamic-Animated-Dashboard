import { forwardRef, ButtonHTMLAttributes, useRef, MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Ripple } from '@/components/animations/Ripple';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onAnimationStart' | 'onDragStart' | 'onDragEnd' | 'onDrag'> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  cyber?: boolean;
  magnetic?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', cyber = false, magnetic = false, children, onClick, ...props }, ref) => {
    const buttonRef = useRef<HTMLButtonElement>(null);
    
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    
    const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
    const springX = useSpring(x, springConfig);
    const springY = useSpring(y, springConfig);

    const baseStyles = 'relative inline-flex items-center justify-center font-medium transition-all duration-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fire focus:ring-offset-2 focus:ring-offset-black disabled:opacity-50 disabled:cursor-not-allowed data-custom-cursor-mount overflow-hidden';

    const variantStyles = {
      primary: 'bg-fire text-white hover:bg-[#ff8c42] active:bg-[#e55a23]',
      secondary: 'bg-shadow border border-fire/30 text-fire hover:bg-fire/10 hover:border-fire active:bg-fire/20',
      ghost: 'bg-transparent text-fire hover:bg-fire/10 active:bg-fire/20',
    };

    const sizeStyles = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-base',
      lg: 'px-6 py-3 text-lg',
    };

    const cyberStyles = cyber
      ? 'fire-glow border border-fire/50 shadow-[0_0_20px_rgba(255,107,53,0.3)] hover:shadow-[0_0_30px_rgba(255,107,53,0.5)]'
      : '';

    const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
      if (!magnetic || !buttonRef.current) return;

      const button = buttonRef.current;
      const rect = button.getBoundingClientRect();
      
      const buttonCenterX = rect.left + rect.width / 2;
      const buttonCenterY = rect.top + rect.height / 2;
      
      const distance = Math.sqrt(
        Math.pow(e.clientX - buttonCenterX, 2) + Math.pow(e.clientY - buttonCenterY, 2)
      );
      
      const maxDistance = 100;
      const strength = 0.3;
      
      if (distance < maxDistance) {
        const deltaX = (e.clientX - buttonCenterX) * strength;
        const deltaY = (e.clientY - buttonCenterY) * strength;
        x.set(deltaX);
        y.set(deltaY);
      } else {
        x.set(0);
        y.set(0);
      }
    };

    const handleMouseLeave = () => {
      if (magnetic) {
        x.set(0);
        y.set(0);
      }
    };

    const hoverSpringConfig = { stiffness: 300, damping: 30 };
    
    const hoverAnimation = {
      scale: 1.05,
      boxShadow: cyber 
        ? '0 0 40px rgba(255, 107, 53, 0.6), 0 0 80px rgba(255, 107, 53, 0.4)'
        : variant === 'primary'
        ? '0 0 30px rgba(255, 107, 53, 0.5), 0 10px 30px rgba(255, 107, 53, 0.3)'
        : '0 0 20px rgba(255, 107, 53, 0.4)',
    };

    if (magnetic) {
      return (
        <motion.button
          ref={(node) => {
            buttonRef.current = node;
            if (typeof ref === 'function') {
              ref(node);
            } else if (ref) {
              ref.current = node;
            }
          }}
          className={cn(
            baseStyles,
            variantStyles[variant],
            sizeStyles[size],
            cyberStyles,
            className
          )}
          data-custom-cursor-mount
          style={{
            x: springX,
            y: springY,
          }}
          whileHover={hoverAnimation}
          transition={hoverSpringConfig}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={onClick}
          {...(props as HTMLMotionProps<'button'>)}
        >
          <Ripple disabled={props.disabled}>
            {children}
          </Ripple>
        </motion.button>
      );
    }

    return (
      <motion.button
        ref={(node) => {
          buttonRef.current = node;
          if (typeof ref === 'function') {
            ref(node);
          } else if (ref) {
            ref.current = node;
          }
        }}
        className={cn(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          cyberStyles,
          className
        )}
        data-custom-cursor-mount
        whileHover={hoverAnimation}
        transition={hoverSpringConfig}
        onClick={onClick}
        {...(props as HTMLMotionProps<'button'>)}
      >
        <Ripple disabled={props.disabled}>
          {children}
        </Ripple>
      </motion.button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
