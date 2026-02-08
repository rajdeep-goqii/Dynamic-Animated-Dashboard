import { forwardRef, InputHTMLAttributes, ReactNode, MouseEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useRipple } from '@/hooks/useRipple';
import { RippleEffect } from '../animations/RippleEffect';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
  success?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  enableRipple?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, success, leftIcon, rightIcon, enableRipple = false, ...props }, ref) => {
    const { ripples, createRipple } = useRipple();
    const [isFocused, setIsFocused] = useState(false);

    const baseStyles = 'w-full bg-shadow border rounded-lg px-4 py-2 text-white placeholder:text-gray-500 focus:outline-none transition-all duration-300 data-custom-cursor-mount';

    const stateStyles = error
      ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/50'
      : success
      ? 'border-green-500 focus:border-green-500 focus:ring-2 focus:ring-green-500/50'
      : 'border-white/20 focus:border-fire focus:ring-2 focus:ring-fire/50 focus:shadow-[0_0_15px_rgba(255,107,53,0.2)]';

    const paddingStyles = leftIcon && rightIcon
      ? 'pl-10 pr-10'
      : leftIcon
      ? 'pl-10'
      : rightIcon
      ? 'pr-10'
      : '';

    const handleClick = (e: MouseEvent<HTMLDivElement>) => {
      if (enableRipple) {
        createRipple(e, e.currentTarget);
      }
    };

    const hoverSpringConfig = { stiffness: 300, damping: 30 };

    return (
      <motion.div 
        className="relative" 
        onClick={handleClick}
        whileHover={{
          scale: 1.01,
        }}
        transition={hoverSpringConfig}
      >
        {enableRipple && <RippleEffect ripples={ripples} color="bg-fire/10" />}
        {leftIcon && (
          <motion.div 
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 z-10"
            animate={{
              color: isFocused ? 'rgb(255, 107, 53)' : 'rgb(156, 163, 175)',
            }}
            transition={hoverSpringConfig}
          >
            {leftIcon}
          </motion.div>
        )}
        <input
          ref={ref}
          className={cn(baseStyles, stateStyles, paddingStyles, className)}
          data-custom-cursor-mount
          onFocus={(e) => {
            setIsFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            props.onBlur?.(e);
          }}
          {...props}
        />
        {rightIcon && (
          <motion.div 
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 z-10"
            animate={{
              color: isFocused ? 'rgb(255, 107, 53)' : 'rgb(156, 163, 175)',
            }}
            transition={hoverSpringConfig}
          >
            {rightIcon}
          </motion.div>
        )}
      </motion.div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
