import { create } from 'zustand';

export interface DataPoint {
  timestamp: number;
  value: number;
}

interface RealtimeMonitorState {
  data: DataPoint[];
  isPlaying: boolean;
  currentValue: number;
  isLoading: boolean;
  addDataPoint: (point: DataPoint) => void;
  togglePlayPause: () => void;
  clearData: () => void;
  setCurrentValue: (value: number) => void;
  setLoading: (loading: boolean) => void;
}

export const useRealtimeMonitorStore = create<RealtimeMonitorState>((set) => ({
  data: [],
  isPlaying: true,
  currentValue: 0,
  isLoading: false,
  addDataPoint: (point) =>
    set((state) => ({
      data: [...state.data.slice(-29), point],
      currentValue: point.value,
    })),
  togglePlayPause: () =>
    set((state) => ({
      isPlaying: !state.isPlaying,
    })),
  clearData: () =>
    set({
      data: [],
      currentValue: 0,
    }),
  setCurrentValue: (value) =>
    set({
      currentValue: value,
    }),
  setLoading: (loading) =>
    set({
      isLoading: loading,
    }),
}));
