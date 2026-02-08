import { useEffect, useState } from 'react';
import { MetricCard, MetricCardProps } from './MetricCard';
import { SkeletonMetricCard } from '../ui/SkeletonVariants';

export interface MetricCardWithLoadingProps extends Omit<MetricCardProps, 'loading'> {
  fetchData?: () => Promise<Partial<MetricCardProps>>;
  refetchInterval?: number;
}

export const MetricCardWithLoading = ({
  fetchData,
  refetchInterval,
  ...initialProps
}: MetricCardWithLoadingProps) => {
  const [isLoading, setIsLoading] = useState(!!fetchData);
  const [data, setData] = useState<MetricCardProps>(initialProps as MetricCardProps);

  useEffect(() => {
    if (!fetchData) return;

    const loadData = async () => {
      setIsLoading(true);
      try {
        const result = await fetchData();
        setData((prev) => ({ ...prev, ...result }));
      } catch (error) {
        console.error('Failed to load metric data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();

    if (refetchInterval) {
      const interval = setInterval(loadData, refetchInterval);
      return () => clearInterval(interval);
    }
  }, [fetchData, refetchInterval]);

  if (isLoading) {
    return <SkeletonMetricCard className={data.className} />;
  }

  return <MetricCard {...data} />;
};

export default MetricCardWithLoading;
