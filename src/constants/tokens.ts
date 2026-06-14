/**
 * New Sabbath design tokens for JS/TS use (navigation theme, icon colors,
 * places where NativeWind className isn't available). Mirrors tailwind.config.js
 * — keep the two in sync. The brand `accent` is the single thing to change to
 * re-skin the app.
 */
export const palette = {
  canvas: '#F6F6F7',
  surface: '#FFFFFF',
  surfaceMuted: '#F0F0F3',
  ink: '#16181D',
  inkSoft: '#2E3135',
  muted: '#60646C',
  faint: '#8B8F98',
  line: '#E5E6EB',
  accent: '#4F46E5',
  accentPressed: '#4338CA',
  accentSoft: '#EEF0FF',
  success: '#16A34A',
  warning: '#D97706',
  danger: '#DC2626',
  white: '#FFFFFF',
} as const;

export const fonts = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;
