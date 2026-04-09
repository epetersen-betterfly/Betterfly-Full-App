import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius, shadow } from '@/constants/spacing';
import { marketplaceProducts } from '@/data/mock_data';

const CATEGORIES = ['All', 'Insurance', 'Protection', 'Services'];

export default function MarketplaceTabScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingTop: topPad + space['4xl'] }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.screenTitle}>Marketplace</Text>
        <Text style={styles.screenSubtitle}>Explore additional products available to you</Text>

        <View style={styles.categoryRow}>
          {CATEGORIES.map((cat, i) => (
            <Pressable
              key={cat}
              onPress={() => setActiveCategory(i)}
              style={[styles.chip, i === activeCategory && styles.chipActive]}
            >
              <Text style={[styles.chipText, i === activeCategory && styles.chipTextActive]}>{cat}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.productList}>
          {marketplaceProducts.map((product) => (
            <Pressable key={product.id} style={styles.productCard}>
              <View style={styles.productRow}>
                <View style={styles.productIcon}>
                  <Feather name={product.icon as any} size={22} color={Colors.teal[700]} />
                </View>
                <View style={styles.productInfo}>
                  <Text style={styles.productName}>{product.name}</Text>
                  <Text style={styles.productProvider}>{product.provider}</Text>
                  <Text style={styles.productDesc}>{product.description}</Text>
                </View>
              </View>
              <View style={styles.productFooter}>
                <Text style={styles.productPrice}>From {product.startingPrice}</Text>
                <View style={styles.learnMore}>
                  <Text style={styles.learnMoreText}>Learn more</Text>
                  <Feather name="arrow-right" size={14} color={Colors.statusSuccessStrong as string} />
                </View>
              </View>
            </Pressable>
          ))}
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
    fontSize: fontSize['2xl'],
    color: Colors.textPrimary as string,
  },
  screenSubtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.textSecondary as string,
    marginTop: space.md,
    marginBottom: space['3xl'],
  },
  categoryRow: {
    flexDirection: 'row',
    gap: space.md,
    marginBottom: space['3xl'],
  },
  chip: {
    paddingHorizontal: space['2xl'],
    paddingVertical: space.md,
    borderRadius: radius.full,
    backgroundColor: Colors.surfaceDisabled as string,
  },
  chipActive: {
    backgroundColor: Colors.surfaceInverse as string,
  },
  chipText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.textSecondary as string,
  },
  chipTextActive: {
    color: Colors.interactivePrimaryOnDefault as string,
  },
  productList: {
    gap: space['2xl'],
  },
  productCard: {
    backgroundColor: Colors.surfaceRaised as string,
    borderRadius: radius.base,
    padding: space['3xl'],
    borderWidth: 1,
    borderColor: Colors.borderSubtle as string,
    gap: space['2xl'],
  },
  productRow: {
    flexDirection: 'row',
    gap: space['2xl'],
  },
  productIcon: {
    width: 48,
    height: 48,
    borderRadius: radius.xl,
    backgroundColor: Colors.teal[50],
    alignItems: 'center',
    justifyContent: 'center',
  },
  productInfo: {
    flex: 1,
    gap: space.xs,
  },
  productName: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.textPrimary as string,
  },
  productProvider: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    color: Colors.textSecondary as string,
  },
  productDesc: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.textSecondary as string,
    marginTop: space.xs,
  },
  productFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: Colors.borderSubtle as string,
    paddingTop: space['2xl'],
  },
  productPrice: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.sm,
    color: Colors.statusSuccessStrong as string,
  },
  learnMore: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
  },
  learnMoreText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: Colors.statusSuccessStrong as string,
  },
});
