import { Stack } from 'expo-router';
import React from 'react';

import Colors from '@/constants/colors';

export default function DonationsStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        contentStyle: { backgroundColor: Colors.surfaceDefault as string },
      }}
    />
  );
}
