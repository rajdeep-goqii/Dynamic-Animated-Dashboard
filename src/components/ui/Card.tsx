import { forwardRef, HTMLAttributes } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onAnimationStart' | 'onDragStart' | 'onDragEnd' | 'onDrag'> {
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

    const baseStyles = cn(
      'rounded-lg',
      'border border-[rgba(255,107,53,0.3)]',
      'bg-[rgba(26,26,26,0.5)]',
      '[backdrop-filter:blur(16px)]',
      paddingStyles[padding],
      'data-custom-cursor-mount',
      className
    );

    if (hover) {
      return (
        <motion.div
          ref={ref}
          className={baseStyles}
          data-custom-cursor-mount
          whileHover={{
            boxShadow: '0 0 30px rgba(255, 107, 53, 0.6), 0 0 60px rgba(255, 107, 53, 0.3)',
          }}
          transition={{ duration: 0.3 }}
          {...(props as HTMLMotionProps<'div'>)}
        >
          {children}
        </motion.div>
      );
    }

    return (
      <div
        ref={ref}
        className={baseStyles}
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
