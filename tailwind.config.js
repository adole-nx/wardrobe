/** @type {import('tailwindcss').Config} */
// New Sabbath design tokens — ~89% clean commerce surfaces (Shopify-reference),
// ~11% brand personality (fashion-premium ink as the primary action color).
// The brand `accent` is intentionally a single source of truth — change it here
// and it updates everywhere.
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  // Class-based dark mode. The app ships light-only (no `dark:` variants), and
  // 'media' makes NativeWind's web runtime throw when the scheme is synced
  // ("Cannot manually set color scheme, as dark mode is type 'media'").
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // surfaces
        canvas: '#F6F6F7', // app background (light gray)
        surface: '#FFFFFF', // cards / sheets
        'surface-muted': '#F0F0F3', // subtle fills, inputs
        // text + ink
        ink: '#16181D', // headings + PRIMARY button (fashion black)
        'ink-soft': '#2E3135',
        muted: '#60646C', // secondary text
        faint: '#8B8F98', // tertiary / placeholder
        line: '#E5E6EB', // borders / dividers
        // brand accent (adjustable in one place)
        accent: '#4F46E5',
        'accent-pressed': '#4338CA',
        'accent-soft': '#EEF0FF', // tint bg for selected/active states
        // semantic
        success: '#16A34A',
        warning: '#D97706',
        danger: '#DC2626',
      },
      fontFamily: {
        // Inter, loaded via @expo-google-fonts/inter in the root layout.
        sans: ['Inter_400Regular', 'system-ui', 'sans-serif'],
        medium: ['Inter_500Medium', 'system-ui', 'sans-serif'],
        semibold: ['Inter_600SemiBold', 'system-ui', 'sans-serif'],
        bold: ['Inter_700Bold', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        control: '12px', // buttons, inputs
        card: '16px', // cards, tiles
        pill: '9999px',
      },
    },
  },
  plugins: [],
};
