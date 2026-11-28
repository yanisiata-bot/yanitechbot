/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: {
          DEFAULT: '#0A1128',
          deep: '#060B1A',
          surface: '#111A36',
          card: '#162038',
          elevated: '#1C2947',
        },
        slateyt: {
          DEFAULT: '#9E9E9E',
          light: '#CBD5E1',
          muted: '#8B9BB4',
        },
        neon: {
          DEFAULT: '#00D4FF',
          soft: 'rgba(0, 212, 255, 0.14)',
          glow: 'rgba(0, 212, 255, 0.28)',
        },
        violet: {
          yt: '#9B5CFF',
          light: '#C49BFF',
          soft: 'rgba(155, 92, 255, 0.16)',
        },
        copper: {
          DEFAULT: '#B87333',
          ember: '#E87A2B',
          hover: '#D47B32',
          light: '#F2A359',
          soft: 'rgba(232, 122, 43, 0.16)',
        },
      },
      fontFamily: {
        head: ['Manrope', 'system-ui', 'sans-serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        editorial: '6px',
      },
      boxShadow: {
        'yt-card': '0 20px 50px -20px rgba(0, 0, 0, 0.7)',
        'yt-neon': '0 0 36px -10px rgba(0, 212, 255, 0.28)',
        'yt-violet': '0 0 36px -10px rgba(155, 92, 255, 0.34)',
        'yt-copper': '0 10px 30px -10px rgba(232, 122, 43, 0.48)',
      },
    },
  },
  plugins: [],
};
