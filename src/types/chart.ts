import { ChartDataPoint, TimeSeriesData } from './dashboard';
import { AnimationConfig } from './animation';

export type ChartType = 
  | 'line'
  | 'bar'
  | 'area'
  | 'pie'
  | 'donut'
  | 'scatter'
  | 'radar'
  | 'candlestick';

export type ChartOrientation = 'horizontal' | 'vertical';

export type LegendPosition = 'top' | 'bottom' | 'left' | 'right' | 'none';

export type TooltipTrigger = 'hover' | 'click' | 'focus';

export interface ChartDimensions {
  width: number | string;
  height: number | string;
  margin?: {
    top?: number;
    right?: number;
    bottom?: number;
    left?: number;
  };
}

export interface ChartTheme {
  colors: string[];
  backgroundColor?: string;
  gridColor?: string;
  textColor?: string;
  fontFamily?: string;
  fontSize?: number;
}

export interface ChartAxis {
  show: boolean;
  label?: string;
  tickCount?: number;
  tickFormat?: (value: number | string) => string;
  domain?: [number, number];
  scale?: 'linear' | 'log' | 'time' | 'band';
  grid?: boolean;
}

export interface ChartLegend {
  show: boolean;
  position: LegendPosition;
  align?: 'start' | 'center' | 'end';
  interactive?: boolean;
}

export interface ChartTooltip {
  show: boolean;
  trigger: TooltipTrigger;
  formatter?: (data: ChartDataPoint | TimeSeriesData) => string;
  cursor?: boolean;
  shared?: boolean;
}

export interface ChartGrid {
  horizontal?: boolean;
  vertical?: boolean;
  strokeDasharray?: string;
  strokeWidth?: number;
  opacity?: number;
}

export interface ChartResponsive {
  breakpoints?: Record<string, Partial<ChartConfig>>;
  maintainAspectRatio?: boolean;
}

export interface ChartInteraction {
  zoom?: boolean;
  pan?: boolean;
  brush?: boolean;
  clickable?: boolean;
  draggable?: boolean;
}

export interface ChartConfig {
  type: ChartType;
  dimensions: ChartDimensions;
  theme?: ChartTheme;
  xAxis?: ChartAxis;
  yAxis?: ChartAxis;
  legend?: ChartLegend;
  tooltip?: ChartTooltip;
  grid?: ChartGrid;
  animation?: AnimationConfig;
  responsive?: ChartResponsive;
  interaction?: ChartInteraction;
  orientation?: ChartOrientation;
}

export interface BaseChartProps {
  data: ChartDataPoint[] | TimeSeriesData[];
  config?: Partial<ChartConfig>;
  className?: string;
  onDataPointClick?: (data: ChartDataPoint | TimeSeriesData, index: number) => void;
  onDataPointHover?: (data: ChartDataPoint | TimeSeriesData | null, index: number | null) => void;
  loading?: boolean;
  error?: string | null;
}

export interface LineChartProps extends BaseChartProps {
  data: TimeSeriesData[];
  smooth?: boolean;
  showDots?: boolean;
  showArea?: boolean;
  multiLine?: boolean;
  referenceLines?: ReferenceLine[];
}

export interface BarChartProps extends BaseChartProps {
  data: ChartDataPoint[];
  stacked?: boolean;
  grouped?: boolean;
  barSize?: number;
  barGap?: number;
  barCategoryGap?: number;
}

export interface PieChartProps extends BaseChartProps {
  data: ChartDataPoint[];
  innerRadius?: number;
  outerRadius?: number;
  startAngle?: number;
  endAngle?: number;
  showLabels?: boolean;
  showPercentage?: boolean;
}

export interface AreaChartProps extends BaseChartProps {
  data: TimeSeriesData[];
  stacked?: boolean;
  fillOpacity?: number;
  baseline?: number | 'dataMin' | 'dataMax';
}

export interface ScatterChartProps extends BaseChartProps {
  data: ChartDataPoint[];
  dotSize?: number;
  showRegression?: boolean;
}

export interface ReferenceLine {
  value: number;
  label?: string;
  stroke?: string;
  strokeDasharray?: string;
  orientation?: 'horizontal' | 'vertical';
}

export interface ChartDataSeries {
  name: string;
  data: ChartDataPoint[] | TimeSeriesData[];
  color?: string;
  type?: ChartType;
  yAxisId?: string;
  visible?: boolean;
}

export interface MultiSeriesChartProps extends BaseChartProps {
  series: ChartDataSeries[];
  syncId?: string;
}
