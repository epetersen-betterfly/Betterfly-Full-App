import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily } from '@/constants/typography';
import { space } from '@/constants/spacing';
import ProgressBar from '@/components/ProgressBar';

export default function WellnessMarketplaceScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#032015', '#084a2e', '#0a5c3a', '#07493a', '#084a35', '#053622']}
        locations={[0, 0.2, 0.4, 0.6, 0.8, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="wellness-marketplace" />
      </View>

      <View style={styles.body}>
        <View style={styles.cardsArea}>
          <View style={[styles.card, styles.cardLarge]}>
            <View style={styles.cardBadge}>
              <Text style={styles.badgeIcon}>🦋</Text>
              <Text style={styles.badgeText}>+100</Text>
            </View>
            <View style={styles.cardImageBox}>
              <View style={styles.headspaceCircle}>
                <Text style={styles.headspaceEmoji}>😌</Text>
              </View>
            </View>
            <Text style={styles.cardTitle}>Headspace Subscription</Text>
            <View style={styles.priceRow}>
              <Text style={styles.priceNew}>$125</Text>
              <Text style={styles.priceOld}>$145</Text>
            </View>
          </View>

          <View style={styles.rightColumn}>
            <View style={[styles.card, styles.cardSmall]}>
              <View style={styles.appleIconWrap}>
                <Feather name="smartphone" size={20} color="#999" />
              </View>
              <Text style={styles.cardPriceSmall}>$10</Text>
            </View>

            <View style={[styles.card, styles.cardMedium]}>
              <View style={styles.cardBadgeSmall}>
                <Text style={styles.badgeIcon}>🦋</Text>
                <Text style={styles.badgeText}>+200</Text>
              </View>
              <View style={styles.watchImageWrap}>
                <Text style={styles.watchEmoji}>⌚</Text>
              </View>
              <Text style={styles.cardTitle}>Garmin Smart Watch</Text>
              <View style={styles.priceRow}>
                <Text style={styles.priceNew}>$250</Text>
                <Text style={styles.priceOld}>$299</Text>
              </View>
            </View>
          </View>

          <View style={styles.cartIconWrap}>
            <Feather name="shopping-bag" size={20} color="#22C55E" />
          </View>
        </View>

        <View style={styles.titleBlock}>
          <Text style={styles.title}>
            Your healthy habits also unlock wellness savings in the Marketplace
          </Text>
        </View>
      </View>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
        pointerEvents="none"
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={() => router.push('/home')}>
          <Text style={styles.buttonText}>Next</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#032015' },
  topBar: { paddingHorizontal: space['4xl'] },
  body: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: space['3xl'],
  },
  cardsArea: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
    marginBottom: space['4xl'],
  },
  rightColumn: {
    gap: 12,
    flex: 1,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
  },
  cardLarge: {
    width: 170,
  },
  cardSmall: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  cardMedium: {
    flex: 1,
  },
  cardBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E0F2FE',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignSelf: 'flex-start',
    gap: 4,
    marginBottom: 8,
  },
  cardBadgeSmall: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E0F2FE',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignSelf: 'flex-start',
    gap: 4,
    marginBottom: 6,
  },
  badgeIcon: {
    fontSize: 10,
  },
  badgeText: {
    fontFamily: fontFamily.semibold,
    fontSize: 11,
    color: '#0369A1',
  },
  cardImageBox: {
    backgroundColor: '#FCD34D',
    borderRadius: 12,
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  headspaceCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#F59E0B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headspaceEmoji: {
    fontSize: 28,
  },
  cardTitle: {
    fontFamily: fontFamily.semibold,
    fontSize: 13,
    color: '#1A1A1A',
    marginBottom: 4,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  priceNew: {
    fontFamily: fontFamily.semibold,
    fontSize: 14,
    color: '#1A1A1A',
  },
  priceOld: {
    fontFamily: fontFamily.regular,
    fontSize: 12,
    color: '#999',
    textDecorationLine: 'line-through',
  },
  appleIconWrap: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardPriceSmall: {
    fontFamily: fontFamily.semibold,
    fontSize: 18,
    color: '#1A1A1A',
  },
  watchImageWrap: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    height: 70,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  watchEmoji: {
    fontSize: 32,
  },
  cartIconWrap: {
    position: 'absolute',
    bottom: -20,
    left: 0,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(34,197,94,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleBlock: {
    marginTop: space.lg,
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: 40,
    lineHeight: 40,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  glowEllipse: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    height: 300,
    opacity: 0.6,
  },
  footer: { paddingHorizontal: space['4xl'], gap: space.md, zIndex: 2 },
  button: {
    backgroundColor: Colors.green[950],
    borderRadius: 28,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontSize: 16,
    color: '#FFFFFF',
  },
});
