# FilterPanel Integration Guide

This guide shows how to integrate the FilterPanel component with your existing dashboard.

## Quick Start

### 1. Import and Add FilterPanel

```tsx
import { FilterPanel } from '@/components/dashboard';

function DashboardPage() {
  return (
    <div className="container mx-auto p-6">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filter Panel - Left sidebar */}
        <div className="lg:col-span-1">
          <FilterPanel />
        </div>

        {/* Main content - Right side */}
        <div className="lg:col-span-3">
          {/* Your dashboard content */}
        </div>
      </div>
    </div>
  );
}
```

### 2. Use Filter State in Your Components

```tsx
import { useFilterStore } from '@/store/filterStore';

function DataDisplay() {
  const { dateRange, categories, metricRanges } = useFilterStore();

  // Filter your data based on the filter state
  const filteredData = useMemo(() => {
    return data.filter(item => {
      // Date range filter
      if (dateRange.from && dateRange.to) {
        const itemDate = new Date(item.date);
        if (itemDate < dateRange.from || itemDate > dateRange.to) {
          return false;
        }
      }

      // Category filter
      if (categories.length > 0 && !categories.includes(item.category)) {
        return false;
      }

      // Metric range filters
      for (const [metric, range] of Object.entries(metricRanges)) {
        if (item[metric] < range.min || item[metric] > range.max) {
          return false;
        }
      }

      return true;
    });
  }, [data, dateRange, categories, metricRanges]);

  return (
    <div>
      {filteredData.map(item => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  );
}
```

### 3. Custom Categories for Your Domain

```tsx
import { FilterPanel, CategoryOption } from '@/components/dashboard';
import { 
  ShoppingBag, 
  CreditCard, 
  TrendingUp, 
  Users 
} from 'lucide-react';

const CATEGORIES: CategoryOption[] = [
  { id: 'sales', label: 'Sales', icon: ShoppingBag, color: 'text-green-400' },
  { id: 'transactions', label: 'Transactions', icon: CreditCard, color: 'text-blue-400' },
  { id: 'growth', label: 'Growth', icon: TrendingUp, color: 'text-fire' },
  { id: 'customers', label: 'Customers', icon: Users, color: 'text-purple-400' },
];

function DashboardPage() {
  return <FilterPanel availableCategories={CATEGORIES} />;
}
```

### 4. Custom Metrics for Your Data

```tsx
import { FilterPanel, MetricOption } from '@/components/dashboard';

const METRICS: MetricOption[] = [
  { 
    id: 'revenue', 
    label: 'Revenue', 
    min: 0, 
    max: 1000000, 
    step: 10000, 
    unit: '$' 
  },
  { 
    id: 'orders', 
    label: 'Order Count', 
    min: 0, 
    max: 10000, 
    step: 100 
  },
  { 
    id: 'avgOrderValue', 
    label: 'Average Order Value', 
    min: 0, 
    max: 1000, 
    step: 10, 
    unit: '$' 
  },
];

function DashboardPage() {
  return <FilterPanel availableMetrics={METRICS} />;
}
```

## Advanced Usage

### Filter Change Callback

Get notified when filters change to trigger API calls or analytics:

```tsx
import { FilterPanel } from '@/components/dashboard';
import { useFilterStore } from '@/store/filterStore';

function DashboardPage() {
  const { dateRange, categories, metricRanges } = useFilterStore();

  const handleFiltersChange = () => {
    // Track analytics
    analytics.track('filters_changed', {
      dateRange: dateRange.from ? 'set' : 'unset',
      categoryCount: categories.length,
      metricCount: Object.keys(metricRanges).length,
    });

    // Trigger data fetch
    refetchDashboardData();
  };

  return <FilterPanel onFiltersChange={handleFiltersChange} />;
}
```

### Server-Side Filtering

Convert filter state to API query parameters:

```tsx
import { useFilterStore } from '@/store/filterStore';
import { useQuery } from '@tanstack/react-query';

function DashboardPage() {
  const { dateRange, categories, metricRanges } = useFilterStore();

  const { data, isLoading } = useQuery({
    queryKey: ['dashboard-data', dateRange, categories, metricRanges],
    queryFn: async () => {
      const params = new URLSearchParams();

      if (dateRange.from) {
        params.set('startDate', dateRange.from.toISOString());
      }
      if (dateRange.to) {
        params.set('endDate', dateRange.to.toISOString());
      }
      if (categories.length > 0) {
        params.set('categories', categories.join(','));
      }

      Object.entries(metricRanges).forEach(([metric, range]) => {
        params.set(`${metric}Min`, range.min.toString());
        params.set(`${metric}Max`, range.max.toString());
      });

      const response = await fetch(`/api/dashboard?${params}`);
      return response.json();
    },
  });

  return (
    <div>
      <FilterPanel />
      {isLoading ? <Loader /> : <DataDisplay data={data} />}
    </div>
  );
}
```

### Syncing with Existing State

If you have existing filter state, sync it with the FilterStore:

```tsx
import { useFilterStore } from '@/store/filterStore';
import { useEffect } from 'react';

function DashboardPage() {
  const { setDateRange, setCategories, setMetricRange } = useFilterStore();
  const existingFilters = useExistingFilters(); // Your existing state

  // Sync on mount
  useEffect(() => {
    if (existingFilters.dateRange) {
      setDateRange(existingFilters.dateRange);
    }
    if (existingFilters.categories) {
      setCategories(existingFilters.categories);
    }
  }, []);

  return <FilterPanel />;
}
```

