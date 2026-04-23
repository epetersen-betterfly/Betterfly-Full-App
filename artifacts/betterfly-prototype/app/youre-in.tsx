import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  Easing,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize, textStyles } from '@/constants/typography';
import { space, radius, componentHeight, borderWidth, iconSize } from '@/constants/spacing';
import { Input } from '@/components/ds/Input';
import { Button } from '@/components/ds/Button';

export default function YoureInScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const heroFade = useRef(new Animated.Value(0)).current;
  const heroSlide = useRef(new Animated.Value(30)).current;
  const textFade = useRef(new Animated.Value(0)).current;
  const textSlide = useRef(new Animated.Value(30)).current;

  const [firstName, setFirstName] = useState('Sarah');
  const [lastName, setLastName] = useState('Johnson');
  const [dob, setDob] = useState('04 / 12 / 1990');

  const [editing, setEditing] = useState(false);
  const [draftFirst, setDraftFirst] = useState(firstName);
  const [draftLast, setDraftLast] = useState(lastName);
  const [draftDob, setDraftDob] = useState(dob);

  const openEdit = () => {
    setDraftFirst(firstName);
    setDraftLast(lastName);
    setDraftDob(dob);
    setEditing(true);
  };

  const saveEdit = () => {
    setFirstName(draftFirst.trim() || firstName);
    setLastName(draftLast.trim() || lastName);
    setDob(draftDob.trim() || dob);
    setEditing(false);
    router.push('/details-confirmed');
  };

  useEffect(() => {
    Animated.parallel([
      Animated.timing(heroFade, { toValue: 1, duration: 800, delay: 200, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      Animated.timing(heroSlide, { toValue: 0, duration: 800, delay: 200, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      Animated.timing(textFade, { toValue: 1, duration: 800, delay: 500, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      Animated.timing(textSlide, { toValue: 0, duration: 800, delay: 500, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
    ]).start();
  }, []);

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      <View style={styles.heroWrap}>
        <Animated.Image
          source={require('@/assets/images/youre-in-buddy.png')}
          resizeMode="contain"
          style={[styles.hero, { opacity: heroFade, transform: [{ translateY: heroSlide }] }]}
        />
      </View>

      <Animated.Image
        source={require('@/assets/images/glow-ellipse.png')}
        resizeMode="contain"
        style={[styles.buttonGlow, { bottom: bottomPad - 500 }]}
        pointerEvents="none"
      />
      <Animated.View style={[styles.bottom, { opacity: textFade, transform: [{ translateY: textSlide }] }]}>
        <Text style={styles.title}>You're in, {firstName}</Text>

        <Pressable style={styles.card} onPress={openEdit} accessibilityRole="button" accessibilityLabel="Edit personal details">
          <View style={{ flex: 1 }}>
            <Text style={styles.cardLabel}>SIGNED IN AS</Text>
            <Text style={styles.cardValue}>{firstName} {lastName} · Acme Corp</Text>
            <Text style={styles.cardMeta}>DOB {dob}</Text>
          </View>
          <Feather name="edit-2" size={18} color={Colors.neutral[300]} />
        </Pressable>
      </Animated.View>

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable
          style={({ pressed }) => [styles.ghostBtn, pressed && styles.btnPressed]}
          onPress={() => router.push('/signup-email')}
          accessibilityRole="button"
          accessibilityLabel="Not me"
        >
          <Text style={styles.ghostBtnText}>Not me</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.solidBtn, pressed && styles.btnPressed]}
          onPress={() => router.push('/welcome')}
          accessibilityRole="button"
          accessibilityLabel="Let's go"
        >
          <Text style={styles.solidBtnText}>Let's go</Text>
        </Pressable>
      </View>

      <Modal visible={editing} transparent animationType="slide" statusBarTranslucent onRequestClose={() => setEditing(false)}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.modalRoot}>
          <Pressable style={styles.modalBackdropFill} onPress={() => setEditing(false)} accessibilityLabel="Dismiss" />
          <View style={[styles.modalCard, { paddingBottom: Math.max(bottomPad, space['3xl']) }]}>
            <View style={styles.modalHandleRow}>
              <Text style={[textStyles.h3, styles.modalTitle]}>Edit your details</Text>
              <Pressable onPress={() => setEditing(false)} hitSlop={12} accessibilityLabel="Close">
                <Feather name="x" size={iconSize.md} color={Colors.iconSecondary as string} />
              </Pressable>
            </View>
            <Input
              label="First name"
              value={draftFirst}
              onChangeText={setDraftFirst}
              placeholder="First name"
              autoCapitalize="words"
            />
            <Input
              label="Last name"
              value={draftLast}
              onChangeText={setDraftLast}
              placeholder="Last name"
              autoCapitalize="words"
            />
            <Input
              label="Date of birth"
              value={draftDob}
              onChangeText={setDraftDob}
              placeholder="MM / DD / YYYY"
            />
            <View style={styles.modalActions}>
              <Button title="Cancel" variant="ghost" onPress={() => setEditing(false)} />
              <Button title="Save" onPress={saveEdit} />
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  buttonGlow: {
    position: 'absolute',
    width: Dimensions.get('window').width * 3.2,
    height: 800,
    left: -Dimensions.get('window').width * 1.1,
    bottom: 0,
    opacity: 1,
  },
  heroWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginTop: -40,
  },
  hero: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').width * 1.46,
  },
  bottom: {
    paddingHorizontal: space['4xl'],
    marginTop: space['4xl'],
    marginBottom: space['3xl'],
  },
  footer: {
    paddingHorizontal: space['4xl'],
    paddingTop: space.lg,
    gap: space.md,
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['5xl'],
    lineHeight: 50,
    color: Colors.textInverse as string,
    textAlign: 'center',
    marginBottom: space['2xl'],
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.alpha.white10,
    paddingVertical: space.xl,
    paddingHorizontal: space['2xl'],
    marginBottom: space['2xl'],
    gap: space.md,
  },
  cardLabel: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xs,
    letterSpacing: 1,
    color: Colors.neutral[400],
    marginBottom: space.xs,
  },
  cardValue: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
  },
  cardMeta: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: Colors.neutral[300],
    marginTop: 2,
  },
  ghostBtn: {
    height: componentHeight.lg,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: Colors.alpha.white30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghostBtnText: {
    ...textStyles.labelLg,
    color: Colors.textInverse as string,
  },
  solidBtn: {
    height: componentHeight.lg,
    borderRadius: radius.full,
    backgroundColor: '#E8FBF1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  solidBtnText: {
    ...textStyles.labelLg,
    color: Colors.green[950] as string,
  },
  btnPressed: {
    opacity: 0.8,
  },
  modalRoot: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalBackdropFill: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.surfaceOverlay as string,
  },
  modalCard: {
    backgroundColor: Colors.surfaceRaised as string,
    borderTopLeftRadius: radius.modal,
    borderTopRightRadius: radius.modal,
    paddingHorizontal: space['4xl'],
    paddingTop: space['4xl'],
    borderWidth: borderWidth.default,
    borderColor: Colors.borderSubtle as string,
    gap: space['2xl'],
  },
  modalHandleRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  modalTitle: { flex: 1, color: Colors.textPrimary as string, paddingRight: space['2xl'] },
  modalActions: { gap: space.md, marginTop: space.md },
  notMeWrap: { paddingVertical: space.md, alignItems: 'center' },
  notMeText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.base,
    color: Colors.neutral[300],
  },
});
