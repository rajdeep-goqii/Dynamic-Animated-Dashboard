export {
  cn,
  formatCurrency,
  formatPercentage,
  formatAbbreviatedNumber,
  formatNumber,
  formatDate,
  formatDateDistance,
  formatDateRelative,
  truncate,
  capitalize,
  capitalizeWords,
  slugify,
  camelCase,
  generateId,
  debounce,
  throttle,
  type Debounced,
  type Throttled,
} from './utils';

export {
  generateTimeSeriesData,
  generateCategoryData,
  generateMetricData,
  generateRealtimeStream,
  generateMultiSeriesData,
  generateHierarchicalData,
  generateDistributionData,
  type TimeSeriesConfig,
  type CategoryDataConfig,
  type MetricConfig,
  type RealtimeStreamConfig,
  type HierarchicalDataPoint,
} from './mockData';

export {
  generatePredictions,
  combineHistoricalAndPredictions,
  type PredictionPoint,
  type PredictionConfig,
} from './ai';
