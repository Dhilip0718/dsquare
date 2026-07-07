/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        'coco': {
          'charcoal': '#2D2D2D',
          'charcoal-light': '#4A4A4A',
          'offwhite': '#FAF9F6',
          'cream': '#F5F3EE',
          'green': '#7B9E87',
          'green-light': '#A3C4AC',
          'peach': '#F5C6AA',
          'peach-light': '#FFE4D6',
        }
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'display': ['Outfit', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(0, 0, 0, 0.05)',
        'soft-lg': '0 8px 30px rgba(0, 0, 0, 0.08)',
        'soft-xl': '0 12px 40px rgba(0, 0, 0, 0.1)',
      }
    },
  },
  plugins: [],
}
