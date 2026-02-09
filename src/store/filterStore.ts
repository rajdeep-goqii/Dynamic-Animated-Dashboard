import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface DateRange {
  from: Date | undefined;
  to: Date | undefined;
}

export interface MetricRange {
  min: number;
  max: number;
}

export interface FilterState {
  dateRange: DateRange;
  categories: string[];
  metricRanges: Record<string, MetricRange>;
  activePreset: string | null;
  savedPresets: Record<string, FilterPreset>;
}

export interface FilterPreset {
  name: string;
  dateRange: DateRange;
  categories: string[];
  metricRanges: Record<string, MetricRange>;
  createdAt: number;
}

interface FilterActions {
  setDateRange: (range: DateRange) => void;
  setCategories: (categories: string[]) => void;
  toggleCategory: (category: string) => void;
  setMetricRange: (metric: string, range: MetricRange) => void;
  setActivePreset: (preset: string | null) => void;
  savePreset: (name: string, preset: Omit<FilterPreset, 'name' | 'createdAt'>) => void;
  deletePreset: (name: string) => void;
  loadPreset: (name: string) => void;
  clearFilters: () => void;
  applyQuickFilter: (preset: 'today' | 'week' | 'month' | 'year') => void;
  getFilterParams: () => URLSearchParams;
  loadFromParams: (params: URLSearchParams) => void;
}

const getQuickFilterDateRange = (preset: 'today' | 'week' | 'month' | 'year'): DateRange => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  
  switch (preset) {
    case 'today':
      return {
        from: today,
        to: new Date(today.getTime() + 24 * 60 * 60 * 1000 - 1),
      };
    case 'week': {
      const weekStart = new Date(today);
      weekStart.setDate(today.getDate() - today.getDay());
      return {
        from: weekStart,
        to: now,
      };
    }
    case 'month':
      return {
        from: new Date(now.getFullYear(), now.getMonth(), 1),
        to: now,
      };
    case 'year':
      return {
        from: new Date(now.getFullYear(), 0, 1),
        to: now,
      };
  }
};

const initialState: FilterState = {
  dateRange: { from: undefined, to: undefined },
  categories: [],
  metricRanges: {},
  activePreset: null,
  savedPresets: {},
};

export const useFilterStore = create<FilterState & FilterActions>()(
  persist(
    (set, get) => ({
      ...initialState,

      setDateRange: (range) => set({ dateRange: range, activePreset: null }),

      setCategories: (categories) => set({ categories, activePreset: null }),

      toggleCategory: (category) =>
        set((state) => ({
          categories: state.categories.includes(category)
            ? state.categories.filter((c) => c !== category)
            : [...state.categories, category],
          activePreset: null,
        })),

      setMetricRange: (metric, range) =>
        set((state) => ({
          metricRanges: {
            ...state.metricRanges,
            [metric]: range,
          },
          activePreset: null,
        })),

      setActivePreset: (preset) => set({ activePreset: preset }),

      savePreset: (name, preset) =>
        set((state) => ({
          savedPresets: {
            ...state.savedPresets,
            [name]: {
              ...preset,
              name,
              createdAt: Date.now(),
            },
          },
        })),

      deletePreset: (name) =>
        set((state) => {
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          const { [name]: _, ...rest } = state.savedPresets;
          return {
            savedPresets: rest,
            activePreset: state.activePreset === name ? null : state.activePreset,
          };
        }),

      loadPreset: (name) => {
        const preset = get().savedPresets[name];
        if (preset) {
          set({
            dateRange: preset.dateRange,
            categories: preset.categories,
            metricRanges: preset.metricRanges,
            activePreset: name,
          });
        }
      },

      clearFilters: () =>
        set({
          dateRange: { from: undefined, to: undefined },
          categories: [],
          metricRanges: {},
          activePreset: null,
        }),

      applyQuickFilter: (preset) => {
        const dateRange = getQuickFilterDateRange(preset);
        set({ dateRange, activePreset: preset });
      },

      getFilterParams: () => {
        const state = get();
        const params = new URLSearchParams();

        if (state.dateRange.from) {
          params.set('from', state.dateRange.from.toISOString());
        }
        if (state.dateRange.to) {
          params.set('to', state.dateRange.to.toISOString());
        }
        if (state.categories.length > 0) {
          params.set('categories', state.categories.join(','));
        }
        if (Object.keys(state.metricRanges).length > 0) {
          params.set('metrics', JSON.stringify(state.metricRanges));
        }
        if (state.activePreset && !['today', 'week', 'month', 'year'].includes(state.activePreset)) {
          params.set('preset', state.activePreset);
        }

        return params;
      },

      loadFromParams: (params) => {
        const fromStr = params.get('from');
        const toStr = params.get('to');
        const categoriesStr = params.get('categories');
        const metricsStr = params.get('metrics');
        const presetStr = params.get('preset');

        const updates: Partial<FilterState> = {};

        if (fromStr || toStr) {
          updates.dateRange = {
            from: fromStr ? new Date(fromStr) : undefined,
            to: toStr ? new Date(toStr) : undefined,
          };
        }

        if (categoriesStr) {
          updates.categories = categoriesStr.split(',').filter(Boolean);
        }

        if (metricsStr) {
          try {
            updates.metricRanges = JSON.parse(metricsStr);
          } catch (e) {
            console.error('Failed to parse metric ranges from URL:', e);
          }
        }

        if (presetStr) {
          const preset = get().savedPresets[presetStr];
          if (preset) {
            updates.dateRange = preset.dateRange;
            updates.categories = preset.categories;
            updates.metricRanges = preset.metricRanges;
            updates.activePreset = presetStr;
          }
        }

        if (Object.keys(updates).length > 0) {
          set(updates);
        }
      },
    }),
    {
      name: 'filter-storage',
      partialize: (state) => ({
        savedPresets: state.savedPresets,
      }),
    }
  )
);
