/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: '#171513',        // page background (warm charcoal)
        coal: '#211e1b',       // raised surface
        steel: '#2a2622',      // cards
        line: 'rgba(255,255,255,0.08)',
        bone: '#f4efe6',       // primary text (warm white)
        soft: '#cfc9bf',       // secondary text
        mute: '#9a958c',       // muted text
        pole: '#b08350',       // oak (replaces the old barber-pole red)
        'pole-hover': '#c49766', // lighter oak, so dark text stays readable on hover
        navy: '#1f3a8a',       // barber-pole blue (from logo)
        // legacy aliases kept so nothing breaks
        primary: '#171513',
        secondary: '#211e1b',
        accent: '#b08350',
        'accent-hover': '#c49766',
        text: '#f4efe6',
        'text-muted': '#9a958c',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Anton', 'Impact', 'sans-serif'],
      },
      keyframes: {
        pole: { from: { backgroundPosition: '0 0' }, to: { backgroundPosition: '0 56px' } },
      },
      animation: {
        pole: 'pole 1.4s linear infinite',
      },
    },
  },
  plugins: [],
}
