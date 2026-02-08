# Three.js 3D Visualizations

A comprehensive collection of interactive 3D data visualizations built with Three.js, React Three Fiber, and React Three Drei. All components follow the cyberpunk aesthetic theme with Fire & Shadow color scheme (#FF6B35 on #000000).

## Components

### Scene3D

The base wrapper component for all 3D scenes. Provides error boundaries, loading fallbacks, and optimized canvas configuration.

```tsx
import { Scene3D } from './components/three';

<Scene3D 
  className="w-full h-full"
  camera={{ position: [5, 5, 5], fov: 75 }}
>
  {/* Your 3D content */}
</Scene3D>
```

**Props:**
- `children`: React nodes containing 3D components
- `className`: CSS classes for the container
- `camera`: Camera configuration (position, fov)

---

### DataBars3D

Interactive 3D bar chart with hover effects, labels, and dynamic lighting.

```tsx
import { Scene3D, DataBars3D } from './components/three';

const data = [
  { label: 'Jan', value: 45, color: '#FF6B35' },
  { label: 'Feb', value: 52, color: '#FF8C42' },
];

<Scene3D>
  <DataBars3D 
    data={data}
    maxValue={100}
    spacing={1.5}
    barWidth={0.8}
    barDepth={0.8}
  />
</Scene3D>
```

**Props:**
- `data`: Array of DataBar objects with label, value, and optional color
- `maxValue`: Maximum value for scaling (default: max from data)
- `spacing`: Distance between bars (default: 1.5)
- `barWidth`: Width of each bar (default: 0.8)
- `barDepth`: Depth of each bar (default: 0.8)

**Features:**
- Click to select bars
- Hover to highlight and show value
- Orbit controls for camera movement
- Dynamic color-coded lighting

---

### ParticleField

Animated particle system with spherical distribution and physics-based movement.

```tsx
import { Scene3D, ParticleField } from './components/three';

<Scene3D>
  <ParticleField 
    count={5000}
    radius={10}
    color="#FF6B35"
    speed={0.5}
    size={0.05}
  />
</Scene3D>
```

**Props:**
- `count`: Number of particles (default: 5000)
- `radius`: Sphere radius for particle distribution (default: 10)
- `color`: Particle color (default: '#FF6B35')
- `speed`: Animation speed multiplier (default: 0.5)
- `size`: Particle size (default: 0.05)

**Features:**
- Physics-based particle movement
- Spherical boundary constraints
- Additive blending for glow effect
- Auto-rotation

---

### DataGlobe

3D globe with data points plotted at geographic coordinates.

```tsx
import { Scene3D, DataGlobe } from './components/three';

const data = [
  { lat: 40.7128, lng: -74.0060, value: 85, label: 'New York' },
  { lat: 51.5074, lng: -0.1278, value: 72, label: 'London' },
];

<Scene3D>
  <DataGlobe 
    data={data}
    radius={2}
    wireframe={false}
    autoRotate={true}
    color="#FF6B35"
  />
</Scene3D>
```

**Props:**
- `data`: Array of GlobeDataPoint objects with lat, lng, value, and optional label
- `radius`: Globe radius (default: 2)
- `wireframe`: Show wireframe overlay (default: false)
- `autoRotate`: Enable auto-rotation (default: true)
- `color`: Primary color (default: '#FF6B35')

**Features:**
- Geographic coordinate mapping
- Pulsing data points
- Point lights on data locations
- Metallic sphere material
- Auto-rotation with orbit controls

---

### NetworkGraph3D

3D network/graph visualization with nodes and connecting links.

```tsx
import { Scene3D, NetworkGraph3D } from './components/three';

const nodes = [
  { id: '1', label: 'Core', group: 0, value: 100 },
  { id: '2', label: 'API', group: 1, value: 85 },
];

const links = [
  { source: '1', target: '2', value: 10 },
];

<Scene3D>
  <NetworkGraph3D 
    nodes={nodes}
    links={links}
    spread={5}
    nodeSize={0.2}
    showLabels={true}
  />
</Scene3D>
```

**Props:**
- `nodes`: Array of GraphNode objects with id, label, optional group and value
- `links`: Array of GraphLink objects with source and target node ids
- `spread`: Distance between nodes (default: 5)
- `nodeSize`: Base size of nodes (default: 0.2)
- `showLabels`: Show labels on hover (default: true)

**Features:**
- Circular/radial node layout
- Color-coded by group
- Hover to highlight node and connections
- Animated link opacity
- Interactive node selection

---

### WaveTerrain

Dynamic wave terrain with real-time vertex manipulation.

```tsx
import { Scene3D, WaveTerrain } from './components/three';

<Scene3D>
  <WaveTerrain 
    width={10}
    height={10}
    resolution={100}
    amplitude={1}
    frequency={1}
    speed={0.5}
    color="#FF6B35"
    wireframe={false}
  />
</Scene3D>
```

**Props:**
- `width`: Terrain width (default: 10)
- `height`: Terrain height (default: 10)
- `resolution`: Grid resolution (default: 100)
- `amplitude`: Wave amplitude (default: 1)
- `frequency`: Wave frequency (default: 1)
- `speed`: Animation speed (default: 0.5)
- `color`: Material color (default: '#FF6B35')
- `wireframe`: Show as wireframe (default: false)

**Features:**
- Multiple sine wave combinations
- Real-time vertex updates
- Metallic material with emissive properties
- Optional wireframe overlay
- Grid helper for reference

---

### CyberpunkLogo

Animated cyberpunk-style logo with rotating rings and pulsing core.

```tsx
import { Scene3D, CyberpunkLogo } from './components/three';

<Scene3D>
  <CyberpunkLogo 
    autoRotate={true}
    scale={1}
    color="#FF6B35"
    accentColor="#00d4ff"
  />
</Scene3D>
```

**Props:**
- `autoRotate`: Enable auto-rotation (default: true)
- `scale`: Overall scale multiplier (default: 1)
- `color`: Primary color (default: '#FF6B35')
- `accentColor`: Accent color (default: '#00d4ff')

**Features:**
- Three rotating torus rings
- Pulsing central sphere
- Orbiting cubic elements
- Metallic materials with emissive properties
- Complex multi-axis rotations

---

### DataHelix

DNA-helix style visualization with animated data points.

```tsx
import { Scene3D, DataHelix } from './components/three';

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
```

**Props:**
- `dataPoints`: Number of data points (default: 100)
- `radius`: Helix radius (default: 2)
- `height`: Helix height (default: 10)
- `rotationSpeed`: Rotation speed (default: 0.3)
- `color`: Primary color (default: '#FF6B35')
- `accentColor`: Accent color for highlights (default: '#00d4ff')

**Features:**
- Helical path with tube geometry
- Pulsing spherical data points
- Staggered animation delays
- Two-color scheme with accent highlights
- Central tube connecting points

---

## Usage Example

```tsx
import { Scene3D, DataBars3D, type DataBar } from './components/three';

function MyComponent() {
  const data: DataBar[] = [
    { label: 'A', value: 50 },
    { label: 'B', value: 75 },
    { label: 'C', value: 60 },
  ];

  return (
    <div className="h-[600px]">
      <Scene3D>
        <DataBars3D data={data} />
      </Scene3D>
    </div>
  );
}
```

## Common Features

All visualizations include:

- **Orbit Controls**: Click and drag to rotate, scroll to zoom, right-click drag to pan
- **Responsive Lighting**: Dynamic point lights and directional lights
- **Material Effects**: Metallic, emissive materials with cyberpunk aesthetic
- **Error Boundaries**: Graceful error handling with fallback UI
- **Performance Optimization**: Efficient geometries and rendering
- **TypeScript Support**: Full type definitions for all props

## Dependencies

- `three`: ^0.182.0
- `@react-three/fiber`: ^8.18.0
- `@react-three/drei`: ^9.122.0
- `@types/three`: ^0.182.0

## Color Scheme

All components use the Fire & Shadow theme:
- Primary: `#FF6B35` (Fire Orange)
- Accent: `#00d4ff` (Cyan Blue)
- Background: `#000000` (Pure Black)
- Secondary Background: `#0F0F0F` (Shadow Dark)
