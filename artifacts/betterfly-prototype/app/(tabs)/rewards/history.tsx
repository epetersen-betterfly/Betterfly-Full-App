import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useMemo } from 'react';
import { Platform, SectionList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Card } from '@/components/ds/Card';
import { Header } from '@/components/ds/Header';
import { useRewardsFlow } from '@/context/RewardsFlowContext';
import { REWARD_CATEGORY_LABELS, type ClaimedReward, type RewardCategoryId } from '@/data/rewards_flow';
import Colors from '@/constants/colors';
import { textStyles } from '@/constants/typography';
import { space, radius, iconSize } from '@/constants/spacing';

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  } catch {
    return iso;
  }
}

export default function RewardsHistoryScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const { claimed } = useRewardsFlow();

  const sections = useMemo(() => {
    const byCat: Record<RewardCategoryId, ClaimedReward[]> = {
      gift_cards: [],
      wellness: [],
      experiences: [],
      giving_back: [],
    };
    for (const c of claimed) {
      byCat[c.category].push(c);
    }
    const order: RewardCategoryId[] = ['gift_cards', 'wellness', 'experiences', 'giving_back'];
    return order
      .map((category) => ({
        title: REWARD_CATEGORY_LABELS[category],
        category,
        data: [...byCat[category]].sort(
          (a, b) => new Date(b.claimedAt).getTime() - new Date(a.claimedAt).getTime(),
        ),
      }))
      .filter((s) => s.data.length > 0);
  }, [claimed]);

  return (
    <View style={styles.root}>
      <Header title="History by category" showBack />
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.listContent, { paddingTop: topPad + space['7xl'] + space['2xl'] }]}
        stickySectionHeadersEnabled
        ListHeaderComponent={
          <Text style={[textStyles.paragraphSmall, styles.lead]}>
            Every reward you’ve claimed, organized by category. Open an item for codes and instructions.
          </Text>
        }
        ListEmptyComponent={
          <Card padding="lg">
            <Text style={[textStyles.paragraphRegular, { color: Colors.textSecondary as string }]}>
              No claimed rewards yet. Your history will appear here after you redeem.
            </Text>
          </Card>
        }
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Text style={[textStyles.labelMdStrong, styles.sectionTitle]}>{section.title}</Text>
            <Text style={[textStyles.small, styles.sectionCount]}>{section.data.length}</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <Card
            padding="md"
            onPress={() => router.push(`/(tabs)/rewards/claimed/${item.id}`)}
            style={styles.itemCard}
          >
            <View style={styles.row}>
              <View style={styles.iconWrap}>
                <Feather name="archive" size={iconSize.sm} color={Colors.iconPrimary as string} />
              </View>
              <View style={styles.meta}>
                <Text style={[textStyles.labelMdStrong, styles.itemTitle]}>{item.title}</Text>
                <Text style={[textStyles.caption, styles.itemSub]}>{formatDate(item.claimedAt)}</Text>
              </View>
              <Text style={[textStyles.labelSm, styles.pts]}>{item.points.toLocaleString()} pts</Text>
              <Feather name="chevron-right" size={iconSize.sm} color={Colors.iconSecondary as string} />
            </View>
          </Card>
        )}
        SectionSeparatorComponent={() => <View style={{ height: space.md }} />}
        ItemSeparatorComponent={() => <View style={{ height: space.md }} />}
        ListFooterComponent={<View style={{ height: space['8xl'] }} />}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  listContent: { paddingHorizontal: space['3xl'] },
  lead: { color: Colors.textSecondary as string, marginBottom: space['2xl'] },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    paddingTop: space['2xl'],
    paddingBottom: space.md,
    backgroundColor: Colors.surfaceDefault as string,
  },
  sectionTitle: { color: Colors.textPrimary as string },
  sectionCount: { color: Colors.textTertiary as string },
  itemCard: { marginBottom: 0 },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: radius.sm,
    backgroundColor: Colors.surfaceTertiarySubtle as string,
    alignItems: 'center',
    justifyContent: 'center',
  },
  meta: { flex: 1, gap: space['2xs'] },
  itemTitle: { color: Colors.textPrimary as string },
  itemSub: { color: Colors.textTertiary as string },
  pts: { color: Colors.textSecondary as string },
});
