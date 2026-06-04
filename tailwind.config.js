/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        cream: '#FDF6E3',
        pink: '#FFE4E1',
        blue: '#E0F7FA',
        brown: '#8B7355',
        gold: '#D4AF37',
        green: '#98FB98',
        purple: '#E6E6FA',
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'cursive'],
        hand: ['"Ma Shan Zheng"', 'cursive'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'fly': 'fly 4s ease-in-out infinite',
        'petal': 'petal 6s ease-in-out infinite',
        'fade-in': 'fadeIn 1s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'breathe': 'breathe 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fly: {
          '0%, 100%': { transform: 'translate(0, 0) rotate(0deg)' },
          '25%': { transform: 'translate(20px, -15px) rotate(10deg)' },
          '50%': { transform: 'translate(40px, 0) rotate(0deg)' },
          '75%': { transform: 'translate(20px, 15px) rotate(-10deg)' },
        },
        petal: {
          '0%': { transform: 'translateY(-10px) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(100vh) rotate(720deg)', opacity: '0' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        breathe: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.02)' },
        },
      },
    },
  },
  plugins: [],
};
