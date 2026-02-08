import { forwardRef, ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  cyber?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', cyber = false, children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fire focus:ring-offset-2 focus:ring-offset-black disabled:opacity-50 disabled:cursor-not-allowed data-custom-cursor-mount';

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

    return (
      <button
        ref={ref}
        className={cn(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          cyberStyles,
          className
        )}
        data-custom-cursor-mount
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
