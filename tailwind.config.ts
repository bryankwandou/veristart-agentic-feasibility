import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['IBM Plex Sans', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'Courier New', 'monospace'],
      },
      colors: {
        ink: {
          900: '#14231F',
          600: '#3C544C',
          300: '#7C8F89',
        },
        signal: {
          teal: '#1F6E5C',
          amber: '#B8722E',
          rust: '#A63D2F',
          clay: '#8A6A46',
        },
        agentic: '#2454B0',
      },
      maxWidth: {
        content: '1200px',
        form: '640px',
        pipeline: '720px',
      },
      animation: {
        'fade-up': 'fadeUp 420ms cubic-bezier(0.16, 1, 0.3, 1) both',
        'pulse-border': 'pulseBorder 1.2s ease-in-out infinite',
        'dot-pulse': 'dotPulse 1.2s ease-in-out infinite',
        'needle-float': 'needleFloat 4s ease-in-out infinite',
        'slide-right': 'slideInRight 240ms cubic-bezier(0.2, 0.8, 0.2, 1) both',
        'slide-left': 'slideInLeft 240ms cubic-bezier(0.2, 0.8, 0.2, 1) both',
      },
    },
  },
  plugins: [],
}
export default config
