import { ReactNode, Component, ErrorInfo } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils';
import { SkeletonChart } from '../ui/SkeletonVariants';

interface ChartContainerProps {
  children: ReactNode;
  className?: string;
  loading?: boolean;
  error?: string | null;
  title?: string;
  description?: string;
  width?: string | number;
  height?: string | number;
  aspectRatio?: number;
  useSkeleton?: boolean;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class ChartErrorBoundary extends Component<
  { children: ReactNode; fallback: (error: Error) => ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: ReactNode; fallback: (error: Error) => ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Chart Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError && this.state.error) {
      return this.props.fallback(this.state.error);
    }
    return this.props.children;
  }
}

export function ChartContainer({
  children,
  className,
  loading = false,
  error = null,
  title,
  description,
  width = '100%',
  height = 400,
  aspectRatio,
  useSkeleton = false,
}: ChartContainerProps) {
  const containerStyle: React.CSSProperties = {
    width: typeof width === 'number' ? `${width}px` : width,
    height: aspectRatio ? 'auto' : typeof height === 'number' ? `${height}px` : height,
    aspectRatio: aspectRatio ? `${aspectRatio}` : undefined,
  };

  const renderError = (errorMessage: string) => (
    <div className="flex items-center justify-center h-full min-h-[200px]">
      <div className="text-center">
        <div className="text-red-500 text-sm mb-2">Chart Error</div>
        <div className="text-gray-400 text-xs">{errorMessage}</div>
      </div>
    </div>
  );

  const renderLoading = () => {
    if (useSkeleton) {
      return (
        <SkeletonChart 
          className="!p-0" 
          height={typeof height === 'number' ? height : 400}
        />
      );
    }
    
    return (
      <div className="flex items-center justify-center h-full min-h-[200px]">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 text-fire animate-spin" />
          <div className="text-sm text-gray-400">Loading chart...</div>
        </div>
      </div>
    );
  };

  if (loading && useSkeleton) {
    return <SkeletonChart className={className} height={typeof height === 'number' ? height : 400} />;
  }

  return (
    <div
      className={cn('glass-card p-6', className)}
      data-custom-cursor-mount
      style={containerStyle}
    >
      {title && (
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          {description && <p className="text-sm text-gray-400 mt-1">{description}</p>}
        </div>
      )}
      
      <div className="w-full h-full">
        {loading ? (
          renderLoading()
        ) : error ? (
          renderError(error)
        ) : (
          <ChartErrorBoundary fallback={(err) => renderError(err.message)}>
            {children}
          </ChartErrorBoundary>
        )}
      </div>
    </div>
  );
}
