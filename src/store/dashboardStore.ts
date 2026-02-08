import { create } from 'zustand';

export interface DataPoint {
  timestamp: number;
  value: number;
}

interface DashboardState {
  dataPoints: DataPoint[];
  isPlaying: boolean;
  isLoading: boolean;
  addDataPoint: (point: DataPoint) => void;
  clearData: () => void;
  togglePlayPause: () => void;
  setLoading: (loading: boolean) => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  dataPoints: [],
  isPlaying: true,
  isLoading: false,
  addDataPoint: (point) =>
    set((state) => ({
      dataPoints: [...state.dataPoints.slice(-49), point],
    })),
  clearData: () =>
    set({
      dataPoints: [],
    }),
  togglePlayPause: () =>
    set((state) => ({
      isPlaying: !state.isPlaying,
    })),
  setLoading: (loading) =>
    set({
      isLoading: loading,
    }),
}));
