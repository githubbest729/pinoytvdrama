import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cinema: {
          bg: '#09090b',
          surface: '#18181b',
          gold: '#f59e0b',
          crimson: '#b91c1c',
        },
      },
    },
  },
  plugins: [],
};

export default config;