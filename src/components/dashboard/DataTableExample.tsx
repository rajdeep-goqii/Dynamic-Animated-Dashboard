import { useState } from 'react';
import { ColumnDef } from '@tanstack/react-table';
import { DataTable } from './DataTable';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { Eye, Edit, Trash2 } from 'lucide-react';

// Example data type
interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
  status: 'active' | 'inactive' | 'pending';
  lastLogin: string;
  signupDate: string;
}

// Example data
const sampleUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    role: 'admin',
    status: 'active',
    lastLogin: '2024-01-15T10:30:00',
    signupDate: '2023-01-10',
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    role: 'user',
    status: 'active',
    lastLogin: '2024-01-14T15:45:00',
    signupDate: '2023-03-22',
  },
  {
    id: '3',
    name: 'Bob Johnson',
    email: 'bob@example.com',
    role: 'user',
    status: 'inactive',
    lastLogin: '2023-12-28T09:15:00',
    signupDate: '2023-05-05',
  },
  {
    id: '4',
    name: 'Alice Williams',
    email: 'alice@example.com',
    role: 'guest',
    status: 'pending',
    lastLogin: '2024-01-16T12:00:00',
    signupDate: '2024-01-16',
  },
  {
    id: '5',
    name: 'Charlie Brown',
    email: 'charlie@example.com',
    role: 'user',
    status: 'active',
    lastLogin: '2024-01-15T08:20:00',
    signupDate: '2023-07-18',
  },
];

// Status badge component
const StatusBadge = ({ status }: { status: User['status'] }) => {
  const variants = {
    active: 'bg-green-500/20 text-green-400 border-green-500/30',
    inactive: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
    pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${variants[status]}`}
    >
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

// Role badge component
const RoleBadge = ({ role }: { role: User['role'] }) => {
  const variants = {
    admin: 'bg-fire/20 text-fire border-fire/30',
    user: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    guest: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${variants[role]}`}
    >
      {role.charAt(0).toUpperCase() + role.slice(1)}
    </span>
  );
};

export function DataTableExample() {
  const [loading, setLoading] = useState(false);
  const [selectedRows, setSelectedRows] = useState<User[]>([]);

  // Define columns with custom cell renderers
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
      accessorKey: 'role',
      header: 'Role',
      cell: ({ row }) => <RoleBadge role={row.getValue('role')} />,
      filterFn: (row, id, value) => {
        return value.includes(row.getValue(id));
      },
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => <StatusBadge status={row.getValue('status')} />,
      filterFn: (row, id, value) => {
        return value.includes(row.getValue(id));
      },
    },
    {
      accessorKey: 'lastLogin',
      header: 'Last Login',
      cell: ({ row }) => {
        const date = new Date(row.getValue('lastLogin'));
        return (
          <div className="text-gray-400">
            {date.toLocaleDateString()} {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        );
      },
    },
    {
      accessorKey: 'signupDate',
      header: 'Signup Date',
      cell: ({ row }) => {
        const date = new Date(row.getValue('signupDate'));
        return <div className="text-gray-400">{date.toLocaleDateString()}</div>;
      },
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
            className="p-1 h-auto"
          >
            <Eye className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => console.log('Edit', row.original)}
            className="p-1 h-auto"
          >
            <Edit className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => console.log('Delete', row.original)}
            className="p-1 h-auto"
          >
            <Trash2 className="w-4 h-4 text-red-400" />
          </Button>
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
  ];

  const handleRowSelectionChange = (rows: User[]) => {
    setSelectedRows(rows);
    console.log('Selected rows:', rows);
  };

  const handleLoadData = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white gradient-text">DataTable Example</h1>
          <p className="text-gray-400 mt-2">
            Comprehensive data table with sorting, filtering, pagination, and row selection
          </p>
        </div>
        <Button onClick={handleLoadData} cyber>
          Simulate Loading
        </Button>
      </div>

      {selectedRows.length > 0 && (
        <div className="glass-card p-4 rounded-lg">
          <h3 className="text-sm font-medium text-white mb-2">Selected Users:</h3>
          <div className="flex flex-wrap gap-2">
            {selectedRows.map((user) => (
              <Badge key={user.id} variant="default">
                {user.name}
              </Badge>
            ))}
          </div>
        </div>
      )}

      <DataTable
        columns={columns}
        data={sampleUsers}
        loading={loading}
        searchPlaceholder="Search users by name, email, role..."
        enableRowSelection={true}
        enableColumnFilters={true}
        enableExport={true}
        emptyMessage="No users found"
        pageSize={10}
        onRowSelectionChange={handleRowSelectionChange}
      />
    </div>
  );
}

export default DataTableExample;
