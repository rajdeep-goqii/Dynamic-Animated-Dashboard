'use client';

import { motion } from 'framer-motion';
import { TrendingUp, BarChart3, PieChart as PieChartIcon, Activity } from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { generateTimeSeriesData, generateMultiSeriesData } from '../../lib/mockData';
import { format } from 'date-fns';
import { ChartsGrid } from '../../components/layout';
import { ParallaxSection } from '../../components/animations/ParallaxSection';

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

interface TooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number | string;
    color: string;
  }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: TooltipProps) {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="glass-card p-3 border-fire/30">
      <p className="text-white/60 text-xs mb-1">{label}</p>
      {payload.map((entry, index) => (
        <div key={index} className="flex items-center gap-2">
          <div
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-white text-sm font-medium">
            {entry.name}: {typeof entry.value === 'number' ? entry.value.toLocaleString() : entry.value}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function AnalyticsPage() {
  const userGrowthData = generateMultiSeriesData(
    ['Active Users', 'New Users', 'Returning Users'],
    {
      points: 30,
      startValue: 15000,
      trend: 'up',
      volatility: 0.12,
      startDate: new Date(new Date().setDate(new Date().getDate() - 29)),
      interval: 'day',
    }
  ).map((point) => ({
    name: format(new Date(point.timestamp || 0), 'MMM d'),
    'Active Users': point.secondary?.['Active Users'] || 0,
    'New Users': point.secondary?.['New Users'] || 0,
    'Returning Users': point.secondary?.['Returning Users'] || 0,
  }));

  const conversionData = generateTimeSeriesData({
    points: 12,
    startValue: 3.5,
    trend: 'up',
    volatility: 0.2,
    startDate: new Date(new Date().setMonth(new Date().getMonth() - 11)),
    interval: 'month',
  }).map((point) => ({
    name: format(new Date(point.timestamp), 'MMM'),
    rate: Number(point.value.toFixed(2)),
  }));

  const revenueAnalytics = generateTimeSeriesData({
    points: 24,
    startValue: 45000,
    trend: 'up',
    volatility: 0.15,
    startDate: new Date(new Date().setMonth(new Date().getMonth() - 23)),
    interval: 'month',
  }).map((point) => ({
    name: format(new Date(point.timestamp), 'MMM yy'),
    value: point.value,
  }));

  const engagementData = generateMultiSeriesData(
    ['Page Views', 'Sessions', 'Interactions'],
    {
      points: 14,
      startValue: 25000,
      trend: 'up',
      volatility: 0.1,
      startDate: new Date(new Date().setDate(new Date().getDate() - 13)),
      interval: 'day',
    }
  ).map((point) => ({
    name: format(new Date(point.timestamp || 0), 'MMM d'),
    'Page Views': point.secondary?.['Page Views'] || 0,
    'Sessions': point.secondary?.['Sessions'] || 0,
    'Interactions': point.secondary?.['Interactions'] || 0,
  }));

  return (
    <div className="min-h-screen bg-shadow-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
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
              Advanced Analytics
            </motion.h1>
            <motion.p
              className="text-xl text-white/60 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Deep dive into your data with comprehensive analytics and insights
            </motion.p>
          </motion.section>
        </ParallaxSection>

        <ParallaxSection speed={50}>
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          >
            {[
              { label: 'Total Users', value: '14.2K', icon: Activity, trend: '+12.5%' },
              { label: 'Conversion Rate', value: '3.8%', icon: TrendingUp, trend: '+2.4%' },
              { label: 'Avg. Session', value: '4.2m', icon: BarChart3, trend: '+8.1%' },
              { label: 'Engagement', value: '68%', icon: PieChartIcon, trend: '+5.3%' },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  variants={item}
                  className="glass-card p-6 fire-glow"
                  data-custom-cursor-mount
                >
                  <div className="flex items-center justify-between mb-4">
                    <Icon className="w-8 h-8 text-fire" />
                    <span className="text-green-500 text-sm font-semibold">{stat.trend}</span>
                  </div>
                  <p className="text-white/60 text-sm mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-white">{stat.value}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </ParallaxSection>

        <ParallaxSection speed={80}>
          <motion.section
            variants={container}
            initial="hidden"
            animate="show"
            className="mb-6"
          >
            <ChartsGrid>
              <motion.div variants={item} className="glass-card p-6" data-custom-cursor-mount>
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <span className="w-1 h-6 bg-fire rounded-full" />
                  User Growth Analytics
                </h2>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={userGrowthData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis
                      dataKey="name"
                      stroke="rgba(255,255,255,0.5)"
                      style={{ fontSize: '12px' }}
                      interval="preserveStartEnd"
                    />
                    <YAxis
                      stroke="rgba(255,255,255,0.5)"
                      style={{ fontSize: '12px' }}
                      tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend
                      wrapperStyle={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)' }}
                    />
                    <Line
                      type="monotone"
                      dataKey="Active Users"
                      stroke="#FF6B35"
                      strokeWidth={3}
                      dot={{ fill: '#FF6B35', r: 3 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="New Users"
                      stroke="#EF4444"
                      strokeWidth={2}
                      dot={{ fill: '#EF4444', r: 3 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="Returning Users"
                      stroke="#F97316"
                      strokeWidth={2}
                      dot={{ fill: '#F97316', r: 3 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </motion.div>

              <motion.div variants={item} className="glass-card p-6" data-custom-cursor-mount>
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <span className="w-1 h-6 bg-fire rounded-full" />
                  Conversion Rate Trends
                </h2>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={conversionData}>
                    <defs>
                      <linearGradient id="conversionGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#FF6B35" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#FF6B35" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis
                      dataKey="name"
                      stroke="rgba(255,255,255,0.5)"
                      style={{ fontSize: '12px' }}
                    />
                    <YAxis
                      stroke="rgba(255,255,255,0.5)"
                      style={{ fontSize: '12px' }}
                      tickFormatter={(value) => `${value}%`}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="rate"
                      stroke="#FF6B35"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#conversionGradient)"
                      name="Conversion Rate"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </motion.div>

              <motion.div variants={item} className="glass-card p-6" data-custom-cursor-mount>
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <span className="w-1 h-6 bg-fire rounded-full" />
                  Revenue Analytics (2Y)
                </h2>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={revenueAnalytics}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis
                      dataKey="name"
                      stroke="rgba(255,255,255,0.5)"
                      style={{ fontSize: '12px' }}
                      interval="preserveStartEnd"
                    />
                    <YAxis
                      stroke="rgba(255,255,255,0.5)"
                      style={{ fontSize: '12px' }}
                      tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="value" fill="#FF6B35" radius={[8, 8, 0, 0]} name="Revenue" />
                  </BarChart>
                </ResponsiveContainer>
              </motion.div>

              <motion.div variants={item} className="glass-card p-6" data-custom-cursor-mount>
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <span className="w-1 h-6 bg-fire rounded-full" />
                  Engagement Metrics
                </h2>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={engagementData}>
                    <defs>
                      <linearGradient id="pageViewsGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#FF6B35" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#FF6B35" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="sessionsGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#EF4444" stopOpacity={0.6} />
                        <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="interactionsGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#F97316" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#F97316" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis
                      dataKey="name"
                      stroke="rgba(255,255,255,0.5)"
                      style={{ fontSize: '12px' }}
                      interval="preserveStartEnd"
                    />
                    <YAxis
                      stroke="rgba(255,255,255,0.5)"
                      style={{ fontSize: '12px' }}
                      tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend
                      wrapperStyle={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)' }}
                    />
                    <Area
                      type="monotone"
                      dataKey="Page Views"
                      stroke="#FF6B35"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#pageViewsGradient)"
                    />
                    <Area
                      type="monotone"
                      dataKey="Sessions"
                      stroke="#EF4444"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#sessionsGradient)"
                    />
                    <Area
                      type="monotone"
                      dataKey="Interactions"
                      stroke="#F97316"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#interactionsGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </motion.div>
            </ChartsGrid>
          </motion.section>
        </ParallaxSection>
      </div>
    </div>
  );
}
