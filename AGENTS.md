# Agent Guide

## Setup Commands
```bash
npm install
```

## Development Commands
- **Build**: `npm run build` - Compiles TypeScript and builds with Vite
- **Lint**: `npm run lint` - Runs ESLint on TypeScript files
- **Test**: (Not configured)
- **Dev Server**: `npm run dev` - Starts Vite development server

## Tech Stack
- React 18.3.1
- TypeScript 5.4.5
- Tailwind CSS 4.0.0
- Vite 5.2.10
- Framer Motion 12.33.0
- Lucide React 0.344.0
- ESLint 9 with TypeScript support

## Architecture
The project implements a cyberpunk-themed layout system with advanced micro-interactions.

### Layout Components (`src/components/layout/`)
1. **Header**: Navigation header with mobile menu toggle, glow effects, and responsive design
2. **Sidebar**: Collapsible sidebar with navigation items, badges, and system status widget
3. **Footer**: Minimal footer with social links and branding
4. **Container**: Content wrapper with configurable max-width and padding options

### UI Components (`src/components/ui/`)
1. **Button**: Enhanced with magnetic attraction and ripple effects
   - Props: `magnetic`, `cyber`, `variant`, `size`
2. **Card**: 3D tilt effects with mouse tracking
   - Props: `tilt`, `hover`, `padding`
3. **InteractiveCard**: Combined tilt + ripple + spotlight effects
   - Props: `maxRotation`, `scale`, `enableRipple`, `rippleColor`
4. **Input**: Form input with optional ripple effects
5. **Badge**: Status badges
6. **Tooltip**: Hover tooltips

### Animation Components (`src/components/animations/`)
1. **MouseFollower**: Custom cursor with glowing orange circle and spring physics
2. **MagneticButton**: Standalone magnetic button component
3. **RippleEffect**: Reusable ripple animation component
4. **ScrollReveal**: Scroll-triggered animations
5. **PageTransition**: Page transition effects
6. **FloatingElements**: Floating particle effects
7. **ParallaxSection**: Parallax scrolling sections

### Custom Hooks (`src/hooks/`)
1. **useRipple**: Manages ripple effects
2. **useMagneticEffect**: Provides magnetic attraction behavior
3. **useCardTilt**: Handles 3D tilt calculations
4. **useTypewriter**: Typewriter text effect

All components are fully typed with TypeScript and exported through index files.

## Code Conventions
- **Styling**: Tailwind CSS v4 with custom CSS classes for glass morphism and glow effects
- **Color Scheme**: Fire & Shadow (#FF6B35 accent on #000000/#0F0F0F backgrounds)
- **Icons**: Lucide React icons throughout
- **TypeScript**: Strict mode enabled, proper prop types for all components
- **Animations**: Framer Motion for performant micro-interactions
  - Uses `transform` and `opacity` for GPU acceleration
  - `useMotionValue` and `useSpring` for smooth physics
  - All animations optimized for 60fps
- **CSS Classes**:
  - `.gradient-text`: Animated gradient text effect
  - `.glass-card`: Glass morphism with backdrop blur
  - `.glow-effect`: Hover glow animations
  - `.fire-glow`: Box shadow glow in fire color
  - `.animate-ripple`: Click ripple effect
  - `.transform-gpu`: Force GPU acceleration
- **Responsive**: Mobile-first approach with Tailwind breakpoints
- **Custom Cursor**: All components include `data-custom-cursor-mount` attributes
- **Performance**: All interactions use GPU-accelerated properties only

## Micro-Interactions
See `MICRO_INTERACTIONS.md` for detailed documentation on:
- Custom cursor follower with spring physics
- Magnetic buttons that attract to cursor
- Click ripple effects on interactive elements
- 3D card tilt effects based on mouse position
- Performance optimization techniques
