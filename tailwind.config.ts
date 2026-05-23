/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        'brand-green':  '#7AB648',
        'brand-blue':   '#2D4FA3',
        'brand-purple': '#8B5EA4',
        'brand-ice':    '#A8CCE0',
        'dark':         '#0D0D1A',
        'dark2':        '#0a0d16',
      },
    },
  },
  plugins: [],
};

