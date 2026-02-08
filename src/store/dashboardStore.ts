import { create } from 'zustand';

export interface DataPoint {
  timestamp: number;
  value: number;
}

interface DashboardState {
  dataPoints: DataPoint[];
  isPlaying: boolean;
  addDataPoint: (point: DataPoint) => void;
  clearData: () => void;
  togglePlayPause: () => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  dataPoints: [],
  isPlaying: true,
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
}));
