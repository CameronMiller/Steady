import { Platform, ViewStyle } from 'react-native';

/** Soft elevation for cards — startup polish without heavy chrome. */
export const shadows = {
  card: Platform.select<ViewStyle>({
    ios: {
      shadowColor: '#141816',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.06,
      shadowRadius: 16,
    },
    android: { elevation: 3 },
    default: {},
  }),
  cardSubtle: Platform.select<ViewStyle>({
    ios: {
      shadowColor: '#141816',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.04,
      shadowRadius: 8,
    },
    android: { elevation: 1 },
    default: {},
  }),
  button: Platform.select<ViewStyle>({
    ios: {
      shadowColor: '#2F5D52',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.22,
      shadowRadius: 8,
    },
    android: { elevation: 4 },
    default: {},
  }),
} as const;
