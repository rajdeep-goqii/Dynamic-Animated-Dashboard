import { ChartDataPoint, MetricData, TimeSeriesData, TrendDirection } from '../types/dashboard';

export interface TimeSeriesConfig {
  points: number;
  startValue: number;
  trend?: 'up' | 'down' | 'neutral';
  volatility?: number;
  startDate?: Date;
  interval?: 'hour' | 'day' | 'week' | 'month';
  includePrediction?: boolean;
  predictionPoints?: number;
}

export interface CategoryDataConfig {
  categories: string[];
  minValue?: number;
  maxValue?: number;
  weights?: Record<string, number>;
}

export interface MetricConfig {
  label: string;
  baseValue: number;
  unit?: 'currency' | 'percentage' | 'number';
  trendDirection?: TrendDirection;
  changeRange?: [number, number];
}

export interface RealtimeStreamConfig {
  interval: number;
  volatility?: number;
  trend?: 'up' | 'down' | 'neutral';
  callback: (dataPoint: TimeSeriesData) => void;
}

/**
 * Generates time series data for line and area charts with configurable trends and volatility
 * @param config Configuration object for time series generation
 * @param config.points Number of data points to generate
 * @param config.startValue Starting value for the time series
 * @param config.trend Overall trend direction ('up', 'down', or 'neutral')
 * @param config.volatility Volatility factor (0-1) controlling randomness
 * @param config.startDate Starting date for the time series
 * @param config.interval Time interval between data points
 * @param config.includePrediction Whether to include prediction data points
 * @param config.predictionPoints Number of prediction points to include
 * @returns Array of time series data points
 */
export function generateTimeSeriesData(config: TimeSeriesConfig): TimeSeriesData[] {
  const {
    points,
    startValue,
    trend = 'neutral',
    volatility = 0.1,
    startDate = new Date(),
    interval = 'day',
    includePrediction = false,
    predictionPoints = 5,
  } = config;

  const data: TimeSeriesData[] = [];
  let currentValue = startValue;
  const trendFactor = trend === 'up' ? 0.02 : trend === 'down' ? -0.02 : 0;

  const intervalMs: Record<string, number> = {
    hour: 3600000,
    day: 86400000,
    week: 604800000,
    month: 2592000000,
  };

  const timeStep = intervalMs[interval];

  for (let i = 0; i < points; i++) {
    const randomChange = (Math.random() - 0.5) * 2 * volatility * startValue;
    const trendChange = trendFactor * startValue;
    currentValue += randomChange + trendChange;
    currentValue = Math.max(0, currentValue);

    const timestamp = new Date(startDate.getTime() + i * timeStep);

    data.push({
      timestamp: timestamp.toISOString(),
      value: Math.round(currentValue * 100) / 100,
      predicted: false,
    });
  }

  if (includePrediction && predictionPoints > 0) {
    const lastValue = data[data.length - 1].value;
    let predictionValue = lastValue;
    const predictionVolatility = volatility * 0.8;

    for (let i = 1; i <= predictionPoints; i++) {
      const randomChange = (Math.random() - 0.5) * 2 * predictionVolatility * startValue;
      const trendChange = trendFactor * startValue;
      predictionValue += randomChange + trendChange;
      predictionValue = Math.max(0, predictionValue);

      const timestamp = new Date(startDate.getTime() + (points + i - 1) * timeStep);
      const confidence = Math.max(0.4, 1 - (i / predictionPoints) * 0.4);

      data.push({
        timestamp: timestamp.toISOString(),
        value: Math.round(predictionValue * 100) / 100,
        predicted: true,
        confidence: Math.round(confidence * 100) / 100,
      });
    }
  }

  return data;
}

/**
 * Generates category data for bar charts and donut charts with weighted distributions
 * @param config Configuration object for category data generation
 * @param config.categories Array of category names
 * @param config.minValue Minimum value for any category
 * @param config.maxValue Maximum value for any category
 * @param config.weights Optional weight distribution for categories
 * @returns Array of chart data points
 */
