import { Feather } from '@expo/vector-icons';
import React, { useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

const { width: SCREEN_W } = Dimensions.get('window');
const CARD_W = SCREEN_W * 0.7;
const CARD_GAP = 12;

const VOLUNTARY_PRODUCTS = [
  { id: 'v1', name: 'Accidental Insurance', price: '$8/month', oldPrice: '$12' },
  { id: 'v2', name: 'Hospital Indemnity', price: '$10/month', oldPrice: '$15' },
  { id: 'v3', name: 'Critical Illness', price: '$14/month', oldPrice: '$20' },
];

function TabToggle({ tabs, selected, onSelect }: { tabs: string[]; selected: number; onSelect: (i: number) => void }) {
  return (
    <View style={toggleStyles.wrap}>
      {tabs.map((t, i) => (
        <Pressable key={t} style={[toggleStyles.tab, selected === i && toggleStyles.tabActive]} onPress={() => onSelect(i)}>
          <Text style={[toggleStyles.tabText, selected === i && toggleStyles.tabTextActive]}>{t}</Text>
        </Pressable>
      ))}
    </View>
  );
}

function LifeInsuranceCard() {
  return (
    <View style={cardStyles.wrap}>
      <View style={cardStyles.topRow}>
        <View style={cardStyles.shieldIcon}>
          <Feather name="users" size={22} color={Colors.surfaceInverse as string} />
        </View>
        <View style={cardStyles.activeBadge}>
          <Text style={cardStyles.activeBadgeText}>Active</Text>
        </View>
      </View>
      <Text style={cardStyles.title}>Life Insurance</Text>
      <Text style={cardStyles.desc}>A simple description of 96 characters max, could be in two lines.</Text>
      <Pressable style={cardStyles.detailsBtn}>
        <Text style={cardStyles.detailsBtnText}>See details</Text>
        <Feather name="chevron-right" size={16} color={Colors.textPrimary as string} />
      </Pressable>
    </View>
  );
}

function VoluntaryCard({ name, price, oldPrice }: { name: string; price: string; oldPrice: string }) {
  return (
    <View style={volStyles.card}>
      <View style={volStyles.cardTop}>
        <View style={volStyles.cardContent}>
          <Text style={volStyles.cardName}>{name}</Text>
          <Text style={volStyles.cardPricing}>
            Starting at <Text style={volStyles.cardPrice}>{price}</Text>{' '}
            <Text style={volStyles.cardOldPrice}>{oldPrice}</Text>
          </Text>
        </View>
        <View style={volStyles.cardImagePlaceholder} />
      </View>
      <Pressable style={volStyles.requestBtn}>
        <Text style={volStyles.requestBtnText}>Request benefit</Text>
      </Pressable>
    </View>
  );
}

function PaginationDots({ total, active }: { total: number; active: number }) {
  return (
    <View style={dotStyles.wrap}>
      {Array.from({ length: total }).map((_, i) => (
        <View key={i} style={[dotStyles.dot, i === active && dotStyles.dotActive]} />
      ))}
    </View>
  );
}

export default function BenefitsTabScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const [tabIndex, setTabIndex] = useState(0);
  const [activeDot, setActiveDot] = useState(0);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / (CARD_W + CARD_GAP));
    setActiveDot(idx);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingTop: topPad + space['3xl'] }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.screenTitle}>Benefits</Text>

        <View style={styles.toggleWrap}>
          <TabToggle tabs={['Protection', 'Wellbeing']} selected={tabIndex} onSelect={setTabIndex} />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your Benefits</Text>
          <Text style={styles.sectionCount}>1</Text>
        </View>

        <LifeInsuranceCard />

        <View style={[styles.sectionHeader, { marginTop: space['4xl'] }]}>
          <Text style={styles.sectionTitle}>Voluntary Benefits Products</Text>
          <Text style={styles.sectionCount}>3</Text>
        </View>

        <View style={styles.enrollmentAlert}>
          <View style={styles.enrollmentAlertLeft}>
            <Text style={styles.enrollmentAlertTitle}>Enrollment window closing</Text>
            <View style={styles.enrollmentAlertRow}>
              <View style={styles.infoIcon}>
                <Feather name="info" size={14} color={Colors.textTertiary as string} />
              </View>
              <Text style={styles.enrollmentAlertText}>You have 30 days to elect for these voluntary benefits.</Text>
            </View>
          </View>
        </View>

        <View style={styles.carouselWrap}>
          <FlatList
            data={VOLUNTARY_PRODUCTS}
            horizontal
            showsHorizontalScrollIndicator={false}
            snapToInterval={CARD_W + CARD_GAP}
            decelerationRate="fast"
            onScroll={onScroll}
            scrollEventThrottle={16}
            contentContainerStyle={{ paddingRight: space['3xl'] }}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={{ width: CARD_W, marginRight: CARD_GAP }}>
                <VoluntaryCard name={item.name} price={item.price} oldPrice={item.oldPrice} />
              </View>
            )}
          />
          <PaginationDots total={VOLUNTARY_PRODUCTS.length} active={activeDot} />
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['3xl'] },
  screenTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize['3xl'],
    color: Colors.textPrimary as string,
    marginBottom: space['3xl'],
  },
  toggleWrap: {
    alignItems: 'center',
    marginBottom: space['3xl'],
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: space['2xl'],
  },
  sectionTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.lg,
    color: Colors.textPrimary as string,
  },
  sectionCount: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.lg,
    color: Colors.textTertiary as string,
  },
  enrollmentAlert: {
    backgroundColor: Colors.surfaceRaised as string,
    borderRadius: radius.lg,
    padding: space['3xl'],
    marginBottom: space['2xl'],
    borderWidth: 1,
    borderColor: Colors.neutral[200],
  },
  enrollmentAlertLeft: {
    gap: space.md,
  },
  enrollmentAlertTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.base,
    color: Colors.textPrimary as string,
  },
  enrollmentAlertRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
  },
  infoIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.textTertiary as string,
    alignItems: 'center',
    justifyContent: 'center',
  },
  enrollmentAlertText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.textSecondary as string,
    flex: 1,
  },
  carouselWrap: {
    marginHorizontal: -space['3xl'],
    paddingLeft: space['3xl'],
  },
});

