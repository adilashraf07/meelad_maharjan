/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // "Madeena night" — the deep green of the Prophet's Mosque dome at dusk.
        ink: {
          DEFAULT: '#0E2A21',
          soft: '#153D30',
          surface: '#1B4838',
          surface2: '#235A47',
          line: 'rgba(247,238,219,0.10)',
        },
        paper: '#F7EEDB', // warm sandstone / manuscript page
        muted: '#A9BFAE',
        gold: '#D9A93B', // minaret gold
        lantern: '#E68A3B', // night-market lantern glow — reserved for "new / live" accents
        silver: '#C3CDC8',
        bronze: '#C97A4A',
      },
      fontFamily: {
        display: ['"Reem Kufi"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        tag: '6px',
      },
    },
  },
  plugins: [],
};
