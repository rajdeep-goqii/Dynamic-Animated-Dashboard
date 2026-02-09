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
import { AnimatePresence } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import { ChartContainer } from './ChartContainer';
import { CustomTooltip } from './CustomTooltip';
import { cn } from '../../lib/utils';
import {
  generatePredictions,
  combineHistoricalAndPredictions,
  PredictionConfig,
} from '../../lib/ai';
import Button from '../ui/Button';
import { ExportButton } from '../ui/ExportButton';
import { ExportFormat } from '../../lib/export';
import { useUIStore } from '../../store/uiStore';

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
  enableExport?: boolean;
  exportFilename?: string;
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
  enableExport = true,
  exportFilename = 'predictive-chart-data',
}: PredictiveChartProps) {
  const [showPredictions, setShowPredictions] = useState(true);
  const [exportFiltered, setExportFiltered] = useState(false);
  const { showToast } = useUIStore();

  const chartData = useMemo(() => {
    if (!data || data.length === 0) {
      return [];
    }

    const predictions = generatePredictions(data, predictionConfig);
    const combined = combineHistoricalAndPredictions(data, predictions);

    return combined.map(point => ({
      timestamp: point.timestamp,
      value: point.predicted ? null : point.value,
      predicted: point.predicted ? point.value : null,
      upperBound: point.predicted ? point.upperBound : null,
      lowerBound: point.predicted ? point.lowerBound : null,
      confidence: point.confidence,
    }));
  }, [data, predictionConfig]);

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
      return [value.toFixed(2), 'Historical'];
    }
    if (name === 'predicted') {
      return [value.toFixed(2), 'Predicted'];
    }
    return [value.toFixed(2), name];
  };

  const handleExport = (format: ExportFormat) => {
    const dataType = exportFiltered ? 'filtered' : 'full';
    showToast('success', `${dataType} dataset exported successfully as ${format.toUpperCase()}`);
  };

  const getExportData = () => {
    if (exportFiltered) {
      return chartData.filter(point => !point.predicted);
    }
    return chartData;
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
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {enableExport && (
              <label className="flex items-center gap-2 text-sm text-gray-400 cursor-pointer data-custom-cursor-mount">
                <input
                  type="checkbox"
                  checked={exportFiltered}
                  onChange={(e) => setExportFiltered(e.target.checked)}
                  className="w-4 h-4 rounded border-fire/30 bg-shadow text-fire focus:ring-2 focus:ring-fire focus:ring-offset-0 cursor-pointer"
                />
                <span>Export historical only</span>
              </label>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button
              onClick={() => setShowPredictions(!showPredictions)}
              variant="ghost"
              size="sm"
              className="gap-2"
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
            </Button>
            {enableExport && (
              <ExportButton
                data={getExportData()}
                filename={exportFilename}
                onExport={handleExport}
                variant="ghost"
                size="sm"
              />
            )}
          </div>
        </div>

        <div className="w-full">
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
                wrapperStyle={{ 
                  color: 'rgba(255, 255, 255, 0.7)',
                }}
                iconType="line"
              />

              <AnimatePresence>
                {showPredictions && (
                  <Area
                    type={smooth ? 'monotone' : 'linear'}
                    dataKey="upperBound"
                    stroke="none"
                    fill="url(#confidenceGradient)"
                    fillOpacity={1}
                    isAnimationActive={true}
                    animationDuration={500}
                    name="Confidence"
                    connectNulls={false}
                  />
                )}
              </AnimatePresence>

              <AnimatePresence>
                {showPredictions && (
                  <Area
                    type={smooth ? 'monotone' : 'linear'}
                    dataKey="lowerBound"
                    stroke="none"
                    fill="#000000"
                    fillOpacity={1}
                    isAnimationActive={true}
                    animationDuration={500}
                    connectNulls={false}
                  />
                )}
              </AnimatePresence>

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
                  r: 7,
                  fill: COLORS.historical,
                  stroke: '#000',
                  strokeWidth: 2,
                  style: { 
                    filter: 'drop-shadow(0 0 8px rgba(255, 107, 53, 0.8))',
                  }
                }}
                isAnimationActive={true}
                animationDuration={1000}
                animationEasing="ease-in-out"
                name="Historical"
                connectNulls={false}
              />

              <AnimatePresence>
                {showPredictions && (
                  <Line
                    type={smooth ? 'monotone' : 'linear'}
                    dataKey="predicted"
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
                      r: 7,
                      fill: COLORS.predicted,
                      stroke: '#000',
                      strokeWidth: 2,
                      style: { 
                        filter: 'drop-shadow(0 0 8px rgba(16, 185, 129, 0.8))',
                      }
                    }}
                    isAnimationActive={true}
                    animationDuration={1000}
                    animationEasing="ease-in-out"
                    name="Predicted"
                    connectNulls={false}
                  />
                )}
              </AnimatePresence>
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </ChartContainer>
  );
}
