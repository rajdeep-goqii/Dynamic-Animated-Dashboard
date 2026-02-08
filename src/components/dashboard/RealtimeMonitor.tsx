import { useEffect, useRef } from 'react';
import { Play, Pause, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useDashboardStore } from '../../store/dashboardStore';
import { generateRealtimeDataPoint } from '../../lib/mockData';
import { AnimatedLineChart } from '../charts/AnimatedLineChart';
import Button from '../ui/Button';

export interface RealtimeMonitorProps {
  className?: string;
}

export const RealtimeMonitor = ({ className = '' }: RealtimeMonitorProps) => {
  const { dataPoints, isPlaying, addDataPoint, clearData, togglePlayPause } = useDashboardStore();
  const intervalRef = useRef<number | null>(null);
  const latestValue = dataPoints.length > 0 ? dataPoints[dataPoints.length - 1].value : 0;

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = window.setInterval(() => {
        const newDataPoint = generateRealtimeDataPoint();
        addDataPoint(newDataPoint);
      }, 1000);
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
  }, [isPlaying, addDataPoint]);

  const chartData = dataPoints.map((point) => ({
    name: new Date(point.timestamp).toLocaleTimeString(),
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
          {isPlaying && (
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm text-white/60">Streaming</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button
            onClick={togglePlayPause}
            variant="secondary"
            size="sm"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </Button>
          <Button
            onClick={clearData}
            variant="ghost"
            size="sm"
            aria-label="Clear data"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="mb-6">
        <div className="text-sm text-white/60 mb-2">Current Value</div>
        <motion.div
          key={latestValue}
          animate={{ scale: [1.2, 1] }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="text-4xl font-bold text-fire"
        >
          {latestValue.toFixed(2)}
        </motion.div>
      </div>

      <div className="h-64 w-full">
        {dataPoints.length > 0 ? (
          <AnimatedLineChart data={chartData} height={256} />
        ) : (
          <div className="flex items-center justify-center h-full text-white/40">
            <p>Waiting for data...</p>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-white/40">
        <span>Data Points: {dataPoints.length}</span>
        <span>Update Rate: 1000ms</span>
      </div>
    </div>
  );
};
