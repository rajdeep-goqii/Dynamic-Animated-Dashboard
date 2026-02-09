import { useState } from 'react';
import { motion } from 'framer-motion';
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
import { ExportButton } from '../ui/ExportButton';
import { ExportFormat } from '../../lib/export';
import { useUIStore } from '../../store/uiStore';

interface AnimatedLineChartProps {
  data: ChartDataPoint[];
  height?: number;
  enableExport?: boolean;
  exportFilename?: string;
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
    <motion.div 
      className="glass-card px-4 py-3 shadow-xl border border-white/20 backdrop-blur-md bg-[#1A1A1A]/90"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ stiffness: 300, damping: 30 }}
    >
      {label && (
        <p className="text-sm font-medium text-[#FFD23F] mb-2">
          {label}
        </p>
      )}
      <div className="space-y-1">
        {payload.map((entry, index: number) => (
          <motion.div 
            key={`tooltip-${index}`} 
            className="flex items-center gap-2"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ stiffness: 300, damping: 30, delay: index * 0.05 }}
          >
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-xs text-[#FFD23F]">{entry.name}:</span>
            <span className="text-sm font-semibold text-white ml-auto">
              {entry.value}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export function AnimatedLineChart({ 
  data, 
  height = 300, 
  enableExport = true,
  exportFilename = 'line-chart-data'
}: AnimatedLineChartProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { showToast } = useUIStore();

  const handleExport = (format: ExportFormat) => {
    showToast('success', `Data exported successfully as ${format.toUpperCase()}`);
  };

  return (
    <div className="relative">
      {enableExport && (
        <div className="absolute top-0 right-0 z-10">
          <ExportButton
            data={data}
            filename={exportFilename}
            onExport={handleExport}
            variant="ghost"
            size="sm"
          />
        </div>
      )}
      <ResponsiveContainer width="100%" height={height}>
      <LineChart 
        data={data}
        onMouseMove={(state) => {
          if (state.isTooltipActive && typeof state.activeTooltipIndex === 'number') {
            setActiveIndex(state.activeTooltipIndex);
          }
        }}
        onMouseLeave={() => setActiveIndex(null)}
      >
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
        <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255, 107, 53, 0.3)', strokeWidth: 2 }} />
        <Line
          type="monotone"
          dataKey="value"
          stroke={activeIndex !== null ? '#FF8C42' : '#FF6B35'}
          strokeWidth={activeIndex !== null ? 3 : 2}
          isAnimationActive={true}
          animationDuration={1500}
          animationBegin={0}
          dot={{ 
            fill: '#FF6B35', 
            r: 4,
            style: { transition: 'all 0.3s ease' }
          }}
          activeDot={{ 
            r: 6, 
            fill: '#FF8C42',
            style: { 
              filter: 'drop-shadow(0 0 8px rgba(255, 107, 53, 0.8))',
            }
          }}
        />
      </LineChart>
    </ResponsiveContainer>
    </div>
  );
}
