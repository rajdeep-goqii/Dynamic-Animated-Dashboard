import { ColumnDef, Row } from '@tanstack/react-table';
import { ReactNode } from 'react';

/**
 * Configuration for DataTable export functionality
 */
export interface ExportConfig {
  filename?: string;
  includeHeaders?: boolean;
  dateFormat?: string;
}

/**
 * Configuration for DataTable pagination
 */
export interface PaginationConfig {
  initialPageSize?: number;
  pageSizeOptions?: number[];
  showPageSizeSelector?: boolean;
  showPageInfo?: boolean;
}

/**
 * Configuration for DataTable toolbar
 */
export interface ToolbarConfig {
  showSearch?: boolean;
  showExport?: boolean;
  showColumnSettings?: boolean;
  customActions?: ReactNode;
}

/**
 * Extended DataTable props with advanced configuration
 */
export interface DataTableConfig {
  exportConfig?: ExportConfig;
  paginationConfig?: PaginationConfig;
  toolbarConfig?: ToolbarConfig;
  stickyHeader?: boolean;
  highlightOnHover?: boolean;
  striped?: boolean;
  compact?: boolean;
}

/**
 * Column meta information for extended functionality
 */
export interface ColumnMeta {
  headerClassName?: string;
  cellClassName?: string;
  exportable?: boolean;
  format?: (value: unknown) => string;
}

/**
 * Helper type for creating columns with meta information
 */
export type ColumnDefWithMeta<TData> = ColumnDef<TData> & {
  meta?: ColumnMeta;
};

/**
 * Row action configuration
 */
export interface RowAction<TData> {
  label: string;
  icon?: ReactNode;
  onClick: (row: Row<TData>) => void;
  variant?: 'default' | 'danger' | 'success';
  show?: (row: Row<TData>) => boolean;
}

/**
 * Bulk action configuration for selected rows
 */
export interface BulkAction<TData> {
  label: string;
  icon?: ReactNode;
  onClick: (rows: TData[]) => void;
  variant?: 'default' | 'danger' | 'success';
  confirmMessage?: string;
}

/**
 * Filter preset configuration
 */
export interface FilterPreset {
  label: string;
  icon?: ReactNode;
  filters: Record<string, unknown>;
}

/**
 * Advanced DataTable props with all configuration options
 */
export interface AdvancedDataTableProps<TData> {
  columns: ColumnDefWithMeta<TData>[];
  data: TData[];
  loading?: boolean;
  config?: DataTableConfig;
  rowActions?: RowAction<TData>[];
  bulkActions?: BulkAction<TData>[];
  filterPresets?: FilterPreset[];
  onRowClick?: (row: TData) => void;
  onRowDoubleClick?: (row: TData) => void;
  rowClassName?: (row: TData) => string;
  className?: string;
}

/**
 * Utility type for extracting row data type from column definitions
 */
export type ExtractRowType<T> = T extends ColumnDef<infer R>[] ? R : never;

/**
 * Filter function types
 */
export type FilterFn<TData> = (
  row: Row<TData>,
  columnId: string,
  filterValue: unknown
) => boolean;

/**
 * Sort function types
 */
export type SortFn<TData> = (
  rowA: Row<TData>,
  rowB: Row<TData>,
  columnId: string
) => number;

/**
 * Common filter functions
 */
export const filterFunctions = {
  includesString: <TData,>(row: Row<TData>, columnId: string, filterValue: string) => {
    const value = row.getValue(columnId);
    return String(value).toLowerCase().includes(String(filterValue).toLowerCase());
  },
  
  equalsString: <TData,>(row: Row<TData>, columnId: string, filterValue: string) => {
    const value = row.getValue(columnId);
    return String(value).toLowerCase() === String(filterValue).toLowerCase();
  },
  
  inArray: <TData,>(row: Row<TData>, columnId: string, filterValue: unknown[]) => {
    const value = row.getValue(columnId);
    return filterValue.includes(value);
  },
  
  inNumberRange: <TData,>(row: Row<TData>, columnId: string, filterValue: [number, number]) => {
    const value = Number(row.getValue(columnId));
    return value >= filterValue[0] && value <= filterValue[1];
  },
  
  inDateRange: <TData,>(row: Row<TData>, columnId: string, filterValue: [Date, Date]) => {
    const value = new Date(row.getValue(columnId) as string);
    return value >= filterValue[0] && value <= filterValue[1];
  },
};

/**
 * Common sort functions
 */
export const sortFunctions = {
  alphanumeric: <TData,>(rowA: Row<TData>, rowB: Row<TData>, columnId: string) => {
    const a = String(rowA.getValue(columnId)).toLowerCase();
    const b = String(rowB.getValue(columnId)).toLowerCase();
    return a > b ? 1 : a < b ? -1 : 0;
  },
  
  datetime: <TData,>(rowA: Row<TData>, rowB: Row<TData>, columnId: string) => {
    const a = new Date(rowA.getValue(columnId) as string).getTime();
    const b = new Date(rowB.getValue(columnId) as string).getTime();
    return a - b;
  },
  
  number: <TData,>(rowA: Row<TData>, rowB: Row<TData>, columnId: string) => {
    const a = Number(rowA.getValue(columnId));
    const b = Number(rowB.getValue(columnId));
    return a - b;
  },
};

/**
 * Export data utilities
 */
export const exportUtils = {
  /**
   * Convert data to CSV string
   */
  toCSV: <TData,>(
    data: TData[],
    columns: ColumnDefWithMeta<TData>[],
    config?: ExportConfig
  ): string => {
    const exportableColumns = columns.filter(
      (col) => col.meta?.exportable !== false && 'accessorKey' in col
    );
    
    const headers = exportableColumns.map((col) => {
      if (typeof col.header === 'string') return col.header;
      return String(col.id || '');
    });
    
    const rows = data.map((item) => {
      return exportableColumns.map((col) => {
        const key = 'accessorKey' in col ? col.accessorKey as keyof TData : null;
        if (!key) return '';
        
        const value = item[key];
        const formatted = col.meta?.format ? col.meta.format(value) : String(value ?? '');
        return `"${formatted.replace(/"/g, '""')}"`;
      });
    });
    
    return [
      config?.includeHeaders !== false ? headers.join(',') : null,
      ...rows.map((row) => row.join(',')),
    ]
      .filter(Boolean)
      .join('\n');
  },
  
  /**
   * Download CSV file
   */
  downloadCSV: (csvContent: string, filename: string = 'export.csv') => {
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  },
  
  /**
   * Download JSON file
   */
  downloadJSON: <TData,>(data: TData[], filename: string = 'export.json') => {
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  },
};
