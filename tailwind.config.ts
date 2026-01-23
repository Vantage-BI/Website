import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'primary-red': '#e53935',
        'secondary-red': '#eb6562',
        'dark-red': '#cd1e1a',
        'soft-cream': '#fdf1e7',
        'light-peach': '#f9d6b8',
        white: '#ffffff',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
      },
      gridTemplateColumns: {
        '19': 'repeat(19, minmax(0, 1fr))',
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
            color: '#1f2937',
          },
        },
      },
    },
  },
  plugins: [],
}
export default config
