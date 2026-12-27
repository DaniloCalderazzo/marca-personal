/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        paper: '#F4EFE4',
        paperDark: '#E9E1D0',
        ink: '#151517',
        inkSoft: '#4A4945',
        booth: '#111214',
        boothCard: '#1A1C20',
        stamp: {
          orange: '#FF4D1C',
          green: '#00A876',
          blue: '#264EFF',
          gold: '#F0B400',
          violet: '#7438E8',
          rose: '#E6396F',
          teal: '#0D8FA3',
        },
      },
      boxShadow: {
        ticket: '0 22px 45px -18px rgba(21, 21, 23, 0.28), 0 8px 18px -10px rgba(21, 21, 23, 0.16)',
        ticketHover: '0 34px 60px -20px rgba(21, 21, 23, 0.36), 0 14px 28px -12px rgba(21, 21, 23, 0.22)',
        stamp: '4px 4px 0px #151517',
        stampLight: '4px 4px 0px #F4EFE4',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        floatSlow: 'floatSlow 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
