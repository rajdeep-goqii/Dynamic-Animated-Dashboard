# DataTable Integration Guide

Complete guide for integrating the DataTable component into your application.

## Files Overview

| File | Purpose |
|------|---------|
| `DataTable.tsx` | Main component with all features |
| `DataTableTypes.ts` | TypeScript types and utilities |
| `useDataTable.ts` | Custom hooks for state management |
| `DataTableExample.tsx` | Basic usage example |
| `DataTableAdvancedExample.tsx` | Advanced features example |
| `DataTableTemplates.tsx` | Copy-paste ready templates |
| `DATATABLE_README.md` | Complete API documentation |
| `DATATABLE_SETUP.md` | Setup and installation guide |

## Quick Integration Steps

### Step 1: Install Dependencies

```bash
npm install @tanstack/react-table
```

### Step 2: Import the Component

```tsx
import { DataTable } from '@/components/dashboard/DataTable';
import { ColumnDef } from '@tanstack/react-table';
```

### Step 3: Define Your Data Type

```tsx
interface YourDataType {
  id: string;
  // ... your fields
}
```

### Step 4: Create Column Definitions

```tsx
const columns: ColumnDef<YourDataType>[] = [
  {
    accessorKey: 'fieldName',
    header: 'Display Name',
    // Optional: custom cell renderer
    cell: ({ row }) => <div>{row.getValue('fieldName')}</div>,
  },
  // ... more columns
];
```

### Step 5: Use the Component

```tsx
function MyComponent() {
  const [data, setData] = useState<YourDataType[]>([]);

  return (
    <DataTable
      columns={columns}
      data={data}
      enableRowSelection={true}
      enableExport={true}
    />
  );
}
```

## Integration Patterns

### Pattern 1: Basic Read-Only Table

```tsx
import { DataTable } from '@/components/dashboard/DataTable';
import { ColumnDef } from '@tanstack/react-table';

interface Product {
  id: string;
  name: string;
  price: number;
}

const columns: ColumnDef<Product>[] = [
  { accessorKey: 'name', header: 'Product Name' },
  { accessorKey: 'price', header: 'Price' },
];

export function ProductsTable({ products }: { products: Product[] }) {
  return <DataTable columns={columns} data={products} />;
}
```

### Pattern 2: Table with CRUD Operations

```tsx
import { DataTable } from '@/components/dashboard/DataTable';
import { ColumnDef } from '@tanstack/react-table';
import Button from '@/components/ui/Button';
import { Edit, Trash2 } from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
}

export function UsersTable() {
  const [users, setUsers] = useState<User[]>([]);

  const handleEdit = (user: User) => {
    // Your edit logic
  };

  const handleDelete = (user: User) => {
    // Your delete logic
  };

  const columns: ColumnDef<User>[] = [
    { accessorKey: 'name', header: 'Name' },
    { accessorKey: 'email', header: 'Email' },
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <div className="flex gap-2">
          <Button size="sm" onClick={() => handleEdit(row.original)}>
            <Edit className="w-4 h-4" />
          </Button>
          <Button size="sm" onClick={() => handleDelete(row.original)}>
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      ),
    },
  ];

  return <DataTable columns={columns} data={users} />;
}
```

### Pattern 3: Table with API Integration

```tsx
import { useState, useEffect } from 'react';
import { DataTable } from '@/components/dashboard/DataTable';

export function ApiDataTable() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, []);

  if (error) {
    return <div>Error loading data</div>;
  }

  return (
    <DataTable
      columns={columns}
      data={data}
      loading={loading}
    />
  );
}
```

### Pattern 4: Table with Row Selection and Bulk Actions

