module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx,html}'],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210, 70%, 45%)', // teal variant
        secondary: 'hsl(260, 60%, 55%)', // indigo variant
        accent: 'hsl(30, 95%, 55%)', // orange for notifications
      },
      borderRadius: {
        'lg': '0.75rem',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
