/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#16213E',         // deep indigo-navy — nav, headings, primary text
        navyDeep: '#0B1220',    // deepest indigo — hero gradient end
        coral: '#F5A623',       // vibrant gold — primary CTA, civic-pride accent
        coralBright: '#FFC247', // hover gold
        amberDeep: '#B9770E',   // deeper amber — readable labels on light backgrounds
        cyan: '#FDF0D5',        // warm cream — ticket-plate text on dark plate
        teal: '#14B8A6',        // resolved / success — fresh emerald-teal
        paper: '#FAF7F0',       // warm off-white content background
        plate: '#101B33',       // ticket-plate deep navy
        resolved: '#14B8A6',
        pending: '#E08E23',
        review: '#3B82C4',
        danger: '#EF4444',
        muted: '#5C6B85'
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace']
      },
      backgroundImage: {
        'civic-gradient': 'linear-gradient(160deg, #0B1220 0%, #1B2C52 40%, #2E4A87 75%, #3D6BB3 100%)'
      }
    }
  },
  plugins: []
}
