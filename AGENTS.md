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
- Lucide React 0.344.0
- ESLint 9 with TypeScript support

## Architecture
The project implements a cyberpunk-themed layout system with four main components:

### Components (`src/components/layout/`)
1. **Header**: Navigation header with mobile menu toggle, glow effects, and responsive design
2. **Sidebar**: Collapsible sidebar with navigation items, badges, and system status widget
3. **Footer**: Minimal footer with social links and branding
4. **Container**: Content wrapper with configurable max-width and padding options

All components are fully typed with TypeScript and exported through `src/components/layout/index.ts`.

## Code Conventions
- **Styling**: Tailwind CSS v4 with custom CSS classes for glass morphism and glow effects
- **Color Scheme**: Fire & Shadow (#FF6B35 accent on #000000/#0F0F0F backgrounds)
- **Icons**: Lucide React icons throughout
- **TypeScript**: Strict mode enabled, proper prop types for all components
- **CSS Classes**:
  - `.gradient-text`: Animated gradient text effect
  - `.glass-card`: Glass morphism with backdrop blur
  - `.glow-effect`: Hover glow animations
  - `.fire-glow`: Box shadow glow in fire color
- **Responsive**: Mobile-first approach with Tailwind breakpoints
- **Custom Cursor**: All components include `data-custom-cursor-mount` attributes for future cursor animations
