import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FFFDF9',
          warm: '#FAF3E8',
          border: '#EFE5D8',
        },
        strawberry: {
          DEFAULT: '#D93848',
          dark: '#B82B3A',
          light: '#FDF2F3',
          soft: '#FCE7E9',
          border: '#F5C2C7',
        },
        ink: {
          DEFAULT: '#231917',
          muted: '#5C4D4A',
          subtle: '#8C7A76',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Segoe UI"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
