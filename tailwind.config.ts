import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#E84D1A',
          soft: '#FFF2ED',
          hover: '#D03D12',
        },
        secondary: {
          DEFAULT: '#003B6F',
          soft: '#E8F1F8',
        },
        success: {
          DEFAULT: '#2D8A3E',
          soft: '#E8F5EA',
        },
        warning: {
          DEFAULT: '#C47600',
          soft: '#FFF7E0',
        },
        bg: '#FAFAF8',
        'bg-elevated': '#FFFFFF',
        'bg-muted': '#F0EEE8',
        fg: '#1A1A16',
        'fg-muted': '#5A5A4E',
        'fg-subtle': '#8A8A7E',
        border: '#E0DDD0',
        'border-strong': '#C8C4B0',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        sm: '6px',
        md: '12px',
        lg: '18px',
        xl: '24px',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(26,26,22,0.04)',
        md: '0 4px 12px rgba(26,26,22,0.06)',
        lg: '0 12px 32px rgba(26,26,22,0.08)',
        xl: '0 20px 48px rgba(26,26,22,0.10)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
export default config