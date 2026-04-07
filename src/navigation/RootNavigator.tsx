import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { GuidedSessionScreen } from '../screens/GuidedSessionScreen';
import { MissedFollowUpScreen } from '../screens/MissedFollowUpScreen';
import { OnboardingScreen } from '../screens/OnboardingScreen';
import { PostSessionCheckInScreen } from '../screens/PostSessionCheckInScreen';
import { PreSessionCheckInScreen } from '../screens/PreSessionCheckInScreen';
import { SessionSummaryScreen } from '../screens/SessionSummaryScreen';
import { TherapistDashboardScreen } from '../screens/TherapistDashboardScreen';
import { colors } from '../theme';
import { MainTabNavigator } from './MainTabNavigator';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.canvas,
    card: colors.surface,
    text: colors.text,
    border: colors.border,
    primary: colors.primary,
  },
};

export function RootNavigator() {
  const { isHydrated, onboardingComplete } = useApp();

  if (!isHydrated) {
    return (
      <View style={styles.boot}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer theme={navTheme}>
      {/* Remount stack when onboarding flag toggles (e.g. prototype reset). */}
      <Stack.Navigator
        key={onboardingComplete ? 'app' : 'onboard'}
        screenOptions={{ headerShown: false }}
      >
        {!onboardingComplete ? (
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        ) : (
          <>
            <Stack.Screen name="MainTabs" component={MainTabNavigator} />
            <Stack.Screen
              name="PreSessionCheckIn"
              component={PreSessionCheckInScreen}
              options={{
                presentation: 'fullScreenModal',
                animation: 'slide_from_bottom',
              }}
            />
            <Stack.Screen
              name="GuidedSession"
              component={GuidedSessionScreen}
              options={{ presentation: 'fullScreenModal' }}
            />
            <Stack.Screen
              name="PostSessionCheckIn"
              component={PostSessionCheckInScreen}
              options={{ presentation: 'fullScreenModal' }}
            />
            <Stack.Screen
              name="SessionSummary"
              component={SessionSummaryScreen}
              options={{ presentation: 'fullScreenModal' }}
            />
            <Stack.Screen
              name="MissedFollowUp"
              component={MissedFollowUpScreen}
              options={{
                presentation: 'transparentModal',
                animation: 'fade',
                contentStyle: { backgroundColor: 'transparent' },
              }}
            />
            <Stack.Screen
              name="TherapistDashboard"
              component={TherapistDashboardScreen}
              options={{
                presentation: 'fullScreenModal',
                animation: 'slide_from_bottom',
              }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  boot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.canvas,
  },
});
