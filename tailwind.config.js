module.exports = {
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './composables/**/*.{js,ts}',
    './plugins/**/*.{js,ts}',
    './app.{js,ts,vue}',
  ],
  theme: {
    extend: {
      animation: {
        'emerge-up': 'emergeUp 0.8s ease-out forwards',
        float: 'float 6s ease-in-out infinite',
        pulse: 'pulse 2s ease-out infinite',
        dataFlow: 'dataFlow 2s linear infinite',
      },
      keyframes: {
        emergeUp: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulse: {
          '0%': { transform: 'translate(-50%, -50%) scale(1)', opacity: '1' },
          '100%': { transform: 'translate(-50%, -50%) scale(2)', opacity: '0' },
        },
        dataFlow: {
          '0%': { transform: 'translateX(-100%) rotate(45deg)' },
          '100%': { transform: 'translateX(100%) rotate(45deg)' },
        },
      },

      colors: {
        gray: {
          50: '#f9f9f9',
          100: '#ececec',
          200: '#e3e3e3',
          300: '#cdcdcd',
          400: '#b4b4b4',
          500: '#9b9b9b',
          600: '#676767',
          700: '#4e4e4e',
          800: '#333333',
          850: '#262626',
          900: '#171717',
          950: '#0d0d0d',
        },

        primary: {
          DEFAULT: '#409EFF', // 主色
          light: '#66b1ff', // 浅蓝
          dark: '#337ecc', // 深蓝

          50: '#ecf5ff', // 最浅蓝
          100: '#d9ecff', // 非常浅
          200: '#c6e2ff',
          300: '#a0cfff',
          400: '#78bfff',
          500: '#409EFF', // 主色
          600: '#3a8ee6',
          700: '#337ecc', // 深色一阶
          800: '#2a6fb0', // 深色二阶
          900: '#1d4f91', // 最深
        },
        success: {
          DEFAULT: '#22C55E',
          light: '#86EFAC',
          dark: '#15803D',
          50: '#F0FDF4',
          100: '#DCFCE7',
          200: '#BBF7D0',
          300: '#86EFAC',
          400: '#4ADE80',
          500: '#22C55E',
          600: '#16A34A',
          700: '#15803D',
          800: '#166534',
          900: '#14532D',
        },
        warning: {
          DEFAULT: '#F59E0B',
          light: '#FDE68A',
          dark: '#B45309',
          50: '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
          300: '#FCD34D',
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
          700: '#B45309',
          800: '#92400E',
          900: '#78350F',
        },
        error: {
          DEFAULT: '#EF4444',
          light: '#FCA5A5',
          dark: '#B91C1C',
          50: '#FEF2F2',
          100: '#FEE2E2',
          200: '#FECACA',
          300: '#FCA5A5',
          400: '#F87171',
          500: '#EF4444',
          600: '#DC2626',
          700: '#B91C1C',
          800: '#991B1B',
          900: '#7F1D1D',
        },
        accentPurple: {
          DEFAULT: '#8B5CF6',
          light: '#C4B5FD',
          dark: '#7C3AED',
        },

        accentTeal: {
          DEFAULT: '#14B8A6',
          light: '#5EEAD4',
          dark: '#0F766E',
        },

        primaryOrange: {
          DEFAULT: '#FE795D', // 您自定义的橙红色主色（用于按钮、品牌色）
          light: '#FA6545',
          dark: '#E45E45',
        },

        borderGray: '#E5E7EB', // 通用边框色
      },
    },
  },
  plugins: [],
};
