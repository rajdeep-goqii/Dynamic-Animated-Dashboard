import React, { Suspense, Component, ErrorInfo, ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';

interface Scene3DProps {
  children: React.ReactNode;
  className?: string;
  camera?: {
    position?: [number, number, number];
    fov?: number;
  };
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('3D Scene Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center w-full h-full bg-shadow-dark border border-fire/20 rounded-lg">
          <div className="text-center p-6">
            <h3 className="text-fire text-lg font-bold mb-2">3D Scene Error</h3>
            <p className="text-white/70 text-sm">{this.state.error?.message || 'Unknown error'}</p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function LoadingFallback() {
  return (
    <div className="flex items-center justify-center w-full h-full">
      <div className="text-fire animate-pulse">Loading 3D Scene...</div>
    </div>
  );
}

export default function Scene3D({ 
  children, 
  className = "w-full h-full",
  camera = { position: [5, 5, 5], fov: 75 }
}: Scene3DProps) {
  return (
    <ErrorBoundary>
      <div className={className} data-custom-cursor-mount>
        <Canvas
          camera={camera}
          gl={{ 
            antialias: true,
            alpha: true,
            powerPreference: "high-performance"
          }}
          dpr={[1, 2]}
        >
          <Suspense fallback={<LoadingFallback />}>
            {children}
          </Suspense>
        </Canvas>
      </div>
    </ErrorBoundary>
  );
}
