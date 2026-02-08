import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { LucideIcon, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { useEffect } from 'react';
import { cn } from '@/lib/utils';
import { formatNumber, formatAbbreviatedNumber } from '@/lib/utils';
import { SkeletonMetricCard } from '../ui/SkeletonVariants';

export interface MetricCardProps {
  label: string;
  value: number;
  change: number;
  trend: 'up' | 'down' | 'neutral';
  icon?: LucideIcon;
  className?: string;
  abbreviated?: boolean;
  decimals?: number;
  loading?: boolean;
}

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
};

export const MetricCard = ({
  label,
  value,
  change,
  trend,
  icon: Icon,
  className,
  abbreviated = false,
  decimals = 0,
  loading = false,
}: MetricCardProps) => {
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    stiffness: 75,
    damping: 15,
    restDelta: 0.001,
  });

  const displayValue = useTransform(springValue, (latest) => {
    if (abbreviated) {
      return formatAbbreviatedNumber(latest, decimals);
    }
    return formatNumber(latest, decimals);
  });

  useEffect(() => {
    motionValue.set(value);
  }, [motionValue, value]);

  if (loading) {
    return <SkeletonMetricCard className={className} />;
  }

  const getTrendColor = () => {
    switch (trend) {
      case 'up':
        return 'text-green-500';
      case 'down':
        return 'text-red-500';
      default:
        return 'text-white/60';
    }
  };

  const renderTrendIcon = () => {
    const iconClassName = "w-3 h-3 sm:w-4 sm:h-4";
    switch (trend) {
      case 'up':
        return <TrendingUp className={iconClassName} />;
      case 'down':
        return <TrendingDown className={iconClassName} />;
      default:
        return <Minus className={iconClassName} />;
    }
  };

  const hoverSpringConfig = { stiffness: 300, damping: 30 };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{
        y: -4,
        boxShadow: '0 0 30px rgba(255, 107, 53, 0.5), 0 10px 40px rgba(255, 107, 53, 0.2)',
      }}
      transition={hoverSpringConfig}
      className={cn(
        'relative glass-card p-4 sm:p-6 overflow-hidden group',
        'hover:fire-glow transition-all duration-300',
        'border border-transparent hover:border-fire/30',
        'bg-gradient-to-br from-white/5 to-white/[0.02]',
        className
      )}
      data-custom-cursor-mount
    >
      <div
        className="absolute inset-0 bg-gradient-to-br from-fire/0 via-fire/0 to-fire/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col gap-3 sm:gap-4">
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-xs sm:text-sm font-medium text-white/60 uppercase tracking-wider">
              {label}
            </span>
            <motion.div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              {displayValue}
            </motion.div>
          </div>

          {Icon && (
            <motion.div 
              className="flex-shrink-0 p-2 sm:p-3 rounded-lg bg-fire/10 border border-fire/20 group-hover:bg-fire/20 group-hover:border-fire/40 transition-all duration-300"
              whileHover={{
                scale: 1.1,
                rotate: 5,
              }}
              transition={hoverSpringConfig}
            >
              <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-fire" />
            </motion.div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <motion.div
            className={cn(
              'flex items-center gap-1 px-2 py-1 rounded-md bg-white/5 border transition-colors',
              getTrendColor(),
              trend === 'up' && 'border-green-500/20 bg-green-500/5',
              trend === 'down' && 'border-red-500/20 bg-red-500/5',
              trend === 'neutral' && 'border-white/10'
            )}
            whileHover={{
              scale: 1.05,
            }}
            transition={hoverSpringConfig}
          >
            {renderTrendIcon()}
            <span className="text-xs sm:text-sm font-semibold">
              {Math.abs(change).toFixed(1)}%
            </span>
          </motion.div>
          <span className="text-xs text-white/40">vs last period</span>
        </div>
      </div>

      <div
        className="absolute -bottom-px left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-fire to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        aria-hidden="true"
      />
    </motion.div>
  );
};
