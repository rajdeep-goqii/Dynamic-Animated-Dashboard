import { Skeleton } from './Skeleton';
import { cn } from '@/lib/utils';

export interface SkeletonMetricCardProps {
  className?: string;
  animationDuration?: number;
}

export const SkeletonMetricCard = ({
  className,
  animationDuration = 1500,
}: SkeletonMetricCardProps) => {
  return (
    <div
      className={cn(
        'relative glass-card p-4 sm:p-6 overflow-hidden',
        'border border-transparent bg-gradient-to-br from-white/5 to-white/[0.02]',
        className
      )}
      data-custom-cursor-mount
    >
      <div className="relative z-10 flex flex-col gap-3 sm:gap-4">
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-2 flex-1">
            <Skeleton
              variant="text"
              className="h-3 w-24"
              animationDuration={animationDuration}
            />
            <Skeleton
              variant="text"
              className="h-8 sm:h-10 w-32 sm:w-40"
              animationDuration={animationDuration}
            />
          </div>
          <Skeleton
            variant="circle"
            className="flex-shrink-0 h-10 w-10 sm:h-12 sm:w-12"
            animationDuration={animationDuration}
          />
        </div>

        <div className="flex items-center gap-2">
          <Skeleton
            variant="text"
            className="h-6 w-16"
            animationDuration={animationDuration}
          />
          <Skeleton
            variant="text"
            className="h-4 w-24"
            animationDuration={animationDuration}
          />
        </div>
      </div>
    </div>
  );
};

export interface SkeletonChartProps {
  className?: string;
  animationDuration?: number;
  height?: number;
}

export const SkeletonChart = ({
  className,
  animationDuration = 1500,
  height = 400,
}: SkeletonChartProps) => {
  return (
    <div
      className={cn('glass-card p-6', className)}
      data-custom-cursor-mount
      style={{ height: `${height}px` }}
    >
      <div className="flex flex-col gap-4 h-full">
        <div className="flex flex-col gap-2">
          <Skeleton
            variant="text"
            className="h-5 w-32"
            animationDuration={animationDuration}
          />
          <Skeleton
            variant="text"
            className="h-4 w-48"
            animationDuration={animationDuration}
          />
        </div>
        <Skeleton
          variant="chart"
          className="flex-1"
          animationDuration={animationDuration}
        />
      </div>
    </div>
  );
};

export interface SkeletonTableProps {
  className?: string;
  animationDuration?: number;
  rows?: number;
}

export const SkeletonTable = ({
  className,
  animationDuration = 1500,
  rows = 5,
}: SkeletonTableProps) => {
  return (
    <div
      className={cn('glass-card p-6', className)}
      data-custom-cursor-mount
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3 pb-4 border-b border-white/10">
          {[...Array(4)].map((_, i) => (
            <Skeleton
              key={i}
              variant="text"
              className="h-4 w-20"
              animationDuration={animationDuration}
            />
          ))}
        </div>
        <div className="flex flex-col gap-3">
          {[...Array(rows)].map((_, i) => (
            <div key={i} className="flex items-center gap-3">
              {[...Array(4)].map((_, j) => (
                <Skeleton
                  key={j}
                  variant="text"
                  className={cn(
                    'h-4',
                    j === 0 ? 'w-24' : j === 1 ? 'w-32' : j === 2 ? 'w-20' : 'w-16'
                  )}
                  animationDuration={animationDuration}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
