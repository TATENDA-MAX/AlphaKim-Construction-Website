/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        industrial: {
          950: '#0B0C0E',
          900: '#111315',
          800: '#1D2023',
          700: '#2A2F33',
          600: '#3D444A',
          400: '#737E88',
          200: '#C7CDD2',
          100: '#E5E8EB',
          50: '#F4F5F6',
          gold: {
            DEFAULT: '#F59E0B', // Safety gold
            hover: '#D97706',
            light: '#FBBF24',
          },
          amber: {
            DEFAULT: '#EA580C', // Amber accent
            hover: '#C2410C',
          },
          terracotta: {
            DEFAULT: '#9A3412',
            light: '#C2410C',
          },
          zinc: {
            DEFAULT: '#14532D', // Zinc green accent
            light: '#166534',
          }
        }
      },
      fontFamily: {
        heading: ['Outfit', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'marquee': 'marquee 40s linear infinite',
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
