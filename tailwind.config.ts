import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'subway-blue': '#00BFFF',
        'concrete': '#A9A9A9',
        'spray-cyan': '#00FFFF',
        'slime-green': '#39FF14',
        'tag-pink': '#FF00FF',
        'coin-yellow': '#FFD700',
        'brick-red': '#FF4500',
      },
      fontFamily: {
        'graffiti': ['var(--font-graffiti)', 'Bangers', 'cursive'],
        'bouncy': ['var(--font-bouncy)', 'Fredoka', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'bounce-slow': 'bounce 2s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};

export default config;

