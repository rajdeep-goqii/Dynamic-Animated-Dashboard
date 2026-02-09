# DataTable Setup Guide

This guide will walk you through setting up and using the DataTable component in your project.

## Installation

### 1. Install Required Dependencies

The DataTable component requires **@tanstack/react-table** (React Table v8):

```bash
npm install @tanstack/react-table
```

If you're using this component standalone in a different project, you'll also need these peer dependencies:

```bash
npm install react react-dom framer-motion lucide-react
npm install clsx tailwind-merge
```

### 2. TypeScript Types (Optional)

If you're using TypeScript, the types are included with the package. No additional installation needed.

```bash
npm install --save-dev @types/react @types/react-dom
```

## Quick Start

### Basic Example

```tsx
import { DataTable } from '@/components/dashboard/DataTable';
import { ColumnDef } from '@tanstack/react-table';

// Define your data type
interface User {
  id: string;
  name: string;
  email: string;
}

// Define columns
const columns: ColumnDef<User>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
  },
  {
    accessorKey: 'email',
    header: 'Email',
  },
];

// Your data
const data: User[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com' },
];

// Render the table
function MyComponent() {
  return <DataTable columns={columns} data={data} />;
}
```

## Project Structure

After setup, your project should have these DataTable-related files:

```
src/
├── components/
│   ├── dashboard/
│   │   ├── DataTable.tsx                    # Main DataTable component
│   │   ├── DataTableExample.tsx             # Basic example
│   │   ├── DataTableAdvancedExample.tsx     # Advanced example
│   │   ├── DataTableTemplates.tsx           # Copy-paste templates
│   │   ├── DataTableTypes.ts                # TypeScript types
│   │   ├── useDataTable.ts                  # Custom hooks
│   │   ├── DATATABLE_README.md              # Full documentation
│   │   └── DATATABLE_SETUP.md               # This file
│   ├── ui/
│   │   ├── Button.tsx                       # Required
│   │   ├── Input.tsx                        # Required
│   │   └── Skeleton.tsx                     # Required
│   └── animations/
│       └── Ripple.tsx                       # Required for Button
└── lib/
    └── utils.ts                             # Required utility functions
```

## Verifying Installation

### 1. Check Dependencies

Verify that the packages are installed:

```bash
# Check package.json
cat package.json | grep @tanstack/react-table
```

You should see:
```json
"@tanstack/react-table": "^8.x.x"
```

### 2. Import Test

Create a test file to verify imports work:

```tsx
// test-datatable.tsx
import { DataTable } from '@/components/dashboard/DataTable';
import { ColumnDef } from '@tanstack/react-table';

// If this compiles without errors, your setup is correct
```

### 3. Run the Example

Try running the example component:

```tsx
import { DataTableExample } from '@/components/dashboard/DataTableExample';

function App() {
  return <DataTableExample />;
}
```

## Common Issues and Solutions

### Issue 1: Module not found '@tanstack/react-table'

**Solution:**
```bash
npm install @tanstack/react-table
```

If using yarn:
```bash
yarn add @tanstack/react-table
```

If using pnpm:
```bash
pnpm add @tanstack/react-table
```

### Issue 2: TypeScript errors about column types

**Solution:**
Ensure you're importing the types correctly:

```tsx
import { ColumnDef } from '@tanstack/react-table';

// Make sure your columns are properly typed
const columns: ColumnDef<YourDataType>[] = [
  // ...
];
```

### Issue 3: Styling not working

**Solution:**
Ensure Tailwind CSS is properly configured and the glass-card class is defined:

```css
/* In your global CSS or Tailwind config */
.glass-card {
  background: rgba(15, 15, 15, 0.6);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

### Issue 4: debounce function not found

**Solution:**
Ensure the debounce function exists in your utils file:

```tsx
// src/lib/utils.ts
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;
  return function (this: unknown, ...args: Parameters<T>) {
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, wait);
  };
}
```

### Issue 5: Framer Motion conflicts

**Solution:**
If you see "Duplicate module name" warnings, ensure you have only one version of framer-motion:

```bash
npm ls framer-motion
# Should show only one version