export function generateCategoryData(config: CategoryDataConfig): ChartDataPoint[] {
  const { categories, minValue = 100, maxValue = 1000, weights } = config;

  const data: ChartDataPoint[] = [];
  let totalWeight = 0;

  const categoryWeights = categories.map((category) => {
    const weight = weights?.[category] ?? 1;
    totalWeight += weight;
    return { category, weight };
  });

  const valueRange = maxValue - minValue;

  for (const { category, weight } of categoryWeights) {
    const normalizedWeight = weight / totalWeight;
    const baseValue = minValue + normalizedWeight * valueRange;
    const randomVariation = (Math.random() - 0.5) * 0.3 * baseValue;
    const value = Math.max(minValue, baseValue + randomVariation);

    data.push({
      name: category,
      value: Math.round(value * 100) / 100,
      category,
    });
  }

  return data.sort((a, b) => b.value - a.value);
}

/**
 * Generates metric data for KPI cards with trends and percentage changes
 * @param configs Array of metric configurations
 * @returns Array of metric data objects
 */
export function generateMetricData(configs: MetricConfig[]): Omit<MetricData, 'icon'>[] {
  return configs.map((config) => {
    const {
      label,
      baseValue,
      unit = 'number',
      trendDirection,
      changeRange = [-20, 20],
    } = config;

    const change = Math.random() * (changeRange[1] - changeRange[0]) + changeRange[0];
    const roundedChange = Math.round(change * 10) / 10;

    let trend: TrendDirection;
    if (trendDirection) {
      trend = trendDirection;
    } else if (roundedChange > 0.5) {
      trend = 'up';
    } else if (roundedChange < -0.5) {
      trend = 'down';
    } else {
      trend = 'neutral';
    }

    let displayValue: string | number;
    switch (unit) {
      case 'currency':
        displayValue = new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        }).format(baseValue);
        break;
      case 'percentage':
        displayValue = `${baseValue.toFixed(1)}%`;
        break;
      default:
        displayValue = new Intl.NumberFormat('en-US').format(baseValue);
    }

    return {
      label,
      value: displayValue,
      change: roundedChange,
      trend,
    };
  });
}

/**
 * Simulates a realtime data stream with continuous updates
 * @param config Configuration object for realtime stream
 * @param config.interval Update interval in milliseconds
 * @param config.volatility Volatility factor (0-1) controlling randomness
 * @param config.trend Overall trend direction ('up', 'down', or 'neutral')
 * @param config.callback Function called with each new data point
 * @returns Cleanup function to stop the stream
 */
export function generateRealtimeStream(config: RealtimeStreamConfig): () => void {
  const { interval, volatility = 0.1, trend = 'neutral', callback } = config;

  let currentValue = 100;
  const trendFactor = trend === 'up' ? 0.01 : trend === 'down' ? -0.01 : 0;

  const intervalId = setInterval(() => {
    const randomChange = (Math.random() - 0.5) * 2 * volatility * currentValue;
    const trendChange = trendFactor * currentValue;
    currentValue += randomChange + trendChange;
    currentValue = Math.max(0, currentValue);

    const dataPoint: TimeSeriesData = {
      timestamp: new Date().toISOString(),
      value: Math.round(currentValue * 100) / 100,
      predicted: false,
    };

    callback(dataPoint);
  }, interval);

  return () => clearInterval(intervalId);
}

/**
 * Generates multi-series time series data for comparison charts
 * @param seriesNames Names of the series to generate
 * @param config Configuration for each series (applied to all)
 * @returns Array of chart data points with multiple series values
 */
