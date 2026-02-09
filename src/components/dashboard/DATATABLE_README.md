# DataTable Component

A comprehensive, feature-rich data table component built with **Tanstack Table v8** (React Table) featuring cyberpunk-themed styling with glass-card effects. Perfect for displaying large datasets with advanced filtering, sorting, and interaction capabilities.

## Features

- ✅ **Column Sorting** - Click column headers to sort ascending/descending
- ✅ **Multi-Column Filtering** - Filter across all columns with global search
- ✅ **Pagination Controls** - Navigate through pages with customizable page sizes
- ✅ **Row Selection** - Select single or multiple rows with checkboxes
- ✅ **Column Visibility** - Show/hide columns dynamically
- ✅ **Debounced Search** - Optimized search with 300ms debounce
- ✅ **Export Functionality** - Export data to CSV or JSON formats
- ✅ **Loading States** - Skeleton loaders during data fetching
- ✅ **Empty States** - Customizable empty state with icons and messages
- ✅ **Custom Cell Renderers** - Full control over cell rendering
- ✅ **Responsive Design** - Mobile-friendly with horizontal scrolling
- ✅ **Cyberpunk Styling** - Glass-card effects with fire accent colors
- ✅ **TypeScript Support** - Fully typed for type safety

## Installation

First, ensure you have the required dependencies:

```bash
npm install @tanstack/react-table
```

## Basic Usage

```tsx
import { DataTable } from '@/components/dashboard/DataTable';
import { ColumnDef } from '@tanstack/react-table';

interface User {
  id: string;
  name: string;
  email: string;
}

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

const data: User[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com' },
];

function MyComponent() {
  return <DataTable columns={columns} data={data} />;
}
```

## Advanced Usage with Custom Cell Renderers

```tsx
import { DataTable } from '@/components/dashboard/DataTable';
import { ColumnDef } from '@tanstack/react-table';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

interface User {
  id: string;
  name: string;
  email: string;
  status: 'active' | 'inactive';
}

const columns: ColumnDef<User>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
    cell: ({ row }) => (
      <div className="font-medium text-white">{row.getValue('name')}</div>
    ),
  },
  {
    accessorKey: 'email',
    header: 'Email',
    cell: ({ row }) => (
      <div className="text-gray-400">{row.getValue('email')}</div>
    ),
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const status = row.getValue('status') as string;
      return (
        <Badge variant={status === 'active' ? 'success' : 'error'}>
          {status}
        </Badge>
      );
    },
  },
  {
    id: 'actions',
    header: 'Actions',
    cell: ({ row }) => (
      <Button
        variant="ghost"
        size="sm"
        onClick={() => console.log('Edit', row.original)}
      >
        Edit
      </Button>
    ),
    enableSorting: false,
  },
];

function MyComponent() {
  const [selectedRows, setSelectedRows] = useState<User[]>([]);

  return (
    <DataTable
      columns={columns}
      data={data}
      enableRowSelection={true}
      enableExport={true}
      onRowSelectionChange={setSelectedRows}
    />
  );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `columns` | `ColumnDef<TData>[]` | Required | Column definitions using Tanstack Table format |
| `data` | `TData[]` | Required | Array of data objects to display |
| `loading` | `boolean` | `false` | Show loading skeleton state |
| `searchPlaceholder` | `string` | `'Search across all columns...'` | Placeholder text for search input |
| `enableRowSelection` | `boolean` | `true` | Enable row selection with checkboxes |
| `enableColumnFilters` | `boolean` | `true` | Enable column visibility controls |
| `enableExport` | `boolean` | `true` | Enable CSV and JSON export buttons |
| `emptyMessage` | `string` | `'No data available'` | Message shown when no data |
| `emptyIcon` | `ReactNode` | `<Search />` | Icon shown in empty state |
| `pageSize` | `number` | `10` | Initial number of rows per page |
| `onRowSelectionChange` | `(rows: TData[]) => void` | `undefined` | Callback when row selection changes |
| `className` | `string` | `undefined` | Additional CSS classes |

## Column Definition

Columns use the Tanstack Table `ColumnDef` type with full TypeScript support:

```tsx
const columns: ColumnDef<YourDataType>[] = [
  {
    accessorKey: 'fieldName',      // Key to access data
    header: 'Display Name',         // Header text or component
    cell: ({ row }) => { ... },     // Custom cell renderer
    enableSorting: true,            // Enable/disable sorting (default: true)
    enableHiding: true,             // Enable/disable column hiding (default: true)
    filterFn: 'includesString',     // Custom filter function
  },
];
```

### Cell Renderer Context

Cell renderers receive a context object with:

- `row.original` - The original data object
- `row.getValue('key')` - Get value by accessor key
- `cell.getValue()` - Get the cell's value
- `table` - Access to the table instance

## Features in Detail

### Global Search

The search input filters across all columns with a 300ms debounce for performance:

```tsx
<DataTable
  columns={columns}
  data={data}
  searchPlaceholder="Search users by name, email, or role..."
