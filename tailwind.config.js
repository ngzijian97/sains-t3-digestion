/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FAF7F0',
          100: '#F5F0E4',
          200: '#EAE1CE',
          300: '#D8CCB4',
        },
        ink: {
          900: '#1E293B',
          700: '#334155',
          500: '#64748B',
        },
      },
      fontFamily: {
        sans: [
          '"PingFang SC"',
          '"Microsoft YaHei"',
          '"Noto Sans SC"',
          'system-ui',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};
