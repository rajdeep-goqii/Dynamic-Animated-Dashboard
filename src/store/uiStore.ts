import { create } from 'zustand';

export interface AIInsight {
  id: string;
  title: string;
  content: string;
  category: 'performance' | 'security' | 'optimization' | 'recommendation';
  timestamp: Date;
  priority: 'low' | 'medium' | 'high' | 'critical';
}

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}

interface UIState {
  isAIInsightsPanelOpen: boolean;
  aiInsights: AIInsight[];
  particlesEnabled: boolean;
  toasts: Toast[];
  openAIInsightsPanel: () => void;
  closeAIInsightsPanel: () => void;
  toggleAIInsightsPanel: () => void;
  setParticlesEnabled: (enabled: boolean) => void;
  toggleParticles: () => void;
  showToast: (type: ToastType, message: string, duration?: number) => void;
  dismissToast: (id: string) => void;
}

const mockInsights: AIInsight[] = [
  {
    id: '1',
    title: 'Performance Optimization Detected',
    content: 'Analysis shows that your dashboard queries can be optimized by implementing caching strategies. This could reduce load times by approximately 40% and significantly improve user experience during peak hours.',
    category: 'performance',
    timestamp: new Date(Date.now() - 5 * 60000),
    priority: 'high',
  },
  {
    id: '2',
    title: 'Security Vulnerability Alert',
    content: 'A potential security issue has been identified in the authentication flow. Consider implementing additional validation layers and rate limiting to prevent unauthorized access attempts.',
    category: 'security',
    timestamp: new Date(Date.now() - 15 * 60000),
    priority: 'critical',
  },
  {
    id: '3',
    title: 'Code Architecture Recommendation',
    content: 'Your current component structure could benefit from implementing a custom hook pattern for shared logic. This would reduce code duplication by 30% and improve maintainability across the application.',
    category: 'recommendation',
    timestamp: new Date(Date.now() - 30 * 60000),
    priority: 'medium',
  },
  {
    id: '4',
    title: 'Database Query Optimization',
    content: 'Database analytics reveal that several queries are executing without proper indexing. Adding composite indexes on frequently queried fields could improve response times by up to 60%.',
    category: 'optimization',
    timestamp: new Date(Date.now() - 45 * 60000),
    priority: 'high',
  },
  {
    id: '5',
    title: 'Resource Usage Analysis',
    content: 'Memory consumption patterns indicate potential memory leaks in several components. Implementing proper cleanup in useEffect hooks and utilizing React.memo for expensive renders could optimize resource usage.',
    category: 'performance',
    timestamp: new Date(Date.now() - 60 * 60000),
    priority: 'medium',
  },
];

export const useUIStore = create<UIState>((set) => ({
  isAIInsightsPanelOpen: false,
  aiInsights: mockInsights,
  particlesEnabled: true,
  toasts: [],
  openAIInsightsPanel: () => set({ isAIInsightsPanelOpen: true }),
  closeAIInsightsPanel: () => set({ isAIInsightsPanelOpen: false }),
  toggleAIInsightsPanel: () => set((state) => ({ isAIInsightsPanelOpen: !state.isAIInsightsPanelOpen })),
  setParticlesEnabled: (enabled: boolean) => set({ particlesEnabled: enabled }),
  toggleParticles: () => set((state) => ({ particlesEnabled: !state.particlesEnabled })),
  showToast: (type: ToastType, message: string, duration = 3000) =>
    set((state) => ({
      toasts: [
        ...state.toasts,
        {
          id: `toast-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
          type,
          message,
          duration,
        },
      ],
    })),
  dismissToast: (id: string) =>
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== id),
    })),
}));
