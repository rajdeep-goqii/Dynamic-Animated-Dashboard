import { useState, useMemo, useEffect, ReactNode } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
  ColumnDef,
  SortingState,
  ColumnFiltersState,
  VisibilityState,
  RowSelectionState,
} from '@tanstack/react-table';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Search,
  X,
  Settings2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { debounce } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Skeleton from '@/components/ui/Skeleton';
import { ExportButton } from '@/components/ui/ExportButton';
import { ExportFormat } from '@/lib/export';
import { useUIStore } from '@/store/uiStore';

export interface DataTableProps<TData> {
  columns: ColumnDef<TData>[];
  data: TData[];
  loading?: boolean;
  searchPlaceholder?: string;
  enableRowSelection?: boolean;
  enableColumnFilters?: boolean;
  enableExport?: boolean;
  emptyMessage?: string;
  emptyIcon?: ReactNode;
  pageSize?: number;
  onRowSelectionChange?: (selectedRows: TData[]) => void;
  className?: string;
  exportFilename?: string;
}

export function DataTable<TData>({
  columns,
  data,
  loading = false,
  searchPlaceholder = 'Search across all columns...',
  enableRowSelection = true,
  enableColumnFilters = true,
  enableExport = true,
  emptyMessage = 'No data available',
  emptyIcon,
  pageSize = 10,
  onRowSelectionChange,
  className,
  exportFilename = 'table-data',
}: DataTableProps<TData>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [globalFilter, setGlobalFilter] = useState('');
  const [showColumnSettings, setShowColumnSettings] = useState(false);
  const [exportFiltered, setExportFiltered] = useState(true);
  const { showToast } = useUIStore();

  // Add selection column if enabled
  const tableColumns = useMemo(() => {
    if (!enableRowSelection) return columns;

    const selectionColumn: ColumnDef<TData> = {
      id: 'select',
      header: ({ table }) => (
        <input
          type="checkbox"
          className="w-4 h-4 rounded border-fire/30 bg-shadow text-fire focus:ring-2 focus:ring-fire focus:ring-offset-0 cursor-pointer data-custom-cursor-mount"
          checked={table.getIsAllPageRowsSelected()}
          onChange={table.getToggleAllPageRowsSelectedHandler()}
          aria-label="Select all rows"
        />
      ),
      cell: ({ row }) => (
        <input
          type="checkbox"
          className="w-4 h-4 rounded border-fire/30 bg-shadow text-fire focus:ring-2 focus:ring-fire focus:ring-offset-0 cursor-pointer data-custom-cursor-mount"
          checked={row.getIsSelected()}
          onChange={row.getToggleSelectedHandler()}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    };

    return [selectionColumn, ...columns];
  }, [columns, enableRowSelection]);

  const table = useReactTable({
    data,
    columns: tableColumns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onGlobalFilterChange: setGlobalFilter,
    globalFilterFn: 'includesString',
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      globalFilter,
    },
    initialState: {
      pagination: {
        pageSize,
      },
    },
  });

  // Handle row selection changes
  useEffect(() => {
    if (onRowSelectionChange) {
      const selectedRows = table.getSelectedRowModel().rows.map((row) => row.original);
      onRowSelectionChange(selectedRows);
    }
  }, [rowSelection, onRowSelectionChange, table]);

  // Debounced search handler
  const debouncedSetGlobalFilter = useMemo(
    () => {
      const handler = (value: string) => setGlobalFilter(value);
      return debounce(handler as (...args: unknown[]) => unknown, 300);
    },
    [setGlobalFilter]
  );

  const handleSearchChange = (value: string) => {
    debouncedSetGlobalFilter(value);
  };

  const handleExport = (format: ExportFormat) => {
    const dataType = exportFiltered ? 'filtered' : 'full';
    const rowCount = exportFiltered ? table.getFilteredRowModel().rows.length : data.length;
    showToast('success', `Exported ${rowCount} rows of ${dataType} data as ${format.toUpperCase()}`);
  };

  const getExportData = () => {
    if (exportFiltered) {
      return table.getFilteredRowModel().rows.map((row) => row.original);
    }
    return data;
  };

  const getExportColumns = () => {
    return table
      .getAllColumns()
      .filter((col) => col.getIsVisible() && col.id !== 'select')
      .map((col) => col.id);
  };

  const selectedRowCount = table.getSelectedRowModel().rows.length;

  return (
    <div className={cn('space-y-4', className)}>
      {/* Toolbar */}
      <div className="glass-card rounded-lg p-4 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          {/* Search */}
          <div className="w-full sm:w-96">
            <Input
              placeholder={searchPlaceholder}
              leftIcon={<Search className="w-4 h-4" />}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 w-full sm:w-auto flex-wrap">
            {enableExport && (
              <label className="flex items-center gap-2 text-sm text-gray-400 cursor-pointer data-custom-cursor-mount">
                <input
                  type="checkbox"
                  checked={exportFiltered}
                  onChange={(e) => setExportFiltered(e.target.checked)}
                  className="w-4 h-4 rounded border-fire/30 bg-shadow text-fire focus:ring-2 focus:ring-fire focus:ring-offset-0 cursor-pointer"
                />
                <span>Export filtered only</span>
              </label>
            )}
            
            {enableColumnFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowColumnSettings(!showColumnSettings)}
                className="relative"
              >
                <Settings2 className="w-4 h-4 mr-2" />
                Columns
              </Button>
            )}

            {enableExport && (
              <ExportButton
                data={getExportData()}
                filename={exportFilename}
                columns={getExportColumns()}
                onExport={handleExport}
                disabled={loading || data.length === 0}
                variant="ghost"
                size="sm"
              />
            )}
          </div>
        </div>

        {/* Column visibility settings */}
        <AnimatePresence>
          {showColumnSettings && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="border-t border-white/10 pt-4 mt-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-medium text-white">Column Visibility</h3>
                  <button
                    onClick={() => setShowColumnSettings(false)}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                  {table
                    .getAllColumns()
                    .filter((column) => column.getCanHide())
                    .map((column) => (
                      <label
                        key={column.id}
                        className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors cursor-pointer data-custom-cursor-mount"
                      >
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded border-fire/30 bg-shadow text-fire focus:ring-2 focus:ring-fire focus:ring-offset-0 cursor-pointer"
                          checked={column.getIsVisible()}
                          onChange={column.getToggleVisibilityHandler()}
                        />
                        <span className="capitalize">
                          {typeof column.columnDef.header === 'string'
                            ? column.columnDef.header
                            : column.id}
                        </span>
                      </label>
                    ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Selection count */}
        {enableRowSelection && selectedRowCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between text-sm text-fire bg-fire/10 border border-fire/30 rounded-lg px-4 py-2"
          >
            <span>
              {selectedRowCount} row{selectedRowCount !== 1 ? 's' : ''} selected
            </span>
            <button
              onClick={() => table.resetRowSelection()}
              className="text-fire hover:text-fire/80 transition-colors"
            >
              Clear selection
            </button>
          </motion.div>
        )}
      </div>

      {/* Table */}
      <div className="glass-card rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                {table.getHeaderGroups().map((headerGroup) =>
                  headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className="px-6 py-4 text-left text-sm font-semibold text-white bg-white/5"
                    >
                      {header.isPlaceholder ? null : (
                        <div
                          className={cn(
                            'flex items-center gap-2',
                            header.column.getCanSort() && 'cursor-pointer select-none data-custom-cursor-mount'
                          )}
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {header.column.getCanSort() && (
                            <span className="text-gray-400">
                              {header.column.getIsSorted() === 'asc' ? (
                                <ChevronUp className="w-4 h-4 text-fire" />
                              ) : header.column.getIsSorted() === 'desc' ? (
                                <ChevronDown className="w-4 h-4 text-fire" />
                              ) : (
                                <ChevronsUpDown className="w-4 h-4" />
                              )}
                            </span>
                          )}
                        </div>
                      )}
                    </th>
                  ))
                )}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                // Loading skeleton
                Array.from({ length: pageSize }).map((_, index) => (
                  <tr key={`skeleton-${index}`} className="border-b border-white/5">
                    {tableColumns.map((_, colIndex) => (
                      <td key={`skeleton-${index}-${colIndex}`} className="px-6 py-4">
                        <Skeleton className="h-4 w-full" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : table.getRowModel().rows.length === 0 ? (
                // Empty state
                <tr>
                  <td colSpan={tableColumns.length} className="px-6 py-16">
                    <div className="flex flex-col items-center justify-center gap-4 text-center">
                      {emptyIcon || <Search className="w-12 h-12 text-gray-600" />}
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-1">{emptyMessage}</h3>
                        <p className="text-sm text-gray-400">
                          Try adjusting your search or filters to find what you're looking for.
                        </p>
                      </div>
                    </div>
                  </td>
                </tr>
              ) : (
                // Data rows
                table.getRowModel().rows.map((row) => (
                  <motion.tr
                    key={row.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className={cn(
                      'border-b border-white/5 transition-colors',
                      'hover:bg-white/5',
                      row.getIsSelected() && 'bg-fire/10'
                    )}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-6 py-4 text-sm text-gray-300">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {!loading && table.getRowModel().rows.length > 0 && (
          <div className="border-t border-white/10 px-6 py-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              {/* Page info */}
              <div className="text-sm text-gray-400">
                Showing {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1} to{' '}
                {Math.min(
                  (table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize,
                  table.getFilteredRowModel().rows.length
                )}{' '}
                of {table.getFilteredRowModel().rows.length} results
              </div>

              {/* Pagination controls */}
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => table.setPageIndex(0)}
                  disabled={!table.getCanPreviousPage()}
                >
                  <ChevronsLeft className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => table.previousPage()}
                  disabled={!table.getCanPreviousPage()}
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>

                <div className="flex items-center gap-2 px-3">
                  <span className="text-sm text-gray-400">Page</span>
                  <span className="text-sm font-medium text-white">
                    {table.getState().pagination.pageIndex + 1}
                  </span>
                  <span className="text-sm text-gray-400">of</span>
                  <span className="text-sm font-medium text-white">{table.getPageCount()}</span>
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => table.nextPage()}
                  disabled={!table.getCanNextPage()}
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                  disabled={!table.getCanNextPage()}
                >
                  <ChevronsRight className="w-4 h-4" />
                </Button>

                {/* Page size selector */}
                <select
                  value={table.getState().pagination.pageSize}
                  onChange={(e) => table.setPageSize(Number(e.target.value))}
                  className="ml-2 px-3 py-1.5 text-sm bg-shadow border border-white/20 rounded-lg text-white focus:outline-none focus:border-fire focus:ring-2 focus:ring-fire/50 cursor-pointer data-custom-cursor-mount"
                >
                  {[10, 20, 30, 40, 50].map((size) => (
                    <option key={size} value={size}>
                      {size} rows
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default DataTable;
