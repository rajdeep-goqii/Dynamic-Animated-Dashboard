# Dynamic Animated Dashboard

A modern Next.js 14+ application with TypeScript, Tailwind CSS v4, and various animation and visualization libraries.

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript 5** - Strict type checking enabled
- **Tailwind CSS v4** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Zustand** - State management
- **Recharts** - Chart library
- **Three.js & React Three Fiber** - 3D graphics
- **React Three Drei** - Three.js helpers
- **Lucide React** - Icon library
- **date-fns** - Date utility library

## Getting Started

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build

```bash
npm run build
```

### Production Server

```bash
npm start
```

### Linting

```bash
npm run lint
```

## TypeScript Configuration

The project uses strict TypeScript configuration with all strict type-checking options enabled:

- `strict: true`
- `noImplicitAny: true`
- `strictNullChecks: true`
- `strictFunctionTypes: true`
- `strictBindCallApply: true`
- `strictPropertyInitialization: true`
- `noImplicitThis: true`
- `alwaysStrict: true`
- `noUnusedLocals: true`
- `noUnusedParameters: true`
- `noImplicitReturns: true`
- `noFallthroughCasesInSwitch: true`
- `noUncheckedIndexedAccess: true`
- `noImplicitOverride: true`
- `noPropertyAccessFromIndexSignature: true`

## Tailwind CSS v4

The project uses Tailwind CSS v4 with the `@import "tailwindcss"` directive in `app/globals.css`.

## Project Structure

```
├── app/
│   ├── globals.css      # Global styles with Tailwind v4 import
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
├── lib/
│   └── utils.ts         # Utility functions (cn helper)
├── public/              # Static assets
├── next.config.ts       # Next.js configuration
├── tailwind.config.ts   # Tailwind CSS configuration
├── tsconfig.json        # TypeScript configuration
└── package.json         # Dependencies and scripts
```

## Installed Dependencies

### Production Dependencies
- `next` - React framework
- `react` & `react-dom` - React library
- `framer-motion` - Animation library
- `zustand` - State management
- `recharts` - Charting library
- `three` - 3D graphics library
- `@react-three/fiber` - React renderer for Three.js
- `@react-three/drei` - Helper components for React Three Fiber
- `lucide-react` - Icon library
- `clsx` - Utility for constructing className strings
- `tailwind-merge` - Merge Tailwind CSS classes
- `date-fns` - Date utility library

### Development Dependencies
- `typescript` - TypeScript compiler
- `@types/react` - React type definitions
- `@types/react-dom` - React DOM type definitions
- `@types/node` - Node.js type definitions
- `@types/three` - Three.js type definitions
- `tailwindcss` - Tailwind CSS framework
- `postcss` - CSS processor
- `autoprefixer` - PostCSS plugin
- `eslint` - Linting utility
- `eslint-config-next` - Next.js ESLint configuration
