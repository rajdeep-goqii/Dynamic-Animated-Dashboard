import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';
import {
  Calendar,
  Filter,
  X,
  ChevronDown,
  ChevronUp,
  Save,
  Trash2,
  RotateCcw,
  Check,
  Package,
  ShoppingCart,
  Users,
  TrendingUp,
  DollarSign,
  Activity,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useFilterStore, MetricRange } from '@/store/filterStore';
import { Button } from '@/components/ui';
import { Card } from '@/components/ui';
import { Badge } from '@/components/ui';
import { Input } from '@/components/ui';

export interface FilterPanelProps {
  className?: string;
  availableCategories?: CategoryOption[];
  availableMetrics?: MetricOption[];
  onFiltersChange?: () => void;
}

export interface CategoryOption {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  color?: string;
}

export interface MetricOption {
  id: string;
  label: string;
  min: number;
  max: number;
  step?: number;
  unit?: string;
}

const DEFAULT_CATEGORIES: CategoryOption[] = [
  { id: 'products', label: 'Products', icon: Package, color: 'text-blue-400' },
  { id: 'orders', label: 'Orders', icon: ShoppingCart, color: 'text-green-400' },
  { id: 'customers', label: 'Customers', icon: Users, color: 'text-purple-400' },
  { id: 'revenue', label: 'Revenue', icon: DollarSign, color: 'text-yellow-400' },
  { id: 'growth', label: 'Growth', icon: TrendingUp, color: 'text-fire' },
  { id: 'activity', label: 'Activity', icon: Activity, color: 'text-cyan-400' },
];

const DEFAULT_METRICS: MetricOption[] = [
  { id: 'sales', label: 'Sales', min: 0, max: 100000, step: 1000, unit: '$' },
  { id: 'users', label: 'Users', min: 0, max: 10000, step: 100 },
  { id: 'conversion', label: 'Conversion Rate', min: 0, max: 100, step: 1, unit: '%' },
];

const QUICK_FILTERS = [
  { id: 'today', label: 'Today' },
  { id: 'week', label: 'This Week' },
  { id: 'month', label: 'This Month' },
  { id: 'year', label: 'This Year' },
] as const;