/>
```

### Row Selection

Enable row selection and track selected rows:

```tsx
function MyComponent() {
  const handleSelectionChange = (selectedRows: User[]) => {
    console.log('Selected:', selectedRows);
    // Do something with selected rows
  };

  return (
    <DataTable
      columns={columns}
      data={data}
      enableRowSelection={true}
      onRowSelectionChange={handleSelectionChange}
    />
  );
}
```

### Export Functionality

Export filtered data to CSV or JSON:

```tsx
<DataTable
  columns={columns}
  data={data}
  enableExport={true}
/>
```

Exports include:
- Only visible columns (respects column visibility settings)
- Only filtered rows (respects search/filter state)
- Automatic filename with timestamp

### Column Visibility

Users can show/hide columns dynamically:

```tsx
<DataTable
  columns={columns}
  data={data}
  enableColumnFilters={true}
/>
```

### Loading State

Show skeleton loaders while fetching data:

```tsx
function MyComponent() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData().then((result) => {
      setData(result);
      setLoading(false);
    });
  }, []);

  return (
    <DataTable
      columns={columns}
      data={data}
      loading={loading}
    />
  );
}
```

### Empty State

Customize the empty state when no data is available:

```tsx
import { Database } from 'lucide-react';

<DataTable
  columns={columns}
  data={data}
  emptyMessage="No users found in the system"
  emptyIcon={<Database className="w-12 h-12 text-gray-600" />}
/>
```

### Pagination

Built-in pagination with customizable page sizes:

- Navigate first/previous/next/last page
- Display current page and total pages
- Show row range (e.g., "Showing 1 to 10 of 50 results")
- Dropdown to change rows per page (10, 20, 30, 40, 50)

```tsx
<DataTable
  columns={columns}
  data={data}
  pageSize={20}  // Start with 20 rows per page
/>
```

## Styling

The component uses cyberpunk-themed styling with:

- **Glass-card effects** - Semi-transparent backgrounds with backdrop blur
- **Fire accent color** (`#FF6B35`) - For highlights, hover states, and active elements
- **Dark backgrounds** - Shadow (`#0F0F0F`) and Black (`#000000`)
- **Smooth animations** - Framer Motion for micro-interactions
- **Responsive design** - Mobile-friendly with horizontal scroll

### Custom Styling

Add custom classes to the wrapper:

```tsx
<DataTable
  columns={columns}
  data={data}
  className="my-custom-class"
/>
```

Override styles with Tailwind classes or custom CSS:

```css
.my-custom-class table {
  /* Custom table styles */
}

.my-custom-class .glass-card {
  /* Override glass-card styles */
}
```

## Performance Considerations

The DataTable component is optimized for performance:

1. **Debounced Search** - 300ms debounce prevents excessive filtering
2. **Pagination** - Only renders visible rows
3. **Memoized Columns** - Columns are memoized to prevent unnecessary re-renders
4. **GPU Acceleration** - Uses transform properties for smooth animations
5. **Lazy Rendering** - Large datasets are paginated to reduce DOM nodes

### Best Practices

For optimal performance with large datasets:

```tsx
// Memoize columns outside component or with useMemo
const columns = useMemo(() => [
  { accessorKey: 'name', header: 'Name' },
  // ...
], []);

// Memoize data if it's derived from props
const tableData = useMemo(() => 
  rawData.map(item => ({ ...item, processed: true })),
  [rawData]
);

<DataTable columns={columns} data={tableData} />
```

## TypeScript Usage

The component is fully typed with generics:

```tsx
import { DataTable } from '@/components/dashboard/DataTable';
import { ColumnDef } from '@tanstack/react-table';

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

// Columns are typed to Product
const columns: ColumnDef<Product>[] = [
  {
    accessorKey: 'name',
    header: 'Product Name',
    // row.original is typed as Product
    cell: ({ row }) => <div>{row.original.name}</div>,
  },
];

// Data is typed as Product[]
const products: Product[] = [...];

// Component uses generic type
<DataTable<Product>
  columns={columns}
  data={products}
  onRowSelectionChange={(rows: Product[]) => {
    // rows is typed as Product[]
  }}
/>
```

## Examples

See `DataTableExample.tsx` for a complete working example with:
- Custom cell renderers
- Badge components for status/role
- Action buttons per row
- Row selection handling
- Loading state simulation

## Accessibility

The component includes accessibility features:

- Semantic HTML table structure
- ARIA labels for checkboxes
- Keyboard navigation support (via Tanstack Table)
- Focus states with fire accent color
- Screen reader friendly pagination info

## Browser Support

Compatible with all modern browsers:
- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)

## Related Components

- `Button` - Used for toolbar actions and pagination
- `Input` - Used for search functionality
- `Skeleton` - Used for loading states
- `Badge` - Often used in custom cell renderers

## License

Part of the Cyberpunk Layout project.
