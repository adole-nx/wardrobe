import { Stack } from 'expo-router';

import { palette } from '@/constants/tokens';

// Land on sign-in when the auth group is entered (e.g. after sign-out).
export const unstable_settings = {
  initialRouteName: 'sign-in',
};

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: palette.canvas },
      }}
    />
  );
}
