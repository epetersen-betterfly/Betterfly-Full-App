import { Feather } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useMemo } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Badge } from '@/components/ds/Badge';
import { Card } from '@/components/ds/Card';
import { Header } from '@/components/ds/Header';
import { useRewardsFlow } from '@/context/RewardsFlowContext';
import { REWARD_CATEGORY_LABELS, type RewardCategoryId } from '@/data/rewards_flow';
import Colors from '@/constants/colors';
import { textStyles } from '@/constants/typography';
import { space, radius, iconSize, borderWidth } from '@/constants/spacing';

const CATEGORIES: RewardCategoryId[] = ['gift_cards', 'wellness', 'experiences', 'giving_back'];

export default function AvailableRewardsScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const params = useLocalSearchParams<{ category?: string }>();
  const selectedCategory = params.category as RewardCategoryId | undefined;
  const { catalog, pointBalance } = useRewardsFlow();

  const filtered = useMemo(() => {
    if (selectedCategory && CATEGORIES.includes(selectedCategory)) {
      return catalog.filter((r) => r.category === selectedCategory);
    }
    return catalog;
  }, [catalog, selectedCategory]);

  return (
    <View style={styles.root}>
      <Header title="Available rewards" showBack />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingTop: topPad + space['7xl'] + space['2xl'] }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[textStyles.paragraphSmall, styles.lead]}>
          Use your Betterflies for gift cards, wellness perks, experiences, and giving back. You have{' '}
          <Text style={{ color: Colors.textPrimary as string, fontFamily: textStyles.labelMdStrong.fontFamily }}>
            {pointBalance.toLocaleString()} pts
          </Text>{' '}
          available.
        </Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
          <Pressable
            onPress={() => router.replace('/(tabs)/rewards/available')}
            style={[styles.chip, !selectedCategory && styles.chipActive]}
          >
            <Text style={[textStyles.labelSm, !selectedCategory ? styles.chipTextActive : styles.chipText]}>All</Text>
          </Pressable>
          {CATEGORIES.map((cat) => (
            <Pressable
              key={cat}
              onPress={() =>
                router.replace({ pathname: '/(tabs)/rewards/available', params: { category: cat } })
              }
              style={[styles.chip, selectedCategory === cat && styles.chipActive]}
            >
              <Text style={[textStyles.labelSm, selectedCategory === cat ? styles.chipTextActive : styles.chipText]}>
                {REWARD_CATEGORY_LABELS[cat]}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.list}>
          {filtered.length === 0 ? (
            <Card padding="lg">
              <Text style={[textStyles.paragraphRegular, { color: Colors.textSecondary as string }]}>
                No rewards in this category right now. Check back soon.
              </Text>
            </Card>
          ) : (
            filtered.map((reward) => (
              <Card
                key={reward.id}
                padding="md"
                onPress={() => router.push(`/(tabs)/rewards/claim/${reward.id}`)}
              >
                <View style={styles.row}>
                  <View style={styles.iconWrap}>
                    <Feather name="award" size={iconSize.smMd} color={Colors.iconPrimary as string} />
                  </View>
                  <View style={styles.meta}>
                    <Text style={[textStyles.labelLgStrong, styles.title]}>{reward.title}</Text>
                    <Text style={[textStyles.caption, styles.subtitle]}>{reward.subtitle}</Text>
                    <View style={styles.badges}>
                      <Badge label={REWARD_CATEGORY_LABELS[reward.category]} variant="neutral" />
                    </View>
                  </View>
                  <View style={styles.pointsCol}>
                    <Text style={[textStyles.labelMdStrong, styles.points]}>{reward.points.toLocaleString()}</Text>
                    <Text style={[textStyles.small, styles.ptsLabel]}>pts</Text>
                    <Feather name="chevron-right" size={iconSize.sm} color={Colors.iconSecondary as string} />
                  </View>
                </View>
              </Card>
            ))
          )}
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
  lead: { color: Colors.textSecondary as string, marginBottom: space['2xl'] },
  chipScroll: { marginBottom: space['2xl'], marginHorizontal: -space['3xl'], paddingHorizontal: space['3xl'] },
  chip: {
    paddingHorizontal: space['2xl'],
    paddingVertical: space.md,
    borderRadius: radius.full,
    borderWidth: borderWidth.default,
    borderColor: Colors.borderDefault as string,
    marginRight: space.md,
    backgroundColor: Colors.surfaceRaised as string,
  },
  chipActive: {
    backgroundColor: Colors.surfaceSelected as string,
    borderColor: Colors.interactivePrimaryDefault as string,
  },
  chipText: { color: Colors.textSecondary as string },
  chipTextActive: { color: Colors.textPrimary as string, fontFamily: textStyles.labelMdStrong.fontFamily },
  list: { gap: space['2xl'] },
  row: { flexDirection: 'row', alignItems: 'center', gap: space['2xl'] },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: Colors.surfaceTertiarySubtle as string,
    alignItems: 'center',
    justifyContent: 'center',
  },
  meta: { flex: 1, gap: space.xs },
  title: { color: Colors.textPrimary as string },
  subtitle: { color: Colors.textTertiary as string },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: space.md, marginTop: space.sm },
  pointsCol: { alignItems: 'flex-end', gap: 2 },
  points: { color: Colors.interactivePrimaryDefault as string },
  ptsLabel: { color: Colors.textTertiary as string },
});
