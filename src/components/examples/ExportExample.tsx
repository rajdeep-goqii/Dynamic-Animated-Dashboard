import { useState } from 'react';
import { AnimatedLineChart } from '../charts/AnimatedLineChart';
import { AnimatedBarChart } from '../charts/AnimatedBarChart';
import { PredictiveChart } from '../charts/PredictiveChart';
import { DataTable } from '../dashboard/DataTable';
import { ExportButton } from '../ui/ExportButton';
import { ColumnDef } from '@tanstack/react-table';
import Card from '../ui/Card';
import { ChartDataPoint } from '../../types/dashboard';

interface SampleData {
  id: number;
  name: string;
  value: number;
  category: string;
  status: string;
}

export function ExportExample() {
  const [chartData] = useState<ChartDataPoint[]>([
    { name: 'Jan', value: 4000 },
    { name: 'Feb', value: 3000 },
    { name: 'Mar', value: 5000 },
    { name: 'Apr', value: 2780 },
    { name: 'May', value: 1890 },
    { name: 'Jun', value: 2390 },
  ]);

  const [timeSeriesData] = useState([
    { timestamp: '2024-01-01', value: 100 },
    { timestamp: '2024-01-02', value: 120 },
    { timestamp: '2024-01-03', value: 115 },
    { timestamp: '2024-01-04', value: 140 },
    { timestamp: '2024-01-05', value: 135 },
  ]);

  const [tableData] = useState<SampleData[]>([
    { id: 1, name: 'Item A', value: 100, category: 'Electronics', status: 'Active' },
    { id: 2, name: 'Item B', value: 200, category: 'Furniture', status: 'Pending' },
    { id: 3, name: 'Item C', value: 150, category: 'Electronics', status: 'Active' },
    { id: 4, name: 'Item D', value: 300, category: 'Clothing', status: 'Active' },
    { id: 5, name: 'Item E', value: 250, category: 'Electronics', status: 'Inactive' },
  ]);

  const columns: ColumnDef<SampleData>[] = [
    {
      accessorKey: 'id',
      header: 'ID',
    },
    {
      accessorKey: 'name',
      header: 'Name',
    },
    {
      accessorKey: 'value',
      header: 'Value',
      cell: ({ row }) => `$${row.original.value}`,
    },
    {
      accessorKey: 'category',
      header: 'Category',
    },
    {
      accessorKey: 'status',
      header: 'Status',
    },
  ];

  return (
    <div className="space-y-8 p-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Export Functionality Examples</h1>
        <p className="text-gray-400">
          Demonstrating data export capabilities across different components
        </p>
      </div>

      {/* Standalone Export Button */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold text-white mb-4">Standalone Export Button</h2>
        <p className="text-gray-400 mb-4">
          Export any data with a standalone button component
        </p>
        <ExportButton
          data={chartData}
          filename="standalone-export"
          variant="primary"
          size="md"
          label="Export Chart Data"
        />
      </Card>

      {/* Line Chart with Export */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold text-white mb-4">Line Chart with Export</h2>
        <AnimatedLineChart
          data={chartData}
          height={300}
          enableExport={true}
          exportFilename="line-chart-data"
        />
      </Card>

      {/* Bar Chart with Export */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold text-white mb-4">Bar Chart with Export</h2>
        <AnimatedBarChart
          data={chartData}
          height={300}
          enableExport={true}
          exportFilename="bar-chart-data"
        />
      </Card>

      {/* Predictive Chart with Export */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold text-white mb-4">
          Predictive Chart with Filtered Export
        </h2>
        <p className="text-gray-400 mb-4">
          Toggle between exporting historical data only or full dataset with predictions
        </p>
        <PredictiveChart
          data={timeSeriesData}
          height={400}
          enableExport={true}
          exportFilename="predictive-data"
          title="Predictive Analytics with Export"
        />
      </Card>

      {/* Data Table with Export */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold text-white mb-6">
          Data Table with Filtered Export
        </h2>
        <p className="text-gray-400 mb-4">
          Toggle between exporting filtered/searched data or full dataset
        </p>
        <DataTable
          data={tableData}
          columns={columns}
          enableExport={true}
          exportFilename="table-data"
          pageSize={5}
        />
      </Card>
    </div>
  );
}

export default ExportExample;
