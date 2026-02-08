import { useState } from 'react';

export interface UseLoadingStateOptions {
  initialLoading?: boolean;
  minLoadingTime?: number;
}

export interface UseLoadingStateReturn {
  isLoading: boolean;
  startLoading: () => void;
  stopLoading: () => void;
  setLoading: (loading: boolean) => void;
}

export function useLoadingState(options: UseLoadingStateOptions = {}): UseLoadingStateReturn {
  const { initialLoading = false, minLoadingTime = 0 } = options;
  const [isLoading, setIsLoading] = useState(initialLoading);
  const [loadingStartTime, setLoadingStartTime] = useState<number | null>(null);

  const startLoading = () => {
    setIsLoading(true);
    setLoadingStartTime(Date.now());
  };

  const stopLoading = () => {
    if (minLoadingTime === 0 || loadingStartTime === null) {
      setIsLoading(false);
      setLoadingStartTime(null);
      return;
    }

    const elapsed = Date.now() - loadingStartTime;
    const remaining = minLoadingTime - elapsed;

    if (remaining > 0) {
      setTimeout(() => {
        setIsLoading(false);
        setLoadingStartTime(null);
      }, remaining);
    } else {
      setIsLoading(false);
      setLoadingStartTime(null);
    }
  };

  const setLoading = (loading: boolean) => {
    if (loading) {
      startLoading();
    } else {
      stopLoading();
    }
  };

  return {
    isLoading,
    startLoading,
    stopLoading,
    setLoading,
  };
}

export default useLoadingState;
