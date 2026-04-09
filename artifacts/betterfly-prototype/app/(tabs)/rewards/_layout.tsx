import { Stack } from 'expo-router';
import React from 'react';

import { RewardsFlowProvider } from '@/context/RewardsFlowContext';
import Colors from '@/constants/colors';

export default function RewardsStackLayout() {
  return (
    <RewardsFlowProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          contentStyle: { backgroundColor: Colors.surfaceDefault as string },
        }}
      />
    </RewardsFlowProvider>
  );
}
