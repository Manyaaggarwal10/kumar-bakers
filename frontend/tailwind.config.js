/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        choc: {
          950: '#2B160C',
          900: '#3D2314',
          800: '#4A2E1F',
          700: '#5C3A21',
          600: '#744A2C',
          500: '#8B5A2B',
          400: '#A87441',
          200: '#D8C0A6',
        },
        cream: {
          50: '#FFFDF9',
          100: '#FFFBF4',
          200: '#FDF3E0',
          300: '#F8E7C7',
        },
        blush: {
          100: '#FDEDF2',
          200: '#FBDCE6',
          300: '#F6C9D8',
          400: '#EDA5BE',
        },
        toffee: {
          400: '#E8935C',
          500: '#DE7C3E',
          600: '#C7652A',
        },
      },
      fontFamily: {
        display: ['"Fredoka"', 'ui-rounded', 'sans-serif'],
        body: ['"Nunito"', 'ui-sans-serif', 'sans-serif'],
        hand: ['"Caveat"', 'cursive'],
      },
      boxShadow: {
        soft: '0 10px 26px -12px rgba(74, 46, 31, 0.22)',
        card: '0 6px 18px -8px rgba(74, 46, 31, 0.16)',
        button: '0 4px 0 0 rgba(43, 22, 12, 0.55)',
        buttonHover: '0 6px 0 0 rgba(43, 22, 12, 0.55)',
        buttonActive: '0 1px 0 0 rgba(43, 22, 12, 0.55)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-8px) rotate(5deg)' },
        },
        popIn: {
          '0%': { opacity: 0, transform: 'scale(0.94) translateY(6px)' },
          '100%': { opacity: 1, transform: 'scale(1) translateY(0)' },
        },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        popIn: 'popIn 0.18s ease-out',
      },
    },
  },
  plugins: [],
};
