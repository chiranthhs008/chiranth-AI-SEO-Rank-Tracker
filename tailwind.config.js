/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: '#101828',
        navy: '#1B4F9C',
        sky2: '#3B82F6',
        mist: '#F8FAFC',
        line: '#EAEFF5',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 10px 40px rgba(16,24,40,.06)',
      },
    },
  },
  plugins: [],
};
