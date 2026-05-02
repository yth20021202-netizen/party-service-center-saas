/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1677ff',
        success: '#52c41a',
        warning: '#faad14',
        danger: '#ff4d4f',
      },
    },
  },
  plugins: [],
  // 避免与 Ant Design 样式冲突
  corePlugins: {
    preflight: false,
  },
};
