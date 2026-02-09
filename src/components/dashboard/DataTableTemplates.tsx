/**
 * DataTable Templates and Common Patterns
 * 
 * Copy-paste ready code snippets for common DataTable use cases.
 * These templates demonstrate best practices and can be customized to your needs.
 */

import { ColumnDef } from '@tanstack/react-table';
import { DataTable } from './DataTable';
import Button from '@/components/ui/Button';
import { Edit, Trash2, Eye } from 'lucide-react';

// ============================================================================
// Template 1: Simple User Table
// ============================================================================

interface SimpleUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

export const simpleUserColumns: ColumnDef<SimpleUser>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
  },
  {
    accessorKey: 'email',
    header: 'Email',
  },
  {
    accessorKey: 'role',
    header: 'Role',
  },
];

export function SimpleUserTable({ data }: { data: SimpleUser[] }) {
  return <DataTable columns={simpleUserColumns} data={data} />;
}

// ============================================================================
// Template 2: Table with Action Buttons
// ============================================================================

interface UserWithActions {
  id: string;
  name: string;
  email: string;
}

export const userWithActionsColumns: ColumnDef<UserWithActions>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
  },
  {
    accessorKey: 'email',
    header: 'Email',
  },
  {
    id: 'actions',
    header: 'Actions',
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => console.log('View', row.original)}
          className="p-2"
        >
          <Eye className="w-4 h-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => console.log('Edit', row.original)}
          className="p-2"
        >
          <Edit className="w-4 h-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => console.log('Delete', row.original)}
          className="p-2"
        >
          <Trash2 className="w-4 h-4 text-red-400" />
        </Button>
      </div>
    ),
    enableSorting: false,
    enableHiding: false,
  },
];

// ============================================================================
// Template 3: Table with Custom Cell Styling
// ============================================================================

interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
}

export const productColumns: ColumnDef<Product>[] = [
  {
    accessorKey: 'name',
    header: 'Product',
    cell: ({ row }) => (
      <div className="font-semibold text-white">{row.getValue('name')}</div>
    ),
  },
  {
    accessorKey: 'price',
    header: 'Price',
    cell: ({ row }) => {
      const price = row.getValue('price') as number;
      return (
        <div className="text-green-400 font-medium">
          ${price.toFixed(2)}
        </div>
      );
    },
  },
  {
    accessorKey: 'stock',
    header: 'Stock',
    cell: ({ row }) => {
      const stock = row.getValue('stock') as number;
      const isLow = stock < 10;
      return (
        <div className={isLow ? 'text-red-400 font-medium' : 'text-gray-400'}>
          {stock} {isLow && '⚠️'}
        </div>
      );
    },
  },
];

// ============================================================================
// Template 4: Table with Date Formatting
// ============================================================================

interface Event {
  id: string;
  title: string;
  date: Date;
  attendees: number;
}

export const eventColumns: ColumnDef<Event>[] = [
  {
    accessorKey: 'title',
    header: 'Event',
  },
  {
    accessorKey: 'date',
    header: 'Date',
    cell: ({ row }) => {
      const date = row.getValue('date') as Date;
      return (
        <div className="text-gray-400">
          {date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })}
        </div>
      );
    },
    sortingFn: 'datetime',
  },
  {
    accessorKey: 'attendees',
    header: 'Attendees',
    cell: ({ row }) => (
      <div className="text-center">{row.getValue('attendees')}</div>
    ),
  },
];

// ============================================================================
// Template 5: Table with Row Selection Handling
// ============================================================================

export function TableWithRowSelection({ data }: { data: SimpleUser[] }) {
  const handleSelectionChange = (selectedRows: SimpleUser[]) => {
    console.log('Selected rows:', selectedRows);
    // Handle selected rows (e.g., bulk actions)
  };

  return (
    <div className="space-y-4">
      <DataTable
        columns={simpleUserColumns}
        data={data}
        enableRowSelection={true}
        onRowSelectionChange={handleSelectionChange}
      />
    </div>
  );
}

// ============================================================================
// Template 6: Table with Loading State
// ============================================================================

export function TableWithLoading({
  data,
  loading,
}: {
  data: SimpleUser[];
  loading: boolean;
}) {
  return (
    <DataTable
      columns={simpleUserColumns}
      data={data}
      loading={loading}
      emptyMessage="No users found"
    />
  );
}

// ============================================================================
// Template 7: Table with Custom Empty State
// ============================================================================

import { Users } from 'lucide-react';

export function TableWithCustomEmpty({ data }: { data: SimpleUser[] }) {
  return (
    <DataTable
      columns={simpleUserColumns}
      data={data}
      emptyMessage="No team members yet"
      emptyIcon={<Users className="w-12 h-12 text-gray-600" />}
    />
  );
}

