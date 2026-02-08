import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'flame-orange': '#FF6B35',
        'neon-orange': '#FFA500',
        'amber-glow': '#FFD23F',
        'deep-orange': '#FF4500',
        'pure-black': '#000000',
        'charcoal': '#0F0F0F',
        'carbon': '#1A1A1A',
        'panel': '#252525',
        'electric-green': '#00FF88',
        'cyber-blue': '#00D4FF',
        'warning-gold': '#FFD23F',
        'error-red': '#FF3333',
      },
      backgroundImage: {
        'fire-gradient': 'linear-gradient(135deg, #FF4500 0%, #FF6B35 50%, #FFA500 100%)',
        'radial-glow': 'radial-gradient(circle, #FFA500 0%, #FF6B35 50%, transparent 100%)',
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': {
            opacity: '1',
            boxShadow: '0 0 20px #FFA500, 0 0 40px #FF6B35',
          },
          '50%': {
            opacity: '0.8',
            boxShadow: '0 0 30px #FFA500, 0 0 60px #FF6B35',
          },
        },
        float: {
          '0%, 100%': {
            transform: 'translateY(0)',
          },
          '50%': {
            transform: 'translateY(-10px)',
          },
        },
        glow: {
          '0%, 100%': {
            textShadow: '0 0 10px #FFA500, 0 0 20px #FF6B35',
          },
          '50%': {
            textShadow: '0 0 20px #FFA500, 0 0 40px #FF6B35, 0 0 60px #FF4500',
          },
        },
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        float: 'float 3s ease-in-out infinite',
        glow: 'glow 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
