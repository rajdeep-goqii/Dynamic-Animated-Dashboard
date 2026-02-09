import { useState, useCallback } from 'react';
import { ColumnDef, SortingState, ColumnFiltersState, VisibilityState, RowSelectionState } from '@tanstack/react-table';

/**
 * Custom hook for managing DataTable state
 */
export interface UseDataTableOptions<TData> {
  data: TData[];
  columns: ColumnDef<TData>[];
  initialPageSize?: number;
  enableRowSelection?: boolean;
  onSelectionChange?: (selectedRows: TData[]) => void;
}

export interface UseDataTableReturn<TData> {
  // State
  sorting: SortingState;
  setSorting: React.Dispatch<React.SetStateAction<SortingState>>;
  columnFilters: ColumnFiltersState;
  setColumnFilters: React.Dispatch<React.SetStateAction<ColumnFiltersState>>;
  columnVisibility: VisibilityState;
  setColumnVisibility: React.Dispatch<React.SetStateAction<VisibilityState>>;
  rowSelection: RowSelectionState;
  setRowSelection: React.Dispatch<React.SetStateAction<RowSelectionState>>;
  globalFilter: string;
  setGlobalFilter: React.Dispatch<React.SetStateAction<string>>;
  
  // Utilities
  resetFilters: () => void;
  resetSorting: () => void;
  resetAll: () => void;
  getSelectedRows: () => TData[];
  clearSelection: () => void;
}

/**
 * Hook for managing DataTable state and operations
 */
export function useDataTable<TData>({
  data,
}: UseDataTableOptions<TData>): UseDataTableReturn<TData> {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [globalFilter, setGlobalFilter] = useState('');

  // Reset functions
  const resetFilters = useCallback(() => {
    setColumnFilters([]);
    setGlobalFilter('');
  }, []);

  const resetSorting = useCallback(() => {
    setSorting([]);
  }, []);

  const resetAll = useCallback(() => {
    setSorting([]);
    setColumnFilters([]);
    setGlobalFilter('');
    setColumnVisibility({});
    setRowSelection({});
  }, []);

  // Get selected rows
  const getSelectedRows = useCallback(() => {
    return Object.keys(rowSelection)
      .filter((key) => rowSelection[key])
      .map((key) => data[parseInt(key)])
      .filter(Boolean);
  }, [rowSelection, data]);

  // Clear selection
  const clearSelection = useCallback(() => {
    setRowSelection({});
  }, []);

  return {
    sorting,
    setSorting,
    columnFilters,
    setColumnFilters,
    columnVisibility,
    setColumnVisibility,
    rowSelection,
    setRowSelection,
    globalFilter,
    setGlobalFilter,
    resetFilters,
    resetSorting,
    resetAll,
    getSelectedRows,
    clearSelection,
  };
}

/**
 * Hook for handling DataTable exports
 */
export function useDataTableExport<TData>() {
  const exportToCSV = useCallback((data: TData[], filename?: string) => {
    const headers = Object.keys(data[0] as object);
    const csv = [
      headers.join(','),
      ...data.map((row) => 
        headers.map((header) => {
          const value = (row as Record<string, unknown>)[header];
          return typeof value === 'object' ? JSON.stringify(value) : String(value ?? '');
        }).join(',')
      ),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename || `export-${Date.now()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }, []);

  const exportToJSON = useCallback((data: TData[], filename?: string) => {
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename || `export-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }, []);

  const exportToExcel = useCallback((data: TData[], filename?: string) => {
    // For Excel export, we'll use CSV format with .xlsx extension
    // In production, you'd want to use a library like xlsx or exceljs
    exportToCSV(data, filename?.replace('.csv', '.xlsx') || `export-${Date.now()}.xlsx`);
  }, [exportToCSV]);

  return {
    exportToCSV,
    exportToJSON,
    exportToExcel,
  };
}

/**
 * Hook for managing column visibility presets
 */
export function useColumnPresets() {
  const [presets, setPresets] = useState<Record<string, VisibilityState>>({});
  const [activePreset, setActivePreset] = useState<string | null>(null);

  const savePreset = useCallback((name: string, visibility: VisibilityState) => {
    setPresets((prev) => ({ ...prev, [name]: visibility }));
  }, []);

  const loadPreset = useCallback((name: string) => {
    setActivePreset(name);
    return presets[name];
  }, [presets]);

  const deletePreset = useCallback((name: string) => {
    setPresets((prev) => {
      const newPresets = { ...prev };
      delete newPresets[name];
      return newPresets;
    });
    if (activePreset === name) {
      setActivePreset(null);
    }
  }, [activePreset]);

  return {
    presets,
    activePreset,
    savePreset,
    loadPreset,
    deletePreset,
  };
}

/**
 * Hook for managing filter presets
 */
export function useFilterPresets() {
  const [presets, setPresets] = useState<Record<string, ColumnFiltersState>>({});
  const [activePreset, setActivePreset] = useState<string | null>(null);

  const savePreset = useCallback((name: string, filters: ColumnFiltersState) => {
    setPresets((prev) => ({ ...prev, [name]: filters }));
  }, []);

  const loadPreset = useCallback((name: string) => {
    setActivePreset(name);
    return presets[name];
  }, [presets]);

  const deletePreset = useCallback((name: string) => {
    setPresets((prev) => {
      const newPresets = { ...prev };
      delete newPresets[name];
      return newPresets;
    });
    if (activePreset === name) {
      setActivePreset(null);
    }
  }, [activePreset]);

  return {
    presets,
    activePreset,
    savePreset,
    loadPreset,
    deletePreset,
  };
}

/**
 * Hook for handling bulk actions on selected rows
 */
export function useBulkActions<TData>() {
  const [processing, setProcessing] = useState(false);

  const executeBulkAction = useCallback(
    async (
      action: (rows: TData[]) => Promise<void>,
      selectedRows: TData[],
      onComplete?: () => void
    ) => {
      setProcessing(true);
      try {
        await action(selectedRows);
        onComplete?.();
      } catch (error) {
        console.error('Bulk action failed:', error);
      } finally {
        setProcessing(false);
      }
    },
    []
  );

  return {
    processing,
    executeBulkAction,
  };
}

/**
 * Hook for handling row actions
 */
export function useRowActions<TData>() {
  const [activeRow, setActiveRow] = useState<TData | null>(null);
  const [actionInProgress, setActionInProgress] = useState(false);

  const executeRowAction = useCallback(
    async (action: (row: TData) => Promise<void>, row: TData) => {
      setActiveRow(row);
      setActionInProgress(true);
      try {
        await action(row);
      } catch (error) {
        console.error('Row action failed:', error);
      } finally {
        setActionInProgress(false);
        setActiveRow(null);
      }
    },
    []
  );

  return {
    activeRow,
    actionInProgress,
    executeRowAction,
  };
}

/**
 * Hook for managing table state persistence in localStorage
 */
export function useTablePersistence(key: string) {
  const saveState = useCallback(
    (state: {
      sorting?: SortingState;
      columnFilters?: ColumnFiltersState;
      columnVisibility?: VisibilityState;
      pageSize?: number;
    }) => {
      try {
        localStorage.setItem(key, JSON.stringify(state));
      } catch (error) {
        console.error('Failed to save table state:', error);
      }
    },
    [key]
  );

  const loadState = useCallback(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : null;
    } catch (error) {
      console.error('Failed to load table state:', error);
      return null;
    }
  }, [key]);

  const clearState = useCallback(() => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Failed to clear table state:', error);
    }
  }, [key]);

  return {
    saveState,
    loadState,
    clearState,
  };
}
