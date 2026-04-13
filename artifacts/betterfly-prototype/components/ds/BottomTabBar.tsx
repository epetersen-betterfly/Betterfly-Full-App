import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import React from 'react';
import { Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space } from '@/constants/spacing';

type TabItem = {
  name: string;
  label: string;
  icon: keyof typeof Feather.glyphMap;
};

const TABS: TabItem[] = [
  { name: 'index', label: 'Home', icon: 'home' },
  { name: 'benefits', label: 'Benefits', icon: 'shield' },
  { name: 'community', label: 'Community', icon: 'users' },
  { name: 'marketplace', label: 'Marketplace', icon: 'shopping-bag' },
];

interface BottomTabBarProps {
  activeTab: string;
  onTabPress: (tabName: string) => void;
}

export function BottomTabBar({ activeTab, onTabPress }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const bottomPad = isWeb ? 16 : Math.max(insets.bottom, 8);

  const handlePress = (tabName: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onTabPress(tabName);
  };

  return (
    <View style={[styles.container, { paddingBottom: bottomPad }]}>
      <View style={styles.bar}>
        <View style={styles.tabsRow}>
          {TABS.map((tab) => {
            const isActive = activeTab === tab.name;
            return (
              <Pressable
                key={tab.name}
                onPress={() => handlePress(tab.name)}
                style={[styles.item, isActive && styles.itemActive]}
                accessibilityRole="tab"
                accessibilityState={{ selected: isActive }}
                accessibilityLabel={tab.label}
              >
                <Feather
                  name={tab.icon}
                  size={22}
                  color={isActive ? (Colors.textInverse as string) : Colors.neutral[500]}
                />
                <Text style={[styles.label, isActive && styles.labelActive]}>
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Pressable
          style={styles.buddyBtn}
          onPress={() => {}}
          accessibilityLabel="Chat with Buddy"
        >
          <Image
            source={require('@/assets/images/buddy-nav.png')}
            resizeMode="cover"
            style={styles.buddyImage}
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: space.lg,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceInverse as string,
    borderRadius: 999,
    paddingVertical: 6,
    paddingLeft: 6,
    paddingRight: 6,
    height: 72,
  },
  tabsRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 8,
    borderRadius: 999,
    height: 60,
  },
  itemActive: {
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  label: {
    fontFamily: fontFamily.medium,
    fontSize: 10,
    color: Colors.neutral[500],
  },
  labelActive: {
    color: Colors.textInverse as string,
    fontFamily: fontFamily.semibold,
  },
  buddyBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    overflow: 'hidden',
    backgroundColor: Colors.surfaceDarkAlt as string,
    marginLeft: 4,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buddyImage: {
    width: 52,
    height: 52,
  },
});
