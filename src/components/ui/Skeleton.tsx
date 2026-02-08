import { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'card' | 'chart' | 'circle';
  className?: string;
  animationDuration?: number;
}

export const Skeleton = ({
  variant = 'text',
  className,
  animationDuration = 1500,
  ...props
}: SkeletonProps) => {
  const variantStyles = {
    text: 'h-4 w-full rounded',
    card: 'h-32 w-full rounded-lg',
    chart: 'h-64 w-full rounded-lg',
    circle: 'h-12 w-12 rounded-full',
  };

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-white/5',
        variantStyles[variant],
        className
      )}
      style={{
        '--skeleton-duration': `${animationDuration}ms`,
      } as React.CSSProperties}
      {...props}
    >
      <div
        className="absolute inset-0 animate-shimmer"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.1) 50%, transparent 100%)',
          animation: `shimmer ${animationDuration}ms infinite`,
        }}
      />
    </div>
  );
};

export default Skeleton;
