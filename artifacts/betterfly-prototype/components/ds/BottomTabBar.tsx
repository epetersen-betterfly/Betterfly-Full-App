import { Feather, MaterialIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily } from '@/constants/typography';
import { space } from '@/constants/spacing';

type TabItem = {
  name: string;
  label: string;
  icon: keyof typeof Feather.glyphMap;
  type: 'icon' | 'avatar';
};

const TABS: TabItem[] = [
  { name: 'index', label: 'Home', icon: 'home', type: 'icon' },
  { name: 'benefits', label: 'Benefits', icon: 'shield', type: 'icon' },
  { name: 'community', label: 'Community', icon: 'users', type: 'icon' },
  { name: 'marketplace', label: 'Market', icon: 'heart', type: 'icon' },
];

interface BottomTabBarProps {
  activeTab: string;
  onTabPress: (tabName: string) => void;
}

export function BottomTabBar({ activeTab, onTabPress }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const isWeb = Platform.OS === 'web';
  const bottomPad = isWeb ? 16 : Math.max(insets.bottom, 8);

  const handlePress = (tabName: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onTabPress(tabName);
  };

  return (
    <View style={[styles.container, { paddingBottom: bottomPad }]}>
      <View style={styles.row}>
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
                {tab.type === 'avatar' ? (
                  <View style={styles.avatarCircle}>
                    <Feather name="user" size={16} color={Colors.neutral[400]} />
                  </View>
                ) : tab.name === 'index' ? (
                  <Image
                    source={require('@/assets/images/home-icon.png')}
                    resizeMode="contain"
                    style={[
                      styles.homeIcon,
                      { opacity: isActive ? 1 : 0.45 },
                    ]}
                  />
                ) : tab.name === 'benefits' ? (
                  <Image
                    source={require('@/assets/images/benefits-icon.png')}
                    resizeMode="contain"
                    style={[
                      styles.benefitsIcon,
                      { opacity: isActive ? 1 : 0.45 },
                    ]}
                  />
                ) : tab.name === 'community' ? (
                  <Image
                    source={require('@/assets/images/community-icon.png')}
                    resizeMode="contain"
                    style={[
                      styles.benefitsIcon,
                      { opacity: isActive ? 1 : 0.45 },
                    ]}
                  />
                ) : tab.name === 'marketplace' ? (
                  <Image
                    source={require('@/assets/images/marketplace-icon.png')}
                    resizeMode="contain"
                    style={[
                      styles.marketplaceIcon,
                      { opacity: isActive ? 1 : 0.45 },
                    ]}
                  />
                ) : (
                  <Feather
                    name={tab.icon}
                    size={22}
                    color={isActive ? (Colors.textInverse as string) : 'rgba(255,255,255,0.45)'}
                  />
                )}
                <Text style={[styles.label, isActive && styles.labelActive]} numberOfLines={1}>
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Pressable
          style={styles.buddyBtn}
          onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); router.push('/buddy-stories'); }}
          accessibilityLabel="Buddy Drops"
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 0,
  },
  bar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceInverse as string,
    borderRadius: 999,
    paddingVertical: 6,
    paddingLeft: 6,
    paddingRight: 6,
    height: 64,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 6,
    borderRadius: 999,
    height: 52,
  },
  itemActive: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
  },
  label: {
    fontFamily: fontFamily.medium,
    fontSize: 10,
    color: 'rgba(255,255,255,0.45)',
  },
  labelActive: {
    color: Colors.textInverse as string,
    fontFamily: fontFamily.semibold,
  },
  avatarCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.neutral[300] as string,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  buddyBtn: {
    width: 72,
    height: 72,
    borderRadius: 36,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#17E871',
  },
  buddyImage: {
    width: 72,
    height: 72,
  },
  homeIcon: {
    width: 22,
    height: 22,
  },
  benefitsIcon: {
    width: 32,
    height: 32,
    marginVertical: -5,
  },
  marketplaceIcon: {
    width: 26,
    height: 26,
    marginVertical: -2,
  },
});