// ============================================================================
// Template 8: Table with Status Badge
// ============================================================================

interface TaskWithStatus {
  id: string;
  title: string;
  status: 'todo' | 'in-progress' | 'done';
  assignee: string;
}

const StatusBadge = ({ status }: { status: TaskWithStatus['status'] }) => {
  const config = {
    'todo': {
      bg: 'bg-gray-500/20',
      text: 'text-gray-400',
      border: 'border-gray-500/30',
      label: 'To Do',
    },
    'in-progress': {
      bg: 'bg-yellow-500/20',
      text: 'text-yellow-400',
      border: 'border-yellow-500/30',
      label: 'In Progress',
    },
    'done': {
      bg: 'bg-green-500/20',
      text: 'text-green-400',
      border: 'border-green-500/30',
      label: 'Done',
    },
  };

  const styles = config[status];

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles.bg} ${styles.text} ${styles.border}`}
    >
      {styles.label}
    </span>
  );
};

export const taskColumns: ColumnDef<TaskWithStatus>[] = [
  {
    accessorKey: 'title',
    header: 'Task',
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => <StatusBadge status={row.getValue('status')} />,
  },
  {
    accessorKey: 'assignee',
    header: 'Assignee',
  },
];

// ============================================================================
// Template 9: Table with Nested Data Access
// ============================================================================

interface OrderWithCustomer {
  id: string;
  orderNumber: string;
  customer: {
    name: string;
    email: string;
  };
  total: number;
}

export const orderColumns: ColumnDef<OrderWithCustomer>[] = [
  {
    accessorKey: 'orderNumber',
    header: 'Order #',
  },
  {
    accessorKey: 'customer.name',
    header: 'Customer Name',
    cell: ({ row }) => (
      <div>
        <div className="text-white">{row.original.customer.name}</div>
        <div className="text-xs text-gray-500">{row.original.customer.email}</div>
      </div>
    ),
  },
  {
    accessorKey: 'total',
    header: 'Total',
    cell: ({ row }) => (
      <div className="text-green-400 font-medium">
        ${(row.getValue('total') as number).toFixed(2)}
      </div>
    ),
  },
];

// ============================================================================
// Template 10: Table with Percentage Display
// ============================================================================

interface MetricWithPercentage {
  id: string;
  name: string;
  value: number;
  change: number;
}

export const metricColumns: ColumnDef<MetricWithPercentage>[] = [
  {
    accessorKey: 'name',
    header: 'Metric',
  },
  {
    accessorKey: 'value',
    header: 'Value',
    cell: ({ row }) => (
      <div className="font-semibold text-white">
        {(row.getValue('value') as number).toLocaleString()}
      </div>
    ),
  },
  {
    accessorKey: 'change',
    header: 'Change',
    cell: ({ row }) => {
      const change = row.getValue('change') as number;
      const isPositive = change >= 0;
      return (
        <div
          className={`font-medium ${
            isPositive ? 'text-green-400' : 'text-red-400'
          }`}
        >
          {isPositive ? '+' : ''}
          {change.toFixed(2)}%
        </div>
      );
    },
  },
];

// ============================================================================
// Template 11: Responsive Table with Mobile Optimization
// ============================================================================

export function ResponsiveTable({ data }: { data: SimpleUser[] }) {
  return (
    <div className="w-full">
      <DataTable
        columns={simpleUserColumns}
        data={data}
        className="overflow-x-auto"
        pageSize={20}
      />
    </div>
  );
}

// ============================================================================
// Template 12: Table with Custom Search Placeholder
// ============================================================================

export function TableWithCustomSearch({ data }: { data: Product[] }) {
  return (
    <DataTable
      columns={productColumns}
      data={data}
      searchPlaceholder="Search products by name or SKU..."
    />
  );
}

// ============================================================================
// USAGE EXAMPLES
// ============================================================================

/*
// Example 1: Basic usage
import { SimpleUserTable } from '@/components/dashboard/DataTableTemplates';

const users = [
  { id: '1', name: 'John Doe', email: 'john@example.com', role: 'Admin' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
];

<SimpleUserTable data={users} />


// Example 2: With row selection
import { TableWithRowSelection } from '@/components/dashboard/DataTableTemplates';

<TableWithRowSelection data={users} />


// Example 3: With loading state
import { TableWithLoading } from '@/components/dashboard/DataTableTemplates';

const [loading, setLoading] = useState(true);

<TableWithLoading data={users} loading={loading} />


// Example 4: Custom columns with actions
import { userWithActionsColumns } from '@/components/dashboard/DataTableTemplates';
import { DataTable } from '@/components/dashboard/DataTable';

<DataTable columns={userWithActionsColumns} data={users} />
*/
