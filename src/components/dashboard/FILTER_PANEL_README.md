# FilterPanel Component

A unified, feature-rich filter panel component for dashboard applications with date range picking, multi-select categories, metric range sliders, and preset management.

## Features

- ✅ **Date Range Picker**: Powered by react-day-picker with custom cyberpunk styling
- ✅ **Multi-Select Categories**: Toggle categories with Lucide icons and custom colors
- ✅ **Metric Range Sliders**: Dual-handle range sliders for numeric filtering
- ✅ **Quick Filter Presets**: One-click filters for Today, This Week, This Month, This Year
- ✅ **URL Synchronization**: All filters are synced with URL parameters using React Router
- ✅ **Save & Load Presets**: Save custom filter configurations with localStorage persistence
- ✅ **Zustand State Management**: Centralized, predictable filter state
- ✅ **Clear All Filters**: Reset all filters with one click
- ✅ **Collapsible Sections**: Expand/collapse individual filter sections
- ✅ **Active Filter Counter**: Visual indicator of applied filters

## Installation

The FilterPanel requires `react-day-picker` which has already been installed:

```bash
npm install react-day-picker
```

## Usage

### Basic Usage

```tsx
import { FilterPanel } from '@/components/dashboard';

function MyDashboard() {
  return (
    <FilterPanel
      onFiltersChange={() => {
        // Handle filter changes
        console.log('Filters updated');
      }}
    />
  );
}
```

### Custom Categories and Metrics

```tsx
import { FilterPanel, CategoryOption, MetricOption } from '@/components/dashboard';
import { Package, ShoppingCart, Users } from 'lucide-react';

const categories: CategoryOption[] = [
  { id: 'products', label: 'Products', icon: Package, color: 'text-blue-400' },
  { id: 'orders', label: 'Orders', icon: ShoppingCart, color: 'text-green-400' },
  { id: 'customers', label: 'Customers', icon: Users, color: 'text-purple-400' },
];

const metrics: MetricOption[] = [
  { id: 'sales', label: 'Sales', min: 0, max: 100000, step: 1000, unit: '$' },
  { id: 'users', label: 'Users', min: 0, max: 10000, step: 100 },
];

function MyDashboard() {
  return (
    <FilterPanel
      availableCategories={categories}
      availableMetrics={metrics}
      onFiltersChange={() => console.log('Filters changed')}
    />
  );
}
```

### Using the Filter Store

```tsx
import { useFilterStore } from '@/store/filterStore';

function MyComponent() {
  const {
    dateRange,
    categories,
    metricRanges,
    clearFilters,
    applyQuickFilter,
  } = useFilterStore();

  // Use filter state
  console.log('Date Range:', dateRange);
  console.log('Selected Categories:', categories);
  console.log('Metric Ranges:', metricRanges);

  // Apply quick filter
  const handleToday = () => applyQuickFilter('today');

  // Clear all filters
  const handleClear = () => clearFilters();

  return (
    <div>
      {/* Your filtered content */}
    </div>
  );
}
```

### URL Synchronization

The FilterPanel automatically syncs with URL parameters. This allows users to share filtered URLs:

```
/dashboard?from=2024-01-01T00:00:00.000Z&to=2024-01-31T23:59:59.999Z&categories=products,orders&metrics=%7B%22sales%22%3A%7B%22min%22%3A10000%2C%22max%22%3A50000%7D%7D
```

To load filters from URL on mount:

```tsx
import { useSearchParams } from 'react-router-dom';
import { useFilterStore } from '@/store/filterStore';
import { useEffect } from 'react';

function MyDashboard() {
  const [searchParams] = useSearchParams();
  const { loadFromParams } = useFilterStore();

  useEffect(() => {
    loadFromParams(searchParams);
  }, []);

  return <FilterPanel />;
}
```

### Saving and Loading Presets

