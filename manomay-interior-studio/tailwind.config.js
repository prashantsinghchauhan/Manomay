/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        sandstone: '#F6F1EA',
        linen: '#EFE7DC',
        parchment: '#FAF7F2',
        ink: '#1F1E1C',
        muted: '#5E5952',
        clay: '#B66346',
        'clay-dark': '#964E35',
        sage: '#6E7F6B',
        'sage-soft': '#E6ECE4',
        borderwarm: '#DFD5C8',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
