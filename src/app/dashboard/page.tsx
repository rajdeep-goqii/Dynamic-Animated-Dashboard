'use client';

import { motion } from 'framer-motion';
import { DollarSign, Users, TrendingUp, ArrowUpRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { generateTimeSeriesData, generateCategoryData, generateMultiSeriesData } from '../../lib/mockData';
import { format } from 'date-fns';
import { MetricsGrid, ChartsGrid } from '../../components/layout';
import { ParallaxSection } from '../../components/animations/ParallaxSection';
import { Scene3D, ParticleSystem } from '../../components/three';
import { useUIStore } from '../../store/uiStore';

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

interface MetricCardProps {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  change: number;
  icon: React.ComponentType<{ className?: string }>;
  delay?: number;
}

function MetricCard({ label, value, prefix = '', suffix = '', change, icon: Icon, delay = 0 }: MetricCardProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    const duration = 2000;
    const startValue = 0;
    const endValue = value;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentCount = startValue + (endValue - startValue) * easeOutQuart;

      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    const timer = setTimeout(() => {
      requestAnimationFrame(animate);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  const formatValue = (val: number) => {
    if (suffix === '%') {
      return val.toFixed(1);
    }
    if (prefix === '$') {
      return val.toLocaleString('en-US', { maximumFractionDigits: 0 });
    }
    return val.toLocaleString('en-US', { maximumFractionDigits: 0 });
  };

  return (
    <motion.div
      variants={item}
      className="glass-card p-6 fire-glow"
      data-custom-cursor-mount
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-white/60 text-sm font-medium mb-1">{label}</p>
          <p className="text-3xl font-bold text-white mb-2">
            {prefix}{formatValue(count)}{suffix}
          </p>
          <div className="flex items-center gap-1">
            <ArrowUpRight
              className={`w-4 h-4 ${change >= 0 ? 'text-green-500' : 'text-red-500 rotate-90'}`}
            />
            <span
              className={`text-sm font-medium ${change >= 0 ? 'text-green-500' : 'text-red-500'}`}
            >
              {change >= 0 ? '+' : ''}{change}%
            </span>
            <span className="text-white/40 text-sm ml-1">vs last month</span>
          </div>
        </div>
        <div className="p-3 rounded-lg bg-fire/10 border border-fire/20">
          <Icon className="w-6 h-6 text-fire" />
        </div>
      </div>
    </motion.div>
  );
}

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

export default function DashboardPage() {
  const particlesEnabled = useUIStore((state) => state.particlesEnabled);
  
  const revenueData = generateMultiSeriesData(
    ['Revenue', 'Target'],
    {
      points: 12,
      startValue: 45000,
      trend: 'up',
      volatility: 0.15,
      startDate: new Date(new Date().setMonth(new Date().getMonth() - 11)),
      interval: 'month',
    }
  ).map((point) => ({
    name: format(new Date(point.timestamp || 0), 'MMM'),
    Revenue: point.secondary?.['Revenue'] || 0,
    Target: point.secondary?.['Target'] || 0,
  }));

  const categoryData = generateCategoryData({
    categories: ['Product', 'Service', 'Subscription', 'Licensing', 'Support'],
    minValue: 5000,
    maxValue: 35000,
  });

  const areaData = generateTimeSeriesData({
    points: 30,
    startValue: 25000,
    trend: 'up',
    volatility: 0.1,
    startDate: new Date(new Date().setDate(new Date().getDate() - 29)),
    interval: 'day',
  }).map((point) => ({
    name: format(new Date(point.timestamp), 'MMM d'),
    value: point.value,
  }));

  const donutData = [
    { name: 'Direct', value: 4500, color: '#FF6B35' },
    { name: 'Organic', value: 3200, color: '#FF8C42' },
    { name: 'Referral', value: 2100, color: '#EF4444' },
    { name: 'Social', value: 1800, color: '#F97316' },
    { name: 'Email', value: 1400, color: '#FB923C' },
  ];

  const metrics = [
    {
      label: 'Total Revenue',
      value: 248500,
      prefix: '$',
      change: 12.5,
      icon: DollarSign,
    },
    {
      label: 'Active Users',
      value: 14250,
      change: 8.2,
      icon: Users,
    },
    {
      label: 'Conversion Rate',
      value: 3.8,
      suffix: '%',
      change: 2.4,
      icon: TrendingUp,
    },
    {
      label: 'Growth Rate',
      value: 24.7,
      suffix: '%',
      change: 5.1,
      icon: ArrowUpRight,
    },
  ];

  return (
    <div className="min-h-screen bg-shadow-dark relative">
      {particlesEnabled && (
        <div className="fixed inset-0 z-0 pointer-events-none">
          <Scene3D camera={{ position: [0, 0, 10], fov: 75 }}>
            <ParticleSystem />
          </Scene3D>
        </div>
      )}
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
              Dashboard Overview
            </motion.h1>
            <motion.p
              className="text-xl text-white/60 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Real-time analytics and insights for your business performance
            </motion.p>
          </motion.section>
        </ParallaxSection>

        <ParallaxSection speed={50}>
          <motion.section
            variants={container}
            initial="hidden"
            animate="show"
            className="mb-12"
          >
            <MetricsGrid>
              {metrics.map((metric, index) => (
                <MetricCard
                  key={metric.label}
                  {...metric}
                  delay={index * 100}
                />
              ))}
            </MetricsGrid>
          </motion.section>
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
                  Revenue Trends
                </h2>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis
                      dataKey="name"
                      stroke="rgba(255,255,255,0.5)"
                      style={{ fontSize: '12px' }}
                    />
                    <YAxis
                      stroke="rgba(255,255,255,0.5)"
                      style={{ fontSize: '12px' }}
                      tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend
                      wrapperStyle={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)' }}
                    />
                    <Line
                      type="monotone"
                      dataKey="Revenue"
                      stroke="#FF6B35"
                      strokeWidth={3}
                      dot={{ fill: '#FF6B35', r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="Target"
                      stroke="#EF4444"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={{ fill: '#EF4444', r: 3 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </motion.div>

              <motion.div variants={item} className="glass-card p-6" data-custom-cursor-mount>
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <span className="w-1 h-6 bg-fire rounded-full" />
                  Revenue by Category
                </h2>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={categoryData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis
                      dataKey="name"
                      stroke="rgba(255,255,255,0.5)"
                      style={{ fontSize: '12px' }}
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
                  Daily Performance
                </h2>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={areaData}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#FF6B35" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#FF6B35" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis
                      dataKey="name"
                      stroke="rgba(255,255,255,0.5)"
                      style={{ fontSize: '12px' }}
                      interval="preserveStartEnd"
                      minTickGap={30}
                    />
                    <YAxis
                      stroke="rgba(255,255,255,0.5)"
                      style={{ fontSize: '12px' }}
                      tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#FF6B35"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorValue)"
                      name="Revenue"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </motion.div>

              <motion.div variants={item} className="glass-card p-6" data-custom-cursor-mount>
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <span className="w-1 h-6 bg-fire rounded-full" />
                  Traffic Sources
                </h2>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={donutData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {donutData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend
                      wrapperStyle={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)' }}
                      iconType="circle"
                    />
                  </PieChart>
                </ResponsiveContainer>
              </motion.div>
            </ChartsGrid>
          </motion.section>
        </ParallaxSection>
      </div>
    </div>
  );
}
