import { ReactNode } from 'react';
import Scene3D from './Scene3D';
import CameraControls, { CameraControlsProps } from './CameraControls';
import CameraControlsUI from './CameraControlsUI';
import { useCamera } from '../../hooks/useCamera';

interface InteractiveSceneProps {
  children: ReactNode;
  className?: string;
  showControls?: boolean;
  compactControls?: boolean;
  controlsClassName?: string;
  cameraOptions?: Partial<CameraControlsProps>;
}

export default function InteractiveScene({
  children,
  className = 'w-full h-[600px]',
  showControls = true,
  compactControls = false,
  controlsClassName = 'absolute top-4 right-4 z-10',
  cameraOptions,
}: InteractiveSceneProps) {
  const camera = useCamera(cameraOptions);

  return (
    <div className="relative" data-custom-cursor-mount>
      <Scene3D 
        className={className}
        camera={{ 
          position: camera.state.position, 
          fov: 75 
        }}
      >
        <CameraControls
          mode={camera.state.mode}
          preset={camera.state.preset || undefined}
          autoRotate={camera.state.autoRotate}
          autoRotateSpeed={camera.state.autoRotateSpeed}
          enableDamping={camera.state.enableDamping}
          dampingFactor={camera.state.dampingFactor}
          enableZoom={camera.state.enableZoom}
          enablePan={camera.state.enablePan}
          enableRotate={camera.state.enableRotate}
          minDistance={camera.state.minDistance}
          maxDistance={camera.state.maxDistance}
          target={camera.state.target}
        />
        {children}
      </Scene3D>

      {showControls && (
        <CameraControlsUI
          mode={camera.state.mode}
          preset={camera.state.preset}
          autoRotate={camera.state.autoRotate}
          enableZoom={camera.state.enableZoom}
          enablePan={camera.state.enablePan}
          enableRotate={camera.state.enableRotate}
          onModeChange={camera.setMode}
          onPresetChange={camera.setPreset}
          onAutoRotateToggle={camera.toggleAutoRotate}
          onZoomToggle={camera.toggleZoom}
          onPanToggle={camera.togglePan}
          onRotateToggle={camera.toggleRotate}
          onReset={camera.reset}
          className={controlsClassName}
          compact={compactControls}
        />
      )}
    </div>
  );
}
