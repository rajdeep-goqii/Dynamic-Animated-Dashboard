import { forwardRef, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md' | 'lg';
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', size = 'md', children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium rounded-full border transition-all duration-300 data-custom-cursor-mount';

    const variantStyles = {
      default: 'bg-fire/20 border-fire/50 text-fire',
      success: 'bg-green-500/20 border-green-500/50 text-green-400',
      warning: 'bg-yellow-500/20 border-yellow-500/50 text-yellow-400',
      error: 'bg-red-500/20 border-red-500/50 text-red-400',
      info: 'bg-blue-500/20 border-blue-500/50 text-blue-400',
    };

    const sizeStyles = {
      sm: 'px-2 py-0.5 text-xs',
      md: 'px-3 py-1 text-sm',
      lg: 'px-4 py-1.5 text-base',
    };

    return (
      <span
        ref={ref}
        className={cn(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        data-custom-cursor-mount
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';

export default Badge;
