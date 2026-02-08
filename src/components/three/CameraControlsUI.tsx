import { useState } from 'react';
import { 
  Camera, 
  Minimize2, 
  RotateCw, 
  Move, 
  ZoomIn,
  ZoomOut,
  Video,
  Lock,
  Unlock,
  Play,
  Pause,
  RotateCcw
} from 'lucide-react';
import { CameraMode, CameraPreset } from '../../hooks/useCamera';

export interface CameraControlsUIProps {
  mode: CameraMode;
  preset?: CameraPreset | null;
  autoRotate: boolean;
  enableZoom: boolean;
  enablePan: boolean;
  enableRotate: boolean;
  onModeChange: (mode: CameraMode) => void;
  onPresetChange: (preset: CameraPreset) => void;
  onAutoRotateToggle: () => void;
  onZoomToggle: () => void;
  onPanToggle: () => void;
  onRotateToggle: () => void;
  onReset: () => void;
  className?: string;
  compact?: boolean;
}

const CAMERA_MODES: Array<{ value: CameraMode; label: string; icon: typeof Camera }> = [
  { value: 'orbit', label: 'Orbit', icon: RotateCw },
  { value: 'fly', label: 'Fly', icon: Video },
  { value: 'fixed', label: 'Fixed', icon: Lock },
  { value: 'cinematic', label: 'Cinematic', icon: Video },
];

const CAMERA_PRESETS: Array<{ value: CameraPreset; label: string }> = [
  { value: 'default', label: 'Default' },
  { value: 'top', label: 'Top' },
  { value: 'front', label: 'Front' },
  { value: 'side', label: 'Side' },
  { value: 'isometric', label: 'Isometric' },
];

export default function CameraControlsUI({
  mode,
  preset,
  autoRotate,
  enableZoom,
  enablePan,
  enableRotate,
  onModeChange,
  onPresetChange,
  onAutoRotateToggle,
  onZoomToggle,
  onPanToggle,
  onRotateToggle,
  onReset,
  className = '',
  compact = false,
}: CameraControlsUIProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (compact && !isExpanded) {
    return (
      <div 
        className={`glass-card p-2 ${className}`}
        data-custom-cursor-mount
      >
        <button
          onClick={() => setIsExpanded(true)}
          className="p-2 text-fire hover:text-white transition-colors glow-effect"
          title="Show camera controls"
        >
          <Camera className="w-5 h-5" />
        </button>
      </div>
    );
  }

  return (
    <div 
      className={`glass-card p-4 space-y-4 ${className}`}
      data-custom-cursor-mount
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Camera className="w-5 h-5 text-fire" />
          <h3 className="text-white font-bold">Camera Controls</h3>
        </div>
        {compact && (
          <button
            onClick={() => setIsExpanded(false)}
            className="p-1 text-white/60 hover:text-white transition-colors"
          >
            <Minimize2 className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="space-y-3">
        <div>
          <label className="text-white/70 text-xs mb-2 block">Mode</label>
          <div className="grid grid-cols-2 gap-2">
            {CAMERA_MODES.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                onClick={() => onModeChange(value)}
                className={`p-2 rounded border transition-all flex items-center justify-center gap-2 ${
                  mode === value
                    ? 'border-fire bg-fire/20 text-white'
                    : 'border-white/20 text-white/60 hover:border-fire/50 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm">{label}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-white/70 text-xs mb-2 block">Presets</label>
          <div className="grid grid-cols-3 gap-2">
            {CAMERA_PRESETS.map(({ value, label }) => (
              <button
                key={value}
                onClick={() => onPresetChange(value)}
                className={`px-2 py-1.5 rounded border transition-all text-sm ${
                  preset === value
                    ? 'border-fire bg-fire/20 text-white'
                    : 'border-white/20 text-white/60 hover:border-fire/50 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 pt-3 space-y-2">
          <label className="text-white/70 text-xs block">Controls</label>
          
          <button
            onClick={onAutoRotateToggle}
            className={`w-full p-2 rounded border transition-all flex items-center justify-between ${
              autoRotate
                ? 'border-fire bg-fire/20 text-white'
                : 'border-white/20 text-white/60 hover:border-fire/50 hover:text-white'
            }`}
          >
            <span className="flex items-center gap-2 text-sm">
              {autoRotate ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              Auto Rotate
            </span>
            {autoRotate ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
          </button>

          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={onZoomToggle}
              className={`p-2 rounded border transition-all flex flex-col items-center gap-1 ${
                enableZoom
                  ? 'border-fire/50 text-white'
                  : 'border-white/20 text-white/40'
              }`}
              title={enableZoom ? 'Disable zoom' : 'Enable zoom'}
            >
              {enableZoom ? <ZoomIn className="w-4 h-4" /> : <ZoomOut className="w-4 h-4" />}
              <span className="text-xs">Zoom</span>
            </button>

            <button
              onClick={onPanToggle}
              className={`p-2 rounded border transition-all flex flex-col items-center gap-1 ${
                enablePan
                  ? 'border-fire/50 text-white'
                  : 'border-white/20 text-white/40'
              }`}
              title={enablePan ? 'Disable pan' : 'Enable pan'}
            >
              <Move className="w-4 h-4" />
              <span className="text-xs">Pan</span>
            </button>

            <button
              onClick={onRotateToggle}
              className={`p-2 rounded border transition-all flex flex-col items-center gap-1 ${
                enableRotate
                  ? 'border-fire/50 text-white'
                  : 'border-white/20 text-white/40'
              }`}
              title={enableRotate ? 'Disable rotate' : 'Enable rotate'}
            >
              <RotateCw className="w-4 h-4" />
              <span className="text-xs">Rotate</span>
            </button>
          </div>
        </div>

        <button
          onClick={onReset}
          className="w-full p-2 rounded border border-white/20 text-white/60 hover:border-fire hover:text-white transition-all flex items-center justify-center gap-2 text-sm"
        >
          <RotateCcw className="w-4 h-4" />
          Reset Camera
        </button>
      </div>
    </div>
  );
}
