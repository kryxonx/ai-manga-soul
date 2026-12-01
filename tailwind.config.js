/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#2b2b3a',
        cream: '#fff9f0',
        sakura: '#ff9eb5',
        sunset: '#ffb073',
        sky: '#8ecae6',
        violet: '#b18cff',
        gold: '#ffd93d',
        mint: '#7be0c0',
      },
      fontFamily: {
        comic: ['"ZCOOL KuaiLe"', '"Noto Sans SC"', 'cursive', 'sans-serif'],
        round: ['"ZCOOL KuaiLe"', '"PingFang SC"', 'sans-serif'],
        body: ['"Noto Sans SC"', '"PingFang SC"', 'sans-serif'],
      },
      boxShadow: {
        manga: '4px 4px 0 #2b2b3a',
        'manga-lg': '7px 7px 0 #2b2b3a',
        'manga-sm': '2px 2px 0 #2b2b3a',
        glow: '0 0 28px rgba(255,217,61,0.75)',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        popin: {
          '0%': { transform: 'scale(.6) translateY(18px)', opacity: '0' },
          '70%': { transform: 'scale(1.06) translateY(-3px)', opacity: '1' },
          '100%': { transform: 'scale(1) translateY(0)', opacity: '1' },
        },
        decide: {
          '0%': { transform: 'scale(.2) rotate(-18deg)', opacity: '0' },
          '45%': { transform: 'scale(1.35) rotate(6deg)', opacity: '1' },
          '75%': { transform: 'scale(1) rotate(-3deg)', opacity: '1' },
          '100%': { transform: 'scale(1.6) rotate(0deg)', opacity: '0' },
        },
        shimmer: {
          '0%,100%': { opacity: '.45' },
          '50%': { opacity: '.9' },
        },
        spin_slow: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        float: 'float 2.6s ease-in-out infinite',
        popin: 'popin .42s cubic-bezier(.2,.9,.3,1.4) both',
        decide: 'decide .6s cubic-bezier(.2,.9,.3,1.2) both',
        shimmer: 'shimmer 1.8s ease-in-out infinite',
        'spin-slow': 'spin_slow 16s linear infinite',
      },
    },
  },
  plugins: [],
}