```tsx
import { useFilterStore } from '@/store/filterStore';

function MyComponent() {
  const {
    savedPresets,
    savePreset,
    loadPreset,
    deletePreset,
    dateRange,
    categories,
    metricRanges,
  } = useFilterStore();

  // Save current filters as a preset
  const handleSave = () => {
    savePreset('My Preset', {
      dateRange,
      categories,
      metricRanges,
    });
  };

  // Load a saved preset
  const handleLoad = (presetName: string) => {
    loadPreset(presetName);
  };

  // Delete a preset
  const handleDelete = (presetName: string) => {
    deletePreset(presetName);
  };

  return (
    <div>
      {Object.values(savedPresets).map((preset) => (
        <button key={preset.name} onClick={() => handleLoad(preset.name)}>
          {preset.name}
        </button>
      ))}
    </div>
  );
}
```

## Props

### FilterPanelProps

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string` | `undefined` | Additional CSS classes |
| `availableCategories` | `CategoryOption[]` | Default categories | Categories to display in the filter |
| `availableMetrics` | `MetricOption[]` | Default metrics | Metrics to display as range sliders |
| `onFiltersChange` | `() => void` | `undefined` | Callback when filters change |

### CategoryOption

```tsx
interface CategoryOption {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  color?: string;
}
```

### MetricOption

```tsx
interface MetricOption {
  id: string;
  label: string;
  min: number;
  max: number;
  step?: number;
  unit?: string;
}
```

## Filter Store API

### State

```tsx
interface FilterState {
  dateRange: DateRange;
  categories: string[];
  metricRanges: Record<string, MetricRange>;
  activePreset: string | null;
  savedPresets: Record<string, FilterPreset>;
}
```

### Actions

| Action | Parameters | Description |
|--------|------------|-------------|
| `setDateRange` | `range: DateRange` | Set date range filter |
| `setCategories` | `categories: string[]` | Set selected categories |
| `toggleCategory` | `category: string` | Toggle a single category |
| `setMetricRange` | `metric: string, range: MetricRange` | Set a metric range |
| `clearFilters` | - | Clear all filters |
| `applyQuickFilter` | `preset: 'today' \| 'week' \| 'month' \| 'year'` | Apply quick filter |
| `savePreset` | `name: string, preset: FilterPreset` | Save current filters as preset |
| `loadPreset` | `name: string` | Load a saved preset |
| `deletePreset` | `name: string` | Delete a preset |
| `getFilterParams` | - | Get URLSearchParams for current filters |
| `loadFromParams` | `params: URLSearchParams` | Load filters from URL params |

## Quick Filter Presets

The FilterPanel includes four built-in quick filter presets:

- **Today**: Current day (12:00 AM - 11:59 PM)
- **This Week**: Sunday of current week to now
- **This Month**: First day of month to now
- **This Year**: January 1st to now

## Styling

The FilterPanel uses the cyberpunk theme with fire/shadow colors:

- Primary color: `#FF6B35` (fire)
- Background: `#0F0F0F` (shadow)
- Custom range slider styling
- Custom react-day-picker styling
- Framer Motion animations

All styles are in `src/index.css`:

- `.range-slider` - Custom range input styling
- `.rdp-custom` - react-day-picker customization

## Example

See `FilterPanelExample.tsx` for a complete working example with:

- Custom categories and metrics
- Real-time filter state display
- Filtered results counter
- Feature showcase

## localStorage Persistence

Saved presets are automatically persisted to localStorage using Zustand's persist middleware:

```tsx
{
  name: 'filter-storage',
  partialize: (state) => ({
    savedPresets: state.savedPresets,
  }),
}
```

Only saved presets are persisted - active filters are stored in URL parameters.

## TypeScript Support

Full TypeScript support with exported types:

```tsx
import type {
  FilterPanelProps,
  CategoryOption,
  MetricOption,
  DateRange,
  MetricRange,
  FilterState,
  FilterPreset,
} from '@/components/dashboard';
```

## Dependencies

- `react-day-picker`: Date range picker
- `zustand`: State management
- `react-router-dom`: URL synchronization
- `framer-motion`: Animations
- `lucide-react`: Icons
- `date-fns`: Date utilities (already included)

## Browser Support

- Modern browsers with CSS custom properties support
- Chrome/Edge 88+
- Firefox 85+
- Safari 14+
