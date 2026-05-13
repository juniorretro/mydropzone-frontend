/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#FF3B3B',
          orange: '#FF7A00',
          pink: '#FF2E93',
          purple: '#7B2CFF',
          blue: '#2D6BFF',
          'dark-blue': '#0F1C3F',
          yellow: '#FFB000',
        },
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      backgroundImage: {
        'grad-main': 'linear-gradient(135deg, #FF7A00, #FF2E93, #7B2CFF)',
        'grad-btn': 'linear-gradient(135deg, #FF7A00 0%, #FF2E93 50%, #7B2CFF 100%)',
      },
      boxShadow: {
        card: '0 4px 24px rgba(123,44,255,0.10), 0 1px 4px rgba(0,0,0,0.06)',
        hover: '0 8px 40px rgba(123,44,255,0.18), 0 2px 8px rgba(0,0,0,0.10)',
        glow: '0 4px 20px rgba(255,46,147,0.3)',
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
}
