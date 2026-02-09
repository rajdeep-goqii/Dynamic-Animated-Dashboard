# Data Export Functionality

## Overview

This project includes comprehensive data export functionality supporting CSV, JSON, and Excel formats. The export feature is integrated into chart components and data tables with toast notifications for user feedback.

## Installation

The following packages are required and have been installed:
- `papaparse` - CSV generation
- `xlsx` - Excel file generation
- `@types/papaparse` - TypeScript definitions for Papa Parse

## Components

### ExportButton Component

A reusable export button with a dropdown menu for format selection.

**Location**: `src/components/ui/ExportButton.tsx`

**Props**:
- `data`: Array of data to export
- `filename?`: Custom filename (optional)
- `columns?`: Array of column names to include (optional)
- `disabled?`: Disable the button
- `onExport?`: Callback function when export completes
- `variant?`: Button variant ('primary' | 'secondary' | 'ghost')
- `size?`: Button size ('sm' | 'md' | 'lg')
- `label?`: Button label text
- `showIcon?`: Show/hide the download icon

**Example**:
```tsx
import { ExportButton } from '@/components/ui/ExportButton';

<ExportButton
  data={myData}
  filename="my-export"
  onExport={(format) => console.log(`Exported as ${format}`)}
  variant="ghost"
  size="sm"
/>
```

## Export Library

**Location**: `src/lib/export.ts`

### Functions

#### `exportData(options: ExportOptions): void`
Main export function that handles all formats.

#### `exportToCSV(data, filename?, columns?): void`
Export data as CSV file.

#### `exportToJSON(data, filename?): void`
Export data as JSON file.

#### `exportToExcel(data, filename?, columns?, sheetName?): void`
Export data as Excel (.xlsx) file.

#### `downloadFile(content, filename, mimeType): void`
Utility to trigger file download in browser.

#### `generateFilename(prefix, format): string`
Generate timestamped filename.

## Integrated Components

### Chart Components

The following chart components now include export functionality:

#### AnimatedLineChart
```tsx
<AnimatedLineChart
  data={chartData}
  enableExport={true}
  exportFilename="line-chart-data"
/>
```

#### AnimatedBarChart
```tsx
<AnimatedBarChart
  data={chartData}
  enableExport={true}
  exportFilename="bar-chart-data"
/>
```

#### PredictiveChart
Includes option to export filtered (historical only) vs. full dataset:
```tsx
<PredictiveChart
  data={timeSeriesData}
  enableExport={true}
  exportFilename="predictive-chart-data"
/>
```

### DataTable Component

**Location**: `src/components/dashboard/DataTable.tsx`

The DataTable component includes:
- Export button with format dropdown
- Checkbox to toggle between "Export filtered only" vs. "Export all data"
- Column filtering for exports (only visible columns are exported)
- Toast notifications on successful export

**Props**:
- `exportFilename?`: Custom export filename
- `enableExport?`: Enable/disable export functionality (default: true)

**Example**:
```tsx
<DataTable
  data={tableData}
  columns={columns}
  enableExport={true}
  exportFilename="user-data"
/>
```

## Toast Notifications

All export operations trigger toast notifications using the `useUIStore` hook:

```tsx
const { showToast } = useUIStore();
showToast('success', 'Data exported successfully as CSV');
```

Toast types available:
- `success` - Green checkmark
- `error` - Red alert
- `warning` - Yellow warning
- `info` - Blue information

## Features

### Filtered vs. Full Dataset Export

#### DataTable
- Toggle between exporting filtered/searched data vs. all data
- Checkbox: "Export filtered only"
- Respects column visibility settings

#### PredictiveChart
- Toggle between historical data only vs. full dataset with predictions
- Checkbox: "Export historical only"

### Column Selection

When exporting from DataTable:
- Only visible columns are included in exports
- Selection column is automatically excluded
- Use the "Columns" button to toggle column visibility before exporting

### File Naming

Files are automatically named with timestamps:
```
{prefix}-{YYYY-MM-DDTHH-mm-ss}.{extension}
```

Example: `table-data-2024-01-15T10-30-45.csv`

## Usage Examples

### Basic Export

```tsx
import { exportToCSV } from '@/lib/export';

const data = [
  { name: 'John', age: 30, city: 'NYC' },
  { name: 'Jane', age: 25, city: 'LA' }
];

exportToCSV(data, 'users.csv');
```

### Export with Column Selection

```tsx
import { exportToExcel } from '@/lib/export';

const data = [
  { id: 1, name: 'Product A', price: 100, internal_notes: 'secret' },
  { id: 2, name: 'Product B', price: 200, internal_notes: 'secret' }
];

// Only export specific columns
exportToExcel(data, 'products.xlsx', ['id', 'name', 'price']);
```

### Export with Callback

```tsx
import { ExportButton } from '@/components/ui/ExportButton';
import { useUIStore } from '@/store/uiStore';

function MyComponent() {
  const { showToast } = useUIStore();
  
  const handleExport = (format) => {
    showToast('success', `Exported as ${format.toUpperCase()}`);
    // Additional logic...
  };
  
  return (
    <ExportButton
      data={myData}
      filename="export"
      onExport={handleExport}
    />
  );
}
```

## Browser Compatibility

The export functionality uses:
- `Blob` API
- `URL.createObjectURL()`
- `document.createElement()`

Compatible with all modern browsers (Chrome, Firefox, Safari, Edge).
