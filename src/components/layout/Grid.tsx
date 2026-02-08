import { cn } from '../../lib/utils';

export interface GridProps {
  children: React.ReactNode;
  cols?: 1 | 2 | 3 | 4 | 6 | 12;
  className?: string;
}

export function Grid({ children, cols = 1, className }: GridProps) {
  const colsClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
    6: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6',
    12: 'grid-cols-4 md:grid-cols-6 lg:grid-cols-12',
  };

  return (
    <div
      className={cn('grid gap-6', colsClasses[cols], className)}
      data-custom-cursor-mount
    >
      {children}
    </div>
  );
}

export interface MetricsGridProps {
  children: React.ReactNode;
  className?: string;
}

export function MetricsGrid({ children, className }: MetricsGridProps) {
  return (
    <div
      className={cn('grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6', className)}
      data-custom-cursor-mount
    >
      {children}
    </div>
  );
}

export interface ChartsGridProps {
  children: React.ReactNode;
  className?: string;
}

export function ChartsGrid({ children, className }: ChartsGridProps) {
  return (
    <div
      className={cn('grid grid-cols-1 lg:grid-cols-2 gap-6', className)}
      data-custom-cursor-mount
    >
      {children}
    </div>
  );
}
