# Agent Guide

## Setup Commands
```bash
npm install --legacy-peer-deps
```

## Development Commands
- **Build**: `npm run build`
- **Lint**: `npm run lint`
- **Test**: (Not configured)
- **Dev Server**: `npm run dev`

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 5 (strict mode)
- **Styling**: Tailwind CSS v4
- **Animation**: Framer Motion
- **State Management**: Zustand
- **Charts**: Recharts
- **3D Graphics**: Three.js, React Three Fiber, React Three Drei
- **Icons**: Lucide React
- **Utilities**: clsx, tailwind-merge, date-fns

## Architecture
- Next.js App Router architecture
- Strict TypeScript with all type-checking options enabled
- Tailwind CSS v4 with @import directive in globals.css
- Utility functions in `lib/` directory

## Code Conventions
- Use TypeScript strict mode
- Use App Router (not Pages Router)
- Components in `app/` directory
- Utilities in `lib/` directory
- Use `cn()` utility from `lib/utils.ts` for className merging
- Follow Next.js 14+ conventions and best practices
