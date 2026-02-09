import Papa from 'papaparse';
import * as XLSX from 'xlsx';

export type ExportFormat = 'csv' | 'json' | 'excel';

export interface ExportOptions {
  filename?: string;
  format: ExportFormat;
  data: unknown[];
  columns?: string[];
  sheetName?: string;
}

export function downloadFile(content: string | Blob, filename: string, mimeType: string): void {
  const blob = content instanceof Blob ? content : new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function generateFilename(prefix: string, format: ExportFormat): string {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
  return `${prefix}-${timestamp}.${format === 'excel' ? 'xlsx' : format}`;
}

export function exportToCSV(data: unknown[], filename?: string, columns?: string[]): void {
  if (!data || data.length === 0) {
    throw new Error('No data to export');
  }

  const csvData = columns && columns.length > 0
    ? data.map((row) => {
        const filteredRow: Record<string, unknown> = {};
        columns.forEach((col) => {
          if (row && typeof row === 'object' && col in row) {
            filteredRow[col] = (row as Record<string, unknown>)[col];
          }
        });
        return filteredRow;
      })
    : data;

  const csv = Papa.unparse(csvData);
  const finalFilename = filename || generateFilename('export', 'csv');
  downloadFile(csv, finalFilename, 'text/csv;charset=utf-8;');
}

export function exportToJSON(data: unknown[], filename?: string): void {
  if (!data || data.length === 0) {
    throw new Error('No data to export');
  }

  const json = JSON.stringify(data, null, 2);
  const finalFilename = filename || generateFilename('export', 'json');
  downloadFile(json, finalFilename, 'application/json;charset=utf-8;');
}

export function exportToExcel(
  data: unknown[],
  filename?: string,
  columns?: string[],
  sheetName: string = 'Sheet1'
): void {
  if (!data || data.length === 0) {
    throw new Error('No data to export');
  }

  const exportData = columns && columns.length > 0
    ? data.map((row) => {
        const filteredRow: Record<string, unknown> = {};
        columns.forEach((col) => {
          if (row && typeof row === 'object' && col in row) {
            filteredRow[col] = (row as Record<string, unknown>)[col];
          }
        });
        return filteredRow;
      })
    : data;

  const worksheet = XLSX.utils.json_to_sheet(exportData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);

  const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  const finalFilename = filename || generateFilename('export', 'excel');
  
  downloadFile(
    new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }),
    finalFilename,
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  );
}

export function exportData(options: ExportOptions): void {
  const { format, data, filename, columns, sheetName } = options;

  switch (format) {
    case 'csv':
      exportToCSV(data, filename, columns);
      break;
    case 'json':
      exportToJSON(data, filename);
      break;
    case 'excel':
      exportToExcel(data, filename, columns, sheetName);
      break;
    default:
      throw new Error(`Unsupported export format: ${format}`);
  }
}
