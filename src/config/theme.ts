/**
 * Fire & Shadow Design System
 * Centralized theme configuration for consistent styling across the application
 */

// Color Palette - Fire & Shadow Theme
export const colors = {
  // Primary Colors
  primary: {
    flameOrange: '#FF6B35',
    deepCrimson: '#C1121F',
    cyberBlue: '#00D9FF',
    electricPurple: '#A855F7',
    neonGreen: '#10B981',
  },
  
  // Backgrounds
  background: {
    dark: '#0A0E27',
    darker: '#050614',
    card: '#1A1F3A',
    overlay: 'rgba(10, 14, 39, 0.85)',
  },
  
  // Accents
  accent: {
    gold: '#FFD700',
    silver: '#C0C0C0',
    ember: '#FF4500',
    frost: '#00CED1',
  },
  
  // Gradients (CSS strings)
  gradients: {
    fire: 'linear-gradient(135deg, #FF6B35 0%, #C1121F 100%)',
    cyber: 'linear-gradient(135deg, #00D9FF 0%, #A855F7 100%)',
    sunset: 'linear-gradient(135deg, #FF6B35 0%, #FFD700 50%, #C1121F 100%)',
    aurora: 'linear-gradient(135deg, #A855F7 0%, #00D9FF 50%, #10B981 100%)',
    fireGlow: 'radial-gradient(circle, rgba(255, 107, 53, 0.3) 0%, transparent 70%)',
    cyberGlow: 'radial-gradient(circle, rgba(0, 217, 255, 0.3) 0%, transparent 70%)',
  },
  
  // Text Colors
  text: {
    primary: '#FFFFFF',
    secondary: '#B0B8C8',
    muted: '#6B7280',
    accent: '#00D9FF',
  },
} as const;

// Typography Settings
export const typography = {
  // Font Families
  fontFamily: {
    sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
    mono: ['Fira Code', 'Monaco', 'Courier New', 'monospace'],
    display: ['Orbitron', 'Inter', 'sans-serif'],
  },
  
  // Font Sizes (following a consistent scale)
  fontSize: {
    xs: '0.75rem',      // 12px
    sm: '0.875rem',     // 14px
    base: '1rem',       // 16px
    lg: '1.125rem',     // 18px
    xl: '1.25rem',      // 20px
    '2xl': '1.5rem',    // 24px
    '3xl': '1.875rem',  // 30px
    '4xl': '2.25rem',   // 36px
    '5xl': '3rem',      // 48px
    '6xl': '3.75rem',   // 60px
    '7xl': '4.5rem',    // 72px
  },
  
  // Font Weights
  fontWeight: {
    thin: 100,
    extralight: 200,
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
    black: 900,
  },
  
  // Line Heights
  lineHeight: {
    none: 1,
    tight: 1.25,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
  },
} as const;

// Spacing Values (based on 4px scale)
export const spacing = {
  px: '1px',
  0: '0',
  1: '4px',
  2: '8px',
  3: '12px',
  4: '16px',
  5: '20px',
  6: '24px',
  8: '32px',
  10: '40px',
  12: '48px',
  16: '64px',
  20: '80px',
  24: '96px',
  32: '128px',
} as const;

// Animation Constants
export const animations = {
  // Easing Curves
  easing: {
    default: 'cubic-bezier(0.4, 0, 0.2, 1)',
    linear: 'linear',
    in: 'cubic-bezier(0.4, 0, 1, 1)',
    out: 'cubic-bezier(0, 0, 0.2, 1)',
    inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    elastic: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
  },
  
  // Duration Values (in milliseconds)
  duration: {
    instant: 50,
    fast: 150,
    normal: 300,
    slow: 500,
    slower: 700,
    slowest: 1000,
  },
  
  // Duration Values (in seconds, for CSS)
  durationSeconds: {
    instant: '0.05s',
    fast: '0.15s',
    normal: '0.3s',
    slow: '0.5s',
    slower: '0.7s',
    slowest: '1s',
  },
} as const;

// Border Radius
export const borderRadius = {
  none: '0',
  sm: '0.125rem',
  default: '0.25rem',
  md: '0.375rem',
  lg: '0.5rem',
  xl: '0.75rem',
  '2xl': '1rem',
  '3xl': '1.5rem',
  full: '9999px',
} as const;

// Shadows
export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  default: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
  glow: {
    flame: '0 0 20px rgba(255, 107, 53, 0.5), 0 0 40px rgba(255, 107, 53, 0.3)',
    cyber: '0 0 20px rgba(0, 217, 255, 0.5), 0 0 40px rgba(0, 217, 255, 0.3)',
    purple: '0 0 20px rgba(168, 85, 247, 0.5), 0 0 40px rgba(168, 85, 247, 0.3)',
    green: '0 0 20px rgba(16, 185, 129, 0.5), 0 0 40px rgba(16, 185, 129, 0.3)',
  },
} as const;

// Type exports for TypeScript
export type Colors = typeof colors;
export type Typography = typeof typography;
export type Spacing = typeof spacing;
export type Animations = typeof animations;
export type BorderRadius = typeof borderRadius;
export type Shadows = typeof shadows;
