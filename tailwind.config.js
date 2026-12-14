/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#030205',
        coal: '#09060B',
        burgundy: '#450A1C',
        blood: '#8B1029',
        wine: '#5B0D24',
        plum: '#24112F',
        violet: '#392044',
        midnight: '#10182D',
        silver: '#A8A0AA',
        moon: '#E8DCE5',
      },
      fontFamily: {
        display: ['Cinzel', 'Cormorant Garamond', 'serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.42em',
      },
      boxShadow: {
        blood: '0 0 40px -8px rgba(139, 16, 41, 0.75)',
        halo: '0 0 120px -20px rgba(139, 16, 41, 0.55)',
      },
      transitionTimingFunction: {
        silk: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
