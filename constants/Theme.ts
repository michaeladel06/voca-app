export const Theme = {
  fonts: {
    englishBold: 'PlusJakartaSans-Bold',
    englishSemiBold: 'PlusJakartaSans-SemiBold',
    englishMedium: 'PlusJakartaSans-Medium',
    arabicBold: 'Cairo-Bold',
    arabicSemiBold: 'Cairo-SemiBold',
  },
  colors: {
    primary: '#229E67', // Emerald Green (matches app hero card)
    primaryLight: '#ECFDF5',
    primaryDark: '#15803D',
    secondary: '#06B6D4', // Cyan
    accent: '#F59E0B', // Amber
    streak: '#F97316', // Orange Fire
    xp: '#8B5CF6', // Purple
    success: '#10B981', // Emerald
    successLight: '#ECFDF5',
    danger: '#EF4444', // Red
    dangerLight: '#FEF2F2',
    warning: '#F59E0B',
    
    // Backgrounds
    background: '#F8FAFC',
    card: '#FFFFFF',
    cardBorder: '#E2E8F0',
    subtle: '#F1F5F9',
    
    // Texts
    textPrimary: '#0F172A',
    textSecondary: '#64748B',
    textMuted: '#94A3B8',
    textInverse: '#FFFFFF',

    // States
    locked: '#94A3B8',
    lockedBg: '#F1F5F9',
  },
  radius: {
    xs: 6,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
  },
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    md: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 8,
      elevation: 3,
    },
    lg: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.12,
      shadowRadius: 16,
      elevation: 6,
    },
  },
};
