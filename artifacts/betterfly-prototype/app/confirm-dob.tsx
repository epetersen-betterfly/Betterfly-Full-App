import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Image, Platform, NativeScrollEvent, NativeSyntheticEvent, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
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

const ITEM_HEIGHT = 44;
const VISIBLE_ITEMS = 5;
const PICKER_HEIGHT = ITEM_HEIGHT * VISIBLE_ITEMS;
const PADDING_TOP = ITEM_HEIGHT * 2;

function WheelColumn({
  items,
  selectedIndex,
  onSelect,
  renderItem,
  align = 'center',
}: {
  items: any[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  renderItem: (item: any) => string;
  align?: 'left' | 'center' | 'right';
}) {
  const scrollRef = useRef<ScrollView>(null);
  const isInitialMount = useRef(true);
  const isScrolling = useRef(false);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      setTimeout(() => {
        scrollRef.current?.scrollTo({ y: selectedIndex * ITEM_HEIGHT, animated: false });
      }, 50);
    }
  }, [selectedIndex]);

  const scrollToIndex = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(index, items.length - 1));
    onSelect(clamped);
    scrollRef.current?.scrollTo({ y: clamped * ITEM_HEIGHT, animated: true });
  }, [items.length, onSelect]);

  const handleScrollEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const offsetY = e.nativeEvent.contentOffset.y;
      const index = Math.round(offsetY / ITEM_HEIGHT);
      const clamped = Math.max(0, Math.min(index, items.length - 1));
      onSelect(clamped);
      scrollRef.current?.scrollTo({ y: clamped * ITEM_HEIGHT, animated: true });
      isScrolling.current = false;
    },
    [items.length, onSelect],
  );

  const handleTap = useCallback((index: number) => {
    if (!isScrolling.current) {
      scrollToIndex(index);
    }
  }, [scrollToIndex]);

  const textAlign = align === 'left' ? 'left' : align === 'right' ? 'right' : 'center';

  return (
    <ScrollView
      ref={scrollRef}
      showsVerticalScrollIndicator={false}
      snapToInterval={ITEM_HEIGHT}
      decelerationRate="fast"
      onMomentumScrollEnd={handleScrollEnd}
      onScrollEndDrag={handleScrollEnd}
      onScrollBeginDrag={() => { isScrolling.current = true; }}
      style={{ height: PICKER_HEIGHT }}
      contentContainerStyle={{ paddingVertical: PADDING_TOP }}
    >
      {items.map((item, i) => {
        const distance = Math.abs(i - selectedIndex);
        const isSelected = distance === 0;
        const opacity = isSelected ? 1 : distance === 1 ? 0.5 : distance === 2 ? 0.2 : 0.08;

        return (
          <Pressable key={`${item}-${i}`} onPress={() => handleTap(i)} style={wheelStyles.item}>
            <Text
              style={[
                wheelStyles.itemText,
                isSelected && wheelStyles.itemTextSelected,
                { opacity, textAlign },
              ]}
            >
              {renderItem(item)}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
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
          <View style={[styles.progressFill, { width: '24%' }]} />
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

        <View style={styles.pickerWrapper}>
          <View style={styles.selectionHighlight} />
          <View style={styles.pickerRow}>
            <View style={{ flex: 2 }}>
              <WheelColumn
                items={MONTHS}
                selectedIndex={monthIndex}
                onSelect={setMonthIndex}
                renderItem={(item) => item}
                align="left"
              />
            </View>
            <View style={{ flex: 1 }}>
              <WheelColumn
                items={DAYS}
                selectedIndex={dayIndex}
                onSelect={setDayIndex}
                renderItem={(item) => String(item)}
                align="center"
              />
            </View>
            <View style={{ flex: 1 }}>
              <WheelColumn
                items={YEARS}
                selectedIndex={yearIndex}
                onSelect={setYearIndex}
                renderItem={(item) => String(item)}
                align="right"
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

const wheelStyles = StyleSheet.create({
  item: {
    height: ITEM_HEIGHT,
    justifyContent: 'center',
  },
  itemText: {
    fontFamily: fontFamily.regular,
    fontSize: 20,
    color: '#FFFFFF',
  },
  itemTextSelected: {
    fontFamily: fontFamily.semibold,
    fontSize: 22,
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
    marginBottom: space['5xl'],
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
    fontSize: 56,
    lineHeight: 62,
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
  pickerWrapper: {
    position: 'relative',
    overflow: 'hidden',
    height: PICKER_HEIGHT,
  },
  selectionHighlight: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: PADDING_TOP,
    height: ITEM_HEIGHT,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    zIndex: 1,
    pointerEvents: 'none',
  },
  pickerRow: {
    flexDirection: 'row',
    height: PICKER_HEIGHT,
    gap: space.lg,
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
