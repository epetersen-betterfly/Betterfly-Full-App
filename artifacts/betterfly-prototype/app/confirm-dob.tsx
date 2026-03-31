import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useCallback, useRef, useState } from 'react';
import { Image, Platform, NativeScrollEvent, NativeSyntheticEvent, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ds/Button';
import Colors from '@/constants/colors';
import { fontFamily } from '@/constants/typography';
import { space } from '@/constants/spacing';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const YEARS = Array.from({ length: 80 }, (_, i) => 2006 - i);

const ITEM_HEIGHT = 50;
const VISIBLE_ITEMS = 5;
const PICKER_HEIGHT = ITEM_HEIGHT * VISIBLE_ITEMS;

function WheelPicker({
  items,
  selectedIndex,
  onSelect,
  renderItem,
}: {
  items: any[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  renderItem: (item: any, index: number) => string;
}) {
  const scrollRef = useRef<ScrollView>(null);
  const paddedItems = ['', '', ...items, '', ''];

  const handleScrollEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const offsetY = e.nativeEvent.contentOffset.y;
      const index = Math.round(offsetY / ITEM_HEIGHT);
      const clamped = Math.max(0, Math.min(index, items.length - 1));
      onSelect(clamped);
      scrollRef.current?.scrollTo({ y: clamped * ITEM_HEIGHT, animated: true });
    },
    [items.length, onSelect],
  );

  return (
    <View style={pickerStyles.container}>
      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        snapToInterval={ITEM_HEIGHT}
        decelerationRate="fast"
        onMomentumScrollEnd={handleScrollEnd}
        onScrollEndDrag={handleScrollEnd}
        contentContainerStyle={{ paddingVertical: 0 }}
        contentOffset={{ x: 0, y: selectedIndex * ITEM_HEIGHT }}
      >
        {paddedItems.map((item, i) => {
          const realIndex = i - 2;
          const distance = Math.abs(realIndex - selectedIndex);
          const isSelected = distance === 0;
          const opacity = isSelected ? 1 : distance === 1 ? 0.4 : 0.15;
          const scale = isSelected ? 1 : distance === 1 ? 0.85 : 0.7;

          return (
            <View key={`${item}-${i}`} style={[pickerStyles.item, { opacity }]}>
              <Text
                style={[
                  pickerStyles.itemText,
                  isSelected && pickerStyles.itemTextSelected,
                  { transform: [{ scale }] },
                ]}
              >
                {item === '' ? '' : renderItem(item, realIndex)}
              </Text>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

export default function ConfirmDobScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const [monthIndex, setMonthIndex] = useState(0);
  const [dayIndex, setDayIndex] = useState(1);
  const [yearIndex, setYearIndex] = useState(16);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#021a0d', '#042914', '#0d3d1f', '#0a2e1a']}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '40%' }]} />
        </View>
      </View>

      <View style={styles.speechRow}>
        <View style={styles.buddyCircle}>
          <Image
            source={require('@/assets/images/buddy-nav.png')}
            resizeMode="cover"
            style={styles.buddyImg}
          />
        </View>
        <View style={styles.speechBubble}>
          <Text style={styles.speechText}>Let's activate your insurance!</Text>
        </View>
      </View>

      <View style={styles.body}>
        <Text style={styles.title}>Confirm your{'\n'}date of birth</Text>
        <Text style={styles.subtitle}>
          Activating your insurance requires that we confirm this is correct.
        </Text>

        <View style={styles.pickerSection}>
          <View style={styles.selectionHighlight} />
          <View style={styles.pickerRow}>
            <View style={styles.pickerCol}>
              <WheelPicker
                items={MONTHS}
                selectedIndex={monthIndex}
                onSelect={setMonthIndex}
                renderItem={(item) => item}
              />
            </View>
            <View style={styles.pickerColNarrow}>
              <WheelPicker
                items={DAYS}
                selectedIndex={dayIndex}
                onSelect={setDayIndex}
                renderItem={(item) => String(item)}
              />
            </View>
            <View style={styles.pickerColNarrow}>
              <WheelPicker
                items={YEARS}
                selectedIndex={yearIndex}
                onSelect={setYearIndex}
                renderItem={(item) => String(item)}
              />
            </View>
          </View>
        </View>
      </View>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Button title="Next" onPress={() => router.push('/accept-terms')} />
      </View>
    </View>
  );
}

const pickerStyles = StyleSheet.create({
  container: {
    height: PICKER_HEIGHT,
    overflow: 'hidden',
  },
  item: {
    height: ITEM_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemText: {
    fontFamily: fontFamily.medium,
    fontSize: 20,
    color: Colors.neutral[400],
  },
  itemTextSelected: {
    fontFamily: fontFamily.bold,
    fontSize: 24,
    color: '#FFFFFF',
  },
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#042914' },
  topBar: {
    paddingHorizontal: space['4xl'],
    marginBottom: space['2xl'],
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 2,
  },
  progressFill: {
    height: 4,
    backgroundColor: Colors.lime[400],
    borderRadius: 2,
  },
  speechRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: space['4xl'],
    gap: space.lg,
    marginBottom: space['4xl'],
  },
  buddyCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: Colors.green[900],
  },
  buddyImg: {
    width: 36,
    height: 36,
  },
  speechBubble: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 20,
    paddingHorizontal: space['2xl'],
    paddingVertical: space.lg,
  },
  speechText: {
    fontFamily: fontFamily.medium,
    fontSize: 14,
    color: Colors.neutral[200],
  },
  body: {
    flex: 1,
    paddingHorizontal: space['4xl'],
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: 40,
    lineHeight: 46,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: space['2xl'],
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: 16,
    lineHeight: 24,
    color: Colors.neutral[400],
    textAlign: 'center',
    marginBottom: space['5xl'],
  },
  pickerSection: {
    flex: 1,
    justifyContent: 'center',
  },
  selectionHighlight: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '50%',
    marginTop: -(ITEM_HEIGHT / 2),
    height: ITEM_HEIGHT,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  pickerRow: {
    flexDirection: 'row',
    height: PICKER_HEIGHT,
  },
  pickerCol: {
    flex: 2,
  },
  pickerColNarrow: {
    flex: 1,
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
  footer: {
    paddingHorizontal: space['4xl'],
    zIndex: 2,
  },
});
