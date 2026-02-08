import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { ChartDataPoint } from '../../types/dashboard';

interface AnimatedLineChartProps {
  data: ChartDataPoint[];
  height?: number;
}

interface TooltipProps {
  active?: boolean;
  payload?: Array<{
    value: number;
    name: string;
    color: string;
  }>;
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: TooltipProps) => {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  return (
    <div className="glass-card px-4 py-3 shadow-xl border border-white/20 backdrop-blur-md bg-[#1A1A1A]/90">
      {label && (
        <p className="text-sm font-medium text-[#FFD23F] mb-2">
          {label}
        </p>
      )}
      <div className="space-y-1">
        {payload.map((entry, index: number) => (
          <div key={`tooltip-${index}`} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-xs text-[#FFD23F]">{entry.name}:</span>
            <span className="text-sm font-semibold text-white ml-auto">
              {entry.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export function AnimatedLineChart({ data, height = 300 }: AnimatedLineChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data}>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="rgba(255, 107, 53, 0.1)"
        />
        <XAxis
          dataKey="name"
          tick={{ fill: '#FFD23F' }}
          axisLine={{ stroke: 'rgba(255, 107, 53, 0.1)' }}
        />
        <YAxis
          tick={{ fill: '#FFD23F' }}
          axisLine={{ stroke: 'rgba(255, 107, 53, 0.1)' }}
        />
        <Tooltip content={<CustomTooltip />} />
        <Line
          type="monotone"
          dataKey="value"
          stroke="#FF6B35"
          strokeWidth={2}
          isAnimationActive={true}
          animationDuration={1500}
          animationBegin={0}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
