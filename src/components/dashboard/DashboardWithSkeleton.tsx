import { Suspense, lazy } from 'react';
import { SkeletonMetricCard, SkeletonChart } from '../ui/SkeletonVariants';
import { MetricsGrid, ChartsGrid } from '../layout';

const MetricCard = lazy(() => import('./MetricCard').then(module => ({ default: module.MetricCard })));

export interface DashboardWithSkeletonProps {
  metrics?: Array<{
    label: string;
    value: number;
    change: number;
    trend: 'up' | 'down' | 'neutral';
    icon?: React.ComponentType<{ className?: string }>;
  }>;
  isLoading?: boolean;
}

export const DashboardWithSkeleton = ({ metrics, isLoading }: DashboardWithSkeletonProps) => {
  if (isLoading || !metrics) {
    return (
      <div className="space-y-8">
        <MetricsGrid>
          <SkeletonMetricCard />
          <SkeletonMetricCard />
          <SkeletonMetricCard />
          <SkeletonMetricCard />
        </MetricsGrid>
        
        <ChartsGrid>
          <SkeletonChart height={300} />
          <SkeletonChart height={300} />
          <SkeletonChart height={300} />
          <SkeletonChart height={300} />
        </ChartsGrid>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <MetricsGrid>
        <Suspense fallback={<SkeletonMetricCard />}>
          {metrics.map((metric, index) => (
            <MetricCard
              key={index}
              label={metric.label}
              value={metric.value}
              change={metric.change}
              trend={metric.trend}
              icon={metric.icon}
            />
          ))}
        </Suspense>
      </MetricsGrid>
    </div>
  );
};

export default DashboardWithSkeleton;
