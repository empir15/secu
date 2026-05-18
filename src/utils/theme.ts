// ============================================================
//  EMPIREBOOK — Design System / Theme
//  Mode sombre premium inspiré des apps bancaires modernes
// ============================================================

export const Colors = {
  // Arrière-plans
  background: '#0A0A0F',
  surface: '#12121A',
  surfaceElevated: '#1A1A26',
  card: '#1E1E2E',

  // Accents
  primary: '#6C63FF',
  primaryLight: '#8B85FF',
  primaryDark: '#4D45CC',
  primaryGlow: 'rgba(108, 99, 255, 0.25)',

  secondary: '#00D4AA',
  secondaryLight: '#33DDB9',
  secondaryGlow: 'rgba(0, 212, 170, 0.2)',
  secondaryBg: 'rgba(0, 212, 170, 0.12)',

  // États
  success: '#00D4AA',
  successBg: 'rgba(0, 212, 170, 0.12)',
  error: '#FF4D6D',
  errorBg: 'rgba(255, 77, 109, 0.12)',
  warning: '#FFB800',
  warningBg: 'rgba(255, 184, 0, 0.12)',

  // Textes
  textPrimary: '#FFFFFF',
  textSecondary: '#A0A0C0',
  textMuted: '#60607A',
  textInverse: '#0A0A0F',

  // Bordures / séparateurs
  border: 'rgba(255,255,255,0.08)',
  borderFocus: 'rgba(108, 99, 255, 0.5)',
  divider: 'rgba(255,255,255,0.05)',

  // Overlay / gradients
  overlay: 'rgba(0,0,0,0.6)',
  shimmer: 'rgba(255,255,255,0.04)',

  // Biométrie
  faceId: '#00D4AA',
};

export const Typography = {
  // Tailles
  xs: 11,
  sm: 13,
  base: 15,
  md: 17,
  lg: 20,
  xl: 24,
  xxl: 30,
  xxxl: 38,
  display: 48,

  // Familles (dispo par défaut sur RN)
  fontRegular: 'System',
  fontMedium: 'System',
  fontSemiBold: 'System',
  fontBold: 'System',

  // Poids
  regular: '400' as const,
  medium: '500' as const,
  semiBold: '600' as const,
  bold: '700' as const,
  extraBold: '800' as const,
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  full: 9999,
};

export const Shadow = {
  primary: {
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 12,
  },
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
};

export const Timing = {
  fast: 200,
  normal: 350,
  slow: 600,
  splash: 2000,
};
