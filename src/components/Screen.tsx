import { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing } from '../theme';

type Props = {
  children: ReactNode;
  scroll?: boolean;
  contentBottomInset?: number;
  style?: ViewStyle;
  /** Extra top breathing room under safe area */
  topInset?: 'default' | 'compact';
};

/** Safe area + optional scroll; horizontal rhythm matches product screens. */
export function Screen({
  children,
  scroll = false,
  contentBottomInset = spacing.xxl,
  style,
  topInset = 'default',
}: Props) {
  const content = (
    <View
      style={[
        styles.inner,
        topInset === 'compact' ? styles.innerTopCompact : styles.innerTop,
        { paddingBottom: contentBottomInset },
        style,
      ]}
    >
      {children}
    </View>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {scroll ? (
          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {content}
          </ScrollView>
        ) : (
          content
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.canvas,
  },
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  inner: {
    flex: 1,
    paddingHorizontal: spacing.xl,
  },
  innerTop: { paddingTop: spacing.md },
  innerTopCompact: { paddingTop: spacing.sm },
});
