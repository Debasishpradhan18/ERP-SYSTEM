/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: '#08090D',
        darkCard: 'rgba(17, 22, 34, 0.58)',
        darkCardHover: 'rgba(26, 33, 52, 0.72)',
        darkBorder: 'rgba(255, 255, 255, 0.09)',
        brandCyan: '#06B6D4',
        brandBlue: '#3B82F6',
        brandGreen: '#10B981',
        brandSlate: '#64748B',
        brandRed: '#F43F5E',
        brandPurple: '#8B5CF6',
        brandOrange: '#F59E0B',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.45)',
        'glow-cyan': '0 0 24px -4px rgba(6, 182, 212, 0.35)',
        'glow-purple': '0 0 24px -4px rgba(139, 92, 246, 0.35)',
      },
    },
  },
  plugins: [],
}
