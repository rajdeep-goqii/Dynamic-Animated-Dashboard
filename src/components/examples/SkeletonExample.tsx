import { DollarSign, Users, TrendingUp, Activity } from 'lucide-react';
import { MetricCard } from '../dashboard/MetricCard';
import { ChartContainer } from '../charts/ChartContainer';
import { SkeletonMetricCard, SkeletonChart, SkeletonTable } from '../ui/SkeletonVariants';
import { Button } from '../ui';
import { useLoadingState } from '../../hooks/useLoadingState';
import { MetricsGrid, ChartsGrid } from '../layout';

export const SkeletonExample = () => {
  const { isLoading, setLoading } = useLoadingState({ minLoadingTime: 1000 });

  const handleLoadData = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">Skeleton Loading Examples</h1>
        <Button onClick={handleLoadData} disabled={isLoading}>
          {isLoading ? 'Loading...' : 'Reload Data'}
        </Button>
      </div>

      <section>
        <h2 className="text-xl font-semibold text-white mb-4">Metric Cards</h2>
        <MetricsGrid>
          {isLoading ? (
            <>
              <SkeletonMetricCard />
              <SkeletonMetricCard />
              <SkeletonMetricCard />
              <SkeletonMetricCard />
            </>
          ) : (
            <>
              <MetricCard
                label="Total Revenue"
                value={248500}
                change={12.5}
                trend="up"
                icon={DollarSign}
                abbreviated
              />
              <MetricCard
                label="Active Users"
                value={14250}
                change={8.2}
                trend="up"
                icon={Users}
              />
              <MetricCard
                label="Conversion Rate"
                value={3.8}
                change={2.4}
                trend="up"
                icon={TrendingUp}
                decimals={1}
              />
              <MetricCard
                label="Response Time"
                value={145}
                change={-5.3}
                trend="down"
                icon={Activity}
              />
            </>
          )}
        </MetricsGrid>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-4">Charts</h2>
        <ChartsGrid>
          {isLoading ? (
            <>
              <SkeletonChart height={300} />
              <SkeletonChart height={300} />
            </>
          ) : (
            <>
              <ChartContainer
                title="Revenue Trends"
                description="Monthly revenue performance"
                height={300}
              >
                <div className="flex items-center justify-center h-full text-white/60">
                  Chart Content
                </div>
              </ChartContainer>
              <ChartContainer
                title="User Growth"
                description="Active users over time"
                height={300}
              >
                <div className="flex items-center justify-center h-full text-white/60">
                  Chart Content
                </div>
              </ChartContainer>
            </>
          )}
        </ChartsGrid>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-4">Data Table</h2>
        {isLoading ? (
          <SkeletonTable rows={8} />
        ) : (
          <div className="glass-card p-6">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left text-white/60 text-sm font-medium pb-3">Name</th>
                  <th className="text-left text-white/60 text-sm font-medium pb-3">Status</th>
                  <th className="text-left text-white/60 text-sm font-medium pb-3">Value</th>
                  <th className="text-left text-white/60 text-sm font-medium pb-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 8 }).map((_, i) => (
                  <tr key={i} className="border-b border-white/5">
                    <td className="py-3 text-white">Item {i + 1}</td>
                    <td className="py-3 text-green-500">Active</td>
                    <td className="py-3 text-white">${((i + 1) * 1234.56).toFixed(2)}</td>
                    <td className="py-3 text-white/60">2024-01-{String(i + 1).padStart(2, '0')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};

export default SkeletonExample;
