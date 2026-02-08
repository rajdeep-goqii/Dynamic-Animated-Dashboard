import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { ChartContainer } from './ChartContainer';
import { CustomTooltip } from './CustomTooltip';
import { PieChartProps } from '../../types/chart';
import { cn } from '../../lib/utils';

const CHART_COLORS = {
  primary: '#FF6B35',
  secondary: '#4A9EFF',
  tertiary: '#A855F7',
  quaternary: '#10B981',
};

interface CustomLabelProps {
  cx: number;
  cy: number;
  midAngle?: number;
  innerRadius: number;
  outerRadius: number;
  percent?: number;
  index: number;
}

const RADIAN = Math.PI / 180;

const renderCustomLabel = ({
  cx,
  cy,
  midAngle = 0,
  innerRadius,
  outerRadius,
  percent = 0,
}: CustomLabelProps) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  if (percent < 0.05) return null;

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor={x > cx ? 'start' : 'end'}
      dominantBaseline="central"
      className="text-xs font-semibold"
      style={{ textShadow: '0 0 4px rgba(0, 0, 0, 0.8)' }}
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

export function AnimatedDonutChart({
  data,
  config,
  className,
  loading = false,
  error = null,
  innerRadius = 60,
  outerRadius = 100,
  startAngle = 90,
  endAngle = 450,
  showLabels = true,
  showPercentage = true,
}: PieChartProps) {
  const chartConfig = useMemo(
    () => ({
      animationDuration: config?.animation?.timing.duration || 1800,
      animationBegin: config?.animation?.timing.delay || 0,
      height: config?.dimensions?.height || 400,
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

  const chartData = useMemo(() => {
    return data.map((item) => ({
      name: item.name,
      value: typeof item.value === 'number' ? item.value : parseFloat(item.value as string) || 0,
    }));
  }, [data]);

  const total = useMemo(() => {
    return chartData.reduce((sum, item) => sum + item.value, 0);
  }, [chartData]);

  return (
    <ChartContainer
      className={cn('min-h-[300px]', className)}
      loading={loading}
      error={error}
      title={config?.dimensions?.height ? undefined : 'Donut Chart'}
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
            <PieChart>
              <defs>
                {colors.map((color, index) => (
                  <linearGradient
                    key={`donutGradient-${index}`}
                    id={`donutGradient-${index}`}
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                  >
                    <stop offset="0%" stopColor={color} stopOpacity={1} />
                    <stop offset="100%" stopColor={color} stopOpacity={0.7} />
                  </linearGradient>
                ))}
              </defs>

              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={innerRadius}
                outerRadius={outerRadius}
                startAngle={startAngle}
                endAngle={endAngle}
                paddingAngle={2}
                dataKey="value"
                label={showLabels && showPercentage ? renderCustomLabel : false}
                labelLine={false}
                isAnimationActive={true}
                animationBegin={chartConfig.animationBegin}
                animationDuration={chartConfig.animationDuration}
                animationEasing="ease-out"
              >
                {chartData.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={`url(#donutGradient-${index % colors.length})`}
                    stroke="rgba(0, 0, 0, 0.5)"
                    strokeWidth={2}
                    className="transition-opacity hover:opacity-80"
                  />
                ))}
              </Pie>

              <Tooltip
                content={
                  <CustomTooltip
                    formatter={(value, name) => {
                      const percentage = ((value / total) * 100).toFixed(1);
                      return [`${value} (${percentage}%)`, name];
                    }}
                  />
                }
                animationDuration={300}
                animationEasing="ease-out"
              />

              {config?.legend?.show !== false && (
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  wrapperStyle={{ color: 'rgba(255, 255, 255, 0.7)' }}
                  iconType="circle"
                  formatter={(value) => {
                    const item = chartData.find((d) => d.name === value);
                    if (item) {
                      const percentage = ((item.value / total) * 100).toFixed(1);
                      return `${value} (${percentage}%)`;
                    }
                    return value;
                  }}
                />
              )}
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </AnimatePresence>
    </ChartContainer>
  );
}
