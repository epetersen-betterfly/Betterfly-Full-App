export const fontSize = {
  '2xs': 10,
  xs: 12,
  'xs+': 13,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 28,
  '3xl': 36,
  '4xl': 48,
  '5xl': 56,
  '6xl': 68,
  '7xl': 88,
  '8xl': 112,
};

export const fontFamily = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
  display: 'AlumniSans_800ExtraBold',
};

export const fontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semiBold: '600' as const,
  bold: '700' as const,
  extraBold: '800' as const,
};

export const lineHeight = {
  tight: 0.9,
  snug: 1.0,
  normal: 1.2,
  relaxed: 1.3,
  body: 1.4,
};

export const letterSpacing = {
  none: 0,
  neg050: -0.5,
  neg028: -0.28,
  neg024: -0.24,
  neg020: -0.2,
  neg0176: -0.176,
  neg016: -0.16,
  neg0154: -0.154,
  neg014: -0.14,
  neg013: -0.13,
};

export const textStyles = {
  displayHero: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['8xl'],
    lineHeight: fontSize['8xl'] * lineHeight.tight,
    letterSpacing: letterSpacing.none,
  },
  displayXl: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['7xl'],
    lineHeight: fontSize['7xl'] * lineHeight.tight,
    letterSpacing: letterSpacing.none,
  },
  displayLg: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['6xl'],
    lineHeight: fontSize['6xl'] * lineHeight.tight,
    letterSpacing: letterSpacing.none,
  },
  displayMd: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['4xl'],
    lineHeight: fontSize['4xl'] * lineHeight.tight,
    letterSpacing: letterSpacing.none,
  },
  displaySm: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['3xl'],
    lineHeight: fontSize['3xl'] * lineHeight.tight,
    letterSpacing: letterSpacing.none,
  },
  numberDisplay: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['7xl'],
    lineHeight: fontSize['7xl'] * lineHeight.tight,
    letterSpacing: letterSpacing.neg050,
  },
  numberDisplaySm: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    lineHeight: fontSize['5xl'] * lineHeight.tight,
    letterSpacing: letterSpacing.neg050,
  },
  h1: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize['2xl'],
    lineHeight: fontSize['2xl'] * lineHeight.relaxed,
    letterSpacing: letterSpacing.neg028,
  },
  h2: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xl,
    lineHeight: fontSize.xl * lineHeight.relaxed,
    letterSpacing: letterSpacing.neg020,
  },
  h3: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    lineHeight: fontSize.base * lineHeight.relaxed,
    letterSpacing: letterSpacing.neg016,
  },
  paragraphRegular: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: fontSize.base * lineHeight.body,
    letterSpacing: letterSpacing.neg016,
  },
  paragraphSmall: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: fontSize.sm * lineHeight.body,
    letterSpacing: letterSpacing.neg014,
  },
  paragraphRegularSemiBold: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    lineHeight: fontSize.base * lineHeight.body,
    letterSpacing: letterSpacing.neg016,
  },
  paragraphSmallSemiBold: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    lineHeight: fontSize.sm * lineHeight.body,
    letterSpacing: letterSpacing.neg014,
  },
  labelSm: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.xs,
    lineHeight: fontSize.xs,
    letterSpacing: letterSpacing.neg024,
  },
  labelSmLight: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    lineHeight: fontSize.xs,
    letterSpacing: letterSpacing.neg024,
  },
  labelMd: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    lineHeight: fontSize.sm,
    letterSpacing: letterSpacing.neg014,
  },
  labelMdStrong: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    lineHeight: fontSize.sm * lineHeight.normal,
    letterSpacing: letterSpacing.neg0154,
  },
  labelLg: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.base,
    lineHeight: fontSize.base * lineHeight.relaxed,
    letterSpacing: letterSpacing.neg0176,
  },
  labelLgStrong: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    lineHeight: fontSize.base * lineHeight.relaxed,
    letterSpacing: letterSpacing.neg016,
  },
  labelButtonSm: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize['xs+'],
    lineHeight: fontSize['xs+'] * lineHeight.normal,
    letterSpacing: letterSpacing.neg013,
  },
  labelNavItem: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize['2xs'],
    lineHeight: fontSize['2xs'] * lineHeight.body,
    letterSpacing: letterSpacing.none,
  },
  heroTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize['4xl'],
    lineHeight: fontSize['4xl'] * lineHeight.tight,
  },
  title: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize['2xl'],
    lineHeight: fontSize['2xl'] * lineHeight.relaxed,
  },
  heading: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xl,
    lineHeight: fontSize.xl * lineHeight.relaxed,
  },
  subheading: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    lineHeight: fontSize.base * lineHeight.relaxed,
  },
  body: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: fontSize.base * lineHeight.body,
  },
  bodyMedium: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.base,
    lineHeight: fontSize.base * lineHeight.body,
  },
  caption: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: fontSize.sm * lineHeight.body,
  },
  captionMedium: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    lineHeight: fontSize.sm * lineHeight.body,
  },
  small: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    lineHeight: fontSize.xs * lineHeight.body,
  },
};
