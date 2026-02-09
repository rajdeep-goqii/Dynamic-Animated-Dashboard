import { useState, useMemo } from 'react';
import { ColumnDef } from '@tanstack/react-table';
import { DataTable } from './DataTable';
import {
  useDataTableExport,
} from './useDataTable';
import Button from '@/components/ui/Button';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Calendar,
  Activity,
  Download,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Advanced data type with nested objects and complex fields
interface Transaction {
  id: string;
  timestamp: Date;
  amount: number;
  currency: string;
  status: 'completed' | 'pending' | 'failed' | 'refunded';
  type: 'purchase' | 'refund' | 'transfer' | 'withdrawal';
  customer: {
    id: string;
    name: string;
    email: string;
    tier: 'gold' | 'silver' | 'bronze';
  };
  metadata: {
    ipAddress: string;
    userAgent: string;
    location: string;
  };
  fees: number;
  netAmount: number;
}

// Generate sample data
const generateSampleData = (count: number): Transaction[] => {
  const statuses: Transaction['status'][] = ['completed', 'pending', 'failed', 'refunded'];
  const types: Transaction['type'][] = ['purchase', 'refund', 'transfer', 'withdrawal'];
  const tiers: Transaction['customer']['tier'][] = ['gold', 'silver', 'bronze'];
  const currencies = ['USD', 'EUR', 'GBP', 'JPY'];
  const locations = ['New York', 'London', 'Tokyo', 'Paris', 'Berlin'];

  return Array.from({ length: count }, (_, i) => {
    const amount = Math.floor(Math.random() * 10000) + 100;
    const fees = amount * 0.029 + 0.3;
    const netAmount = amount - fees;

    return {
      id: `TXN-${String(i + 1).padStart(6, '0')}`,
      timestamp: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
      amount,
      currency: currencies[Math.floor(Math.random() * currencies.length)],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      type: types[Math.floor(Math.random() * types.length)],
      customer: {
        id: `CUST-${Math.floor(Math.random() * 10000)}`,
        name: `Customer ${i + 1}`,
        email: `customer${i + 1}@example.com`,
        tier: tiers[Math.floor(Math.random() * tiers.length)],
      },
      metadata: {
        ipAddress: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
        userAgent: 'Mozilla/5.0',
        location: locations[Math.floor(Math.random() * locations.length)],
      },
      fees,
      netAmount,
    };
  });
};

// Format currency
const formatCurrency = (amount: number, currency: string) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);
};

// Status badge component
const StatusBadge = ({ status }: { status: Transaction['status'] }) => {
  const config = {
    completed: {
      bg: 'bg-green-500/20',
      text: 'text-green-400',
      border: 'border-green-500/30',
      label: 'Completed',
    },
    pending: {
      bg: 'bg-yellow-500/20',
      text: 'text-yellow-400',
      border: 'border-yellow-500/30',
      label: 'Pending',
    },
    failed: {
      bg: 'bg-red-500/20',
      text: 'text-red-400',
      border: 'border-red-500/30',
      label: 'Failed',
    },
    refunded: {
      bg: 'bg-blue-500/20',
      text: 'text-blue-400',
      border: 'border-blue-500/30',
      label: 'Refunded',
    },
  };

  const styles = config[status];

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
        styles.bg,
        styles.text,
        styles.border
      )}
    >
      {styles.label}
    </span>
  );
};

// Type badge component
const TypeBadge = ({ type }: { type: Transaction['type'] }) => {
  const config = {
    purchase: { icon: TrendingUp, color: 'text-green-400' },
    refund: { icon: TrendingDown, color: 'text-red-400' },
    transfer: { icon: Activity, color: 'text-blue-400' },
    withdrawal: { icon: DollarSign, color: 'text-purple-400' },
  };

  const { icon: Icon, color } = config[type];

  return (
    <div className="flex items-center gap-2">
      <Icon className={cn('w-4 h-4', color)} />
      <span className="text-gray-300 capitalize">{type}</span>
    </div>
  );
};

// Tier badge component
const TierBadge = ({ tier }: { tier: Transaction['customer']['tier'] }) => {
  const config = {
    gold: {
      bg: 'bg-yellow-500/20',
      text: 'text-yellow-400',
      border: 'border-yellow-500/30',
    },
    silver: {
      bg: 'bg-gray-400/20',
      text: 'text-gray-400',
      border: 'border-gray-400/30',
    },
    bronze: {
      bg: 'bg-orange-500/20',
      text: 'text-orange-400',
      border: 'border-orange-500/30',
    },
  };

  const styles = config[tier];

  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border',
        styles.bg,
        styles.text,
        styles.border
      )}
    >
      {tier.toUpperCase()}
    </span>
  );
};

