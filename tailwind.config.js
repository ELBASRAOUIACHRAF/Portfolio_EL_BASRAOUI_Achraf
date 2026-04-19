/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg:      '#080C14',
        surface: '#0D1421',
        card:    '#111827',
        border:  '#1E2D45',
        cyan:    '#00E5CC',
        cyan2:   '#00B4D8',
        muted:   '#4A6080',
        text:    '#C8D8EA',
        white:   '#EDF2F7',
      },
      fontFamily: {
        mono:  ['"Space Mono"', 'monospace'],
        sans:  ['"DM Sans"', 'sans-serif'],
      },
      backgroundImage: {
        'grid': "linear-gradient(rgba(0,229,204,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,204,0.03) 1px, transparent 1px)",
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 8s linear infinite',
      }
    },
  },
  plugins: [],
}