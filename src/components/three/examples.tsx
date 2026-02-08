import { 
  Scene3D, 
  DataBars3D, 
  ParticleField, 
  DataGlobe, 
  NetworkGraph3D, 
  WaveTerrain, 
  CyberpunkLogo,
  DataHelix,
  type DataBar,
  type GlobeDataPoint,
  type GraphNode,
  type GraphLink
} from './index';

export function DataBarsExample() {
  const data: DataBar[] = [
    { label: 'Jan', value: 45, color: '#FF6B35' },
    { label: 'Feb', value: 52, color: '#FF8C42' },
    { label: 'Mar', value: 61, color: '#EF4444' },
    { label: 'Apr', value: 55, color: '#F97316' },
    { label: 'May', value: 70, color: '#FB923C' },
    { label: 'Jun', value: 68, color: '#FF6B35' },
  ];

  return (
    <div className="h-[600px]">
      <Scene3D>
        <DataBars3D data={data} spacing={1.5} barWidth={0.8} />
      </Scene3D>
    </div>
  );
}

export function ParticleFieldExample() {
  return (
    <div className="h-[600px]">
      <Scene3D>
        <ParticleField 
          count={5000} 
          radius={10} 
          color="#FF6B35"
          speed={0.5}
          size={0.05}
        />
      </Scene3D>
    </div>
  );
}

export function DataGlobeExample() {
  const data: GlobeDataPoint[] = [
    { lat: 40.7128, lng: -74.0060, value: 85, label: 'New York' },
    { lat: 51.5074, lng: -0.1278, value: 72, label: 'London' },
    { lat: 35.6762, lng: 139.6503, value: 95, label: 'Tokyo' },
    { lat: -33.8688, lng: 151.2093, value: 68, label: 'Sydney' },
    { lat: 48.8566, lng: 2.3522, value: 78, label: 'Paris' },
    { lat: 37.7749, lng: -122.4194, value: 88, label: 'San Francisco' },
  ];

  return (
    <div className="h-[600px]">
      <Scene3D>
        <DataGlobe data={data} radius={2} autoRotate={true} />
      </Scene3D>
    </div>
  );
}

export function NetworkGraphExample() {
  const nodes: GraphNode[] = [
    { id: '1', label: 'Core', group: 0, value: 100 },
    { id: '2', label: 'API', group: 1, value: 85 },
    { id: '3', label: 'Database', group: 1, value: 90 },
    { id: '4', label: 'Cache', group: 1, value: 75 },
    { id: '5', label: 'Auth', group: 2, value: 80 },
    { id: '6', label: 'Storage', group: 2, value: 70 },
  ];

  const links: GraphLink[] = [
    { source: '1', target: '2', value: 10 },
    { source: '1', target: '3', value: 8 },
    { source: '2', target: '4', value: 6 },
    { source: '2', target: '5', value: 7 },
    { source: '3', target: '6', value: 5 },
  ];

  return (
    <div className="h-[600px]">
      <Scene3D>
        <NetworkGraph3D 
          nodes={nodes} 
          links={links} 
          spread={5}
          nodeSize={0.2}
        />
      </Scene3D>
    </div>
  );
}

export function WaveTerrainExample() {
  return (
    <div className="h-[600px]">
      <Scene3D>
        <WaveTerrain 
          width={10}
          height={10}
          resolution={100}
          amplitude={1}
          frequency={1}
          speed={0.5}
          color="#FF6B35"
        />
      </Scene3D>
    </div>
  );
}

export function CyberpunkLogoExample() {
  return (
    <div className="h-[600px]">
      <Scene3D>
        <CyberpunkLogo 
          autoRotate={true}
          scale={1}
          color="#FF6B35"
          accentColor="#00d4ff"
        />
      </Scene3D>
    </div>
  );
}

export function DataHelixExample() {
  return (
    <div className="h-[600px]">
      <Scene3D>
        <DataHelix 
          dataPoints={100}
          radius={2}
          height={10}
          rotationSpeed={0.3}
          color="#FF6B35"
          accentColor="#00d4ff"
        />
      </Scene3D>
    </div>
  );
}
