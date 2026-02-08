import { forwardRef, HTMLAttributes, useRef, useState, MouseEvent } from 'react';
import { motion, useAnimation, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Ripple } from '@/components/animations/Ripple';

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onAnimationStart' | 'onDragStart' | 'onDragEnd' | 'onDrag'> {
  hover?: boolean;
  tilt?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, hover = false, tilt = false, padding = 'md', children, ...props }, ref) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const controls = useAnimation();
    const [isHovered, setIsHovered] = useState(false);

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
      tilt && 'transform-gpu [transform-style:preserve-3d]',
      className
    );

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
      if (!tilt || !cardRef.current) return;

      const card = cardRef.current;
      const rect = card.getBoundingClientRect();
      
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -15;
      const rotateY = ((x - centerX) / centerX) * 15;

      controls.start({
        rotateX,
        rotateY,
        transition: { duration: 0.2, ease: 'easeOut' },
      });
    };

    const handleMouseEnter = () => {
      setIsHovered(true);
      if (tilt) {
        controls.start({
          scale: 1.02,
          transition: { stiffness: 300, damping: 30 },
        });
      }
    };

    const handleMouseLeave = () => {
      setIsHovered(false);
      controls.start({
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        transition: { stiffness: 300, damping: 30 },
      });
    };

    const hoverSpringConfig = { stiffness: 300, damping: 30 };
    
    const cardHoverAnimation = hover && !tilt
      ? {
          y: -4,
          boxShadow: '0 0 30px rgba(255, 107, 53, 0.6), 0 0 60px rgba(255, 107, 53, 0.3)',
        }
      : undefined;

    if (hover || tilt) {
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
          className={baseStyles}
          data-custom-cursor-mount
          animate={controls}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          whileHover={cardHoverAnimation}
          style={{
            ...(tilt && {
              perspective: '1000px',
            }),
          }}
          transition={hoverSpringConfig}
          {...(props as HTMLMotionProps<'div'>)}
        >
          <Ripple>
            {tilt && isHovered && (
              <motion.div
                className="pointer-events-none absolute inset-0 rounded-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                  background: 'radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255, 107, 53, 0.15), transparent 50%)',
                }}
              />
            )}
            {children}
          </Ripple>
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
        <Ripple>
          {children}
        </Ripple>
      </div>
    );
  }
);

Card.displayName = 'Card';

export default Card;
