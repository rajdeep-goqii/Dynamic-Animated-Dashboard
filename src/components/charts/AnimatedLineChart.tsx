import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { ChartContainer } from './ChartContainer';
import { CustomTooltip } from './CustomTooltip';
import { LineChartProps } from '../../types/chart';
import { cn } from '../../lib/utils';

const CHART_COLORS = {
  primary: '#FF6B35',
  secondary: '#4A9EFF',
  tertiary: '#A855F7',
  quaternary: '#10B981',
};

export function AnimatedLineChart({
  data,
  config,
  className,
  loading = false,
  error = null,
  smooth = true,
  showDots = true,
  showArea = false,
  multiLine = false,
}: LineChartProps) {
  const chartConfig = useMemo(
    () => ({
      animationDuration: config?.animation?.timing.duration || 2000,
      animationEasing: 'ease-out' as const,
      strokeWidth: 2,
      dotRadius: 4,
      height: config?.dimensions?.height || 400,
      margin: config?.dimensions?.margin || { top: 5, right: 30, left: 20, bottom: 5 },
      lineFadeInDelay: 200,
    }),
    [config]
  );

  const theme = config?.theme;
  const colors = theme?.colors || [
    CHART_COLORS.primary,
    CHART_COLORS.secondary,
    CHART_COLORS.tertiary,
    CHART_COLORS.quaternary,
  ];

  const dataKeys = useMemo(() => {
    if (!data || data.length === 0) return ['value'];
    const firstItem = data[0];
    return Object.keys(firstItem).filter(
      (key) => key !== 'timestamp' && key !== 'name' && key !== 'predicted' && key !== 'confidence'
    );
  }, [data]);

  const formatXAxis = (value: string | number): string => {
    if (config?.xAxis?.tickFormat) {
      return String(config.xAxis.tickFormat(value));
    }
    return String(value);
  };

  const formatYAxis = (value: number) => {
    if (config?.yAxis?.tickFormat) {
      return config.yAxis.tickFormat(value);
    }
    if (value >= 1000) {
      return `${(value / 1000).toFixed(1)}k`;
    }
    return value.toString();
  };

  return (
    <ChartContainer
      className={cn('min-h-[300px]', className)}
      loading={loading}
      error={error}
      title={config?.dimensions?.height ? undefined : 'Line Chart'}
      height={chartConfig.height}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={JSON.stringify(data)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          style={{ width: '100%', height: '100%' }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={chartConfig.margin}
            >
              <defs>
                {colors.map((color, index) => (
                  <linearGradient
                    key={`gradient-${index}`}
                    id={`lineGradient-${index}`}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={color} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>
              
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255, 255, 255, 0.05)"
                vertical={config?.grid?.vertical ?? false}
                horizontal={config?.grid?.horizontal ?? true}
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
                domain={config?.yAxis?.domain}
              />
              
              <Tooltip
                content={
                  <CustomTooltip
                    formatter={(value) => [value.toFixed(2), '']}
                  />
                }
                cursor={{ stroke: 'rgba(255, 107, 53, 0.2)', strokeWidth: 1 }}
                animationDuration={300}
                animationEasing="ease-out"
              />
              
              {config?.legend?.show !== false && multiLine && (
                <Legend
                  wrapperStyle={{ color: 'rgba(255, 255, 255, 0.7)' }}
                  iconType="line"
                />
              )}

              {dataKeys.map((key, index) => (
                <Line
                  key={key}
                  type={smooth ? 'monotone' : 'linear'}
                  dataKey={key}
                  stroke={colors[index % colors.length]}
                  strokeWidth={chartConfig.strokeWidth}
                  dot={
                    showDots
                      ? {
                          fill: colors[index % colors.length],
                          r: chartConfig.dotRadius,
                          strokeWidth: 2,
                          stroke: '#000',
                        }
                      : false
                  }
                  activeDot={{
                    r: 6,
                    fill: colors[index % colors.length],
                    stroke: '#000',
                    strokeWidth: 2,
                  }}
                  isAnimationActive={true}
                  animationDuration={chartConfig.animationDuration}
                  animationBegin={chartConfig.lineFadeInDelay + (index * 300)}
                  animationEasing={chartConfig.animationEasing}
                  fill={showArea ? `url(#lineGradient-${index})` : 'none'}
                  name={key}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </AnimatePresence>
    </ChartContainer>
  );
}
