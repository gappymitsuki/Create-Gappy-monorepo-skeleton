/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    // Include UI package components
    '../../packages/ui/src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Admin-specific colors
        // 管理画面専用カラー
        admin: {
          primary: '#6366F1', // Indigo
          secondary: '#8B5CF6', // Purple
          success: '#10B981', // Green
          warning: '#F59E0B', // Amber
          danger: '#EF4444', // Red
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
