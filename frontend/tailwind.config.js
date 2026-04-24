/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    // Only font-normal (400) allowed — no bold or semibold anywhere
    fontWeight: {
      normal: '400',
    },
    extend: {
      colors: {
        bg:      '#f5f5f2',
        surface: '#efefeb',
        card:    '#ffffff',
        border:  'rgba(0,0,0,0.08)',
        violet:  '#6d28d9',
        cyan:    '#0891b2',
        ink:     '#18181b',
        muted:   '#71717a',
        faint:   '#e4e4e7',
        success: '#059669',
        danger:  '#dc2626',
        warning: '#d97706',
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        card:  '0 1px 4px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.05)',
        focus: '0 0 0 3px rgba(109,40,217,0.12)',
        btn:   '0 1px 2px rgba(109,40,217,0.2)',
      },
      animation: {
        'fade-in':  'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'spin-slow':'spin 1.5s linear infinite',
      },
      keyframes: {
        fadeIn:  { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(12px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
};
