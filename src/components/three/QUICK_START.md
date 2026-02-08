# Quick Start Guide - 3D Visualizations

## Basic Usage

### 1. Import Components

```tsx
import { Scene3D, DataBars3D } from '@/components/three';
```

### 2. Create a Simple 3D Bar Chart

```tsx
function MyComponent() {
  const data = [
    { label: 'Q1', value: 50 },
    { label: 'Q2', value: 75 },
    { label: 'Q3', value: 60 },
    { label: 'Q4', value: 85 },
  ];

  return (
    <div className="h-[500px]">
      <Scene3D>
        <DataBars3D data={data} />
      </Scene3D>
    </div>
  );
}
```

### 3. Using the Pre-built Showcase

```tsx
import { ThreeShowcase } from '@/components/three';

function MyPage() {
  return (
    <div className="container mx-auto p-4">
      <ThreeShowcase height="600px" />
    </div>
  );
}
```

## Available Visualizations

### 📊 DataBars3D
Interactive 3D bar chart with hover effects
```tsx
<DataBars3D data={barData} spacing={1.5} />
```

### ✨ ParticleField  
Animated particle system
```tsx
<ParticleField count={5000} color="#FF6B35" />
```

### 🌍 DataGlobe
Geographic data visualization
```tsx
<DataGlobe data={geoData} autoRotate={true} />
```

### 🕸️ NetworkGraph3D
Network/graph relationships
```tsx
<NetworkGraph3D nodes={nodes} links={links} />
```

### 🌊 WaveTerrain
Dynamic wave animation
```tsx
<WaveTerrain amplitude={1} frequency={1} />
```

### ⚡ CyberpunkLogo
Animated logo
```tsx
<CyberpunkLogo autoRotate={true} />
```

### 🧬 DataHelix
DNA-helix style visualization
```tsx
<DataHelix dataPoints={100} height={10} />
```

## Common Props

All visualizations support:
- `color`: Primary color (default: '#FF6B35')
- Custom camera positions via Scene3D
- OrbitControls (drag to rotate, scroll to zoom)

## Demo Page

Check out `src/app/three-demo.tsx` for a comprehensive demo of all visualizations with interactive controls.

## Need Help?

See `README.md` in this directory for complete documentation of all components and their props.
