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
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize, textStyles } from '@/constants/typography';
import { space, radius, componentHeight } from '@/constants/spacing';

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
        style={[styles.buttonGlow, { bottom: bottomPad - 200 }]}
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
          style={({ pressed }) => [styles.solidBtn, pressed && styles.btnPressed]}
          onPress={() => router.push('/welcome')}
          accessibilityRole="button"
          accessibilityLabel="Let's go"
        >
          <Text style={styles.solidBtnText}>Let's go</Text>
        </Pressable>
      </View>

      <Modal visible={editing} transparent animationType="fade" onRequestClose={() => setEditing(false)}>
        <Pressable style={styles.modalBackdrop} onPress={() => setEditing(false)}>
          <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.modalCenter}>
            <Pressable style={styles.modalSheet} onPress={(e) => e.stopPropagation?.()}>
              <Text style={styles.modalTitle}>Edit your details</Text>

              <Text style={styles.fieldLabel}>First name</Text>
              <TextInput
                value={draftFirst}
                onChangeText={setDraftFirst}
                style={styles.input}
                placeholder="First name"
                placeholderTextColor={Colors.neutral[500]}
                autoCapitalize="words"
              />

              <Text style={styles.fieldLabel}>Last name</Text>
              <TextInput
                value={draftLast}
                onChangeText={setDraftLast}
                style={styles.input}
                placeholder="Last name"
                placeholderTextColor={Colors.neutral[500]}
                autoCapitalize="words"
              />

              <Text style={styles.fieldLabel}>Date of birth</Text>
              <TextInput
                value={draftDob}
                onChangeText={setDraftDob}
                style={styles.input}
                placeholder="MM / DD / YYYY"
                placeholderTextColor={Colors.neutral[500]}
              />

              <View style={styles.modalActions}>
                <Pressable style={styles.modalCancel} onPress={() => setEditing(false)}>
                  <Text style={styles.modalCancelText}>Cancel</Text>
                </Pressable>
                <Pressable style={styles.modalSave} onPress={saveEdit}>
                  <Text style={styles.modalSaveText}>Save</Text>
                </Pressable>
              </View>
            </Pressable>
          </KeyboardAvoidingView>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  buttonGlow: {
    position: 'absolute',
    width: Dimensions.get('window').width * 2.2,
    height: 520,
    left: -Dimensions.get('window').width * 0.6,
    bottom: 0,
    opacity: 0.9,
  },
  heroWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginTop: -90,
  },
  hero: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').width * 1.46,
  },
  bottom: {
    paddingHorizontal: space['4xl'],
    marginBottom: space['5xl'],
  },
  footer: {
    paddingHorizontal: space['4xl'],
    paddingTop: space.lg,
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
  solidBtn: {
    height: componentHeight.lg,
    borderRadius: radius.full,
    backgroundColor: Colors.interactivePrimaryDefault as string,
    alignItems: 'center',
    justifyContent: 'center',
  },
  solidBtnText: {
    ...textStyles.labelLg,
    color: Colors.interactivePrimaryOnDefault as string,
  },
  btnPressed: {
    opacity: 0.8,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  modalCenter: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: space['4xl'],
  },
  modalSheet: {
    backgroundColor: Colors.surfaceInverse as string,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: Colors.alpha.white10,
    padding: space['3xl'],
  },
  modalTitle: {
    fontFamily: fontFamily.display,
    fontSize: fontSize['2xl'],
    color: Colors.textInverse as string,
    marginBottom: space['2xl'],
  },
  fieldLabel: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.xs,
    letterSpacing: 1,
    color: Colors.neutral[400],
    marginBottom: space.xs,
    textTransform: 'uppercase',
  },
  input: {
    backgroundColor: Colors.alpha.white8,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: Colors.alpha.white10,
    paddingHorizontal: space.lg,
    paddingVertical: space.md,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    color: Colors.textInverse as string,
    marginBottom: space.lg,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: space.md,
    marginTop: space.md,
  },
  modalCancel: {
    paddingVertical: space.md,
    paddingHorizontal: space.xl,
    borderRadius: radius.alert,
  },
  modalCancelText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.neutral[300],
  },
  modalSave: {
    paddingVertical: space.md,
    paddingHorizontal: space.xl,
    borderRadius: radius.alert,
    backgroundColor: Colors.interactivePrimaryDefault as string,
  },
  modalSaveText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.interactivePrimaryOnDefault as string,
  },
});
