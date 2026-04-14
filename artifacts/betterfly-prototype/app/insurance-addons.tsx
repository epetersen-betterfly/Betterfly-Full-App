import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

import ProgressBar from '@/components/ProgressBar';

const BOOST_OPTIONS = [
  {
    id: 'critical',
    title: 'Critical Illness Insurance',
    price: 8,
    originalPrice: 12,
    iconBg: ['#A8E6CF', '#56C6A0'] as const,
    iconName: 'plus-circle' as const,
    iconImage: require('@/assets/images/critical-illness-circle.png'),
  },
  {
    id: 'dental',
    title: 'Dental Insurance',
    price: 8,
    originalPrice: 12,
    iconBg: ['#E8C8F5', '#C896E8'] as const,
    iconName: 'shield' as const,
    iconImage: require('@/assets/images/dental-insurance-icon.png'),
  },
];

export default function InsuranceAddonsScreen() {
  const [selected, setSelected] = useState<string[]>([]);
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleNext = () => {
    if (selected.length > 0) {
      router.push({ pathname: '/addon-confirm', params: { selected: selected.join(',') } });
    } else {
      router.push('/prevention-info');
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={darkGradient.colors}
        locations={darkGradient.locations}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="insurance-addons" />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.expiresBadge}>
          <Text style={styles.expiresBadgeText}>Offer expires in 7 days!</Text>
        </View>

        <Text style={styles.title}>Add Insurance boosts for less</Text>

        <View style={styles.cardList}>
          <View style={styles.lifeCard}>
            <LinearGradient
              colors={['#A8E6CF', '#7DD3B0', '#56C6A0']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.lifeCardImage}
            >
              <View style={styles.includedBadge}>
                <Text style={styles.includedBadgeText}>Included</Text>
              </View>
              <Image
                source={require('@/assets/images/life-insurance-icon.png')}
                style={styles.lifeCardIcon}
                resizeMode="contain"
              />
            </LinearGradient>
            <View style={styles.lifeCardInfo}>
              <Text style={styles.lifeCardTitle}>Life Insurance</Text>
              <View style={styles.lifeCardPriceRow}>
                <Text style={styles.lifeCardPayout}>$50k payout </Text>
                <Text style={styles.lifeCardIncluded}>included (on us)</Text>
              </View>
            </View>
          </View>

          {BOOST_OPTIONS.map((opt) => {
            const isSelected = selected.includes(opt.id);
            return (
              <Pressable
                key={opt.id}
                onPress={() => toggle(opt.id)}
              >
                {isSelected ? (
                  <LinearGradient
                    colors={['#7BC67E', '#C8E636']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.card}
                  >
                    <View style={styles.cardInner}>
                      {opt.iconImage ? (
                        <Image source={opt.iconImage} style={styles.iconImage} resizeMode="contain" />
                      ) : (
                        <LinearGradient
                          colors={[opt.iconBg[0], opt.iconBg[1]]}
                          style={styles.iconCircle}
                        >
                          <Feather name={opt.iconName} size={18} color="#3A3F35" />
                        </LinearGradient>
                      )}
                      <View style={styles.cardContent}>
                        <Text style={styles.cardTitleSelected}>{opt.title}</Text>
                        <View style={styles.priceRow}>
                          <Text style={styles.priceLabelSelected}>As low as </Text>
                          <Text style={styles.priceSelected}>${opt.price}/month</Text>
                          <Text style={styles.originalPriceSelected}> ${opt.originalPrice}</Text>
                        </View>
                        <View style={styles.boostBadgeSelected}>
                          <Text style={styles.boostTextSelected}>+1X Boost</Text>
                        </View>
                      </View>
                      <View style={styles.checkCircle}>
                        <Feather name="check" size={16} color="#1A3A1A" />
                      </View>
                    </View>
                  </LinearGradient>
                ) : (
                  <View style={styles.card}>
                    <View style={styles.cardInner}>
                      {opt.iconImage ? (
                        <Image source={opt.iconImage} style={styles.iconImage} resizeMode="contain" />
                      ) : (
                        <LinearGradient
                          colors={[opt.iconBg[0], opt.iconBg[1]]}
                          style={styles.iconCircle}
                        >
                          <Feather name={opt.iconName} size={18} color="#3A3F35" />
                        </LinearGradient>
                      )}
                      <View style={styles.cardContent}>
                        <Text style={styles.cardTitle}>{opt.title}</Text>
                        <View style={styles.priceRow}>
                          <Text style={styles.priceLabel}>As low as </Text>
                          <Text style={styles.price}>${opt.price}/month</Text>
                          <Text style={styles.originalPrice}> ${opt.originalPrice}</Text>
                        </View>
                        <View style={styles.boostBadge}>
                          <Text style={styles.boostText}>+1X Boost</Text>
                        </View>
                      </View>
                    </View>
                  </View>
                )}
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.footerNote}>
          You can finalize these later, but claim the offers you're interested now while they're still here!
        </Text>
      </ScrollView>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
        pointerEvents="none"
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={handleNext}>
          <Text style={styles.buttonText}>Next</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  topBar: { paddingHorizontal: space['4xl'] },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], paddingTop: space['3xl'], paddingBottom: 140 },
  expiresBadge: {
    alignSelf: 'center',
    backgroundColor: Colors.alpha.white12,
    borderWidth: 1,
    borderColor: Colors.alpha.white20,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 6,
    marginBottom: space['3xl'],
  },
  expiresBadgeText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.neutral[300],
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    lineHeight: 50,
    color: Colors.textInverse as string,
    textAlign: 'center',
    marginBottom: space['4xl'],
  },
  cardList: { gap: space['2xl'] },
  lifeCard: {
    gap: space['2xl'],
    marginBottom: space.md,
  },
  lifeCardImage: {
    borderRadius: radius.lg,
    height: 160,
    padding: space['3xl'],
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  includedBadge: {
    alignSelf: 'flex-end',
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 5,
  },
  includedBadgeText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xs,
    color: '#1A3A1A',
  },
  lifeCardIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  lifeCardInfo: {
    gap: 4,
  },
  lifeCardTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.lg,
    color: Colors.textInverse as string,
  },
  lifeCardPriceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  lifeCardPayout: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
  },
  lifeCardIncluded: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    color: Colors.neutral[400],
  },
  card: {
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.alpha.white10,
    padding: space['3xl'],
    overflow: 'hidden',
  },
  cardInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space['2xl'],
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconImage: {
    width: 72,
    height: 72,
    borderRadius: 36,
  },
  cardContent: {
    flex: 1,
    gap: 4,
  },
  cardTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.sm,
    color: Colors.textInverse as string,
  },
  cardTitleSelected: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.sm,
    color: '#1A3A1A',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  priceLabel: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: Colors.neutral[400],
  },
  priceLabelSelected: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: 'rgba(26,58,26,0.6)',
  },
  price: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.sm,
    color: Colors.textInverse as string,
  },
  priceSelected: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.sm,
    color: '#1A3A1A',
  },
  originalPrice: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: Colors.neutral[500],
    textDecorationLine: 'line-through',
  },
  originalPriceSelected: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: 'rgba(26,58,26,0.4)',
    textDecorationLine: 'line-through',
  },
  boostBadge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.alpha.white12,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginTop: 2,
  },
  boostBadgeSelected: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(26,58,26,0.15)',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginTop: 2,
  },
  boostText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xs,
    color: Colors.neutral[300],
  },
  boostTextSelected: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xs,
    color: '#1A3A1A',
  },
  checkCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(26,58,26,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerNote: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.neutral[400],
    textAlign: 'center',
    marginTop: space['4xl'],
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
  footer: { paddingHorizontal: space['4xl'], zIndex: 2 },
  button: {
    backgroundColor: Colors.interactivePrimaryDefault as string,
    borderRadius: radius.alert,
    paddingVertical: space['2xl'],
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.interactivePrimaryOnDefault as string,
  },
});
