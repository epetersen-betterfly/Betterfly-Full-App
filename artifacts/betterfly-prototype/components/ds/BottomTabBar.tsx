import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import React from 'react';
import { Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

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
  { name: 'buddy-drop', label: 'Buddy Drop', icon: 'gift' },
];

interface BottomTabBarProps {
  activeTab: string;
  onTabPress: (tabName: string) => void;
}

export function BottomTabBar({ activeTab, onTabPress }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const bottomPad = isWeb ? 20 : Math.max(insets.bottom, 8);

  const handlePress = (tabName: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onTabPress(tabName);
  };

  return (
    <View style={[styles.container, { paddingBottom: bottomPad }]}>
      <View style={styles.bar}>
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
                size={20}
                color={isActive ? (Colors.textInverse as string) : Colors.neutral[400]}
              />
              <Text style={[styles.label, isActive && styles.labelActive]}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}

{/* Buddy mascot button — floating chat overlay, not a tab */}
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
    borderRadius: radius.alert,
    paddingVertical: space.sm,
    paddingHorizontal: space.sm,
    height: 68,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.xs,
    paddingVertical: space.md,
    borderRadius: 22,
  },
  itemActive: {
    backgroundColor: Colors.alpha.white12,
    paddingVertical: space.lg,
  },
  label: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize['2xs'],
    color: Colors.neutral[400],
  },
  labelActive: {
    color: Colors.textInverse as string,
    fontFamily: fontFamily.semibold,
  },
  buddyBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    overflow: 'hidden',
    backgroundColor: Colors.surfaceDarkAlt as string,
    marginLeft: space.xs,
    borderWidth: 2,
    borderColor: Colors.alpha.white8,
  },
  buddyImage: {
    width: 48,
    height: 48,
  },
});
