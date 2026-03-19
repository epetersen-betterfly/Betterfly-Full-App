import { Feather } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ds/Button';
import { Card } from '@/components/ds/Card';
import { Header } from '@/components/ds/Header';
import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';
import { marketplaceProducts } from '@/data/mock_data';

export default function PlanDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const product = marketplaceProducts.find((p) => p.id === id) || marketplaceProducts[0];

  return (
    <View style={styles.container}>
      <Header title="Plan Details" />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.hero}>
          <View style={styles.iconBg}>
            <Feather name={product.icon as any} size={32} color={Colors.teal[700]} />
          </View>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.provider}>{product.provider}</Text>
          <Text style={styles.price}>Starting at {product.startingPrice}</Text>
        </View>

        <Card variant="filled">
          <Text style={styles.sectionTitle}>Plan Overview</Text>
          <Text style={styles.descText}>{product.description}</Text>
        </Card>

        <Card variant="outlined">
          <Text style={styles.sectionTitle}>Key Features</Text>
          {['Comprehensive coverage', 'No waiting period', '24/7 customer support', 'Easy claims process'].map((f, i) => (
            <View key={i} style={styles.featureRow}>
              <Feather name="check-circle" size={16} color={Colors.emerald[500]} />
              <Text style={styles.featureText}>{f}</Text>
            </View>
          ))}
        </Card>
      </ScrollView>

      <View style={styles.footer}>
        <Button title="Buy Insurance" onPress={() => router.push('/enrollment-questions')} iconRight="arrow-right" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceDefault as string },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: space['4xl'], gap: space['3xl'], paddingBottom: space['4xl'] },
  hero: { alignItems: 'center', gap: space.lg, paddingTop: space['4xl'] },
  iconBg: { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.teal[50], alignItems: 'center', justifyContent: 'center' },
  name: { fontFamily: fontFamily.bold, fontSize: 24, color: Colors.textDefault },
  provider: { fontFamily: fontFamily.regular, fontSize: fontSize.base, color: Colors.textSecondary },
  price: { fontFamily: fontFamily.semibold, fontSize: fontSize.lg, color: Colors.green[700] },
  sectionTitle: { fontFamily: fontFamily.semibold, fontSize: fontSize.base, color: Colors.textDefault, marginBottom: space.lg },
  descText: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, lineHeight: 22, color: Colors.textSecondary },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: space.lg, paddingVertical: space.md },
  featureText: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: Colors.textDefault },
  footer: { paddingHorizontal: space['4xl'], paddingBottom: space['5xl'] },
});
