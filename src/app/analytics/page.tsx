'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Download,
  Calendar,
  Filter,
  TrendingUp,
  BarChart3,
  LineChart as LineChartIcon,
  Activity,
  FileJson,
  FileText,
  RefreshCw,
  Zap,
} from 'lucide-react';
import {
  ComposedChart,
  Line,
  Bar,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
  ScatterChart,
  Scatter,
} from 'recharts';
import { format as formatDate, subDays } from 'date-fns';
import { PredictiveChart } from '@/components/charts';
import { generateTimeSeriesData, generateMultiSeriesData, generateCategoryData } from '@/lib/mockData';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { useUIStore } from '@/store/uiStore';
import { Scene3D, ParticleSystem } from '@/components/three';
import { ParallaxSection } from '@/components/animations/ParallaxSection';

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

interface TooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number | string;
    color: string;
    dataKey: string;
  }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: TooltipProps) {
  if (!active || !payload || !payload.length) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card p-3 border-fire/30"
    >
      <p className="text-white/60 text-xs mb-2">{label}</p>
      {payload.map((entry, index) => (
        <div key={index} className="flex items-center gap-2 mb-1">
          <div
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-white text-sm font-medium">
            {entry.name}: {typeof entry.value === 'number' ? entry.value.toLocaleString() : entry.value}
          </span>
        </div>
      ))}
    </motion.div>
  );
}

type DateRange = '7d' | '30d' | '90d' | 'custom';
type DataCategory = 'all' | 'revenue' | 'users' | 'engagement' | 'performance';
type ExportFormat = 'json' | 'csv';