# If multiple versions exist, dedupe:
npm dedupe framer-motion
```

## Configuration

### Tailwind CSS Classes

Add these custom classes to your Tailwind config or global CSS:

```css
/* Fire & Shadow Theme Colors */
:root {
  --fire: #FF6B35;
  --shadow: #0F0F0F;
}

/* Glass morphism effect */
.glass-card {
  background: rgba(15, 15, 15, 0.6);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

/* Gradient text effect */
.gradient-text {
  background: linear-gradient(135deg, #FF6B35 0%, #F7931E 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Fire glow effect */
.fire-glow {
  box-shadow: 0 0 20px rgba(255, 107, 53, 0.3);
}

/* Shimmer animation for skeleton */
@keyframes shimmer {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

.animate-shimmer {
  animation: shimmer 1.5s infinite;
}
```

### Tailwind Config

Ensure your Tailwind config includes the fire color:

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        fire: '#FF6B35',
        shadow: '#0F0F0F',
      },
    },
  },
};
```

## Usage Patterns

### Pattern 1: Fetching Data from API

```tsx
import { useState, useEffect } from 'react';
import { DataTable } from '@/components/dashboard/DataTable';

function UsersTable() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/users')
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      });
  }, []);

  return <DataTable columns={columns} data={data} loading={loading} />;
}
```

### Pattern 2: Server-Side Pagination

```tsx
function ServerPaginatedTable() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/users?page=${page}`)
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      });
  }, [page]);

  return <DataTable columns={columns} data={data} loading={loading} />;
}
```

### Pattern 3: Real-time Updates

```tsx
function RealtimeTable() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const ws = new WebSocket('ws://localhost:8080');
    
    ws.onmessage = (event) => {
      const newData = JSON.parse(event.data);
      setData(newData);
    };

    return () => ws.close();
  }, []);

  return <DataTable columns={columns} data={data} />;
}
```

## Performance Tips

### 1. Memoize Columns

```tsx
import { useMemo } from 'react';

const columns = useMemo(() => [
  { accessorKey: 'name', header: 'Name' },
  // ...
], []); // Empty dependency array
```

### 2. Memoize Data Transformations

```tsx
const transformedData = useMemo(() => 
  rawData.map(item => ({
    ...item,
    computed: expensiveComputation(item)
  })),
  [rawData]
);
```

### 3. Use Pagination for Large Datasets

```tsx
<DataTable
  columns={columns}
  data={data}
  pageSize={50} // Larger page size for fewer re-renders
/>
```

### 4. Virtual Scrolling (Advanced)

For extremely large datasets (10,000+ rows), consider implementing virtual scrolling with `@tanstack/react-virtual`.

## Next Steps

1. **Read the full documentation**: Check `DATATABLE_README.md` for detailed API reference
2. **Explore examples**: Look at `DataTableExample.tsx` and `DataTableAdvancedExample.tsx`
3. **Copy templates**: Use `DataTableTemplates.tsx` for quick-start code snippets
4. **Customize styling**: Adjust colors and styles to match your theme

## Resources

- [Tanstack Table Documentation](https://tanstack.com/table/v8/docs/introduction)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev/)
- [Tailwind CSS](https://tailwindcss.com/)

## Support

If you encounter issues:

1. Check the Common Issues section above
2. Review the example files for working implementations
3. Ensure all dependencies are installed
4. Verify your TypeScript configuration includes proper types

## Version Compatibility

This DataTable component is compatible with:

- React 18.3.1+
- TypeScript 5.4.5+
- @tanstack/react-table 8.x
- Framer Motion 12.x
- Tailwind CSS 4.x

## License

Part of the Cyberpunk Layout project.