export function DataTableAdvancedExample() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<Transaction[]>(() => generateSampleData(50));
  const { exportToJSON } = useDataTableExport<Transaction>();

  // Define columns with custom renderers and formatting
  const columns: ColumnDef<Transaction>[] = useMemo(
    () => [
      {
        accessorKey: 'id',
        header: 'Transaction ID',
        cell: ({ row }) => (
          <div className="font-mono text-fire font-medium">{row.getValue('id')}</div>
        ),
      },
      {
        accessorKey: 'timestamp',
        header: 'Date & Time',
        cell: ({ row }) => {
          const date = row.getValue('timestamp') as Date;
          return (
            <div className="flex items-center gap-2 text-gray-400">
              <Calendar className="w-4 h-4" />
              <div>
                <div className="text-sm">{date.toLocaleDateString()}</div>
                <div className="text-xs text-gray-500">
                  {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          );
        },
        sortingFn: 'datetime',
      },
      {
        accessorKey: 'type',
        header: 'Type',
        cell: ({ row }) => <TypeBadge type={row.getValue('type')} />,
        filterFn: (row, id, value) => {
          return value.includes(row.getValue(id));
        },
      },
      {
        accessorKey: 'amount',
        header: 'Amount',
        cell: ({ row }) => {
          const amount = row.getValue('amount') as number;
          const currency = row.original.currency;
          return (
            <div className="font-semibold text-white">
              {formatCurrency(amount, currency)}
            </div>
          );
        },
        sortingFn: 'basic',
      },
      {
        accessorKey: 'fees',
        header: 'Fees',
        cell: ({ row }) => {
          const fees = row.getValue('fees') as number;
          const currency = row.original.currency;
          return (
            <div className="text-gray-400 text-sm">
              {formatCurrency(fees, currency)}
            </div>
          );
        },
      },
      {
        accessorKey: 'netAmount',
        header: 'Net Amount',
        cell: ({ row }) => {
          const net = row.getValue('netAmount') as number;
          const currency = row.original.currency;
          return (
            <div className="font-medium text-green-400">
              {formatCurrency(net, currency)}
            </div>
          );
        },
      },
      {
        accessorKey: 'customer.name',
        header: 'Customer',
        cell: ({ row }) => (
          <div>
            <div className="text-white font-medium">{row.original.customer.name}</div>
            <div className="text-xs text-gray-500">{row.original.customer.email}</div>
          </div>
        ),
      },
      {
        accessorKey: 'customer.tier',
        header: 'Tier',
        cell: ({ row }) => <TierBadge tier={row.original.customer.tier} />,
        filterFn: (row, id, value) => {
          return value.includes(row.original.customer.tier);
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
        accessorKey: 'metadata.location',
        header: 'Location',
        cell: ({ row }) => (
          <div className="text-gray-400">{row.original.metadata.location}</div>
        ),
      },
    ],
    []
  );

  const handleRowSelectionChange = (rows: Transaction[]) => {
    console.log('Selected transactions:', rows);
  };

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setData(generateSampleData(50));
      setLoading(false);
    }, 1500);
  };

  // Removed unused function - export functionality is in toolbar

  // Calculate statistics
  const stats = useMemo(() => {
    const completed = data.filter((t) => t.status === 'completed');
    const totalAmount = completed.reduce((sum, t) => sum + t.amount, 0);
    const totalFees = completed.reduce((sum, t) => sum + t.fees, 0);
    const avgTransaction = completed.length > 0 ? totalAmount / completed.length : 0;

    return {
      totalTransactions: data.length,
      completedTransactions: completed.length,
      totalAmount,
      totalFees,
      avgTransaction,
    };
  }, [data]);

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white gradient-text">
            Transaction Dashboard
          </h1>
          <p className="text-gray-400 mt-2">
            Advanced DataTable with custom renderers, complex data structures, and analytics
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={handleRefresh} variant="secondary" size="sm">
            Refresh Data
          </Button>
          <Button onClick={() => exportToJSON(data)} variant="ghost" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export All
          </Button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-4 rounded-lg">
          <div className="text-sm text-gray-400 mb-1">Total Transactions</div>
          <div className="text-2xl font-bold text-white">{stats.totalTransactions}</div>
        </div>
        <div className="glass-card p-4 rounded-lg">
          <div className="text-sm text-gray-400 mb-1">Completed</div>
          <div className="text-2xl font-bold text-green-400">{stats.completedTransactions}</div>
        </div>
        <div className="glass-card p-4 rounded-lg">
          <div className="text-sm text-gray-400 mb-1">Total Volume</div>
          <div className="text-2xl font-bold text-fire">
            {formatCurrency(stats.totalAmount, 'USD')}
          </div>
        </div>
        <div className="glass-card p-4 rounded-lg">
          <div className="text-sm text-gray-400 mb-1">Avg Transaction</div>
          <div className="text-2xl font-bold text-blue-400">
            {formatCurrency(stats.avgTransaction, 'USD')}
          </div>
        </div>
      </div>

      {/* DataTable */}
      <DataTable
        columns={columns}
        data={data}
        loading={loading}
        searchPlaceholder="Search transactions by ID, customer, location..."
        enableRowSelection={true}
        enableColumnFilters={true}
        enableExport={true}
        emptyMessage="No transactions found"
        pageSize={15}
        onRowSelectionChange={handleRowSelectionChange}
      />
    </div>
  );
}

export default DataTableAdvancedExample;
