// Design tokens for the Triangle app
export const Colors = {
  dark: {
    background: '#07070e',
    surface: '#111118',
    surfaceElevated: '#18182a',
    surfaceGlass: 'rgba(20, 20, 40, 0.65)',
    text: '#f0f0f8',
    textSecondary: '#8b8ba0',
    textMuted: '#5a5a72',
    accent: '#6c5ce7',
    accentLight: '#a29bfe',
    accentSoft: 'rgba(108, 92, 231, 0.15)',
    success: '#00d68f',
    warning: '#ffc048',
    danger: '#ff6b6b',
    border: 'rgba(255, 255, 255, 0.06)',
    borderLight: 'rgba(255, 255, 255, 0.12)',
    gradient: {
      primary: ['#6c5ce7', '#a29bfe'] as const,
      aurora: ['#6c5ce7', '#00cec9', '#fd79a8'] as const,
      ember: ['#ff6b6b', '#ffc048'] as const,
      midnight: ['#0a0a1a', '#1a1a3e', '#2d1b69'] as const,
      glass: ['rgba(255,255,255,0.08)', 'rgba(255,255,255,0.02)'] as const,
    },
  },
  light: {
    background: '#f8f9fc',
    surface: '#ffffff',
    surfaceElevated: '#f0f1f5',
    surfaceGlass: 'rgba(255, 255, 255, 0.72)',
    text: '#0a0a1a',
    textSecondary: '#5a5a72',
    textMuted: '#9a9ab0',
    accent: '#6c5ce7',
    accentLight: '#a29bfe',
    accentSoft: 'rgba(108, 92, 231, 0.08)',
    success: '#00b894',
    warning: '#fdcb6e',
    danger: '#e17055',
    border: 'rgba(0, 0, 0, 0.06)',
    borderLight: 'rgba(0, 0, 0, 0.10)',
    gradient: {
      primary: ['#6c5ce7', '#a29bfe'] as const,
      aurora: ['#6c5ce7', '#00cec9', '#fd79a8'] as const,
      ember: ['#e17055', '#fdcb6e'] as const,
      midnight: ['#dfe6e9', '#b2bec3', '#636e72'] as const,
      glass: ['rgba(255,255,255,0.9)', 'rgba(255,255,255,0.7)'] as const,
    },
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const Typography = {
  hero: { fontSize: 34, fontWeight: '800' as const, letterSpacing: -0.8 },
  title: { fontSize: 24, fontWeight: '700' as const, letterSpacing: -0.5 },
  heading: { fontSize: 20, fontWeight: '700' as const, letterSpacing: -0.3 },
  subheading: { fontSize: 17, fontWeight: '600' as const },
  body: { fontSize: 15, fontWeight: '400' as const, lineHeight: 22 },
  caption: { fontSize: 13, fontWeight: '500' as const },
  micro: { fontSize: 11, fontWeight: '600' as const, letterSpacing: 0.5 },
};
