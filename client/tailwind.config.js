/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0F172A',
        secondary: '#15803D',
        success: '#15803D',
        warning: '#B45309',
        error: '#BA1A1A',
        info: '#1D4ED8',
        surface: '#F7F9FB',
        'surface-bright': '#FFFFFF',
        'surface-container': '#ECEEF0',
        'on-surface': '#0F172A',
        'on-surface-variant': '#475569',
        outline: '#64748B',
        'outline-variant': '#CBD5E1',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        headline: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '8px',
        md: '12px',
        lg: '16px',
      },
      boxShadow: {
        sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
      },
    },
  },
  plugins: [],
};
