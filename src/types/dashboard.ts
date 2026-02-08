import { LucideIcon } from 'lucide-react';

export type TrendDirection = 'up' | 'down' | 'neutral';

export interface MetricData {
  label: string;
  value: string | number;
  change: number;
  trend: TrendDirection;
  icon: LucideIcon;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  secondary?: Record<string, number>;
  category?: string;
  timestamp?: string | number | Date;
}

export interface TimeSeriesData {
  timestamp: string | number | Date;
  value: number;
  predicted?: boolean;
  confidence?: number;
}