### Multiple FilterPanels

If you need multiple independent filter panels (e.g., different dashboards):

```tsx
// Create a separate store for each dashboard
// src/store/salesFilterStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useSalesFilterStore = create(/* same as filterStore */);

// Then use it with a custom hook wrapper
function SalesDashboard() {
  return <FilterPanel /* pass custom store actions as props */ />;
}
```

## Integration with DataTable

Combine FilterPanel with DataTable for powerful data exploration:

```tsx
import { FilterPanel } from '@/components/dashboard';
import { DataTable } from '@/components/dashboard';
import { useFilterStore } from '@/store/filterStore';

function DataExplorer() {
  const { dateRange, categories, metricRanges } = useFilterStore();

  const columns = [
    { accessorKey: 'name', header: 'Name' },
    { accessorKey: 'category', header: 'Category' },
    { accessorKey: 'value', header: 'Value' },
    { accessorKey: 'date', header: 'Date' },
  ];

  const filteredData = useMemo(() => {
    // Apply filters to data
    return applyFilters(data, { dateRange, categories, metricRanges });
  }, [data, dateRange, categories, metricRanges]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div className="lg:col-span-1">
        <FilterPanel />
      </div>
      <div className="lg:col-span-3">
        <DataTable
          data={filteredData}
          columns={columns}
          enableFiltering
          enableSorting
          enablePagination
        />
      </div>
    </div>
  );
}
```

## Mobile Responsiveness

Make the FilterPanel collapsible on mobile:

```tsx
import { useState } from 'react';
import { FilterPanel } from '@/components/dashboard';
import { Button } from '@/components/ui';
import { Filter } from 'lucide-react';

function DashboardPage() {
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="p-6">
      {/* Mobile filter toggle */}
      <div className="lg:hidden mb-4">
        <Button
          onClick={() => setShowFilters(!showFilters)}
          className="w-full gap-2"
        >
          <Filter className="w-4 h-4" />
          {showFilters ? 'Hide Filters' : 'Show Filters'}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filter Panel */}
        <div className={`lg:col-span-1 ${showFilters ? 'block' : 'hidden lg:block'}`}>
          <FilterPanel />
        </div>

        {/* Main content */}
        <div className="lg:col-span-3">
          {/* Your dashboard content */}
        </div>
      </div>
    </div>
  );
}
```

## Performance Optimization

For large datasets, debounce filter updates:

```tsx
import { useFilterStore } from '@/store/filterStore';
import { useMemo } from 'react';
import { debounce } from '@/lib/utils';

function DataDisplay() {
  const filters = useFilterStore();

  // Debounce expensive filtering operations
  const debouncedFilters = useMemo(
    () => debounce(() => filters, 300),
    [filters]
  );

  const filteredData = useMemo(() => {
    return applyExpensiveFilters(data, debouncedFilters);
  }, [data, debouncedFilters]);

  return <DataView data={filteredData} />;
}
```

## Testing

Test your filtered components:

```tsx
import { render, screen } from '@testing-library/react';
import { useFilterStore } from '@/store/filterStore';
import { MyFilteredComponent } from './MyFilteredComponent';

describe('MyFilteredComponent', () => {
  it('filters data based on date range', () => {
    const { setDateRange } = useFilterStore.getState();
    
    setDateRange({
      from: new Date('2024-01-01'),
      to: new Date('2024-01-31'),
    });

    render(<MyFilteredComponent />);
    
    // Assert filtered results
    expect(screen.getByText('January Data')).toBeInTheDocument();
  });
});
```

## Common Patterns

### Filter Chips Display

Show active filters as removable chips:

```tsx
import { useFilterStore } from '@/store/filterStore';
import { X } from 'lucide-react';

function ActiveFilterChips() {
  const { 
    categories, 
    toggleCategory, 
    dateRange, 
    setDateRange,
    metricRanges,
    setMetricRange 
  } = useFilterStore();

  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {categories.map(cat => (
        <span
          key={cat}
          className="px-3 py-1 bg-fire/20 border border-fire/50 rounded-full flex items-center gap-2"
        >
          {cat}
          <button onClick={() => toggleCategory(cat)}>
            <X className="w-3 h-3" />
          </button>
        </span>
      ))}
    </div>
  );
}
```

### Filter Summary

Display a summary of active filters:

```tsx
import { useFilterStore } from '@/store/filterStore';

function FilterSummary() {
  const { dateRange, categories, metricRanges } = useFilterStore();

  const filterCount = 
    (dateRange.from || dateRange.to ? 1 : 0) +
    categories.length +
    Object.keys(metricRanges).length;

  if (filterCount === 0) {
    return <p>No filters applied</p>;
  }

  return (
    <div>
      <p>Active Filters: {filterCount}</p>
      {dateRange.from && (
        <p>Date: {dateRange.from.toLocaleDateString()} - {dateRange.to?.toLocaleDateString()}</p>
      )}
      {categories.length > 0 && (
        <p>Categories: {categories.join(', ')}</p>
      )}
    </div>
  );
}
```

## Troubleshooting

### Filters not syncing with URL

Make sure your component is wrapped in a Router:

```tsx
import { BrowserRouter } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <YourComponent />
    </BrowserRouter>
  );
}
```

### localStorage not persisting

Check browser's localStorage quota and permissions. Clear old data if needed:

```tsx
// Clear filter storage
localStorage.removeItem('filter-storage');
```

### TypeScript errors

Make sure all types are properly imported:

```tsx
import type { CategoryOption, MetricOption } from '@/components/dashboard';
```
