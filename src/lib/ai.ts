export interface PredictionPoint {
  timestamp: string | number | Date;
  value: number;
  predicted: boolean;
  confidence?: number;
  upperBound?: number;
  lowerBound?: number;
}

export interface PredictionConfig {
  forecastPoints?: number;
  baseConfidence?: number;
  confidenceDecay?: number;
  trendWeight?: number;
  seasonalityWeight?: number;
  noiseLevel?: number;
}

const DEFAULT_CONFIG: Required<PredictionConfig> = {
  forecastPoints: 10,
  baseConfidence: 0.95,
  confidenceDecay: 0.08,
  trendWeight: 0.6,
  seasonalityWeight: 0.3,
  noiseLevel: 0.05,
};

function calculateMovingAverage(data: number[], window: number): number {
  if (data.length < window) {
    return data.reduce((sum, val) => sum + val, 0) / data.length;
  }
  const slice = data.slice(-window);
  return slice.reduce((sum, val) => sum + val, 0) / slice.length;
}

function calculateTrend(data: number[]): number {
  if (data.length < 2) return 0;
  
  const n = Math.min(data.length, 10);
  const recentData = data.slice(-n);
  
  let sumX = 0;
  let sumY = 0;
  let sumXY = 0;
  let sumX2 = 0;
  
  for (let i = 0; i < n; i++) {
    sumX += i;
    sumY += recentData[i];
    sumXY += i * recentData[i];
    sumX2 += i * i;
  }
  
  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  return isNaN(slope) ? 0 : slope;
}

function calculateSeasonality(data: number[], index: number): number {
  const period = Math.min(7, data.length);
  if (data.length < period) return 0;
  
  const seasonalIndex = index % period;
  const values: number[] = [];
  
  for (let i = seasonalIndex; i < data.length; i += period) {
    values.push(data[i]);
  }
  
  if (values.length === 0) return 0;
  
  const avg = values.reduce((sum, val) => sum + val, 0) / values.length;
  const overallAvg = data.reduce((sum, val) => sum + val, 0) / data.length;
  
  return avg - overallAvg;
}

function getNextTimestamp(
  lastTimestamp: string | number | Date,
  timestamps: Array<string | number | Date>
): string | number | Date {
  if (timestamps.length < 2) {
    if (typeof lastTimestamp === 'number') {
      return lastTimestamp + 1;
    }
    const date = new Date(lastTimestamp);
    date.setDate(date.getDate() + 1);
    return date.toISOString();
  }
  
  const last = new Date(timestamps[timestamps.length - 1]).getTime();
  const secondLast = new Date(timestamps[timestamps.length - 2]).getTime();
  const interval = last - secondLast;
  
  if (typeof lastTimestamp === 'number') {
    return lastTimestamp + (interval / 86400000);
  }
  
  const nextDate = new Date(new Date(lastTimestamp).getTime() + interval);
  return nextDate.toISOString();
}

export function generatePredictions(
  historicalData: Array<{ timestamp: string | number | Date; value: number }>,
  config: PredictionConfig = {}
): PredictionPoint[] {
  const cfg = { ...DEFAULT_CONFIG, ...config };
  
  if (historicalData.length === 0) {
    return [];
  }
  
  const values = historicalData.map(d => d.value);
  const timestamps = historicalData.map(d => d.timestamp);
  
  const ma = calculateMovingAverage(values, Math.min(5, values.length));
  const trend = calculateTrend(values);
  const lastValue = values[values.length - 1];
  const stdDev = calculateStdDev(values);
  
  const predictions: PredictionPoint[] = [];
  let currentValue = lastValue;
  let currentTimestamp = timestamps[timestamps.length - 1];
  
  for (let i = 0; i < cfg.forecastPoints; i++) {
    currentTimestamp = getNextTimestamp(currentTimestamp, timestamps);
    
    const trendComponent = trend * cfg.trendWeight;
    const seasonalComponent = calculateSeasonality(values, values.length + i) * cfg.seasonalityWeight;
    const noise = (Math.random() - 0.5) * stdDev * cfg.noiseLevel;
    
    const meanReversion = (ma - currentValue) * 0.1;
    currentValue = currentValue + trendComponent + seasonalComponent + noise + meanReversion;
    
    const confidence = Math.max(0.1, cfg.baseConfidence - (i * cfg.confidenceDecay));
    
    const confidenceInterval = stdDev * (1 - confidence) * (1 + i * 0.3);
    
    predictions.push({
      timestamp: currentTimestamp,
      value: currentValue,
      predicted: true,
      confidence,
      upperBound: currentValue + confidenceInterval,
      lowerBound: currentValue - confidenceInterval,
    });
  }
  
  return predictions;
}

function calculateStdDev(values: number[]): number {
  const mean = values.reduce((sum, val) => sum + val, 0) / values.length;
  const squaredDiffs = values.map(val => Math.pow(val - mean, 2));
  const avgSquaredDiff = squaredDiffs.reduce((sum, val) => sum + val, 0) / values.length;
  return Math.sqrt(avgSquaredDiff);
}

export function combineHistoricalAndPredictions(
  historicalData: Array<{ timestamp: string | number | Date; value: number }>,
  predictions: PredictionPoint[]
): PredictionPoint[] {
  const historical: PredictionPoint[] = historicalData.map(point => ({
    timestamp: point.timestamp,
    value: point.value,
    predicted: false,
    confidence: 1.0,
  }));
  
  return [...historical, ...predictions];
}
