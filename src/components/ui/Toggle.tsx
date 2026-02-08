import { forwardRef, InputHTMLAttributes } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface ToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  description?: string;
}

const Toggle = forwardRef<HTMLInputElement, ToggleProps>(
  ({ className, label, description, checked, ...props }, ref) => {
    const springConfig = { stiffness: 400, damping: 30 };

    return (
      <label className="flex items-start gap-3 cursor-pointer group data-custom-cursor-mount">
        <div className="relative">
          <input
            ref={ref}
            type="checkbox"
            className="sr-only"
            checked={checked}
            {...props}
          />
          <motion.div
            className={cn(
              'w-12 h-6 rounded-full transition-colors duration-300 border',
              checked
                ? 'bg-fire/20 border-fire'
                : 'bg-shadow border-white/20',
              className
            )}
            whileHover={{
              boxShadow: checked
                ? '0 0 20px rgba(255, 107, 53, 0.5)'
                : '0 0 10px rgba(255, 255, 255, 0.2)',
            }}
            transition={springConfig}
          >
            <motion.div
              className={cn(
                'absolute top-0.5 left-0.5 w-5 h-5 rounded-full shadow-lg',
                checked ? 'bg-fire' : 'bg-white/60'
              )}
              animate={{
                x: checked ? 24 : 0,
              }}
              transition={springConfig}
            />
          </motion.div>
        </div>
        {(label || description) && (
          <div className="flex-1">
            {label && (
              <div className="text-white font-medium mb-0.5">{label}</div>
            )}
            {description && (
              <div className="text-white/60 text-sm">{description}</div>
            )}
          </div>
        )}
      </label>
    );
  }
);

Toggle.displayName = 'Toggle';

export default Toggle;
