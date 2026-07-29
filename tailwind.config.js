/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#070E22',
          800: '#0B1736',
          700: '#142554',
          600: '#1C3473',
        },
        gold: {
          400: '#FCD34D',
          500: '#F5B82E',
          600: '#D99B16',
        },
        cyan: {
          400: '#4CE3F7',
          500: '#28C2D1',
          600: '#1A9CA9',
        },
        mist: '#F4F7FA'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      animation: {
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', filter: 'drop-shadow(0 0 15px rgba(40, 194, 209, 0.4))' },
          '50%': { opacity: '1', filter: 'drop-shadow(0 0 25px rgba(245, 184, 46, 0.6))' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        }
      }
    },
  },
  plugins: [],
}
