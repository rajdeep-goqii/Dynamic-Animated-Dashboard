import { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import { ChartContainer } from './ChartContainer';
import { CustomTooltip } from './CustomTooltip';
import { cn } from '../../lib/utils';
import {
  generatePredictions,
  combineHistoricalAndPredictions,
  PredictionConfig,
  PredictionPoint,
} from '../../lib/ai';

interface PredictiveChartProps {
  data: Array<{ timestamp: string | number | Date; value: number }>;
  predictionConfig?: PredictionConfig;
  className?: string;
  loading?: boolean;
  error?: string | null;
  title?: string;
  description?: string;
  height?: number;
  smooth?: boolean;
  showDots?: boolean;
  xAxisFormatter?: (value: string | number) => string;
  yAxisFormatter?: (value: number) => string;
}

const COLORS = {
  historical: '#FF6B35',
  predicted: '#10B981',
  confidence: '#10B981',
};

export function PredictiveChart({
  data,
  predictionConfig,
  className,
  loading = false,
  error = null,
  title = 'Predictive Analytics',
  description,
  height = 400,
  smooth = true,
  showDots = false,
  xAxisFormatter,
  yAxisFormatter,
}: PredictiveChartProps) {
  const [showPredictions, setShowPredictions] = useState(true);

  const { historicalData, allData } = useMemo(() => {
    if (!data || data.length === 0) {
      return { historicalData: [], allData: [] };
    }

    const predictions = generatePredictions(data, predictionConfig);
    const combined = combineHistoricalAndPredictions(data, predictions);

    const historical = combined.filter(point => !point.predicted);

    return {
      historicalData: historical,
      allData: combined,
    };
  }, [data, predictionConfig]);

  const chartData = useMemo(() => {
    if (showPredictions) {
      return allData.map(point => ({
        timestamp: point.timestamp,
        value: point.value,
        predicted: point.predicted,
        upperBound: point.upperBound,
        lowerBound: point.lowerBound,
        confidence: point.confidence,
      }));
    }
    return historicalData.map(point => ({
      timestamp: point.timestamp,
      value: point.value,
      predicted: false,
    }));
  }, [showPredictions, allData, historicalData]);

  const formatXAxis = (value: string | number): string => {
    if (xAxisFormatter) {
      return xAxisFormatter(value);
    }
    return String(value);
  };

  const formatYAxis = (value: number): string => {
    if (yAxisFormatter) {
      return yAxisFormatter(value);
    }
    if (value >= 1000) {
      return `${(value / 1000).toFixed(1)}k`;
    }
    return value.toString();
  };

  const tooltipFormatter = (value: number, name: string): [string, string] => {
    if (name === 'upperBound' || name === 'lowerBound') {
      return [value.toFixed(2), name === 'upperBound' ? 'Upper' : 'Lower'];
    }
    if (name === 'value') {
      return [value.toFixed(2), ''];
    }
    return [value.toFixed(2), name];
  };

  return (
    <ChartContainer
      className={cn('min-h-[300px]', className)}
      loading={loading}
      error={error}
      title={title}
      description={description}
      height={height}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-end">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowPredictions(!showPredictions)}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-lg transition-all',
              'glass-card border border-white/10 hover:border-fire/50',
              'text-sm font-medium',
              showPredictions ? 'text-fire' : 'text-gray-400'
            )}
            data-custom-cursor-mount
          >
            {showPredictions ? (
              <>
                <Eye className="w-4 h-4" />
                <span>Hide Predictions</span>
              </>
            ) : (
              <>
                <EyeOff className="w-4 h-4" />
                <span>Show Predictions</span>
              </>
            )}
          </motion.button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={showPredictions ? 'with-predictions' : 'without-predictions'}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="w-full"
          >
            <ResponsiveContainer width="100%" height={height - 100}>
              <LineChart
                data={chartData}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <defs>
                  <linearGradient
                    id="confidenceGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor={COLORS.confidence} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={COLORS.confidence} stopOpacity={0.05} />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255, 255, 255, 0.05)"
                  vertical={false}
                  horizontal={true}
                />

                <XAxis
                  dataKey="timestamp"
                  stroke="rgba(255, 255, 255, 0.2)"
                  tick={{ fill: 'rgba(255, 255, 255, 0.5)', fontSize: 12 }}
                  tickFormatter={formatXAxis}
                  tickLine={false}
                  axisLine={{ stroke: 'rgba(255, 255, 255, 0.1)' }}
                />

                <YAxis
                  stroke="rgba(255, 255, 255, 0.2)"
                  tick={{ fill: 'rgba(255, 255, 255, 0.5)', fontSize: 12 }}
                  tickFormatter={formatYAxis}
                  tickLine={false}
                  axisLine={{ stroke: 'rgba(255, 255, 255, 0.1)' }}
                />

                <Tooltip
                  content={<CustomTooltip formatter={tooltipFormatter} />}
                  cursor={{ stroke: 'rgba(255, 107, 53, 0.2)', strokeWidth: 1 }}
                />

                <Legend
                  wrapperStyle={{ color: 'rgba(255, 255, 255, 0.7)' }}
                  iconType="line"
                />

                {showPredictions && (
                  <Area
                    type={smooth ? 'monotone' : 'linear'}
                    dataKey="upperBound"
                    stroke="none"
                    fill="url(#confidenceGradient)"
                    fillOpacity={0.5}
                    isAnimationActive={true}
                    animationDuration={500}
                    name="Confidence"
                  />
                )}

                {showPredictions && (
                  <Area
                    type={smooth ? 'monotone' : 'linear'}
                    dataKey="lowerBound"
                    stroke="none"
                    fill="url(#confidenceGradient)"
                    fillOpacity={0.5}
                    isAnimationActive={true}
                    animationDuration={500}
                  />
                )}

                <Line
                  type={smooth ? 'monotone' : 'linear'}
                  dataKey="value"
                  stroke={COLORS.historical}
                  strokeWidth={2}
                  dot={
                    showDots
                      ? {
                          fill: COLORS.historical,
                          r: 4,
                          strokeWidth: 2,
                          stroke: '#000',
                        }
                      : false
                  }
                  activeDot={{
                    r: 6,
                    fill: COLORS.historical,
                    stroke: '#000',
                    strokeWidth: 2,
                  }}
                  isAnimationActive={true}
                  animationDuration={1000}
                  animationEasing="ease-in-out"
                  name="Historical"
                  connectNulls={false}
                />

                {showPredictions && (
                  <Line
                    type={smooth ? 'monotone' : 'linear'}
                    dataKey={(entry: PredictionPoint) => 
                      entry.predicted ? entry.value : null
                    }
                    stroke={COLORS.predicted}
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={
                      showDots
                        ? {
                            fill: COLORS.predicted,
                            r: 4,
                            strokeWidth: 2,
                            stroke: '#000',
                          }
                        : false
                    }
                    activeDot={{
                      r: 6,
                      fill: COLORS.predicted,
                      stroke: '#000',
                      strokeWidth: 2,
                    }}
                    isAnimationActive={true}
                    animationDuration={1000}
                    animationEasing="ease-in-out"
                    name="Predicted"
                    connectNulls={true}
                  />
                )}
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </AnimatePresence>
      </div>
    </ChartContainer>
  );
}
