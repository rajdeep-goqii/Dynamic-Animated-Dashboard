import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    value: number;
    name?: string;
    color?: string;
    dataKey?: string;
  }>;
  label?: string;
  formatter?: (value: number, name: string) => [string, string];
  labelFormatter?: (label: string) => string;
  valuePrefix?: string;
  valueSuffix?: string;
}

export function CustomTooltip({
  active,
  payload,
  label,
  formatter,
  labelFormatter,
  valuePrefix = '',
  valueSuffix = '',
}: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const hoverSpringConfig = { stiffness: 300, damping: 30 };

  return (
    <motion.div
      className={cn(
        'glass-card px-4 py-3 shadow-xl border border-white/20',
        'animate-in fade-in-0 zoom-in-95 duration-200'
      )}
      data-custom-cursor-mount
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={hoverSpringConfig}
    >
      {label && (
        <p className="text-sm font-medium text-gray-300 mb-2">
          {labelFormatter ? labelFormatter(label) : label}
        </p>
      )}
      <div className="space-y-1">
        {payload.map((entry, index) => {
          const value = entry.value as number;
          const name = entry.name || '';
          const color = entry.color || '#FF6B35';
          
          let displayValue = `${valuePrefix}${value}${valueSuffix}`;
          let displayName = name;
          
          if (formatter) {
            const [formattedValue, formattedName] = formatter(value, name);
            displayValue = formattedValue;
            displayName = formattedName;
          }

          return (
            <motion.div 
              key={`tooltip-${index}`} 
              className="flex items-center gap-2"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ 
                ...hoverSpringConfig,
                delay: index * 0.05 
              }}
            >
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: color }}
              />
              <span className="text-xs text-gray-400">{displayName}:</span>
              <span className="text-sm font-semibold text-white ml-auto">
                {displayValue}
              </span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
