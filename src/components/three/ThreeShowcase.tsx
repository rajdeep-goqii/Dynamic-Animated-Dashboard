import { Scene3D, DataBars3D, type DataBar } from './index';

interface ThreeShowcaseProps {
  data?: DataBar[];
  height?: string;
}

export default function ThreeShowcase({ 
  data = [
    { label: 'Jan', value: 45, color: '#FF6B35' },
    { label: 'Feb', value: 52, color: '#FF8C42' },
    { label: 'Mar', value: 61, color: '#EF4444' },
    { label: 'Apr', value: 55, color: '#F97316' },
    { label: 'May', value: 70, color: '#FB923C' },
    { label: 'Jun', value: 68, color: '#FF6B35' },
  ],
  height = '400px'
}: ThreeShowcaseProps) {
  return (
    <div className="glass-card p-4" data-custom-cursor-mount>
      <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
        <span className="w-1 h-6 bg-fire rounded-full" />
        3D Data Visualization
      </h3>
      <div style={{ height }} className="rounded-lg overflow-hidden bg-black/20">
        <Scene3D>
          <DataBars3D data={data} />
        </Scene3D>
      </div>
      <p className="text-white/60 text-sm mt-3">
        Interactive 3D bar chart. Click and drag to rotate, scroll to zoom.
      </p>
    </div>
  );
}