```tsx
import { useState } from 'react';
import { DataTable } from '@/components/dashboard/DataTable';
import Button from '@/components/ui/Button';

export function TableWithBulkActions() {
  const [selectedRows, setSelectedRows] = useState([]);

  const handleBulkDelete = async () => {
    const ids = selectedRows.map(row => row.id);
    await fetch('/api/bulk-delete', {
      method: 'POST',
      body: JSON.stringify({ ids }),
    });
    // Refresh data
  };

  const handleBulkExport = () => {
    // Export logic
  };

  return (
    <div className="space-y-4">
      {selectedRows.length > 0 && (
        <div className="flex gap-2">
          <Button onClick={handleBulkDelete}>
            Delete Selected ({selectedRows.length})
          </Button>
          <Button onClick={handleBulkExport}>
            Export Selected
          </Button>
        </div>
      )}
      
      <DataTable
        columns={columns}
        data={data}
        enableRowSelection={true}
        onRowSelectionChange={setSelectedRows}
      />
    </div>
  );
}
```

### Pattern 5: Table with Custom Hooks

```tsx
import { DataTable } from '@/components/dashboard/DataTable';
import { useDataTable, useDataTableExport } from '@/components/dashboard/useDataTable';

export function AdvancedTable() {
  const [data, setData] = useState([]);
  
  const {
    sorting,
    setSorting,
    columnFilters,
    setColumnFilters,
    globalFilter,
    setGlobalFilter,
    resetAll,
  } = useDataTable({ data, columns });

  const { exportToCSV, exportToJSON } = useDataTableExport();

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Button onClick={resetAll}>Reset Filters</Button>
        <Button onClick={() => exportToCSV(data)}>Export CSV</Button>
        <Button onClick={() => exportToJSON(data)}>Export JSON</Button>
      </div>

      <DataTable columns={columns} data={data} />
    </div>
  );
}
```

### Pattern 6: Table with State Persistence

```tsx
import { useEffect } from 'react';
import { DataTable } from '@/components/dashboard/DataTable';
import { useTablePersistence } from '@/components/dashboard/useDataTable';

export function PersistentTable() {
  const { saveState, loadState } = useTablePersistence('my-table-state');
  const [tableState, setTableState] = useState(() => loadState() || {});

  useEffect(() => {
    saveState(tableState);
  }, [tableState, saveState]);

  return <DataTable columns={columns} data={data} />;
}
```

### Pattern 7: Table with Real-Time Updates

```tsx
import { useState, useEffect } from 'react';
import { DataTable } from '@/components/dashboard/DataTable';

export function RealtimeTable() {
  const [data, setData] = useState([]);

  useEffect(() => {
    // WebSocket connection
    const ws = new WebSocket('ws://your-server.com/updates');
    
    ws.onmessage = (event) => {
      const update = JSON.parse(event.data);
      setData(prevData => {
        // Update logic based on your needs
        return [...prevData, update];
      });
    };

    return () => ws.close();
  }, []);

  return <DataTable columns={columns} data={data} />;
}
```

## Common Customizations

### Custom Cell Renderers

```tsx
{
  accessorKey: 'status',
  header: 'Status',
  cell: ({ row }) => {
    const status = row.getValue('status');
    return (
      <span className={`badge ${status === 'active' ? 'badge-success' : 'badge-error'}`}>
        {status}
      </span>
    );
  },
}
```

### Custom Sort Functions

```tsx
{
  accessorKey: 'date',
  header: 'Date',
  sortingFn: (rowA, rowB, columnId) => {
    const a = new Date(rowA.getValue(columnId));
    const b = new Date(rowB.getValue(columnId));
    return a.getTime() - b.getTime();
  },
}
```

### Custom Filter Functions

```tsx
{
  accessorKey: 'tags',
  header: 'Tags',
  filterFn: (row, columnId, filterValue) => {
    const tags = row.getValue(columnId);
    return tags.some(tag => filterValue.includes(tag));
  },
}
```

### Conditional Row Styling

```tsx
// In your component
<DataTable
  columns={columns}
  data={data}
  rowClassName={(row) => {
    return row.status === 'error' ? 'bg-red-500/10' : '';
  }}
/>
```

## Integration with State Management

### With Redux

