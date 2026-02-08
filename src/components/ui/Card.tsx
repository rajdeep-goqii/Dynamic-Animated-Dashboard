import { forwardRef, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, hover = false, padding = 'md', children, ...props }, ref) => {
    const paddingStyles = {
      none: '',
      sm: 'p-3',
      md: 'p-6',
      lg: 'p-8',
    };

    const hoverStyles = hover
      ? 'hover:bg-white/10 hover:border-fire/30 hover:shadow-[0_0_30px_rgba(255,107,53,0.2)] transition-all duration-300'
      : '';

    return (
      <div
        ref={ref}
        className={cn(
          'glass-card',
          paddingStyles[padding],
          hoverStyles,
          'data-custom-cursor-mount',
          className
        )}
        data-custom-cursor-mount
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

export default Card;
