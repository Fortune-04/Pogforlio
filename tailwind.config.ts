import type { Config } from 'tailwindcss'
import daisyui from 'daisyui'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        ink: '#231a2e',
        paper: '#fff3d1',
        soil: '#6e4133',
        bedrock: '#3b2a3f',
        gold: '#f7b92e',
        coral: { DEFAULT: '#e8503a', dark: '#b03330' }
      },
      fontFamily: {
        sans: ['var(--font-body)', 'Verdana', 'sans-serif'],
        pixel: ['var(--font-pixel)', 'Courier New', 'monospace']
      }
    }
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        portfoolio: {
          'primary': '#f7b92e',
          'primary-content': '#231a2e',
          'secondary': '#e8503a',
          'secondary-content': '#ffffff',
          'accent': '#74cbd8',
          'accent-content': '#231a2e',
          'neutral': '#231a2e',
          'neutral-content': '#fff3d1',
          'base-100': '#fff3d1',
          'base-200': '#f3dfa9',
          'base-300': '#dccfae',
          'base-content': '#231a2e',
          'info': '#3f8fb0',
          'success': '#58a646',
          'warning': '#f7b92e',
          'error': '#b03330'
        }
      }
    ],
    darkTheme: false
  }
}
export default config
