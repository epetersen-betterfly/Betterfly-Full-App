import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import Colors from '@/constants/colors';
import { fontFamily } from '@/constants/typography';
import { space } from '@/constants/spacing';

function MarketplaceCards() {
  return (
    <View style={cardStyles.container}>
      <View style={[cardStyles.card, cardStyles.cardLarge, { zIndex: 2 }]}>
        <View style={cardStyles.badgeRow}>
          <View style={cardStyles.bfBadge}>
            <Text style={cardStyles.bfBadgeText}>🦋 +100</Text>
          </View>
        </View>
        <View style={cardStyles.headspaceCircle}>
          <Text style={{ fontSize: 36 }}>😌</Text>
        </View>
        <Text style={cardStyles.cardName}>Headspace Subscription</Text>
        <View style={cardStyles.priceRow}>
          <Text style={cardStyles.price}>$125</Text>
          <Text style={cardStyles.priceOld}>$145</Text>
        </View>
      </View>

      <View style={[cardStyles.card, cardStyles.cardSmall, { position: 'absolute', top: -10, right: -10, zIndex: 1 }]}>
        <Feather name="smartphone" size={20} color="#999" />
        <Text style={cardStyles.applePrice}>$10</Text>
      </View>

      <View style={[cardStyles.card, cardStyles.cardMedium, { position: 'absolute', bottom: -20, right: 0, zIndex: 3 }]}>
        <View style={cardStyles.badgeRow}>
          <View style={[cardStyles.bfBadge, { backgroundColor: '#E8F5E9' }]}>
            <Text style={cardStyles.bfBadgeText}>🦋 +200</Text>
          </View>
        </View>
        <Text style={{ fontSize: 28 }}>⌚</Text>
        <Text style={cardStyles.cardName}>Garmin Smart Watch</Text>
        <View style={cardStyles.priceRow}>
          <Text style={cardStyles.price}>$250</Text>
          <Text style={cardStyles.priceOld}>$299</Text>
        </View>
      </View>

      <View style={cardStyles.cartIcon}>
        <Feather name="shopping-bag" size={20} color={Colors.lime[400]} />
      </View>
    </View>
  );
}

const cardStyles = StyleSheet.create({
  container: {
    width: 280,
    height: 300,
    position: 'relative',
    marginBottom: space['4xl'],
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    gap: 6,
  },
  cardLarge: {
    width: 180,
    alignItems: 'flex-start',
  },
  cardSmall: {
    width: 100,
    height: 70,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  cardMedium: {
    width: 170,
    alignItems: 'flex-start',
  },
  badgeRow: {
    flexDirection: 'row',
  },
  bfBadge: {
    backgroundColor: '#E3F2FD',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  bfBadgeText: {
    fontSize: 11,
    fontFamily: fontFamily.medium,
    color: '#333',
  },
  headspaceCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFB74D',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  cardName: {
    fontFamily: fontFamily.semibold,
    fontSize: 13,
    color: '#333',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  price: {
    fontFamily: fontFamily.bold,
    fontSize: 14,
    color: '#333',
  },
  priceOld: {
    fontFamily: fontFamily.regular,
    fontSize: 12,
    color: '#999',
    textDecorationLine: 'line-through',
  },
  applePrice: {
    fontFamily: fontFamily.bold,
    fontSize: 18,
    color: '#333',
  },
  cartIcon: {
    position: 'absolute',
    bottom: 10,
    left: 0,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default function ValuePropMarketplaceScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : Math.max(insets.top, 20);
  const bottomPad = isWeb ? 34 : Math.max(insets.bottom, 20);

  return (
    <LinearGradient colors={['#021a0d', '#042914', '#0d3d1f', '#0a2e1a']} style={styles.container}>
      <View style={[styles.progressArea, { paddingTop: topPad + space.md }]}>
        <View style={styles.progressBarTrack}>
          <View style={[styles.progressBarFill, { width: '7%' }]} />
        </View>
      </View>

      <View style={styles.content}>
        <MarketplaceCards />
        <Text style={styles.title}>
          Your healthy habits also unlock wellness savings in the Marketplace
        </Text>
      </View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.button} onPress={() => router.push('/signup')}>
          <Text style={styles.buttonText}>Next</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  progressArea: {
    paddingHorizontal: space['2xl'],
  },
  progressBarTrack: {
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 2,
  },
  progressBarFill: {
    height: 4,
    backgroundColor: Colors.lime[400],
    borderRadius: 2,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: space.xl,
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: 34,
    lineHeight: 42,
    color: '#FFFFFF',
    textAlign: 'center',
    paddingHorizontal: space.sm,
  },
  footer: {
    paddingHorizontal: space['2xl'],
    paddingTop: space.xl,
  },
  button: {
    backgroundColor: Colors.green[950],
    borderRadius: 28,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontSize: 16,
    color: '#FFFFFF',
  },
});