```tsx
import { useSelector, useDispatch } from 'react-redux';
import { DataTable } from '@/components/dashboard/DataTable';

export function ReduxTable() {
  const data = useSelector(state => state.data.items);
  const loading = useSelector(state => state.data.loading);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchData());
  }, [dispatch]);

  return <DataTable columns={columns} data={data} loading={loading} />;
}
```

### With React Query

```tsx
import { useQuery } from '@tanstack/react-query';
import { DataTable } from '@/components/dashboard/DataTable';

export function QueryTable() {
  const { data, isLoading } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  });

  return (
    <DataTable
      columns={columns}
      data={data || []}
      loading={isLoading}
    />
  );
}
```

### With Zustand

```tsx
import { useStore } from '@/store';
import { DataTable } from '@/components/dashboard/DataTable';

export function ZustandTable() {
  const data = useStore(state => state.data);
  const loading = useStore(state => state.loading);
  const fetchData = useStore(state => state.fetchData);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return <DataTable columns={columns} data={data} loading={loading} />;
}
```

## Testing

### Unit Test Example

```tsx
import { render, screen } from '@testing-library/react';
import { DataTable } from '@/components/dashboard/DataTable';

describe('DataTable', () => {
  it('renders data correctly', () => {
    const data = [
      { id: '1', name: 'John' },
      { id: '2', name: 'Jane' },
    ];
    
    const columns = [
      { accessorKey: 'name', header: 'Name' },
    ];

    render(<DataTable columns={columns} data={data} />);
    
    expect(screen.getByText('John')).toBeInTheDocument();
    expect(screen.getByText('Jane')).toBeInTheDocument();
  });
});
```

## Accessibility Considerations

The DataTable component includes:

- ✅ Semantic HTML table structure
- ✅ ARIA labels for interactive elements
- ✅ Keyboard navigation support
- ✅ Focus management
- ✅ Screen reader friendly

### Enhancing Accessibility

```tsx
<DataTable
  columns={columns}
  data={data}
  ariaLabel="User data table"
  ariaDescription="List of all registered users"
/>
```

## Performance Optimization

### 1. Memoization

```tsx
const columns = useMemo(() => [...], []);
const data = useMemo(() => [...], [dependencies]);
```

### 2. Pagination

```tsx
<DataTable
  columns={columns}
  data={data}
  pageSize={25} // Smaller page size for better performance
/>
```

### 3. Lazy Loading

```tsx
const [page, setPage] = useState(0);
const { data } = useInfiniteQuery({
  queryKey: ['data', page],
  queryFn: ({ pageParam = 0 }) => fetchData(pageParam),
});
```

## Troubleshooting

### Issue: Table not updating when data changes

**Solution:** Ensure data reference changes:
```tsx
setData([...newData]); // Create new array reference
```

### Issue: Sorting not working

**Solution:** Ensure column has proper accessor:
```tsx
{
  accessorKey: 'name', // Must match data object key
  header: 'Name',
}
```

### Issue: Filters not applying

**Solution:** Check filter function:
```tsx
{
  accessorKey: 'status',
  filterFn: 'includesString', // Use built-in or custom
}
```

## Next Steps

1. **Explore Examples**: Check `DataTableExample.tsx` and `DataTableAdvancedExample.tsx`
2. **Use Templates**: Copy from `DataTableTemplates.tsx` for quick start
3. **Read Full Docs**: See `DATATABLE_README.md` for complete API reference
4. **Customize Styling**: Adjust colors and styles to match your design system

## Resources

- [Component Documentation](./DATATABLE_README.md)
- [Setup Guide](./DATATABLE_SETUP.md)
- [Code Templates](./DataTableTemplates.tsx)
- [Basic Example](./DataTableExample.tsx)
- [Advanced Example](./DataTableAdvancedExample.tsx)

## Support

For issues or questions:
1. Check the documentation files
2. Review example implementations
3. Verify all dependencies are installed
4. Check TypeScript types match your data structure
