import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
} from 'recharts';
import { ChartContainer } from './ChartContainer';
import { CustomTooltip } from './CustomTooltip';
import { BarChartProps } from '../../types/chart';
import { cn } from '../../lib/utils';

const CHART_COLORS = {
  primary: '#FF6B35',
  secondary: '#4A9EFF',
  tertiary: '#A855F7',
  quaternary: '#10B981',
};

export function AnimatedBarChart({
  data,
  config,
  className,
  loading = false,
  error = null,
  stacked = false,
  barSize,
  barGap = 4,
  barCategoryGap = 20,
}: BarChartProps) {
  const chartConfig = useMemo(
    () => ({
      animationDuration: config?.animation?.timing.duration || 1500,
      animationBegin: config?.animation?.timing.delay || 0,
      height: config?.dimensions?.height || 400,
      margin: config?.dimensions?.margin || { top: 20, right: 30, left: 20, bottom: 5 },
      staggerDelay: config?.animation?.stagger || 80,
      barGrowDelay: 200,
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
      (key) => key !== 'name' && key !== 'category' && key !== 'timestamp'
    );
  }, [data]);

  const formatXAxis = (value: string) => {
    if (config?.xAxis?.tickFormat) {
      return config.xAxis.tickFormat(value);
    }
    return value;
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
      title={config?.dimensions?.height ? undefined : 'Bar Chart'}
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
            <BarChart
              data={data}
              margin={chartConfig.margin}
              barGap={barGap}
              barCategoryGap={barCategoryGap}
            >
              <defs>
                {colors.map((color, index) => (
                  <linearGradient
                    key={`barGradient-${index}`}
                    id={`barGradient-${index}`}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor={color} stopOpacity={0.9} />
                    <stop offset="100%" stopColor={color} stopOpacity={0.6} />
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
                dataKey="name"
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
                content={<CustomTooltip />}
                cursor={{ fill: 'rgba(255, 107, 53, 0.1)' }}
                animationDuration={300}
                animationEasing="ease-out"
              />

              {config?.legend?.show !== false && dataKeys.length > 1 && (
                <Legend
                  wrapperStyle={{ color: 'rgba(255, 255, 255, 0.7)' }}
                  iconType="rect"
                />
              )}

              {dataKeys.map((key, keyIndex) => (
                <Bar
                  key={key}
                  dataKey={key}
                  fill={`url(#barGradient-${keyIndex})`}
                  radius={[8, 8, 0, 0]}
                  maxBarSize={barSize || 50}
                  isAnimationActive={true}
                  animationDuration={chartConfig.animationDuration}
                  animationBegin={chartConfig.barGrowDelay + (keyIndex * chartConfig.staggerDelay)}
                  animationEasing="ease-out"
                  stackId={stacked ? 'stack' : undefined}
                  name={key}
                >
                  {data.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={`url(#barGradient-${keyIndex})`}
                      className="transition-opacity hover:opacity-80"
                    />
                  ))}
                </Bar>
              ))}
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </AnimatePresence>
    </ChartContainer>
  );
}
