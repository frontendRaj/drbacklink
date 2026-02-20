/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#4F46E5',
          light: '#6366f1',
          soft: '#EEF2FF',
          dark: '#4338CA',
        },
        surface: {
          DEFAULT: '#FAFBFF',
          card: '#ffffff',
          muted: '#F8FAFC',
        },
        pastel: {
          blue: '#DBEAFE',
          indigo: '#E0E7FF',
          violet: '#EDE9FE',
          purple: '#F3E8FF',
          pink: '#FCE7F3',
          rose: '#FFE4E6',
          mint: '#D1FAE5',
          lime: '#ECFCCB',
          peach: '#FFEDD5',
          amber: '#FEF3C7',
        },
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        soft: '0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.02)',
        'soft-lg': '0 4px 16px rgba(0,0,0,0.06)',
        'soft-xl': '0 8px 30px rgba(0,0,0,0.08)',
        glow: '0 0 40px rgba(79,70,229,0.12)',
        'pastel-lg':
          '0 20px 50px -12px rgba(79, 70, 229, 0.1), 0 0 0 1px rgba(255,255,255,0.8)',
        card: '0 1px 3px rgba(0,0,0,0.04), 0 6px 24px rgba(0,0,0,0.04)',
      },
      backgroundImage: {
        'gradient-hero':
          'radial-gradient(ellipse 100% 80% at 50% -30%, rgba(219,234,254,0.9), rgba(232,221,254,0.5) 40%, transparent 70%), radial-gradient(ellipse 60% 50% at 100% 0%, rgba(252,231,243,0.4), transparent 50%), radial-gradient(ellipse 50% 40% at 0% 50%, rgba(209,250,229,0.3), transparent 50%)',
        'gradient-hero-contentstudio':
          'linear-gradient(180deg, #EEF2FF 0%, #E8ECFF 20%, #F5F3FF 40%, #FAFBFF 60%, #FFFFFF 100%)',
        'gradient-cta':
          'linear-gradient(135deg, #4F46E5 0%, #7C3AED 50%, #9333EA 100%)',
        'gradient-card-1': 'linear-gradient(135deg, #dbeafe 0%, #e0e7ff 100%)',
        'gradient-card-2': 'linear-gradient(135deg, #fce7f3 0%, #ede9fe 100%)',
        'gradient-card-3': 'linear-gradient(135deg, #d1fae5 0%, #ecfccb 100%)',
      },
    },
  },
  plugins: [],
};
