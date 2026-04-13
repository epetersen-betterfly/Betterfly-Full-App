import { Tabs } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { BottomTabBar } from '@/components/ds/BottomTabBar';
import Colors from '@/constants/colors';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { display: 'none' },
      }}
      tabBar={({ state, navigation }) => {
        const activeRoute = state.routes[state.index].name;
        if (activeRoute === 'rewards') return null;
        return (
          <BottomTabBar
            activeTab={activeRoute}
            onTabPress={(tabName) => {
              const route = state.routes.find((r) => r.name === tabName);
              if (route) {
                navigation.navigate(tabName);
              }
            }}
          />
        );
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="benefits" options={{ title: 'Benefits' }} />
      <Tabs.Screen name="community" options={{ title: 'Community' }} />
      <Tabs.Screen name="marketplace" options={{ title: 'Marketplace' }} />
      <Tabs.Screen name="buddy-drop" options={{ href: null }} />
      <Tabs.Screen name="rewards" options={{ href: null }} />
    </Tabs>
  );
}
