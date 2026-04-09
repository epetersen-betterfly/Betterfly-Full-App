import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Card } from '@/components/ds/Card';
import { Header } from '@/components/ds/Header';
import { useRewardsFlow } from '@/context/RewardsFlowContext';
import { NGO_CAUSES } from '@/data/rewards_flow';
import Colors from '@/constants/colors';
import { textStyles } from '@/constants/typography';
import { space, radius, iconSize, borderWidth as borderWidthToken } from '@/constants/spacing';

export default function ChooseYourCauseScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const { pointBalance } = useRewardsFlow();

  return (
    <View style={styles.root}>
      <Header title="Choose your cause" showBack />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingTop: topPad + space['7xl'] + space['2xl'] }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[textStyles.h2, styles.headline]}>Donate your points</Text>
        <Text style={[textStyles.paragraphSmall, styles.lead]}>
          Turn Betterflies into real-world impact. Pick a partner to learn how your points help — no progress tracking
          here yet, just a straightforward donation when you’re ready.
        </Text>

        <View style={styles.balancePill}>
          <View style={styles.dot}>
            <Feather name="aperture" size={14} color={Colors.interactivePrimaryDefault as string} />
          </View>
          <Text style={[textStyles.labelMdStrong, styles.balanceText]}>{pointBalance.toLocaleString()} pts available</Text>
        </View>

        <View style={styles.list}>
          {NGO_CAUSES.map((ngo) => (
            <Card key={ngo.id} padding="md" onPress={() => router.push(`/(tabs)/rewards/donations/${ngo.id}`)}>
              <View style={styles.row}>
                <View style={styles.iconWrap}>
                  <Feather name="heart" size={iconSize.smMd} color={Colors.interactivePrimaryDefault as string} />
                </View>
                <View style={styles.meta}>
                  <Text style={[textStyles.labelLgStrong, styles.name]}>{ngo.name}</Text>
                  <Text style={[textStyles.caption, styles.tagline]} numberOfLines={2}>
                    {ngo.tagline}
                  </Text>
                  <Text style={[textStyles.small, styles.focus]}>{ngo.focusArea}</Text>
                </View>
                <Feather name="chevron-right" size={iconSize.sm} color={Colors.iconSecondary as string} />
              </View>
            </Card>
          ))}
        </View>

        <View style={{ height: space['8xl'] }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  scroll: { flex: 1 },
  content: { paddingHorizontal: space['3xl'] },
  headline: { color: Colors.textPrimary as string, marginBottom: space.md },
  lead: { color: Colors.textSecondary as string, marginBottom: space['2xl'] },
  balancePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    alignSelf: 'flex-start',
    paddingHorizontal: space['2xl'],
    paddingVertical: space.md,
    borderRadius: radius.full,
    backgroundColor: Colors.surfaceRaised as string,
    borderWidth: borderWidthToken.default,
    borderColor: Colors.borderSubtle as string,
    marginBottom: space['3xl'],
  },
  balanceText: { color: Colors.textPrimary as string },
  dot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.surfaceSelected as string,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: { gap: space['2xl'] },
  row: { flexDirection: 'row', alignItems: 'center', gap: space['2xl'] },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: Colors.statusSuccessSurface as string,
    alignItems: 'center',
    justifyContent: 'center',
  },
  meta: { flex: 1, gap: space.xs },
  name: { color: Colors.textPrimary as string },
  tagline: { color: Colors.textSecondary as string },
  focus: { color: Colors.textTertiary as string },
});
