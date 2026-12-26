import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      colors: {
        terracotta: {
          DEFAULT: '#C2410C',
          hover: '#9A3412',
          soft: '#FFF7ED',
        },
        indigoRoyal: {
          DEFAULT: '#1E3A8A',
          soft: '#EFF6FF',
        },
        ivory: '#FAF9F6',
        charcoal: '#1C1917',
        warmSlate: '#57534E',
        warmBorder: '#E7E5E4',
        emeraldVerified: {
          DEFAULT: '#047857',
          soft: '#ECFDF5',
        },
      },
    },
  },
  plugins: [],
};

export default config;
