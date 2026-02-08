# Micro-Interactions Documentation

This project includes advanced micro-interactions with performance-optimized animations using Framer Motion.

## Features

### 1. Custom Cursor Follower
A glowing orange circle that follows the mouse cursor with smooth spring physics.

**Location:** `src/components/animations/MouseFollower.tsx`

**Usage:**
```tsx
import { MouseFollower } from '@/components/animations';

function App() {
  return (
    <>
      <MouseFollower />
      {/* Your content */}
    </>
  );
}
```

**Features:**
- Uses `useMotionValue` and `useSpring` for smooth physics-based animation
- Glowing orange gradient with box shadows
- Configurable spring physics (damping: 25, stiffness: 200, mass: 0.5)
- Automatically disabled on touch devices

---

### 2. Magnetic Buttons
Buttons that slightly move toward the cursor when hovering nearby.

**Locations:**
- `src/components/ui/Button.tsx` (built-in `magnetic` prop)
- `src/components/animations/MagneticButton.tsx` (standalone component)

**Usage:**
```tsx
import { Button } from '@/components/ui';

<Button magnetic variant="primary">
  Magnetic Button
</Button>
```

Or use the standalone component:
```tsx
import { MagneticButton } from '@/components/animations';

<MagneticButton 
  strength={0.3} 
  maxDistance={100}
  className="px-4 py-2 bg-fire text-white rounded-lg"
>
  Custom Magnetic Button
</MagneticButton>
```

**Props:**
- `strength`: How much the button moves (default: 0.3)
- `maxDistance`: Maximum distance for magnetic effect (default: 100px)

---

### 3. Click Ripple Effects
Ripple animations that emanate from click points on interactive elements.

**Location:** `src/components/animations/RippleEffect.tsx`

**Usage in Button:**
```tsx
import { Button } from '@/components/ui';

<Button variant="primary">
  Click Me
</Button>
```

**Custom Usage:**
```tsx
import { useRipple } from '@/hooks';
import { RippleEffect } from '@/components/animations';

function CustomComponent() {
  const { ripples, createRipple } = useRipple();
  const ref = useRef(null);

  const handleClick = (e) => {
    createRipple(e, ref.current);
  };

  return (
    <div ref={ref} onClick={handleClick} className="relative overflow-hidden">
      <RippleEffect ripples={ripples} color="bg-white/30" />
      Content
    </div>
  );
}
```

---

### 4. 3D Card Tilt Effects
Cards that tilt in 3D space based on mouse position within the card.

**Location:** `src/components/ui/Card.tsx`

**Usage:**
```tsx
import { Card } from '@/components/ui';

<Card tilt>
  <h3>Tilt Card</h3>
  <p>Move your mouse over this card</p>
</Card>
```

**Props:**
- `tilt`: Enable 3D tilt effect (default: false)
- `hover`: Enable glow on hover (default: false)

**Advanced Usage with InteractiveCard:**
```tsx
import { InteractiveCard } from '@/components/ui';

<InteractiveCard 
  maxRotation={15} 
  scale={1.05}
  enableRipple={true}
  rippleColor="bg-fire/20"
>
  <h3>Fully Interactive Card</h3>
  <p>Tilt + Ripple + Spotlight effects</p>
</InteractiveCard>
```

---

## Custom Hooks

### useRipple
Creates and manages ripple effects.

```tsx
import { useRipple } from '@/hooks';

const { ripples, createRipple } = useRipple();
```

### useMagneticEffect
Provides magnetic attraction behavior.

```tsx
import { useMagneticEffect } from '@/hooks';

const { elementRef, x, y, handleMouseMove, handleMouseLeave } = useMagneticEffect({
  strength: 0.3,
  maxDistance: 100,
  springConfig: { damping: 15, stiffness: 150, mass: 0.1 }
});
```

### useCardTilt
Handles 3D tilt calculations for cards.

```tsx
import { useCardTilt } from '@/hooks';

const { 
  cardRef, 
  controls, 
  isHovered, 
  handleMouseMove, 
  handleMouseEnter, 
  handleMouseLeave 
} = useCardTilt({
  maxRotation: 15,
  scale: 1.02,
  transitionDuration: 0.2
});
```

---

## Performance Optimization

All micro-interactions are optimized for performance:

1. **GPU Acceleration**: All animations use `transform` and `opacity` properties
2. **Spring Physics**: Framer Motion's `useSpring` provides smooth, physics-based animations
3. **Efficient Re-renders**: Motion values don't trigger React re-renders
4. **Cleanup**: Ripple effects are automatically cleaned up after animation
5. **3D Transforms**: Uses `transform-gpu` and `transform-style: preserve-3d` for hardware acceleration

---

## CSS Classes

### Animation Classes
- `.animate-ripple`: Ripple effect animation (0.6s duration)

### Utility Classes
- `.transform-gpu`: Forces GPU acceleration
- `[transform-style:preserve-3d]`: Enables 3D transforms

---

## Demo Component

A complete demonstration of all micro-interactions is available:

```tsx
import { MicroInteractionsDemo } from '@/components/examples';

<MicroInteractionsDemo />
```

This component showcases:
- Custom cursor follower
- Magnetic buttons with various configurations
- Click ripple effects
- 3D card tilt effects
- Combined interactions
- Performance optimization notes

---

## Customization

### Custom Spring Configuration
```tsx
const springConfig = {
  damping: 25,      // Higher = less bouncy
  stiffness: 200,   // Higher = faster
  mass: 0.5         // Higher = more inertia
};
```

### Custom Ripple Colors
```tsx
<RippleEffect ripples={ripples} color="bg-fire/30" />
```

### Custom Tilt Parameters
```tsx
<Card tilt>
  {/* Rotates up to 15 degrees */}
</Card>

<InteractiveCard maxRotation={20} scale={1.1}>
  {/* Custom rotation and scale */}
</InteractiveCard>
```

---

## Browser Support

All effects work on modern browsers with:
- CSS transforms support
- CSS animations support
- requestAnimationFrame support

The custom cursor follower is automatically disabled on touch devices.
