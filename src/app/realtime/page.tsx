'use client';

import { motion } from 'framer-motion';
import { Activity, Zap, Database, Radio } from 'lucide-react';
import { RealtimeMonitor, AIInsightsPanel, AIInsightsFAB, MetricCard } from '@/components/dashboard';
import { ParallaxSection } from '@/components/animations/ParallaxSection';
import { useDashboardStore } from '@/store/dashboardStore';
import { useMemo } from 'react';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

const float = {
  y: [0, -10, 0],
  transition: {
    duration: 3,
    repeat: Infinity,
  },
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function RealtimePage() {
  const { dataPoints, isPlaying } = useDashboardStore();

  const metrics = useMemo(() => {
    const latestValue = dataPoints.length > 0 ? dataPoints[dataPoints.length - 1].value : 0;
    const previousValue = dataPoints.length > 1 ? dataPoints[dataPoints.length - 2].value : latestValue;
    const avgValue = dataPoints.length > 0
      ? dataPoints.reduce((sum, point) => sum + point.value, 0) / dataPoints.length
      : 0;
    
    const changePercent = previousValue !== 0
      ? ((latestValue - previousValue) / previousValue) * 100
      : 0;
    
    const avgChange = avgValue !== 0
      ? ((latestValue - avgValue) / avgValue) * 100
      : 0;

    const volatility = dataPoints.length > 2
      ? Math.max(...dataPoints.map(point => point.value)) - Math.min(...dataPoints.map(point => point.value))
      : 0;

    return [
      {
        label: 'Current Value',
        value: latestValue,
        change: changePercent,
        trend: changePercent > 0 ? 'up' as const : changePercent < 0 ? 'down' as const : 'neutral' as const,
        icon: Activity,
        decimals: 2,
      },
      {
        label: 'Average',
        value: avgValue,
        change: avgChange,
        trend: avgChange > 0 ? 'up' as const : avgChange < 0 ? 'down' as const : 'neutral' as const,
        icon: Database,
        decimals: 2,
      },
      {
        label: 'Data Points',
        value: dataPoints.length,
        change: 0,
        trend: 'neutral' as const,
        icon: Radio,
        decimals: 0,
      },
      {
        label: 'Volatility',
        value: volatility,
        change: 0,
        trend: 'neutral' as const,
        icon: Zap,
        decimals: 2,
      },
    ];
  }, [dataPoints]);

  return (
    <div className="min-h-screen bg-shadow-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <ParallaxSection speed={30}>
          <motion.section
            initial="hidden"
            animate="show"
            variants={fadeInUp}
            className="mb-16 text-center"
          >
            <motion.h1
              className="text-5xl md:text-6xl lg:text-7xl font-bold gradient-text mb-6"
              animate={float}
            >
              Real-Time Monitor
            </motion.h1>
            <motion.p
              className="text-xl text-white/60 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Live data streaming and analytics dashboard with AI-powered insights
            </motion.p>
            {isPlaying && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-6 inline-flex items-center gap-3 px-4 py-2 rounded-full glass-card border border-green-500/30"
              >
                <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm text-white/80 font-medium">Live Streaming</span>
              </motion.div>
            )}
          </motion.section>
        </ParallaxSection>

        <ParallaxSection speed={50}>
          <motion.section
            variants={container}
            initial="hidden"
            animate="show"
            className="mb-12"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {metrics.map((metric) => (
                <motion.div key={metric.label} variants={item}>
                  <MetricCard {...metric} />
                </motion.div>
              ))}
            </div>
          </motion.section>
        </ParallaxSection>

        <ParallaxSection speed={80}>
          <motion.section
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-12"
          >
            <RealtimeMonitor className="w-full" />
          </motion.section>
        </ParallaxSection>

        <ParallaxSection speed={100}>
          <motion.section
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mb-12"
          >
            <div className="glass-card p-6 border border-fire/20" data-custom-cursor-mount>
              <h2 className="text-2xl font-bold gradient-text mb-4">About Real-Time Monitoring</h2>
              <div className="space-y-4 text-white/70">
                <p>
                  This page demonstrates real-time data streaming capabilities with live chart updates,
                  dynamic metric calculations, and AI-powered insights.
                </p>
                <p>
                  Click the <span className="text-fire font-semibold">Play/Pause</span> button to control
                  data streaming. Use the <span className="text-fire font-semibold">AI Insights</span> button
                  in the bottom-right corner to access intelligent recommendations.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                  <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                    <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
                      <Activity className="w-4 h-4 text-fire" />
                      Live Updates
                    </h3>
                    <p className="text-sm text-white/60">
                      Data streams every second with smooth animations and GPU-accelerated rendering
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                    <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
                      <Zap className="w-4 h-4 text-fire" />
                      Performance
                    </h3>
                    <p className="text-sm text-white/60">
                      Optimized for 60fps with efficient data management and automatic cleanup
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>
        </ParallaxSection>
      </div>

      <AIInsightsPanel />
      <AIInsightsFAB />
    </div>
  );
}
