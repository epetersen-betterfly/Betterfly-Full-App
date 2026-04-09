import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/ds/Card';
import { Header } from '@/components/ds/Header';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import { marketplaceProducts } from '@/data/mock_data';

export default function MarketplaceScreen() {
  return (
    <View style={styles.container}>
      <Header title="Marketplace" />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Insurance Marketplace</Text>
        <Text style={styles.subtitle}>Explore additional insurance products available to you</Text>

        <View style={styles.categories}>
          {['All', 'Insurance', 'Protection', 'Services'].map((cat, i) => (
            <View key={cat} style={[styles.chip, i === 0 && styles.chipActive]}>
              <Text style={[styles.chipText, i === 0 && styles.chipTextActive]}>{cat}</Text>
            </View>
          ))}
        </View>

        {marketplaceProducts.map((product) => (
          <Card
            key={product.id}
            variant="outlined"
            onPress={() => router.push({ pathname: '/plan-detail', params: { id: product.id } })}
          >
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
                <Feather name="arrow-right" size={14} color={Colors.green[700]} />
              </View>
            </View>
          </Card>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], paddingTop: space['2xl'], gap: space['2xl'], paddingBottom: space['5xl'] },
  title: { fontFamily: fontFamily.bold, fontSize: 24, color: Colors.textDefault },
  subtitle: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: Colors.textSecondary },
  categories: { flexDirection: 'row', gap: space.md },
  chip: { paddingHorizontal: space['2xl'], paddingVertical: space.md, borderRadius: radius.full, backgroundColor: Colors.neutral[100] },
  chipActive: { backgroundColor: Colors.green[950] },
  chipText: { fontFamily: fontFamily.medium, fontSize: fontSize.sm, color: Colors.textSecondary },
  chipTextActive: { color: Colors.interactivePrimaryOnDefault as string },
  productRow: { flexDirection: 'row', gap: space['2xl'], marginBottom: space['2xl'] },
  productIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: Colors.teal[50], alignItems: 'center', justifyContent: 'center' },
  productInfo: { flex: 1, gap: space.xs },
  productName: { fontFamily: fontFamily.semibold, fontSize: fontSize.base, color: Colors.textDefault },
  productProvider: { fontFamily: fontFamily.regular, fontSize: fontSize.xs, color: Colors.textSecondary },
  productDesc: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, lineHeight: 20, color: Colors.textSecondary, marginTop: space.xs },
  productFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderTopColor: Colors.neutral[200], paddingTop: space['2xl'] },
  productPrice: { fontFamily: fontFamily.semibold, fontSize: fontSize.sm, color: Colors.green[700] },
  learnMore: { flexDirection: 'row', alignItems: 'center', gap: space.xs },
  learnMoreText: { fontFamily: fontFamily.medium, fontSize: fontSize.sm, color: Colors.green[700] },
});
