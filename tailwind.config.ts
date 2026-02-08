import type { Config } from 'tailwindcss';
import { colors, typography, spacing, borderRadius, shadows } from './src/config/theme';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary colors
        'flame-orange': colors.primary.flameOrange,
        'deep-crimson': colors.primary.deepCrimson,
        'cyber-blue': colors.primary.cyberBlue,
        'electric-purple': colors.primary.electricPurple,
        'neon-green': colors.primary.neonGreen,
        
        // Background colors
        'bg-dark': colors.background.dark,
        'bg-darker': colors.background.darker,
        'bg-card': colors.background.card,
        'bg-overlay': colors.background.overlay,
        
        // Accent colors
        'accent-gold': colors.accent.gold,
        'accent-silver': colors.accent.silver,
        'accent-ember': colors.accent.ember,
        'accent-frost': colors.accent.frost,
        
        // Text colors
        'text-primary': colors.text.primary,
        'text-secondary': colors.text.secondary,
        'text-muted': colors.text.muted,
        'text-accent': colors.text.accent,
      },
      
      fontFamily: {
        sans: typography.fontFamily.sans,
        mono: typography.fontFamily.mono,
        display: typography.fontFamily.display,
      },
      
      fontSize: {
        xs: typography.fontSize.xs,
        sm: typography.fontSize.sm,
        base: typography.fontSize.base,
        lg: typography.fontSize.lg,
        xl: typography.fontSize.xl,
        '2xl': typography.fontSize['2xl'],
        '3xl': typography.fontSize['3xl'],
        '4xl': typography.fontSize['4xl'],
        '5xl': typography.fontSize['5xl'],
        '6xl': typography.fontSize['6xl'],
        '7xl': typography.fontSize['7xl'],
      },
      
      fontWeight: {
        thin: typography.fontWeight.thin,
        extralight: typography.fontWeight.extralight,
        light: typography.fontWeight.light,
        normal: typography.fontWeight.normal,
        medium: typography.fontWeight.medium,
        semibold: typography.fontWeight.semibold,
        bold: typography.fontWeight.bold,
        extrabold: typography.fontWeight.extrabold,
        black: typography.fontWeight.black,
      },
      
      lineHeight: {
        none: typography.lineHeight.none,
        tight: typography.lineHeight.tight,
        snug: typography.lineHeight.snug,
        normal: typography.lineHeight.normal,
        relaxed: typography.lineHeight.relaxed,
        loose: typography.lineHeight.loose,
      },
      
      spacing: {
        px: spacing.px,
        '0': spacing['0'],
        '1': spacing['1'],
        '2': spacing['2'],
        '3': spacing['3'],
        '4': spacing['4'],
        '5': spacing['5'],
        '6': spacing['6'],
        '8': spacing['8'],
        '10': spacing['10'],
        '12': spacing['12'],
        '16': spacing['16'],
        '20': spacing['20'],
        '24': spacing['24'],
        '32': spacing['32'],
      },
      
      borderRadius: {
        none: borderRadius.none,
        sm: borderRadius.sm,
        DEFAULT: borderRadius.default,
        md: borderRadius.md,
        lg: borderRadius.lg,
        xl: borderRadius.xl,
        '2xl': borderRadius['2xl'],
        '3xl': borderRadius['3xl'],
        full: borderRadius.full,
      },
      
      boxShadow: {
        sm: shadows.sm,
        DEFAULT: shadows.default,
        md: shadows.md,
        lg: shadows.lg,
        xl: shadows.xl,
        '2xl': shadows['2xl'],
        inner: shadows.inner,
        'glow-flame': shadows.glow.flame,
        'glow-cyber': shadows.glow.cyber,
        'glow-purple': shadows.glow.purple,
        'glow-green': shadows.glow.green,
      },
      
      backgroundImage: {
        'gradient-fire': colors.gradients.fire,
        'gradient-cyber': colors.gradients.cyber,
        'gradient-sunset': colors.gradients.sunset,
        'gradient-aurora': colors.gradients.aurora,
        'gradient-fire-glow': colors.gradients.fireGlow,
        'gradient-cyber-glow': colors.gradients.cyberGlow,
      },
      
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      
      keyframes: {
        glow: {
          '0%': { filter: 'brightness(1) drop-shadow(0 0 5px currentColor)' },
          '100%': { filter: 'brightness(1.2) drop-shadow(0 0 20px currentColor)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