export default function AnalyticsPage() {
  const particlesEnabled = useUIStore((state) => state.particlesEnabled);
  const showToast = useUIStore((state) => state.showToast);
  
  const [dateRange, setDateRange] = useState<DateRange>('30d');
  const [category, setCategory] = useState<DataCategory>('all');
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const getDateRangeDays = (): number => {
    switch (dateRange) {
      case '7d': return 7;
      case '30d': return 30;
      case '90d': return 90;
      case 'custom': return 30;
      default: return 30;
    }
  };

  const days = getDateRangeDays();
  
  const predictiveData = useMemo(() => 
    generateTimeSeriesData({
      points: days,
      startValue: 45000,
      trend: 'up',
      volatility: 0.12,
      startDate: subDays(new Date(), days),
      interval: 'day',
    }),
    [days]
  );

  const comparisonData = useMemo(() => 
    generateMultiSeriesData(
      ['Revenue', 'Target', 'Forecast'],
      {
        points: days,
        startValue: 40000,
        trend: 'up',
        volatility: 0.15,
        startDate: subDays(new Date(), days),
        interval: 'day',
      }
    ).map((point) => ({
      date: formatDate(new Date(point.timestamp || 0), 'MMM dd'),
      Revenue: point.secondary?.['Revenue'] || 0,
      Target: point.secondary?.['Target'] || 0,
      Forecast: point.secondary?.['Forecast'] || 0,
    })),
    [days]
  );

  const heatmapData = useMemo(() => {
    const metrics = ['Revenue', 'Users', 'Engagement', 'Performance', 'Conversion'];
    const data: Array<{ metric: string; x: string; y: number; value: number }> = [];
    
    const seededRandom = (seed: number) => {
      const x = Math.sin(seed) * 10000;
      return x - Math.floor(x);
    };
    
    metrics.forEach((metric, i) => {
      for (let j = 0; j < days; j += Math.floor(days / 10)) {
        const seed = i * 1000 + j;
        const value = seededRandom(seed) * 100;
        data.push({
          metric,
          x: formatDate(subDays(new Date(), days - j), 'MMM dd'),
          y: i,
          value: Math.round(value),
        });
      }
    });
    
    return data;
  }, [days]);

  const performanceData = useMemo(() => 
    generateTimeSeriesData({
      points: days,
      startValue: 850,
      trend: 'up',
      volatility: 0.08,
      startDate: subDays(new Date(), days),
      interval: 'day',
    }).map((point) => ({
      date: formatDate(new Date(point.timestamp), 'MMM dd'),
      score: point.value,
      threshold: 800,
      optimal: 900,
    })),
    [days]
  );

  const categoryBreakdown = useMemo(() => 
    generateCategoryData({
      categories: ['Product Sales', 'Services', 'Subscriptions', 'Licenses', 'Support'],
      minValue: 8000,
      maxValue: 45000,
    }),
    []
  );

  const engagementTrends = useMemo(() => 
    generateMultiSeriesData(
      ['Active Users', 'Sessions', 'Page Views'],
      {
        points: days,
        startValue: 15000,
        trend: 'up',
        volatility: 0.18,
        startDate: subDays(new Date(), days),
        interval: 'day',
      }
    ).map((point) => ({
      date: formatDate(new Date(point.timestamp || 0), 'MMM dd'),
      ActiveUsers: point.secondary?.['Active Users'] || 0,
      Sessions: point.secondary?.['Sessions'] || 0,
      PageViews: point.secondary?.['Page Views'] || 0,
    })),
    [days]
  );

  const conversionFunnel = useMemo(() => [
    { stage: 'Visits', value: 50000, conversion: 100 },
    { stage: 'Product Views', value: 35000, conversion: 70 },
    { stage: 'Add to Cart', value: 15000, conversion: 30 },
    { stage: 'Checkout', value: 8000, conversion: 16 },
    { stage: 'Purchase', value: 5500, conversion: 11 },
  ], []);

  const handleExport = (format: ExportFormat) => {
    const data = {
      dateRange,
      category,
      generatedAt: new Date().toISOString(),
      predictiveData,
      comparisonData,
      heatmapData,
      performanceData,
      categoryBreakdown,
      engagementTrends,
      conversionFunnel,
    };

    if (format === 'json') {
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `analytics-${formatDate(new Date(), 'yyyy-MM-dd')}.json`;
      link.click();
      URL.revokeObjectURL(url);
      showToast('success', '✓ Analytics data exported as JSON successfully!');
    } else if (format === 'csv') {
      const csvRows = ['Date,Revenue,Target,Forecast'];
      comparisonData.forEach(row => {
        csvRows.push(`${row.date},${row.Revenue},${row.Target},${row.Forecast}`);
      });
      const csvContent = csvRows.join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `analytics-${formatDate(new Date(), 'yyyy-MM-dd')}.csv`;
      link.click();
      URL.revokeObjectURL(url);
      showToast('success', '✓ Analytics data exported as CSV successfully!');
    }
  };

  const handleFilterApply = () => {
    showToast('info', `Filters applied: ${dateRange} range, ${category} category`);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    showToast('info', 'Refreshing analytics data...');
    setTimeout(() => {
      setIsRefreshing(false);
      showToast('success', '✓ Analytics data refreshed successfully!');
    }, 1500);
  };

  const COLORS = ['#FF6B35', '#FF8C42', '#EF4444', '#F97316', '#FB923C'];
  const ENGAGEMENT_COLORS = {
    ActiveUsers: '#FF6B35',
    Sessions: '#10B981',
    PageViews: '#8B5CF6',
  };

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
            className="mb-12 text-center"
          >
            <motion.h1
              className="text-5xl md:text-6xl lg:text-7xl font-bold gradient-text mb-6"
            >
              Advanced Analytics
            </motion.h1>
            <motion.p
              className="text-xl text-white/60 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              ML-powered predictions, multi-series comparisons, and comprehensive data insights
            </motion.p>
          </motion.section>
        </ParallaxSection>

        <ParallaxSection speed={50}>
          <motion.section
            variants={container}
            initial="hidden"
            animate="show"
            className="mb-8"
          >
            <motion.div variants={item} className="glass-card p-6" data-custom-cursor-mount>
              <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-end justify-between">
                <div className="flex-1 w-full lg:w-auto">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-white/70 text-sm font-medium mb-2">
                        Date Range
                      </label>
                      <div className="flex gap-2">
                        {(['7d', '30d', '90d', 'custom'] as DateRange[]).map((range) => (
                          <Button
                            key={range}
                            variant={dateRange === range ? 'primary' : 'ghost'}
                            size="sm"
                            onClick={() => setDateRange(range)}
                            className="flex-1"
                          >
                            {range === 'custom' ? 'Custom' : range.toUpperCase()}
                          </Button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-white/70 text-sm font-medium mb-2">
                        Data Category
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value as DataCategory)}
                        className="w-full bg-shadow border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-fire focus:ring-2 focus:ring-fire/50"
                        data-custom-cursor-mount
                      >
                        <option value="all">All Categories</option>
                        <option value="revenue">Revenue</option>
                        <option value="users">Users</option>
                        <option value="engagement">Engagement</option>
                        <option value="performance">Performance</option>
                      </select>
                    </div>

                    <div className="flex items-end gap-2">
                      <Button
                        variant="secondary"
                        size="md"
                        onClick={handleFilterApply}
                        className="flex-1"
                        cyber
                      >
                        <Filter className="w-4 h-4 mr-2" />
                        Apply
                      </Button>
                      <Button
                        variant="ghost"
                        size="md"
                        onClick={handleRefresh}
                        disabled={isRefreshing}
                        magnetic
                      >
                        <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                      </Button>
                    </div>
                  </div>

                  {dateRange === 'custom' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="grid grid-cols-2 gap-4 mt-4"
                    >
                      <Input
                        type="date"
                        value={customStartDate}
                        onChange={(e) => setCustomStartDate(e.target.value)}
                        placeholder="Start Date"
                        leftIcon={<Calendar className="w-4 h-4" />}
                      />
                      <Input
                        type="date"
                        value={customEndDate}
                        onChange={(e) => setCustomEndDate(e.target.value)}
                        placeholder="End Date"
                        leftIcon={<Calendar className="w-4 h-4" />}
                      />
                    </motion.div>
                  )}
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => handleExport('json')}
                    magnetic
                  >
                    <FileJson className="w-4 h-4 mr-2" />
                    Export JSON
                  </Button>
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => handleExport('csv')}
                    magnetic
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Export CSV
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.section>
        </ParallaxSection>

        <ParallaxSection speed={70}>
          <motion.section
            variants={container}
            initial="hidden"
            animate="show"
            className="mb-8"
          >
            <motion.div variants={item}>
              <PredictiveChart
                data={predictiveData}
                title="Revenue Predictions with ML"
                description="Machine learning-powered revenue forecasting with confidence intervals"
                height={450}
                predictionConfig={{
                  forecastPoints: 15,
                  baseConfidence: 0.92,
                  confidenceDecay: 0.06,
                  trendWeight: 0.7,
                  seasonalityWeight: 0.25,
                }}
                xAxisFormatter={(value) => {
                  try {
                    return formatDate(new Date(value), 'MMM dd');
                  } catch {
                    return String(value);
                  }
                }}
                yAxisFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
              />
            </motion.div>
          </motion.section>
        </ParallaxSection>

        <ParallaxSection speed={90}>
          <motion.section
            variants={container}
            initial="hidden"
            animate="show"
            className="mb-8"
          >
            <motion.div variants={item} className="glass-card p-6" data-custom-cursor-mount>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-fire/10 border border-fire/20">
                  <LineChartIcon className="w-5 h-5 text-fire" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">Multi-Series Comparison</h2>
                  <p className="text-white/60 text-sm">Revenue vs Target vs Forecast analysis</p>
                </div>
              </div>
              
              <ResponsiveContainer width="100%" height={400}>
                <ComposedChart data={comparisonData}>
                  <defs>
                    <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF6B35" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#FF6B35" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(255, 255, 255, 0.05)"
                    vertical={false}
                  />
                  
                  <XAxis
                    dataKey="date"
                    stroke="rgba(255, 255, 255, 0.2)"
                    tick={{ fill: 'rgba(255, 255, 255, 0.5)', fontSize: 12 }}
                    tickLine={false}
                  />
                  
                  <YAxis
                    stroke="rgba(255, 255, 255, 0.2)"
                    tick={{ fill: 'rgba(255, 255, 255, 0.5)', fontSize: 12 }}
                    tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                    tickLine={false}
                  />
                  
                  <Tooltip content={<CustomTooltip />} />
                  
                  <Legend
                    wrapperStyle={{ color: 'rgba(255, 255, 255, 0.7)' }}
                    iconType="line"
                  />
                  
                  <Area
                    type="monotone"
                    dataKey="Revenue"
                    fill="url(#revenueGradient)"
                    stroke="#FF6B35"
                    strokeWidth={2}
                  />
                  
                  <Bar
                    dataKey="Target"
                    fill="#10B981"
                    opacity={0.6}
                    radius={[4, 4, 0, 0]}
                  />
                  
                  <Line
                    type="monotone"
                    dataKey="Forecast"
                    stroke="#8B5CF6"
                    strokeWidth={3}
                    strokeDasharray="5 5"
                    dot={{ fill: '#8B5CF6', r: 4 }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </motion.div>
          </motion.section>
        </ParallaxSection>

        <ParallaxSection speed={110}>
          <motion.section
            variants={container}
            initial="hidden"
            animate="show"
            className="mb-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <motion.div variants={item} className="glass-card p-6" data-custom-cursor-mount>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-fire/10 border border-fire/20">
                    <Activity className="w-5 h-5 text-fire" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Metrics Heatmap</h2>
                    <p className="text-white/60 text-sm">Performance intensity over time</p>
                  </div>
                </div>
                
                <ResponsiveContainer width="100%" height={350}>
                  <ScatterChart>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(255, 255, 255, 0.05)"
                    />
                    
                    <XAxis
                      dataKey="x"
                      stroke="rgba(255, 255, 255, 0.2)"
                      tick={{ fill: 'rgba(255, 255, 255, 0.5)', fontSize: 10 }}
                      tickLine={false}
                    />
                    
                    <YAxis
                      dataKey="y"
                      stroke="rgba(255, 255, 255, 0.2)"
                      tick={{ fill: 'rgba(255, 255, 255, 0.5)', fontSize: 10 }}
                      tickLine={false}
                      domain={[0, 4]}
                      ticks={[0, 1, 2, 3, 4]}
                      tickFormatter={(value) => ['Revenue', 'Users', 'Engagement', 'Performance', 'Conversion'][value] || ''}
                    />
                    
                    <Tooltip
                      cursor={{ strokeDasharray: '3 3' }}
                      content={({ active, payload }) => {
                        if (!active || !payload || !payload.length) return null;
                        const data = payload[0].payload;
                        return (
                          <div className="glass-card p-3 border-fire/30">
                            <p className="text-white/60 text-xs mb-1">{data.metric}</p>
                            <p className="text-white text-sm font-medium">
                              {data.x}: {data.value}%
                            </p>
                          </div>
                        );
                      }}
                    />
                    
                    <Scatter data={heatmapData} fill="#FF6B35">
                      {heatmapData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={`rgba(255, 107, 53, ${entry.value / 100})`}
                        />
                      ))}
                    </Scatter>
                  </ScatterChart>
                </ResponsiveContainer>
              </motion.div>

              <motion.div variants={item} className="glass-card p-6" data-custom-cursor-mount>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-fire/10 border border-fire/20">
                    <BarChart3 className="w-5 h-5 text-fire" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Category Breakdown</h2>
                    <p className="text-white/60 text-sm">Revenue distribution by category</p>
                  </div>
                </div>
                
                <ResponsiveContainer width="100%" height={350}>
                  <ComposedChart
                    data={categoryBreakdown}
                    layout="vertical"
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(255, 255, 255, 0.05)"
                      horizontal={false}
                    />
                    
                    <XAxis
                      type="number"
                      stroke="rgba(255, 255, 255, 0.2)"
                      tick={{ fill: 'rgba(255, 255, 255, 0.5)', fontSize: 12 }}
                      tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                      tickLine={false}
                    />
                    
                    <YAxis
                      type="category"
                      dataKey="name"
                      stroke="rgba(255, 255, 255, 0.2)"
                      tick={{ fill: 'rgba(255, 255, 255, 0.5)', fontSize: 12 }}
                      tickLine={false}
                      width={120}
                    />
                    
                    <Tooltip content={<CustomTooltip />} />
                    
                    <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                      {categoryBreakdown.map((_entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                  </ComposedChart>
                </ResponsiveContainer>
              </motion.div>
            </div>
          </motion.section>
        </ParallaxSection>

        <ParallaxSection speed={130}>
          <motion.section
            variants={container}
            initial="hidden"
            animate="show"
            className="mb-8"
          >
            <motion.div variants={item} className="glass-card p-6" data-custom-cursor-mount>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-fire/10 border border-fire/20">
                  <Zap className="w-5 h-5 text-fire" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">Engagement Trends</h2>
                  <p className="text-white/60 text-sm">User activity and interaction metrics</p>
                </div>
              </div>
              
              <ResponsiveContainer width="100%" height={400}>
                <ComposedChart data={engagementTrends}>
                  <defs>
                    <linearGradient id="activeUsersGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={ENGAGEMENT_COLORS.ActiveUsers} stopOpacity={0.3} />
                      <stop offset="95%" stopColor={ENGAGEMENT_COLORS.ActiveUsers} stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(255, 255, 255, 0.05)"
                    vertical={false}
                  />
                  
                  <XAxis
                    dataKey="date"
                    stroke="rgba(255, 255, 255, 0.2)"
                    tick={{ fill: 'rgba(255, 255, 255, 0.5)', fontSize: 12 }}
                    tickLine={false}
                  />
                  
                  <YAxis
                    stroke="rgba(255, 255, 255, 0.2)"
                    tick={{ fill: 'rgba(255, 255, 255, 0.5)', fontSize: 12 }}
                    tickLine={false}
                  />
                  
                  <Tooltip content={<CustomTooltip />} />
                  
                  <Legend
                    wrapperStyle={{ color: 'rgba(255, 255, 255, 0.7)' }}
                  />
                  
                  <Area
                    type="monotone"
                    dataKey="ActiveUsers"
                    fill="url(#activeUsersGradient)"
                    stroke={ENGAGEMENT_COLORS.ActiveUsers}
                    strokeWidth={2}
                  />
                  
                  <Line
                    type="monotone"
                    dataKey="Sessions"
                    stroke={ENGAGEMENT_COLORS.Sessions}
                    strokeWidth={2}
                    dot={{ fill: ENGAGEMENT_COLORS.Sessions, r: 3 }}
                  />
                  
                  <Line
                    type="monotone"
                    dataKey="PageViews"
                    stroke={ENGAGEMENT_COLORS.PageViews}
                    strokeWidth={2}
                    strokeDasharray="3 3"
                    dot={{ fill: ENGAGEMENT_COLORS.PageViews, r: 3 }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </motion.div>
          </motion.section>
        </ParallaxSection>

        <ParallaxSection speed={150}>
          <motion.section
            variants={container}
            initial="hidden"
            animate="show"
            className="mb-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <motion.div variants={item} className="glass-card p-6" data-custom-cursor-mount>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-fire/10 border border-fire/20">
                    <TrendingUp className="w-5 h-5 text-fire" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Performance Score</h2>
                    <p className="text-white/60 text-sm">System performance with thresholds</p>
                  </div>
                </div>
                
                <ResponsiveContainer width="100%" height={350}>
                  <ComposedChart data={performanceData}>
                    <defs>
                      <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#10B981" stopOpacity={0.05} />
                      </linearGradient>
                    </defs>
                    
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(255, 255, 255, 0.05)"
                      vertical={false}
                    />
                    
                    <XAxis
                      dataKey="date"
                      stroke="rgba(255, 255, 255, 0.2)"
                      tick={{ fill: 'rgba(255, 255, 255, 0.5)', fontSize: 10 }}
                      tickLine={false}
                    />
                    
                    <YAxis
                      stroke="rgba(255, 255, 255, 0.2)"
                      tick={{ fill: 'rgba(255, 255, 255, 0.5)', fontSize: 12 }}
                      tickLine={false}
                      domain={[700, 1000]}
                    />
                    
                    <Tooltip content={<CustomTooltip />} />
                    
                    <Legend
                      wrapperStyle={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '11px' }}
                    />
                    
                    <Area
                      type="monotone"
                      dataKey="score"
                      fill="url(#scoreGradient)"
                      stroke="#10B981"
                      strokeWidth={2}
                      name="Score"
                    />
                    
                    <Line
                      type="monotone"
                      dataKey="threshold"
                      stroke="#EF4444"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={false}
                      name="Min"
                    />
                    
                    <Line
                      type="monotone"
                      dataKey="optimal"
                      stroke="#8B5CF6"
                      strokeWidth={2}
                      strokeDasharray="3 3"
                      dot={false}
                      name="Optimal"
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </motion.div>

              <motion.div variants={item} className="glass-card p-6" data-custom-cursor-mount>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-fire/10 border border-fire/20">
                    <Download className="w-5 h-5 text-fire" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Conversion Funnel</h2>
                    <p className="text-white/60 text-sm">User journey and conversion rates</p>
                  </div>
                </div>
                
                <ResponsiveContainer width="100%" height={350}>
                  <ComposedChart
                    data={conversionFunnel}
                    layout="vertical"
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(255, 255, 255, 0.05)"
                      horizontal={false}
                    />
                    
                    <XAxis
                      type="number"
                      stroke="rgba(255, 255, 255, 0.2)"
                      tick={{ fill: 'rgba(255, 255, 255, 0.5)', fontSize: 12 }}
                      tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                      tickLine={false}
                    />
                    
                    <YAxis
                      type="category"
                      dataKey="stage"
                      stroke="rgba(255, 255, 255, 0.2)"
                      tick={{ fill: 'rgba(255, 255, 255, 0.5)', fontSize: 12 }}
                      tickLine={false}
                      width={100}
                    />
                    
                    <Tooltip
                      content={({ active, payload }) => {
                        if (!active || !payload || !payload.length) return null;
                        const data = payload[0].payload;
                        return (
                          <div className="glass-card p-3 border-fire/30">
                            <p className="text-white font-medium mb-1">{data.stage}</p>
                            <p className="text-white/60 text-sm">Users: {data.value.toLocaleString()}</p>
                            <p className="text-fire text-sm">Conversion: {data.conversion}%</p>
                          </div>
                        );
                      }}
                    />
                    
                    <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                      {conversionFunnel.map((_entry, index) => (
                        <Cell 
                          key={`cell-${index}`} 
                          fill={COLORS[index % COLORS.length]}
                          opacity={1 - (index * 0.15)}
                        />
                      ))}
                    </Bar>
                  </ComposedChart>
                </ResponsiveContainer>
              </motion.div>
            </div>
          </motion.section>
        </ParallaxSection>
      </div>
    </div>
  );
}