const toggleStyles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    backgroundColor: Colors.surfaceRaised as string,
    borderRadius: radius.full,
    padding: 4,
    borderWidth: 1,
    borderColor: Colors.neutral[200],
  },
  tab: {
    paddingHorizontal: space['3xl'],
    paddingVertical: space.lg,
    borderRadius: radius.full,
  },
  tabActive: {
    backgroundColor: Colors.surfaceInverse as string,
  },
  tabText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.textSecondary as string,
  },
  tabTextActive: {
    color: Colors.textInverse as string,
  },
});

const cardStyles = StyleSheet.create({
  wrap: {
    backgroundColor: Colors.surfaceRaised as string,
    borderRadius: radius.lg,
    padding: space['3xl'],
    gap: space['2xl'],
    borderWidth: 1,
    borderColor: Colors.neutral[200],
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  shieldIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: Colors.teal[200],
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeBadge: {
    backgroundColor: Colors.statusSuccessSurface as string,
    paddingHorizontal: space['2xl'],
    paddingVertical: space.sm,
    borderRadius: radius.full,
  },
  activeBadgeText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.statusSuccessStrong as string,
  },
  title: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xl,
    color: Colors.textPrimary as string,
  },
  desc: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: fontSize.sm * 1.5,
    color: Colors.textSecondary as string,
  },
  detailsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    backgroundColor: Colors.surfaceDefault as string,
    alignSelf: 'flex-start',
    paddingHorizontal: space['2xl'],
    paddingVertical: space.lg,
    borderRadius: radius.full,
  },
  detailsBtnText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: Colors.textPrimary as string,
  },
});

const volStyles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surfaceRaised as string,
    borderRadius: radius.lg,
    padding: space['3xl'],
    borderWidth: 1,
    borderColor: Colors.neutral[200],
    gap: space['2xl'],
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cardContent: {
    flex: 1,
    gap: space.md,
  },
  cardName: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.lg,
    color: Colors.textPrimary as string,
  },
  cardPricing: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.textSecondary as string,
  },
  cardPrice: {
    fontFamily: fontFamily.bold,
    color: Colors.textPrimary as string,
  },
  cardOldPrice: {
    fontFamily: fontFamily.regular,
    color: Colors.textTertiary as string,
    textDecorationLine: 'line-through',
  },
  cardImagePlaceholder: {
    width: 64,
    height: 64,
    borderRadius: radius.base,
    backgroundColor: Colors.neutral[100],
  },
  requestBtn: {
    backgroundColor: Colors.surfaceInverse as string,
    borderRadius: radius.full,
    paddingVertical: space['2xl'],
    alignItems: 'center',
  },
  requestBtnText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
  },
});

const dotStyles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: space.md,
    marginTop: space['2xl'],
    paddingRight: space['3xl'],
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.neutral[200],
  },
  dotActive: {
    width: 20,
    borderRadius: 10,
    backgroundColor: Colors.surfaceInverse as string,
  },
});
