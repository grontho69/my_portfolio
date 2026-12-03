/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Obsidian & Architectural Slate Palette
        dark: {
          950: '#050507',
          900: '#09090b',
          800: '#0d0e12',
          700: '#13151b',
          600: '#1a1d26',
          500: '#252936',
        },
        primary: {
          DEFAULT: '#10b981', // Emerald
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
        },
        accent: {
          emerald: '#10b981',
          mint: '#34d399',
          amber: '#f59e0b',
          gold: '#fbbf24',
          cyan: '#06b6d4',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Space Grotesk', 'Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3.5s ease-in-out infinite',
        'shimmer': 'shimmer 4s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.45', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.04)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
      boxShadow: {
        'glow-sm': '0 0 12px rgba(16, 185, 129, 0.25)',
        'glow': '0 0 24px rgba(16, 185, 129, 0.3)',
        'glow-lg': '0 0 48px rgba(16, 185, 129, 0.22)',
        'card': '0 10px 30px -10px rgba(0, 0, 0, 0.65)',
        'card-hover': '0 20px 45px -12px rgba(0, 0, 0, 0.75), 0 0 0 1px rgba(16, 185, 129, 0.28)',
      },
      screens: {
        xs: '480px',
      },
    },
  },
  plugins: [],
}
