import { TextStyle } from 'react-native';
import { colors } from './colors';

export const typography = {
  /** Marketing-style screen title */
  display: {
    fontSize: 30,
    fontWeight: '700' as TextStyle['fontWeight'],
    letterSpacing: -0.8,
    lineHeight: 36,
    color: colors.text,
  },
  title: {
    fontSize: 24,
    fontWeight: '700' as TextStyle['fontWeight'],
    letterSpacing: -0.5,
    lineHeight: 30,
    color: colors.text,
  },
  titleSmall: {
    fontSize: 20,
    fontWeight: '600' as TextStyle['fontWeight'],
    letterSpacing: -0.35,
    lineHeight: 26,
    color: colors.text,
  },
  subtitle: {
    fontSize: 17,
    fontWeight: '600' as TextStyle['fontWeight'],
    letterSpacing: -0.2,
    lineHeight: 24,
    color: colors.text,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as TextStyle['fontWeight'],
    lineHeight: 24,
    color: colors.text,
  },
  bodySmall: {
    fontSize: 15,
    fontWeight: '400' as TextStyle['fontWeight'],
    lineHeight: 22,
    color: colors.textSecondary,
  },
  caption: {
    fontSize: 13,
    fontWeight: '500' as TextStyle['fontWeight'],
    lineHeight: 18,
    color: colors.textTertiary,
  },
  overline: {
    fontSize: 11,
    fontWeight: '700' as TextStyle['fontWeight'],
    letterSpacing: 1.4,
    lineHeight: 14,
    color: colors.primaryMuted,
    textTransform: 'uppercase' as TextStyle['textTransform'],
  },
  label: {
    fontSize: 14,
    fontWeight: '600' as TextStyle['fontWeight'],
    lineHeight: 20,
    color: colors.text,
  },
  button: {
    fontSize: 16,
    fontWeight: '600' as TextStyle['fontWeight'],
    letterSpacing: 0.15,
  },
  stat: {
    fontSize: 28,
    fontWeight: '700' as TextStyle['fontWeight'],
    letterSpacing: -0.6,
    lineHeight: 34,
    color: colors.primary,
    fontVariant: ['tabular-nums'] as TextStyle['fontVariant'],
  },
} as const;
