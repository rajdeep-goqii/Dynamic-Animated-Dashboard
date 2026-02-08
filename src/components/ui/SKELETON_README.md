# Skeleton Loading Components

A comprehensive set of skeleton loading components with shimmer animation for displaying placeholder content while data is being fetched.

## Components

### 1. Skeleton (Base Component)

The base skeleton component with customizable variants and shimmer animation.

**Props:**
- `variant?: 'text' | 'card' | 'chart' | 'circle'` - Shape variant (default: 'text')
- `className?: string` - Additional CSS classes merged with cn()
- `animationDuration?: number` - Duration of shimmer animation in milliseconds (default: 1500)

**Example:**
```tsx
import { Skeleton } from '@/components/ui';

<Skeleton variant="text" className="w-32" />
<Skeleton variant="circle" className="h-16 w-16" />
<Skeleton variant="card" />
<Skeleton variant="chart" />
```

### 2. SkeletonMetricCard

Skeleton placeholder matching the MetricCard layout structure.

**Props:**
- `className?: string` - Additional CSS classes
- `animationDuration?: number` - Animation duration (default: 1500ms)

**Example:**
```tsx
import { SkeletonMetricCard } from '@/components/ui';

<SkeletonMetricCard />
```

### 3. SkeletonChart

Skeleton placeholder for chart components with configurable height.

**Props:**
- `className?: string` - Additional CSS classes
- `animationDuration?: number` - Animation duration (default: 1500ms)
- `height?: number` - Height in pixels (default: 400)

**Example:**
```tsx
import { SkeletonChart } from '@/components/ui';

<SkeletonChart height={300} />
```

### 4. SkeletonTable

Skeleton placeholder for table components with multiple rows.

**Props:**
- `className?: string` - Additional CSS classes
- `animationDuration?: number` - Animation duration (default: 1500ms)
- `rows?: number` - Number of skeleton rows (default: 5)

**Example:**
```tsx
import { SkeletonTable } from '@/components/ui';

<SkeletonTable rows={8} />
```

## Integration Methods

### Method 1: Loading Prop

Use the `loading` prop on components that support it:

```tsx
import { MetricCard } from '@/components/dashboard';

<MetricCard
  label="Total Revenue"
  value={248500}
  change={12.5}
  trend="up"
  loading={isLoading}
/>
```

### Method 2: Conditional Rendering

Conditionally render skeleton components:

```tsx
import { MetricCard } from '@/components/dashboard';
import { SkeletonMetricCard } from '@/components/ui';

{isLoading ? (
  <SkeletonMetricCard />
) : (
  <MetricCard
    label="Total Revenue"
    value={248500}
    change={12.5}
    trend="up"
  />
)}
```

### Method 3: React Suspense

Wrap components with React Suspense:

```tsx
import { Suspense, lazy } from 'react';
import { SkeletonMetricCard } from '@/components/ui';

const MetricCard = lazy(() => import('@/components/dashboard/MetricCard'));

<Suspense fallback={<SkeletonMetricCard />}>
  <MetricCard
    label="Total Revenue"
    value={248500}
    change={12.5}
    trend="up"
  />
</Suspense>
```

### Method 4: Zustand Store Integration

Use loading state from Zustand stores:

```tsx
import { useDashboardStore } from '@/store/dashboardStore';
import { MetricCard } from '@/components/dashboard';
import { SkeletonMetricCard } from '@/components/ui';

function Dashboard() {
  const isLoading = useDashboardStore((state) => state.isLoading);
  
  return (
    <div>
      {isLoading ? (
        <SkeletonMetricCard />
      ) : (
        <MetricCard {...metricData} />
      )}
    </div>
  );
}
```

## Custom Hook: useLoadingState

A custom hook for managing loading states with optional minimum loading time:

```tsx
import { useLoadingState } from '@/hooks';

function MyComponent() {
  const { isLoading, setLoading } = useLoadingState({ 
    minLoadingTime: 1000 
  });
  
  const fetchData = async () => {
    setLoading(true);
    try {
      await api.fetchData();
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div>
      {isLoading ? <SkeletonMetricCard /> : <MetricCard {...data} />}
    </div>
  );
}
```

## Animation

The skeleton components use a shimmer animation that moves from left to right across a semi-transparent charcoal background:

- **Background:** `bg-white/5` (semi-transparent charcoal)
- **Shimmer:** Linear gradient moving left to right
- **Duration:** Configurable (default: 1500ms)
- **Animation:** Infinite loop with ease-in-out timing

The animation is implemented using CSS keyframes:

```css
@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
```

## Best Practices

1. **Match Layout:** Skeleton components should closely match the layout of actual components
2. **Consistent Duration:** Use consistent animation duration across related skeletons
3. **Minimum Loading Time:** Use `minLoadingTime` to prevent flash of loading state
4. **Responsive Design:** Skeleton components inherit responsive styles from actual components
5. **Accessibility:** Skeleton states are visual only and don't require ARIA attributes
6. **Performance:** Skeleton components are lightweight and optimized for 60fps

## Store Integration

Both dashboard and realtime monitor stores include loading states:

```typescript
// dashboardStore.ts
interface DashboardState {
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
  // ... other state
}

// realtimeMonitorStore.ts
interface RealtimeMonitorState {
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
  // ... other state
}
```

## ChartContainer Integration

The ChartContainer component supports skeleton loading:

```tsx
import { ChartContainer } from '@/components/charts';

<ChartContainer
  title="Revenue Trends"
  loading={isLoading}
  useSkeleton={true}
  height={300}
>
  <YourChart />
</ChartContainer>
```
