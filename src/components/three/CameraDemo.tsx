import InteractiveScene from './InteractiveScene';
import DataBars3D, { DataBar } from './DataBars3D';

const sampleData: DataBar[] = [
  { label: 'Q1', value: 45, color: '#FF6B35' },
  { label: 'Q2', value: 68, color: '#FF8C42' },
  { label: 'Q3', value: 52, color: '#EF4444' },
  { label: 'Q4', value: 78, color: '#F97316' },
  { label: 'Q1', value: 63, color: '#FB923C' },
  { label: 'Q2', value: 85, color: '#FF6B35' },
];

export default function CameraDemo() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white mb-4 gradient-text">
          Interactive 3D Scene with Camera Controls
        </h2>
        <p className="text-white/60 mb-6">
          Use the camera controls panel to change view modes, switch between presets, and toggle interaction features.
        </p>
        
        <InteractiveScene
          className="w-full h-[600px] rounded-lg overflow-hidden"
          showControls={true}
          compactControls={false}
        >
          <DataBars3D data={sampleData} />
        </InteractiveScene>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-xl font-bold text-white mb-4">Camera Control Features</h3>
        <div className="grid md:grid-cols-2 gap-4 text-white/70 text-sm">
          <div>
            <h4 className="text-fire font-semibold mb-2">Camera Modes</h4>
            <ul className="space-y-1">
              <li>• <strong>Orbit:</strong> Rotate around the scene center</li>
              <li>• <strong>Fly:</strong> Free-flying camera with WASD keys</li>
              <li>• <strong>Fixed:</strong> Static camera position</li>
              <li>• <strong>Cinematic:</strong> Automated camera paths</li>
            </ul>
          </div>
          <div>
            <h4 className="text-fire font-semibold mb-2">View Presets</h4>
            <ul className="space-y-1">
              <li>• <strong>Default:</strong> Diagonal view (5, 5, 5)</li>
              <li>• <strong>Top:</strong> Bird's eye view from above</li>
              <li>• <strong>Front:</strong> Straight-on front view</li>
              <li>• <strong>Side:</strong> Profile view from the side</li>
              <li>• <strong>Isometric:</strong> Classic isometric angle</li>
            </ul>
          </div>
          <div>
            <h4 className="text-fire font-semibold mb-2">Interaction Controls</h4>
            <ul className="space-y-1">
              <li>• <strong>Zoom:</strong> Mouse wheel or pinch gesture</li>
              <li>• <strong>Pan:</strong> Right-click and drag</li>
              <li>• <strong>Rotate:</strong> Left-click and drag</li>
              <li>• <strong>Auto Rotate:</strong> Automatic scene rotation</li>
            </ul>
          </div>
          <div>
            <h4 className="text-fire font-semibold mb-2">Fly Mode Controls</h4>
            <ul className="space-y-1">
              <li>• <strong>W/S:</strong> Move forward/backward</li>
              <li>• <strong>A/D:</strong> Move left/right</li>
              <li>• <strong>R/F:</strong> Move up/down</li>
              <li>• <strong>Q/E:</strong> Roll left/right</li>
              <li>• <strong>Arrow Keys:</strong> Look direction</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
