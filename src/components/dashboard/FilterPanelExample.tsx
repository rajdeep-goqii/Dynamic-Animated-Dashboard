import { useMemo } from 'react';
import { FilterPanel, CategoryOption, MetricOption } from './FilterPanel';
import { useFilterStore } from '@/store/filterStore';
import { Card } from '@/components/ui';
import {
  Package,
  ShoppingCart,
  Users,
  TrendingUp,
  DollarSign,
  Activity,
  Tag,
  Zap,
} from 'lucide-react';

const EXAMPLE_CATEGORIES: CategoryOption[] = [
  { id: 'products', label: 'Products', icon: Package, color: 'text-blue-400' },
  { id: 'orders', label: 'Orders', icon: ShoppingCart, color: 'text-green-400' },
  { id: 'customers', label: 'Customers', icon: Users, color: 'text-purple-400' },
  { id: 'revenue', label: 'Revenue', icon: DollarSign, color: 'text-yellow-400' },
  { id: 'growth', label: 'Growth', icon: TrendingUp, color: 'text-fire' },
  { id: 'activity', label: 'Activity', icon: Activity, color: 'text-cyan-400' },
  { id: 'promotions', label: 'Promotions', icon: Tag, color: 'text-pink-400' },
  { id: 'performance', label: 'Performance', icon: Zap, color: 'text-orange-400' },
];

const EXAMPLE_METRICS: MetricOption[] = [
  { id: 'sales', label: 'Sales', min: 0, max: 100000, step: 1000, unit: '$' },
  { id: 'users', label: 'Users', min: 0, max: 10000, step: 100 },
  { id: 'conversion', label: 'Conversion Rate', min: 0, max: 100, step: 1, unit: '%' },
  { id: 'pageviews', label: 'Page Views', min: 0, max: 1000000, step: 10000 },
];

export function FilterPanelExample() {
  const { dateRange, categories, metricRanges } = useFilterStore();

  const filteredDataCount = useMemo(() => {
    return Math.max(100, 1000 - (categories.length * 50) - Object.keys(metricRanges).length * 30);
  }, [categories, metricRanges]);

  const handleFiltersChange = () => {
    console.log('Filters changed:', {
      dateRange,
      categories,
      metricRanges,
    });
  };

  return (
    <div className="space-y-6 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-2">Filter Panel Example</h1>
        <p className="text-white/60 mb-6">
          Demonstrates the unified FilterPanel component with date range picker, multi-select
          categories, metric range sliders, quick filters, and preset management. All filters are
          synced with URL parameters for shareable links.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <FilterPanel
              availableCategories={EXAMPLE_CATEGORIES}
              availableMetrics={EXAMPLE_METRICS}
              onFiltersChange={handleFiltersChange}
            />
          </div>

          <div className="lg:col-span-2 space-y-6">
            <Card padding="lg">
              <h2 className="text-xl font-semibold text-white mb-4">Current Filter State</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-fire mb-2">Date Range</h3>
                  <p className="text-white/80">
                    {dateRange.from
                      ? `${dateRange.from.toLocaleDateString()}${
                          dateRange.to ? ` - ${dateRange.to.toLocaleDateString()}` : ''
                        }`
                      : 'No date range selected'}
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-fire mb-2">
                    Categories ({categories.length})
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {categories.length === 0 ? (
                      <p className="text-white/60">No categories selected</p>
                    ) : (
                      categories.map((cat) => (
                        <span
                          key={cat}
                          className="px-3 py-1 rounded-full bg-fire/20 border border-fire/50 text-fire text-sm"
                        >
                          {cat}
                        </span>
                      ))
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-fire mb-2">
                    Metric Ranges ({Object.keys(metricRanges).length})
                  </h3>
                  {Object.keys(metricRanges).length === 0 ? (
                    <p className="text-white/60">No metric ranges set</p>
                  ) : (
                    <div className="space-y-2">
                      {Object.entries(metricRanges).map(([metric, range]) => (
                        <div key={metric} className="text-white/80">
                          <span className="font-medium capitalize">{metric}:</span>{' '}
                          {range.min.toLocaleString()} - {range.max.toLocaleString()}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Card>

            <Card padding="lg" className="bg-gradient-to-br from-fire/10 to-transparent">
              <h2 className="text-xl font-semibold text-white mb-4">Filtered Results</h2>
              <div className="space-y-4">
                <div className="flex items-baseline gap-3">
                  <span className="text-5xl font-bold text-fire">{filteredDataCount}</span>
                  <span className="text-white/60">items matching filters</span>
                </div>
                <p className="text-white/80 text-sm">
                  The URL parameters automatically update when you change filters. Try sharing the
                  URL with your filtered state!
                </p>
              </div>
            </Card>

            <Card padding="lg">
              <h2 className="text-xl font-semibold text-white mb-4">Features</h2>
              <ul className="space-y-2 text-white/80">
                <li className="flex items-start gap-2">
                  <span className="text-fire mt-1">✓</span>
                  <span>
                    <strong>Date Range Picker:</strong> Select date ranges with react-day-picker,
                    styled to match the cyberpunk theme
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-fire mt-1">✓</span>
                  <span>
                    <strong>Multi-Select Categories:</strong> Toggle multiple categories with Lucide
                    icons and custom colors
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-fire mt-1">✓</span>
                  <span>
                    <strong>Metric Range Sliders:</strong> Dual-handle range sliders for filtering
                    numeric metrics
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-fire mt-1">✓</span>
                  <span>
                    <strong>Quick Filters:</strong> One-click presets for Today, This Week, This
                    Month, This Year
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-fire mt-1">✓</span>
                  <span>
                    <strong>URL Synchronization:</strong> All filters are synced with URL parameters
                    using React Router's useSearchParams
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-fire mt-1">✓</span>
                  <span>
                    <strong>Save Presets:</strong> Save your current filter configuration and load it
                    later
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-fire mt-1">✓</span>
                  <span>
                    <strong>localStorage Persistence:</strong> Saved presets are stored in
                    localStorage and persist across sessions
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-fire mt-1">✓</span>
                  <span>
                    <strong>Zustand State Management:</strong> Centralized filter state with
                    predictable actions
                  </span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FilterPanelExample;
