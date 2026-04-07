import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { CompositeNavigationProp } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';

export type RootStackParamList = {
  Onboarding: undefined;
  MainTabs: undefined;
  PreSessionCheckIn: undefined;
  GuidedSession: undefined;
  PostSessionCheckIn: undefined;
  SessionSummary: undefined;
  MissedFollowUp: undefined;
  /** Mock clinician dashboard — demo only */
  TherapistDashboard: undefined;
};

export type MainTabParamList = {
  Today: undefined;
  Progress: undefined;
};

export type RootStackNav = NativeStackNavigationProp<RootStackParamList>;

export type TodayTabNav = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Today'>,
  NativeStackNavigationProp<RootStackParamList>
>;

export type ProgressTabNav = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Progress'>,
  NativeStackNavigationProp<RootStackParamList>
>;
