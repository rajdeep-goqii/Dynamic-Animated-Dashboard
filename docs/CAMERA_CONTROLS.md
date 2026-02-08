# Camera Controls and Interactions

Complete documentation for the 3D camera control system in the cyberpunk layout project.

## Overview

The camera control system provides multiple ways to interact with 3D scenes, including orbit controls, fly mode, first-person controls, and cinematic camera paths. All components are fully typed with TypeScript and follow the project's cyberpunk aesthetic.

## Components

### 1. CameraControls

Core camera control component that handles different camera modes and presets.

```tsx
import { CameraControls } from './components/three';

<CameraControls
  mode="orbit"
  preset="default"
  autoRotate={false}
  autoRotateSpeed={1}
  enableDamping={true}
  dampingFactor={0.05}
  enableZoom={true}
  enablePan={true}
  enableRotate={true}
  minDistance={2}
  maxDistance={50}
  target={[0, 0, 0]}
/>
```

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `mode` | `'orbit' \| 'fly' \| 'fixed' \| 'cinematic'` | `'orbit'` | Camera control mode |
| `preset` | `'default' \| 'top' \| 'front' \| 'side' \| 'isometric'` | - | Camera position preset |
| `autoRotate` | `boolean` | `false` | Enable automatic rotation |
| `autoRotateSpeed` | `number` | `1` | Speed of auto rotation |
| `enableDamping` | `boolean` | `true` | Enable smooth damping |
| `dampingFactor` | `number` | `0.05` | Damping intensity |
| `enableZoom` | `boolean` | `true` | Allow zoom interaction |
| `enablePan` | `boolean` | `true` | Allow pan interaction |
| `enableRotate` | `boolean` | `true` | Allow rotate interaction |
| `minDistance` | `number` | `2` | Minimum zoom distance |
| `maxDistance` | `number` | `50` | Maximum zoom distance |
| `target` | `[number, number, number]` | `[0, 0, 0]` | Camera look-at target |
| `cinematicPath` | `CameraKeyframe[]` | - | Path for cinematic mode |
| `onCameraChange` | `(position, target) => void` | - | Callback on camera update |

#### Camera Modes

- **Orbit**: Rotate around a center point with mouse controls
- **Fly**: Free-flying camera with keyboard controls
- **Fixed**: Static camera position
- **Cinematic**: Animated camera paths with keyframes

#### Camera Presets

| Preset | Position | Description |
|--------|----------|-------------|
| `default` | `[5, 5, 5]` | Diagonal view |
| `top` | `[0, 10, 0]` | Bird's eye view |
| `front` | `[0, 5, 10]` | Front view |
| `side` | `[10, 5, 0]` | Side profile |
| `isometric` | `[7, 7, 7]` | Isometric angle |

### 2. CameraControlsUI

UI component for interactive camera control panel.

```tsx
import { CameraControlsUI } from './components/three';

<CameraControlsUI
  mode="orbit"
  preset="default"
  autoRotate={false}
  enableZoom={true}
  enablePan={true}
  enableRotate={true}
  onModeChange={(mode) => console.log(mode)}
  onPresetChange={(preset) => console.log(preset)}
  onAutoRotateToggle={() => console.log('toggle')}
  onZoomToggle={() => console.log('zoom')}
  onPanToggle={() => console.log('pan')}
  onRotateToggle={() => console.log('rotate')}
  onReset={() => console.log('reset')}
  compact={false}
/>
```

### 3. InteractiveScene

All-in-one component that combines Scene3D with camera controls and UI.

```tsx
import { InteractiveScene, DataBars3D } from './components/three';

<InteractiveScene
  className="w-full h-[600px]"
  showControls={true}
  compactControls={false}
>
  <DataBars3D data={chartData} />
</InteractiveScene>
```

### 4. FlyControls

Free-flying camera controls with keyboard input.

#### Keyboard Controls

| Key | Action |
|-----|--------|
| `W` | Move forward |
| `S` | Move backward |
| `A` | Move left |
| `D` | Move right |
| `R` | Move up |
| `F` | Move down |
| `Q` | Roll left |
| `E` | Roll right |
| `↑` | Pitch up |
| `↓` | Pitch down |
| `←` | Yaw left |
| `→` | Yaw right |

### 5. FirstPersonControls

First-person shooter style camera controls.

- **Click** to request pointer lock
- **WASD** or **Arrow Keys** for movement
- **Mouse Movement** for looking around (when pointer locked)

### 6. CinematicCamera

Automated camera animations with keyframe support.

```tsx
import { CinematicCamera } from './components/three';

const keyframes = [
  { position: [5, 5, 5], target: [0, 0, 0], duration: 2, easing: 'easeInOut' },
  { position: [0, 10, 0], target: [0, 0, 0], duration: 3, easing: 'easeOut' },
  { position: [-5, 5, 5], target: [0, 0, 0], duration: 2, easing: 'easeIn' },
];

<CinematicCamera
  keyframes={keyframes}
  loop={true}
  autoPlay={true}
/>
```

## Hooks

### useCamera

React hook for managing camera state.

```tsx
import { useCamera } from './hooks';

function MyComponent() {
  const camera = useCamera({
    mode: 'orbit',
    autoRotate: false,
    position: [5, 5, 5],
  });

  return (
    <div>
      <button onClick={camera.toggleAutoRotate}>Toggle Rotation</button>
      <button onClick={() => camera.setPreset('top')}>Top View</button>
      <button onClick={camera.reset}>Reset</button>
    </div>
  );
}
```

### useCameraPosition

Hook for tracking camera position updates.

### useCinematicCamera

Hook for controlling cinematic camera playback.

## Usage Examples

### Basic Interactive Scene

```tsx
import { InteractiveScene, DataBars3D } from './components/three';

function Chart3D() {
  const data = [
    { label: 'Jan', value: 65 },
    { label: 'Feb', value: 78 },
    { label: 'Mar', value: 52 },
  ];

  return (
    <InteractiveScene>
      <DataBars3D data={data} />
    </InteractiveScene>
  );
}
```

### Custom Camera Configuration

```tsx
import { Scene3D, CameraControls, DataBars3D } from './components/three';

function CustomScene() {
  return (
    <Scene3D camera={{ position: [10, 10, 10] }}>
      <CameraControls
        mode="orbit"
        autoRotate={true}
        autoRotateSpeed={2}
        minDistance={5}
        maxDistance={30}
      />
      <DataBars3D data={chartData} />
    </Scene3D>
  );
}
```

## Styling

All camera UI components follow the project's cyberpunk theme with glass morphism, fire color highlights, and glow effects.
