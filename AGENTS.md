# Agent Guide

## Setup Commands
```bash
npm install
```

## Development Commands
- **Build**: `npm run build`
- **Lint**: `npm run lint`
- **Test**: (Not configured)
- **Dev Server**: `npm run dev` (runs on http://localhost:3000)

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode enabled)
- **Styling**: Tailwind CSS v4 with Fire & Shadow design system
- **Animation**: Framer Motion
- **Linting**: ESLint with Next.js config

## Architecture
This is a Next.js 14 project using the App Router architecture with:
- TypeScript in strict mode with enhanced type safety
- App directory structure under `src/app/`
- Server Components by default
- File-based routing
- Tailwind CSS v4 with custom Fire & Shadow design system
- Centralized theme configuration in `src/config/theme.ts`
- Custom cursor component with Framer Motion

## Code Conventions
- TypeScript strict mode enabled - no `any` types allowed
- All compiler options configured for maximum type safety
- Using App Router conventions (layout.tsx, page.tsx)
- Tailwind CSS v4 for styling with utility-first approach
- Custom design system with Fire & Shadow color palette
- ESLint for code quality enforcement
