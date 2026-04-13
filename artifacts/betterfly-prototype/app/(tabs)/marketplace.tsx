import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

const PROTECTION_ITEMS = [
  { name: 'Hospital Indemnity', price: '$8/mo', oldPrice: '$12/mo', points: '+60', icon: 'lock' },
  { name: 'Life Insurance Plus', price: '$15/mo', oldPrice: '$22/mo', points: '+45', icon: 'lock' },
  { name: 'Critical Illness', price: '$10/mo', oldPrice: '$16/mo', points: '+30', icon: 'lock' },
];

const GLP1_ITEMS = [
  { name: 'Zepbound Vial', subtitle: 'Tirzepatide', price: '$299/mo', freq: 'Weekly', form: 'Injection (vial)', points: '+80', icon: 'lock' },
  { name: 'Zepbound KwikPen', subtitle: 'Tirzepatide', price: '$299/mo', freq: 'Weekly', form: 'Injection (pen)', points: '+80', icon: 'lock' },
  { name: 'Wegovy Pill', subtitle: 'Semaglutide', price: '$149/mo', freq: 'Daily', form: 'Oral Pill', points: '+70', icon: 'lock' },
  { name: 'Wegovy Pen', subtitle: 'Semaglutide', price: '$199/mo', freq: 'Weekly', form: 'Injection (pen)', points: '+70', icon: 'lock' },
];

const WELLBEING_ITEMS = [
  { name: 'Nutrition Plan', price: '$9/mo', oldPrice: '$14/mo', points: '+70', icon: 'heart' },
  { name: 'Mental Wellness', price: '$7/mo', oldPrice: '$11/mo', points: '+55', icon: 'heart' },
  { name: 'Sleep Support', price: '$6/mo', oldPrice: '$9/mo', points: '+45', icon: 'heart' },
];

const CARE_ITEMS = [
  { name: 'General Consultation', price: '$5/mo', oldPrice: '$18/mo', points: '+40', icon: 'heart' },
  { name: 'Specialist Visit', price: '$12/mo', oldPrice: '$18/mo', points: '+35', icon: 'heart' },
  { name: 'Urgent Care', price: '$8/mo', oldPrice: '$12/mo', points: '+65', icon: 'heart' },
];