export function FilterPanel({
  className,
  availableCategories = DEFAULT_CATEGORIES,
  availableMetrics = DEFAULT_METRICS,
  onFiltersChange,
}: FilterPanelProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isExpanded, setIsExpanded] = useState(true);
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [isSavePresetOpen, setIsSavePresetOpen] = useState(false);
  const [presetName, setPresetName] = useState('');
  const [expandedSections, setExpandedSections] = useState({
    quickFilters: true,
    dateRange: true,
    categories: true,
    metrics: true,
    presets: true,
  });

  const {
    dateRange,
    categories,
    metricRanges,
    activePreset,
    savedPresets,
    setDateRange,
    toggleCategory,
    setMetricRange,
    clearFilters,
    applyQuickFilter,
    savePreset,
    deletePreset,
    loadPreset,
    getFilterParams,
    loadFromParams,
  } = useFilterStore();

  useEffect(() => {
    loadFromParams(searchParams);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const params = getFilterParams();
    setSearchParams(params, { replace: true });
    onFiltersChange?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateRange, categories, metricRanges, activePreset]);

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handleSavePreset = () => {
    if (presetName.trim()) {
      savePreset(presetName, { dateRange, categories, metricRanges });
      setPresetName('');
      setIsSavePresetOpen(false);
    }
  };

  const hasActiveFilters =
    dateRange.from !== undefined ||
    dateRange.to !== undefined ||
    categories.length > 0 ||
    Object.keys(metricRanges).length > 0;

  const activeFiltersCount =
    (dateRange.from || dateRange.to ? 1 : 0) +
    categories.length +
    Object.keys(metricRanges).length;

  return (
    <Card className={cn('overflow-hidden', className)} padding="none">
      <div className="p-4 border-b border-fire/20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Filter className="w-5 h-5 text-fire" />
          <h3 className="text-lg font-semibold text-white">Filters</h3>
          {activeFiltersCount > 0 && (
            <Badge variant="default" size="sm">
              {activeFiltersCount}
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Clear All
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="p-4 space-y-4">
              <FilterSection
                title="Quick Filters"
                isExpanded={expandedSections.quickFilters}
                onToggle={() => toggleSection('quickFilters')}
              >
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {QUICK_FILTERS.map((filter) => (
                    <Button
                      key={filter.id}
                      variant={activePreset === filter.id ? 'primary' : 'secondary'}
                      size="sm"
                      onClick={() => applyQuickFilter(filter.id)}
                      className="w-full"
                    >
                      {filter.label}
                    </Button>
                  ))}
                </div>
              </FilterSection>

              <FilterSection
                title="Date Range"
                isExpanded={expandedSections.dateRange}
                onToggle={() => toggleSection('dateRange')}
              >
                <div className="space-y-3">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setIsDatePickerOpen(!isDatePickerOpen)}
                    className="w-full gap-2 justify-start"
                  >
                    <Calendar className="w-4 h-4" />
                    {dateRange.from
                      ? `${dateRange.from.toLocaleDateString()}${
                          dateRange.to ? ` - ${dateRange.to.toLocaleDateString()}` : ''
                        }`
                      : 'Select date range'}
                  </Button>

                  <AnimatePresence>
                    {isDatePickerOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="bg-shadow/50 rounded-lg p-3 border border-fire/20">
                          <DayPicker
                            mode="range"
                            selected={dateRange}
                            onSelect={(range) => {
                              if (range) {
                                setDateRange({
                                  from: range.from,
                                  to: range.to,
                                });
                              }
                            }}
                            className="rdp-custom"
                            classNames={{
                              root: 'text-white',
                              months: 'flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0',
                              month: 'space-y-4',
                              caption: 'flex justify-center pt-1 relative items-center',
                              caption_label: 'text-sm font-medium text-fire',
                              nav: 'space-x-1 flex items-center',
                              nav_button:
                                'h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 text-fire',
                              nav_button_previous: 'absolute left-1',
                              nav_button_next: 'absolute right-1',
                              table: 'w-full border-collapse space-y-1',
                              head_row: 'flex',
                              head_cell: 'text-fire rounded-md w-9 font-normal text-[0.8rem]',
                              row: 'flex w-full mt-2',
                              cell: 'text-center text-sm p-0 relative [&:has([aria-selected])]:bg-fire/20 first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20',
                              day: 'h-9 w-9 p-0 font-normal hover:bg-fire/20 hover:text-fire rounded-md transition-colors',
                              day_selected:
                                'bg-fire text-white hover:bg-fire hover:text-white focus:bg-fire focus:text-white',
                              day_today: 'bg-fire/10 text-fire',
                              day_outside: 'text-white/30 opacity-50',
                              day_disabled: 'text-white/30 opacity-50',
                              day_range_middle: 'aria-selected:bg-fire/20 aria-selected:text-white',
                              day_hidden: 'invisible',
                            }}
                          />
                          <div className="flex justify-end gap-2 mt-3 pt-3 border-t border-fire/20">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setDateRange({ from: undefined, to: undefined });
                                setIsDatePickerOpen(false);
                              }}
                            >
                              Clear
                            </Button>
                            <Button
                              variant="primary"
                              size="sm"
                              onClick={() => setIsDatePickerOpen(false)}
                            >
                              Done
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FilterSection>

              <FilterSection
                title="Categories"
                isExpanded={expandedSections.categories}
                onToggle={() => toggleSection('categories')}
              >
                <div className="grid grid-cols-2 gap-2">
                  {availableCategories.map((category) => {
                    const Icon = category.icon;
                    const isSelected = categories.includes(category.id);
                    return (
                      <Button
                        key={category.id}
                        variant={isSelected ? 'primary' : 'secondary'}
                        size="sm"
                        onClick={() => toggleCategory(category.id)}
                        className="gap-2 justify-start"
                      >
                        <Icon className={cn('w-4 h-4', category.color)} />
                        {category.label}
                        {isSelected && <Check className="w-4 h-4 ml-auto" />}
                      </Button>
                    );
                  })}
                </div>
              </FilterSection>

              <FilterSection
                title="Metrics"
                isExpanded={expandedSections.metrics}
                onToggle={() => toggleSection('metrics')}
              >
                <div className="space-y-4">
                  {availableMetrics.map((metric) => {
                    const currentRange = metricRanges[metric.id] || {
                      min: metric.min,
                      max: metric.max,
                    };
                    return (
                      <MetricRangeSlider
                        key={metric.id}
                        label={metric.label}
                        min={metric.min}
                        max={metric.max}
                        step={metric.step}
                        unit={metric.unit}
                        value={currentRange}
                        onChange={(range) => setMetricRange(metric.id, range)}
                      />
                    );
                  })}
                </div>
              </FilterSection>

              <FilterSection
                title="Saved Presets"
                isExpanded={expandedSections.presets}
                onToggle={() => toggleSection('presets')}
              >
                <div className="space-y-2">
                  {Object.values(savedPresets).length === 0 ? (
                    <p className="text-sm text-white/60 text-center py-4">
                      No saved presets yet
                    </p>
                  ) : (
                    Object.values(savedPresets).map((preset) => (
                      <div
                        key={preset.name}
                        className="flex items-center gap-2 p-2 rounded-lg bg-shadow/50 border border-fire/20"
                      >
                        <Button
                          variant={activePreset === preset.name ? 'primary' : 'ghost'}
                          size="sm"
                          onClick={() => loadPreset(preset.name)}
                          className="flex-1 justify-start"
                        >
                          {preset.name}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deletePreset(preset.name)}
                          className="p-2"
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </Button>
                      </div>
                    ))
                  )}

                  {!isSavePresetOpen ? (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setIsSavePresetOpen(true)}
                      className="w-full gap-2"
                      disabled={!hasActiveFilters}
                    >
                      <Save className="w-4 h-4" />
                      Save Current Filters
                    </Button>
                  ) : (
                    <div className="space-y-2 p-3 rounded-lg bg-shadow/50 border border-fire/30">
                      <Input
                        placeholder="Preset name"
                        value={presetName}
                        onChange={(e) => setPresetName(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSavePreset()}
                      />
                      <div className="flex gap-2">
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={handleSavePreset}
                          className="flex-1 gap-2"
                          disabled={!presetName.trim()}
                        >
                          <Check className="w-4 h-4" />
                          Save
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setIsSavePresetOpen(false);
                            setPresetName('');
                          }}
                          className="gap-2"
                        >
                          <X className="w-4 h-4" />
                          Cancel
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </FilterSection>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}

