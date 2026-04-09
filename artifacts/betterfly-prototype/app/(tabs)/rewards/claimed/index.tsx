import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useMemo } from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import { Card } from '@/components/ds/Card';
import { Header } from '@/components/ds/Header';
import { useRewardsFlow } from '@/context/RewardsFlowContext';
import { REWARD_CATEGORY_LABELS } from '@/data/rewards_flow';
import Colors from '@/constants/colors';
import { textStyles } from '@/constants/typography';
import { space, radius, iconSize } from '@/constants/spacing';

function formatDate(iso: string) {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  } catch {
    return iso;
  }
}

export default function ClaimedRewardsScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const { claimed } = useRewardsFlow();

  const sorted = useMemo(
    () => [...claimed].sort((a, b) => new Date(b.claimedAt).getTime() - new Date(a.claimedAt).getTime()),
    [claimed],
  );

  return (
    <View style={styles.root}>
      <Header
        title="Claimed rewards"
        showBack
        rightAction={{
          icon: 'clock',
          onPress: () => router.push('/(tabs)/rewards/history'),
        }}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingTop: topPad + space['7xl'] + space['2xl'] }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[textStyles.paragraphSmall, styles.lead]}>
          Tap a reward to view your redemption code and instructions. Open full history grouped by category from the
          clock icon.
        </Text>

        <View style={styles.list}>
          {sorted.length === 0 ? (
            <Card padding="lg">
              <Text style={[textStyles.paragraphRegular, { color: Colors.textSecondary as string }]}>
                You haven’t claimed a reward yet. Browse available rewards to redeem your points.
              </Text>
              <View style={{ marginTop: space['2xl'] }}>
                <Button
                  title="Browse available rewards"
                  variant="outline"
                  onPress={() => router.push('/(tabs)/rewards/available')}
                />
              </View>
            </Card>
          ) : (
            sorted.map((item) => (
              <Card
                key={item.id}
                padding="md"
                onPress={() => router.push(`/(tabs)/rewards/claimed/${item.id}`)}
              >
                <View style={styles.row}>
                  <View style={styles.iconWrap}>
                    <Feather name="check-circle" size={iconSize.smMd} color={Colors.statusSuccessStrong as string} />
                  </View>
                  <View style={styles.meta}>
                    <Text style={[textStyles.labelLgStrong, styles.title]}>{item.title}</Text>
                    <Text style={[textStyles.caption, styles.sub]}>{REWARD_CATEGORY_LABELS[item.category]}</Text>
                    <Text style={[textStyles.small, styles.date]}>Claimed {formatDate(item.claimedAt)}</Text>
                  </View>
                  <Feather name="chevron-right" size={iconSize.sm} color={Colors.iconSecondary as string} />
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
  meta: { flex: 1, gap: space['2xs'] },
  title: { color: Colors.textPrimary as string },
  sub: { color: Colors.textTertiary as string },
  date: { color: Colors.textSecondary as string },
});
