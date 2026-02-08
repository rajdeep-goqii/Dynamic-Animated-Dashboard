# 3D Visualization Components Inventory

## Core Components

### 1. Scene3D
**File:** `Scene3D.tsx`  
**Purpose:** Base wrapper component for all 3D scenes  
**Features:**
- Error boundary with fallback UI
- Loading state handling
- Optimized Canvas configuration
- Configurable camera settings

### 2. DataBars3D
**File:** `DataBars3D.tsx`  
**Purpose:** Interactive 3D bar chart visualization  
**Features:**
- Click to select bars
- Hover effects with value display
- Dynamic scaling and spacing
- Color-coded data points
- OrbitControls for camera manipulation

### 3. ParticleField
**File:** `ParticleField.tsx`  
**Purpose:** Animated particle system  
**Features:**
- Spherical distribution
- Physics-based movement
- Boundary constraints
- Additive blending for glow
- Configurable count, size, and speed

### 4. DataGlobe
**File:** `DataGlobe.tsx`  
**Purpose:** 3D globe with geographic data points  
**Features:**
- Lat/lng coordinate mapping
- Pulsing data indicators
- Auto-rotation option
- Metallic sphere material
- Wireframe overlay option

### 5. NetworkGraph3D
**File:** `NetworkGraph3D.tsx`  
**Purpose:** 3D network/graph visualization  
**Features:**
- Radial node layout
- Interactive node selection
- Hover to highlight connections
- Color-coded groups
- Animated link opacity

### 6. WaveTerrain
**File:** `WaveTerrain.tsx`  
**Purpose:** Dynamic wave terrain animation  
**Features:**
- Real-time vertex manipulation
- Multiple sine wave combinations
- Configurable resolution
- Metallic material with emissive properties
- Optional wireframe mode

### 7. CyberpunkLogo
**File:** `CyberpunkLogo.tsx`  
**Purpose:** Animated cyberpunk-style logo  
**Features:**
- Multiple rotating torus rings
- Pulsing central sphere
- Orbiting cubic elements
- Complex multi-axis rotations
- Two-color scheme support

### 8. DataHelix
**File:** `DataHelix.tsx`  
**Purpose:** DNA-helix style data visualization  
**Features:**
- Helical path with tube geometry
- Pulsing spherical data points
- Staggered animation delays
- Customizable height and radius
- Accent color highlights

## Utility Components

### 9. ThreeShowcase
**File:** `ThreeShowcase.tsx`  
**Purpose:** Pre-built showcase component  
**Features:**
- Ready-to-use bar chart display
- Default data included
- Configurable height
- Glass-card styling
- Usage instructions

### 10. CompositeScene
**File:** `CompositeScene.tsx`  
**Purpose:** Combined visualization scene  
**Features:**
- Multiple elements in one scene
- Floating particles background
- Central animated logo
- Info text overlay
- Toggle-able elements

## Demo & Documentation

### Demo Page
**File:** `src/app/three-demo.tsx`  
**Purpose:** Comprehensive demo with switcher  
**Features:**
- All visualizations in one place
- Interactive visualization selector
- Usage information cards
- Responsive layout

### Examples
**File:** `examples.tsx`  
**Purpose:** Individual component examples  
**Contents:**
- DataBarsExample
- ParticleFieldExample
- DataGlobeExample
- NetworkGraphExample
- WaveTerrainExample
- CyberpunkLogoExample
- DataHelixExample

### Documentation
- **README.md**: Complete component documentation
- **QUICK_START.md**: Quick start guide
- **COMPONENTS.md**: This file - component inventory

## Export Structure

All components are exported from `index.ts`:

```typescript
// Main visualizations
export { Scene3D, DataBars3D, ParticleField, DataGlobe }
export { NetworkGraph3D, WaveTerrain, CyberpunkLogo, DataHelix }

// Utilities
export { ThreeShowcase, CompositeScene }

// Types
export type { DataBar, GlobeDataPoint, GraphNode, GraphLink }
```

## Usage Pattern

```tsx
import { Scene3D, [Component] } from '@/components/three';

<div className="h-[600px]">
  <Scene3D>
    <[Component] {...props} />
  </Scene3D>
</div>
```

## Total Components: 10

- 8 Visualization Components
- 2 Utility Components
- 1 Demo Page
- 3 Documentation Files
