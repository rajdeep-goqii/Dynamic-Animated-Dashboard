import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, CheckCircle2, AlertCircle, AlertTriangle, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastProps {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
  onDismiss: (id: string) => void;
}

const toastConfig = {
  success: {
    icon: CheckCircle2,
    color: 'text-[#00FF41]',
    borderColor: 'border-[#00FF41]/30',
    bgColor: 'bg-[#00FF41]/10',
    glowColor: 'shadow-[0_0_15px_rgba(0,255,65,0.3)]',
  },
  error: {
    icon: AlertCircle,
    color: 'text-[#FF0040]',
    borderColor: 'border-[#FF0040]/30',
    bgColor: 'bg-[#FF0040]/10',
    glowColor: 'shadow-[0_0_15px_rgba(255,0,64,0.3)]',
  },
  warning: {
    icon: AlertTriangle,
    color: 'text-[#FFD700]',
    borderColor: 'border-[#FFD700]/30',
    bgColor: 'bg-[#FFD700]/10',
    glowColor: 'shadow-[0_0_15px_rgba(255,215,0,0.3)]',
  },
  info: {
    icon: Info,
    color: 'text-[#00D4FF]',
    borderColor: 'border-[#00D4FF]/30',
    bgColor: 'bg-[#00D4FF]/10',
    glowColor: 'shadow-[0_0_15px_rgba(0,212,255,0.3)]',
  },
};

const Toast = ({ id, type, message, duration = 3000, onDismiss }: ToastProps) => {
  const config = toastConfig[type];
  const Icon = config.icon;

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        onDismiss(id);
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [id, duration, onDismiss]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, x: 50 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      exit={{ opacity: 0, y: -20, x: 50 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={cn(
        'flex items-center gap-3 min-w-[320px] max-w-[480px] p-4 rounded-lg border backdrop-blur-md',
        'glass-card transform-gpu',
        config.bgColor,
        config.borderColor,
        config.glowColor
      )}
      data-custom-cursor-mount
    >
      <Icon className={cn('w-5 h-5 flex-shrink-0', config.color)} />
      
      <p className="flex-1 text-sm text-white/90 leading-relaxed">
        {message}
      </p>

      <button
        onClick={() => onDismiss(id)}
        className={cn(
          'flex-shrink-0 w-5 h-5 flex items-center justify-center rounded transition-colors',
          'hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/20',
          config.color
        )}
        aria-label="Dismiss notification"
        data-custom-cursor-mount
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
};

export default Toast;
