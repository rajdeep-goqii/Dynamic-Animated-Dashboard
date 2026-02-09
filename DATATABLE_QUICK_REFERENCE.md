# DataTable Quick Reference Card

## 🚀 Installation

```bash
npm install @tanstack/react-table
```

## 📦 Import

```tsx
import { DataTable } from '@/components/dashboard/DataTable';
import { ColumnDef } from '@tanstack/react-table';
```

## 🎯 Basic Usage

```tsx
// 1. Define your data type
interface User {
  id: string;
  name: string;
  email: string;
}

// 2. Create columns
const columns: ColumnDef<User>[] = [
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'email', header: 'Email' },
];

// 3. Use the component
<DataTable columns={columns} data={users} />
```

## 🎨 All Props

```tsx
<DataTable
  columns={columns}              // Required: Column definitions
  data={data}                    // Required: Data array
  loading={false}                // Show loading skeleton
  searchPlaceholder="Search..."  // Search input placeholder
  enableRowSelection={true}      // Enable row checkboxes
  enableColumnFilters={true}     // Enable column visibility
  enableExport={true}            // Enable CSV/JSON export
  emptyMessage="No data"         // Empty state message
  emptyIcon={<Icon />}           // Empty state icon
  pageSize={10}                  // Rows per page
  onRowSelectionChange={fn}      // Selection callback
  className="custom-class"       // Additional classes
/>
```

## 📋 Column Definition

```tsx
const columns: ColumnDef<DataType>[] = [
  {
    accessorKey: 'fieldName',    // Data field to access
    header: 'Display Name',       // Header text
    cell: ({ row }) => (          // Custom renderer
      <div>{row.getValue('fieldName')}</div>
    ),
    enableSorting: true,          // Can sort (default: true)
    enableHiding: true,           // Can hide (default: true)
    filterFn: 'includesString',   // Filter function
  },
];
```

## 🎭 Custom Cell Renderers

```tsx
// Badge
{
  accessorKey: 'status',
  header: 'Status',
  cell: ({ row }) => (
    <Badge variant={row.getValue('status') === 'active' ? 'success' : 'error'}>
      {row.getValue('status')}
    </Badge>
  ),
}

// Action Buttons
{
  id: 'actions',
  cell: ({ row }) => (
    <div className="flex gap-2">
      <Button size="sm" onClick={() => edit(row.original)}>Edit</Button>
      <Button size="sm" onClick={() => del(row.original)}>Delete</Button>
    </div>
  ),
}

// Formatted Numbers
{
  accessorKey: 'price',
  header: 'Price',
  cell: ({ row }) => (
    <div>${(row.getValue('price') as number).toFixed(2)}</div>
  ),
}

// Date Formatting
{
  accessorKey: 'date',
  header: 'Date',
  cell: ({ row }) => (
    <div>{new Date(row.getValue('date')).toLocaleDateString()}</div>
  ),
}
```

## 🔧 Custom Hooks

```tsx
// Export functionality
import { useDataTableExport } from '@/components/dashboard';
const { exportToCSV, exportToJSON } = useDataTableExport();
exportToCSV(data, 'filename.csv');

// State management
import { useDataTable } from '@/components/dashboard';
const { sorting, resetAll } = useDataTable({ data, columns });

// Persistence
import { useTablePersistence } from '@/components/dashboard';
const { saveState, loadState } = useTablePersistence('key');
```

## 🎪 Common Patterns

### Loading State
```tsx
const [loading, setLoading] = useState(true);
<DataTable loading={loading} data={data} columns={columns} />
```

### Row Selection
```tsx
const [selected, setSelected] = useState([]);
<DataTable 
  onRowSelectionChange={setSelected} 
  enableRowSelection={true}
/>
```

### API Integration
```tsx
useEffect(() => {
  fetch('/api/data')
    .then(r => r.json())
    .then(setData);
}, []);
```

## 📝 File Reference

| Need | File |
|------|------|
| Get started | `DATATABLE_SETUP.md` |
| Learn API | `DATATABLE_README.md` |
| See examples | `DataTableExample.tsx` |
| Copy code | `DataTableTemplates.tsx` |
| Integration | `DATATABLE_INTEGRATION.md` |
| Navigate | `DATATABLE_INDEX.md` |

## 🎨 Styling

```tsx
// Glass card effect (already applied)
className="glass-card"

// Fire accent (theme color)
color: #FF6B35

// Dark background
background: #0F0F0F
```

## ⌨️ Keyboard Shortcuts

- `Tab` - Navigate cells
- `Space` - Toggle checkbox
- `Enter` - Select row
- `Arrow keys` - Navigate table

## 🐛 Quick Troubleshooting

| Issue | Solution |
|-------|----------|
| Module not found | `npm install @tanstack/react-table` |
| Data not updating | Use `setData([...newData])` |
| Sorting not working | Check `accessorKey` matches data |
| Types error | Import `ColumnDef` from tanstack |

## 💡 Pro Tips

1. Memoize columns: `const columns = useMemo(() => [...], [])`
2. Memoize data transformations
3. Use pagination for large datasets (pageSize prop)
4. Custom cell renderers for complex data
5. Use hooks for advanced features

## 🔗 Links

- Full Docs: `src/components/dashboard/DATATABLE_README.md`
- Examples: `src/components/dashboard/DataTableExample.tsx`
- Templates: `src/components/dashboard/DataTableTemplates.tsx`

## ✅ Checklist

- [ ] Installed @tanstack/react-table
- [ ] Created column definitions
- [ ] Added data array
- [ ] Implemented DataTable
- [ ] Tested sorting
- [ ] Tested search
- [ ] Tested pagination
- [ ] Added loading state
- [ ] Customized styling

---

**Quick Start:** Copy template from `DataTableTemplates.tsx` → Modify for your data → Done! 🎉
