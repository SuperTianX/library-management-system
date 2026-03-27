import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{vue,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Noto Sans SC', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: 'hsl(var(--brand-50))',
          100: 'hsl(var(--brand-100))',
          200: 'hsl(var(--brand-200))',
          300: 'hsl(var(--brand-300))',
          400: 'hsl(var(--brand-400))',
          500: 'hsl(var(--brand-500))',
          600: 'hsl(var(--brand-600))',
          700: 'hsl(var(--brand-700))',
          800: 'hsl(var(--brand-800))',
          900: 'hsl(var(--brand-900))',
        },
        surface: {
          DEFAULT: 'hsl(var(--surface))',
          elevated: 'hsl(var(--surface-elevated))',
          overlay: 'hsl(var(--surface-overlay))',
        },
        content: {
          DEFAULT: 'hsl(var(--content))',
          secondary: 'hsl(var(--content-secondary))',
          tertiary: 'hsl(var(--content-tertiary))',
          inverse: 'hsl(var(--content-inverse))',
        },
        sidebar: {
          bg: 'hsl(var(--sidebar-bg))',
          text: 'hsl(var(--sidebar-text))',
          'text-active': 'hsl(var(--sidebar-text-active))',
          'item-hover': 'hsl(var(--sidebar-item-hover))',
          'item-active': 'hsl(var(--sidebar-item-active))',
        },
        stat: {
          blue: 'hsl(var(--stat-blue))',
          'blue-bg': 'hsl(var(--stat-blue-bg))',
          green: 'hsl(var(--stat-green))',
          'green-bg': 'hsl(var(--stat-green-bg))',
          amber: 'hsl(var(--stat-amber))',
          'amber-bg': 'hsl(var(--stat-amber-bg))',
          purple: 'hsl(var(--stat-purple))',
          'purple-bg': 'hsl(var(--stat-purple-bg))',
        },
        border: {
          DEFAULT: 'hsl(var(--border-default))',
          light: 'hsl(var(--border-light))',
        },
        success: 'hsl(var(--success))',
        warning: 'hsl(var(--warning))',
        danger: 'hsl(var(--danger))',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        'card-hover': 'var(--shadow-card-hover)',
        stat: 'var(--shadow-stat)',
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1rem',
      },
    },
  },
  plugins: [],
}

export default config
