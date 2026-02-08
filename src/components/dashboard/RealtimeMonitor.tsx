import { useEffect, useRef } from 'react';
import { Play, Pause, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useRealtimeMonitorStore } from '../../store/realtimeMonitorStore';

export interface RealtimeMonitorProps {
  className?: string;
  updateInterval?: number;
}

export const RealtimeMonitor = ({
  className = '',
  updateInterval = 1000,
}: RealtimeMonitorProps) => {
  const { data, isPlaying, currentValue, addDataPoint, togglePlayPause, clearData } =
    useRealtimeMonitorStore();
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = window.setInterval(() => {
        const newValue = Math.floor(Math.random() * 100);
        const newPoint = {
          timestamp: Date.now(),
          value: newValue,
        };
        addDataPoint(newPoint);
      }, updateInterval);
    } else {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isPlaying, updateInterval, addDataPoint]);

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return `${date.getHours().toString().padStart(2, '0')}:${date
      .getMinutes()
      .toString()
      .padStart(2, '0')}:${date.getSeconds().toString().padStart(2, '0')}`;
  };

  const chartData = data.map((point) => ({
    time: formatTime(point.timestamp),
    value: point.value,
  }));

  return (
    <div
      className={`glass-card p-6 border border-fire/20 ${className}`}
      data-custom-cursor-mount
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-bold gradient-text">Real-Time Monitor</h2>
          <div className="flex items-center gap-2">
            {isPlaying && (
              <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse-glow" />
            )}
            <span className="text-sm text-white/60">
              {isPlaying ? 'Live' : 'Paused'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={togglePlayPause}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors fire-glow"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 text-fire" />
            ) : (
              <Play className="w-5 h-5 text-fire" />
            )}
          </button>
          <button
            onClick={clearData}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors fire-glow"
            aria-label="Clear data"
          >
            <Trash2 className="w-5 h-5 text-fire" />
          </button>
        </div>
      </div>

      <div className="mb-6">
        <div className="text-sm text-white/60 mb-2">Current Value</div>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentValue}
            initial={{ scale: 1.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="text-4xl font-bold text-fire"
          >
            {currentValue}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="h-64 w-full">
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
              <XAxis
                dataKey="time"
                stroke="rgba(255, 255, 255, 0.6)"
                style={{ fontSize: '12px' }}
                tick={{ fill: 'rgba(255, 255, 255, 0.6)' }}
              />
              <YAxis
                stroke="rgba(255, 255, 255, 0.6)"
                style={{ fontSize: '12px' }}
                tick={{ fill: 'rgba(255, 255, 255, 0.6)' }}
                domain={[0, 100]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(15, 15, 15, 0.95)',
                  border: '1px solid rgba(255, 107, 53, 0.3)',
                  borderRadius: '8px',
                  color: '#fff',
                }}
                labelStyle={{ color: '#FF6B35' }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#FF6B35"
                strokeWidth={2}
                dot={false}
                isAnimationActive={true}
                animationDuration={300}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-full text-white/40">
            <p>Waiting for data...</p>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-white/40">
        <span>Data Points: {data.length}</span>
        <span>Update Rate: {updateInterval}ms</span>
      </div>
    </div>
  );
};
