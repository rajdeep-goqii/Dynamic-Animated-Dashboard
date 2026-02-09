import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, FileDown, FileJson, FileSpreadsheet } from 'lucide-react';
import { cn } from '@/lib/utils';
import Button from './Button';
import { ExportFormat, exportData } from '@/lib/export';

export interface ExportButtonProps {
  data: unknown[];
  filename?: string;
  className?: string;
  disabled?: boolean;
  onExport?: (format: ExportFormat) => void;
  columns?: string[];
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  showIcon?: boolean;
}

const exportFormats: Array<{
  format: ExportFormat;
  label: string;
  icon: typeof FileDown;
  description: string;
}> = [
  {
    format: 'csv',
    label: 'CSV',
    icon: FileDown,
    description: 'Comma-separated values',
  },
  {
    format: 'json',
    label: 'JSON',
    icon: FileJson,
    description: 'JavaScript Object Notation',
  },
  {
    format: 'excel',
    label: 'Excel',
    icon: FileSpreadsheet,
    description: 'Microsoft Excel format',
  },
];

export function ExportButton({
  data,
  filename,
  className,
  disabled = false,
  onExport,
  columns,
  variant = 'ghost',
  size = 'sm',
  label = 'Export',
  showIcon = true,
}: ExportButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleExport = (format: ExportFormat) => {
    try {
      exportData({
        data,
        format,
        filename,
        columns,
      });
      setIsOpen(false);
      onExport?.(format);
    } catch (error) {
      console.error('Export failed:', error);
    }
  };

  return (
    <div className={cn('relative', className)}>
      <Button
        ref={buttonRef}
        variant={variant}
        size={size}
        onClick={() => setIsOpen(!isOpen)}
        disabled={disabled || !data || data.length === 0}
        className="gap-2"
      >
        {showIcon && <Download className="w-4 h-4" />}
        {label}
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={dropdownRef}
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full right-0 mt-2 w-56 glass-card rounded-lg border border-white/20 shadow-xl z-50 overflow-hidden"
          >
            <div className="p-2">
              <div className="px-3 py-2 text-xs font-medium text-gray-400 uppercase tracking-wider">
                Export Format
              </div>
              {exportFormats.map((format) => {
                const Icon = format.icon;
                return (
                  <motion.button
                    key={format.format}
                    onClick={() => handleExport(format.format)}
                    className={cn(
                      'w-full flex items-start gap-3 px-3 py-2.5 rounded-lg',
                      'text-left transition-colors',
                      'hover:bg-white/10 focus:bg-white/10 focus:outline-none',
                      'data-custom-cursor-mount'
                    )}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Icon className="w-4 h-4 text-fire mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-white">
                        {format.label}
                      </div>
                      <div className="text-xs text-gray-400 truncate">
                        {format.description}
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default ExportButton;