export default function MarketplaceTabScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={['#1B3A2A', '#0D2818', '#042614']}
          style={[styles.heroBanner, { paddingTop: topPad + space['4xl'] }]}
        >
          <View style={styles.heroRow}>
            <View>
              <Text style={styles.heroTitle}>Marketplace</Text>
            </View>
            <View style={styles.searchBtn}>
              <Feather name="search" size={20} color={Colors.textPrimary as string} />
            </View>
          </View>
        </LinearGradient>

        <View style={styles.body}>
          <Text style={styles.sectionTitle}>Protection & Coverage</Text>
          <Text style={styles.sectionDesc}>Plans that protect you and your family when it matters most.</Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.cardScroll} contentContainerStyle={styles.cardScrollContent}>
            {PROTECTION_ITEMS.map((item) => (
              <View key={item.name} style={styles.productCard}>
                <View style={styles.cardTopArea}>
                  <Feather name={item.icon as any} size={32} color={Colors.neutral[400]} />
                  <View style={styles.pointsBadge}>
                    <Image source={require('@/assets/images/butterfly-reward.png')} resizeMode="contain" style={styles.pointsIcon} />
                    <Text style={styles.pointsText}>{item.points}</Text>
                  </View>
                </View>
                <View style={styles.cardBody}>
                  <Text style={styles.cardName}>{item.name}</Text>
                  <View style={styles.cardPriceRow}>
                    <Text style={styles.cardPrice}>from {item.price}</Text>
                    <Text style={styles.cardOldPrice}>from {item.oldPrice}</Text>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>

          <View style={{ height: space['3xl'] }} />

          <Text style={styles.sectionTitle}>Traditional Care Access</Text>
          <Text style={styles.sectionDesc}>Connect with doctors and specialists on your schedule.</Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.cardScroll} contentContainerStyle={styles.cardScrollContent}>
            {CARE_ITEMS.map((item) => (
              <View key={item.name} style={styles.productCard}>
                <View style={styles.cardTopArea}>
                  <Feather name={item.icon as any} size={32} color={Colors.neutral[400]} />
                  <View style={styles.pointsBadge}>
                    <Image source={require('@/assets/images/butterfly-reward.png')} resizeMode="contain" style={styles.pointsIcon} />
                    <Text style={styles.pointsText}>{item.points}</Text>
                  </View>
                </View>
                <View style={styles.cardBody}>
                  <Text style={styles.cardName}>{item.name}</Text>
                  <View style={styles.cardPriceRow}>
                    <Text style={styles.cardPrice}>from {item.price}</Text>
                    <Text style={styles.cardOldPrice}>from {item.oldPrice}</Text>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>
          <View style={{ height: space['3xl'] }} />

          <Text style={styles.sectionTitle}>GLP-1 Medications</Text>
          <Text style={styles.sectionDesc}>Weight care for every goal. Medication starting at $149/mo.</Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.cardScroll} contentContainerStyle={styles.cardScrollContent}>
            {GLP1_ITEMS.map((item) => (
              <View key={item.name} style={styles.glpCard}>
                <View style={styles.glpCardTop}>
                  <View>
                    <Text style={styles.glpName}>{item.name}</Text>
                    <Text style={styles.glpSubtitle}>{item.subtitle}</Text>
                  </View>
                  <View style={styles.pointsBadge}>
                    <Image source={require('@/assets/images/butterfly-reward.png')} resizeMode="contain" style={styles.pointsIcon} />
                    <Text style={styles.pointsText}>{item.points}</Text>
                  </View>
                </View>
                <View style={styles.glpPriceRow}>
                  <Text style={styles.glpPriceLabel}>MEDICATION{'\n'}STARTING AT</Text>
                  <Text style={styles.glpPrice}>{item.price}</Text>
                </View>
                <View style={styles.glpDetailsRow}>
                  <View style={styles.glpDetail}>
                    <Text style={styles.glpDetailLabel}>FREQUENCY</Text>
                    <Text style={styles.glpDetailValue}>{item.freq}</Text>
                  </View>
                  <View style={styles.glpDetail}>
                    <Text style={styles.glpDetailLabel}>FORM</Text>
                    <Text style={styles.glpDetailValue}>{item.form}</Text>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>

          <View style={{ height: space['3xl'] }} />

          <Text style={styles.sectionTitle}>Everyday Wellbeing</Text>
          <Text style={styles.sectionDesc}>Small habits, big impact. Products for your daily health.</Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.cardScroll} contentContainerStyle={styles.cardScrollContent}>
            {WELLBEING_ITEMS.map((item) => (
              <View key={item.name} style={styles.productCard}>
                <View style={styles.cardTopArea}>
                  <Feather name={item.icon as any} size={32} color={Colors.neutral[400]} />
                  <View style={styles.pointsBadge}>
                    <Image source={require('@/assets/images/butterfly-reward.png')} resizeMode="contain" style={styles.pointsIcon} />
                    <Text style={styles.pointsText}>{item.points}</Text>
                  </View>
                </View>
                <View style={styles.cardBody}>
                  <Text style={styles.cardName}>{item.name}</Text>
                  <View style={styles.cardPriceRow}>
                    <Text style={styles.cardPrice}>from {item.price}</Text>
                    <Text style={styles.cardOldPrice}>from {item.oldPrice}</Text>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  scroll: { flex: 1 },
  scrollContent: {},
  heroBanner: {
    paddingHorizontal: space['3xl'],
    paddingBottom: space['3xl'],
  },
  heroRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  heroTitle: {
    fontFamily: fontFamily.bold,
    fontSize: 28,
    color: '#FFFFFF',
    marginBottom: space.sm,
  },
  heroSub: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.base,
    color: Colors.alpha.white55 as string,
  },
  searchBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    paddingHorizontal: space['3xl'],
    paddingTop: space['3xl'],
  },
  sectionTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.lg,
    color: '#929087',
    marginBottom: space.md,
  },
  sectionDesc: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.neutral[600],
    marginBottom: space['2xl'],
    lineHeight: fontSize.sm * 1.5,
  },
  cardScroll: {
    marginHorizontal: -space['3xl'],
  },
  cardScrollContent: {
    paddingHorizontal: space['3xl'],
    gap: space.lg,
  },
  productCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.neutral[200],
    width: 170,
    overflow: 'hidden',
  },
  cardTopArea: {
    backgroundColor: Colors.neutral[200],
    paddingTop: space.lg,
    paddingHorizontal: space.lg,
    alignItems: 'center',
    justifyContent: 'center',
    height: 130,
    position: 'relative' as const,
  },
  pointsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute' as const,
    top: space.lg,
    right: space.lg,
    backgroundColor: '#FFFFFF',
    borderRadius: radius.full,
    paddingHorizontal: space.lg,
    paddingVertical: 4,
    gap: 4,
  },
  pointsIcon: {
    width: 18,
    height: 18,
  },
  pointsText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xs,
    color: Colors.green[700],
  },
  cardBody: {
    padding: space['2xl'],
  },
  cardName: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.base,
    color: Colors.textPrimary as string,
    marginBottom: space.lg,
  },
  cardPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    flexWrap: 'wrap' as const,
  },
  cardPrice: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.sm,
    color: Colors.textPrimary as string,
  },
  glpCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.neutral[200],
    padding: space['2xl'],
    width: 200,
  },
  glpCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: space['2xl'],
  },
  glpName: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.base,
    color: Colors.textPrimary as string,
  },
  glpSubtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: Colors.neutral[400],
    marginTop: 2,
  },
  glpPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
    marginBottom: space['2xl'],
  },
  glpPriceLabel: {
    fontFamily: fontFamily.medium,
    fontSize: 9,
    color: Colors.neutral[400],
    textTransform: 'uppercase' as const,
    letterSpacing: 0.5,
  },
  glpPrice: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize['2xl'],
    color: Colors.textPrimary as string,
  },
  glpDetailsRow: {
    flexDirection: 'row',
    gap: space.lg,
  },
  glpDetail: {
    flex: 1,
    backgroundColor: '#F0EDE3',
    borderRadius: 8,
    paddingHorizontal: space.lg,
    paddingVertical: space.lg,
  },
  glpDetailLabel: {
    fontFamily: fontFamily.medium,
    fontSize: 8,
    color: Colors.neutral[400],
    textTransform: 'uppercase' as const,
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  glpDetailValue: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xs,
    color: Colors.textPrimary as string,
  },
  cardOldPrice: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: Colors.neutral[400],
    textDecorationLine: 'line-through',
  },
});