interface FilterSectionProps {
  title: string;
  isExpanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

function FilterSection({ title, isExpanded, onToggle, children }: FilterSectionProps) {
  return (
    <div className="border border-fire/20 rounded-lg overflow-hidden bg-shadow/30">
      <button
        onClick={onToggle}
        className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-fire/5 transition-colors data-custom-cursor-mount"
      >
        <span className="font-medium text-white">{title}</span>
        {isExpanded ? (
          <ChevronUp className="w-4 h-4 text-fire" />
        ) : (
          <ChevronDown className="w-4 h-4 text-fire" />
        )}
      </button>
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="p-4 pt-0">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface MetricRangeSliderProps {
  label: string;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  value: MetricRange;
  onChange: (range: MetricRange) => void;
}

function MetricRangeSlider({
  label,
  min,
  max,
  step = 1,
  unit = '',
  value,
  onChange,
}: MetricRangeSliderProps) {
  const formatValue = (val: number) => {
    return `${unit}${val.toLocaleString()}`;
  };

  const isActive = value.min !== min || value.max !== max;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-white">{label}</label>
        <div className="flex items-center gap-2">
          <span className="text-sm text-fire">
            {formatValue(value.min)} - {formatValue(value.max)}
          </span>
          {isActive && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onChange({ min, max })}
              className="p-1 h-auto"
            >
              <X className="w-3 h-3" />
            </Button>
          )}
        </div>
      </div>
      <div className="space-y-2">
        <div className="relative">
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value.min}
            onChange={(e) => {
              const newMin = Number(e.target.value);
              if (newMin <= value.max) {
                onChange({ ...value, min: newMin });
              }
            }}
            className="range-slider range-slider-min"
          />
        </div>
        <div className="relative">
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value.max}
            onChange={(e) => {
              const newMax = Number(e.target.value);
              if (newMax >= value.min) {
                onChange({ ...value, max: newMax });
              }
            }}
            className="range-slider range-slider-max"
          />
        </div>
      </div>
    </div>
  );
}

export default FilterPanel;
