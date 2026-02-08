import { forwardRef, ButtonHTMLAttributes, useRef, MouseEvent, useState } from 'react';
import { motion, useMotionValue, useSpring, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onAnimationStart' | 'onDragStart' | 'onDragEnd' | 'onDrag'> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  cyber?: boolean;
  magnetic?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', cyber = false, magnetic = false, children, onClick, ...props }, ref) => {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const [ripples, setRipples] = useState<Array<{ x: number; y: number; id: number }>>([]);
    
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

    const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
      if (buttonRef.current) {
        const rect = buttonRef.current.getBoundingClientRect();
        const rippleX = e.clientX - rect.left;
        const rippleY = e.clientY - rect.top;
        const rippleId = Date.now();
        
        setRipples((prev) => [...prev, { x: rippleX, y: rippleY, id: rippleId }]);
        
        setTimeout(() => {
          setRipples((prev) => prev.filter((r) => r.id !== rippleId));
        }, 600);
      }
      
      if (onClick) {
        onClick(e);
      }
    };

    const buttonContent = (
      <>
        {ripples.map((ripple) => (
          <span
            key={ripple.id}
            className="absolute rounded-full bg-white/30 animate-ripple"
            style={{
              left: ripple.x,
              top: ripple.y,
              width: 0,
              height: 0,
              transform: 'translate(-50%, -50%)',
            }}
          />
        ))}
        {children}
      </>
    );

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
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={handleClick}
          {...(props as HTMLMotionProps<'button'>)}
        >
          {buttonContent}
        </motion.button>
      );
    }

    return (
      <button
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
        onClick={handleClick}
        {...props}
      >
        {buttonContent}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
