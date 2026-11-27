/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        /* 品牌主色：深森林绿 */
        forest: {
          900: '#0B2318',
          800: '#123326',
          700: '#1B4A37',
          600: '#276049',
          500: '#37785C',
          400: '#4E9173',
        },
        /* 背景：奶油白 / 燕麦色 */
        cream: '#FBF7F0',
        oat: '#F0E7D8',
        sand: '#E3D6C1',
        /* 辅助色：焦糖棕 / 巧克力棕 */
        caramel: '#B4763C',
        caramelDark: '#8E5A2A',
        chocolate: '#4A2C20',
        cocoa: '#2E1B14',
        /* 装饰色：少量金色 */
        gold: '#C6A15B',
        goldSoft: '#E0C58F',
        ink: '#1C1A17',
      },
      fontFamily: {
        serif: [
          '"Iowan Old Style"',
          'Palatino',
          '"Palatino Linotype"',
          'Georgia',
          '"Times New Roman"',
          '"Songti SC"',
          'STSong',
          'SimSun',
          'serif',
        ],
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          '"PingFang SC"',
          '"Hiragino Sans GB"',
          '"Microsoft YaHei"',
          'Roboto',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
      },
      maxWidth: {
        '8xl': '1440px',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        soft: '0 18px 50px -24px rgba(18, 51, 38, 0.30)',
        card: '0 28px 70px -34px rgba(18, 51, 38, 0.42)',
        lift: '0 34px 80px -36px rgba(18, 51, 38, 0.50)',
      },
      letterSpacing: {
        brand: '0.22em',
        label: '0.32em',
      },
      transitionTimingFunction: {
        soft: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
