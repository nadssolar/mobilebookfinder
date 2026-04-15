// constants/theme.js
// Central design tokens for BookFinder

export const COLORS = {
  primary: '#1B2D4F',       // Deep navy
  accent: '#E8A838',        // Warm amber
  accentLight: '#FFF3D6',
  background: '#F7F4EF',    // Warm off-white (paper feel)
  surface: '#FFFFFF',
  surfaceAlt: '#EDE8E0',
  text: '#1A1A2E',
  textSecondary: '#6B6B80',
  textLight: '#A0A0B0',
  success: '#2D7A4F',
  danger: '#C0392B',
  warning: '#E8A838',
  border: '#E0D8CC',
  shadow: 'rgba(27, 45, 79, 0.12)',

  // Status colors
  statusToRead: '#5B8DB8',
  statusReading: '#E8A838',
  statusFinished: '#2D7A4F',
};

export const FONTS = {
  // Use system serif for a "book" feel
  heading: 'Georgia',
  body: 'System',
  mono: 'Courier',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const RADIUS = {
  sm: 6,
  md: 12,
  lg: 20,
  full: 999,
};

export const SHADOW = {
  small: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 3,
  },
  medium: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 6,
  },
};

export const STATUS_LABELS = {
  to_read: 'To Read',
  reading: 'Reading',
  finished: 'Finished',
};

export const STATUS_COLORS = {
  to_read: COLORS.statusToRead,
  reading: COLORS.statusReading,
  finished: COLORS.statusFinished,
};