export function generateMultiSeriesData(
  seriesNames: string[],
  config: Omit<TimeSeriesConfig, 'includePrediction' | 'predictionPoints'>
): ChartDataPoint[] {
  const seriesData = seriesNames.map((name) => ({
    name,
    data: generateTimeSeriesData({ ...config, includePrediction: false }),
  }));

  const points = config.points;
  const result: ChartDataPoint[] = [];

  for (let i = 0; i < points; i++) {
    const dataPoint: ChartDataPoint = {
      name: seriesData[0].data[i].timestamp.toString(),
      value: 0,
      secondary: {},
      timestamp: seriesData[0].data[i].timestamp,
    };

    seriesNames.forEach((seriesName, index) => {
      const value = seriesData[index].data[i].value;
      if (index === 0) {
        dataPoint.value = value;
      } else {
        dataPoint.secondary![seriesName] = value;
      }
    });

    if (seriesNames.length > 0) {
      dataPoint.secondary![seriesNames[0]] = dataPoint.value;
    }

    result.push(dataPoint);
  }

  return result;
}

/**
 * Generates hierarchical data for tree maps or sunburst charts
 * @param depth Number of hierarchy levels
 * @param branchFactor Average number of children per parent node
 * @param rootName Name of the root node
 * @returns Hierarchical data structure
 */
export interface HierarchicalDataPoint {
  name: string;
  value: number;
  children?: HierarchicalDataPoint[];
}

export function generateHierarchicalData(
  depth: number,
  branchFactor: number = 3,
  rootName: string = 'Root'
): HierarchicalDataPoint {
  function generateNode(level: number, parentName: string, index: number): HierarchicalDataPoint {
    const name = level === 0 ? rootName : `${parentName}-${index + 1}`;
    const value = Math.round(Math.random() * 1000 + 100);

    if (level >= depth - 1) {
      return { name, value };
    }

    const childCount = Math.max(1, Math.floor(Math.random() * branchFactor + 1));
    const children = Array.from({ length: childCount }, (_, i) =>
      generateNode(level + 1, name, i)
    );

    return {
      name,
      value: children.reduce((sum, child) => sum + child.value, 0),
      children,
    };
  }

  return generateNode(0, '', 0);
}

/**
 * Generates distribution data for histogram charts
 * @param bins Number of bins in the histogram
 * @param samples Number of samples to generate
 * @param distribution Distribution type ('normal', 'uniform', 'exponential')
 * @returns Array of chart data points representing histogram bins
 */
export function generateDistributionData(
  bins: number,
  samples: number,
  distribution: 'normal' | 'uniform' | 'exponential' = 'normal'
): ChartDataPoint[] {
  const values: number[] = [];

  for (let i = 0; i < samples; i++) {
    let value: number;
    switch (distribution) {
      case 'normal':
        value = normalRandom() * 10 + 50;
        break;
      case 'uniform':
        value = Math.random() * 100;
        break;
      case 'exponential':
        value = -Math.log(Math.random()) * 20;
        break;
    }
    values.push(value);
  }

  const min = Math.min(...values);
  const max = Math.max(...values);
  const binSize = (max - min) / bins;

  const histogram: number[] = Array(bins).fill(0);

  values.forEach((value) => {
    const binIndex = Math.min(Math.floor((value - min) / binSize), bins - 1);
    histogram[binIndex]++;
  });

  return histogram.map((count, i) => ({
    name: `${(min + i * binSize).toFixed(1)} - ${(min + (i + 1) * binSize).toFixed(1)}`,
    value: count,
  }));
}

function normalRandom(): number {
  const u1 = Math.random();
  const u2 = Math.random();
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

/**
 * Generates a single real-time data point for streaming applications
 * @returns A data point with timestamp and value
 */
let currentRealtimeValue = 100;

export function generateRealtimeDataPoint(): { timestamp: number; value: number } {
  const volatility = 0.15;
  const trend = 0.01;
  
  const randomChange = (Math.random() - 0.5) * 2 * volatility * currentRealtimeValue;
  const trendChange = trend * currentRealtimeValue;
  currentRealtimeValue += randomChange + trendChange;
  currentRealtimeValue = Math.max(10, Math.min(200, currentRealtimeValue));
  
  return {
    timestamp: Date.now(),
    value: Math.round(currentRealtimeValue * 100) / 100,
  };
}
