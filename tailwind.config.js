/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1B3A6B',
        accent: '#28C76F',
        bglight: '#F4F6FA',
        textdark: '#2D2D2D',
        danger: '#EA5455',
      },
      fontFamily: { sans: ['Inter', 'Poppins', 'sans-serif'] },
      borderRadius: { xl: '12px' },
    },
  },
  plugins: [],
}
