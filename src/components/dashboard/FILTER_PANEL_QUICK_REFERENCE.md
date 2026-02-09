# FilterPanel Quick Reference

## Import

```tsx
import { FilterPanel, CategoryOption, MetricOption } from '@/components/dashboard';
import { useFilterStore } from '@/store/filterStore';
```

## Basic Usage

```tsx
<FilterPanel />
```

## Custom Categories

```tsx
import { Package, Users } from 'lucide-react';

const categories: CategoryOption[] = [
  { id: 'products', label: 'Products', icon: Package, color: 'text-blue-400' },
  { id: 'users', label: 'Users', icon: Users, color: 'text-purple-400' },
];

<FilterPanel availableCategories={categories} />
```

## Custom Metrics

```tsx
const metrics: MetricOption[] = [
  { id: 'sales', label: 'Sales', min: 0, max: 100000, step: 1000, unit: '$' },
  { id: 'users', label: 'Users', min: 0, max: 10000, step: 100 },
];

<FilterPanel availableMetrics={metrics} />
```

## Using Filter State

```tsx
const { dateRange, categories, metricRanges } = useFilterStore();
```

## Filter Actions

```tsx
const {
  setDateRange,
  toggleCategory,
  setMetricRange,
  clearFilters,
  applyQuickFilter,
  savePreset,
  loadPreset,
  deletePreset,
} = useFilterStore();
```

## Quick Filters

```tsx
applyQuickFilter('today');    // Today
applyQuickFilter('week');     // This Week
applyQuickFilter('month');    // This Month
applyQuickFilter('year');     // This Year
```

## Save/Load Presets

```tsx
// Save current filters
savePreset('My Preset', { dateRange, categories, metricRanges });

// Load a preset
loadPreset('My Preset');

// Delete a preset
deletePreset('My Preset');
```

## URL Sync

```tsx
const [searchParams] = useSearchParams();
const { loadFromParams, getFilterParams } = useFilterStore();

// Load from URL
useEffect(() => {
  loadFromParams(searchParams);
}, []);

// Get URL params
const params = getFilterParams();
```

## Filter Data

```tsx
const filteredData = useMemo(() => {
  return data.filter(item => {
    if (dateRange.from && dateRange.to) {
      const date = new Date(item.date);
      if (date < dateRange.from || date > dateRange.to) return false;
    }
    
    if (categories.length > 0 && !categories.includes(item.category)) {
      return false;
    }
    
    for (const [metric, range] of Object.entries(metricRanges)) {
      if (item[metric] < range.min || item[metric] > range.max) {
        return false;
      }
    }
    
    return true;
  });
}, [data, dateRange, categories, metricRanges]);
```

## Props

| Prop | Type | Required |
|------|------|----------|
| `className` | `string` | No |
| `availableCategories` | `CategoryOption[]` | No |
| `availableMetrics` | `MetricOption[]` | No |
| `onFiltersChange` | `() => void` | No |

## Types

```tsx
interface CategoryOption {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  color?: string;
}

interface MetricOption {
  id: string;
  label: string;
  min: number;
  max: number;
  step?: number;
  unit?: string;
}

interface DateRange {
  from: Date | undefined;
  to: Date | undefined;
}

interface MetricRange {
  min: number;
  max: number;
}
```

## Store State

```tsx
{
  dateRange: { from?: Date, to?: Date },
  categories: string[],
  metricRanges: Record<string, { min: number, max: number }>,
  activePreset: string | null,
  savedPresets: Record<string, FilterPreset>
}
```

## Common Patterns

### With onChange Callback

```tsx
<FilterPanel
  onFiltersChange={() => {
    console.log('Filters changed');
    refetchData();
  }}
/>
```

### Responsive Layout

```tsx
<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
  <div className="lg:col-span-1">
    <FilterPanel />
  </div>
  <div className="lg:col-span-3">
    {/* Content */}
  </div>
</div>
```

### Clear Button

```tsx
const { clearFilters } = useFilterStore();
<Button onClick={clearFilters}>Clear All</Button>
```

### Filter Count

```tsx
const { dateRange, categories, metricRanges } = useFilterStore();
const count = 
  (dateRange.from || dateRange.to ? 1 : 0) +
  categories.length +
  Object.keys(metricRanges).length;
```

## Files

- Component: `src/components/dashboard/FilterPanel.tsx`
- Store: `src/store/filterStore.ts`
- Example: `src/components/dashboard/FilterPanelExample.tsx`
- Styles: `src/index.css`
- Docs: `src/components/dashboard/FILTER_PANEL_README.md`
