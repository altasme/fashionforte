/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        stage: 'var(--stage)',
        ink: 'var(--ink)',
        paper: 'var(--paper)',
        gold: 'var(--gold)',
        'gold-ink': 'var(--gold-ink)',
      },
      fontFamily: {
        display: 'var(--display)',
        sans: 'var(--sans)',
      },
    },
  },
  corePlugins: { preflight: true },
}
