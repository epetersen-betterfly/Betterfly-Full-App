import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Image, Platform, Pressable, StyleSheet, Text, View, Modal } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors, { darkGradient } from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

import ProgressBar from '@/components/ProgressBar';
export default function NotificationsPermissionScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;
  const [showDialog, setShowDialog] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, delay: 200, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      Animated.timing(slideAnim, { toValue: 0, duration: 800, delay: 200, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
    ]).start();
  }, []);

  const handleDialogResponse = () => {
    setShowDialog(false);
    router.push('/prevention-info');
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={darkGradient.colors}
        locations={darkGradient.locations}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <ProgressBar screenName="notifications-permission" />
      </View>

      <Animated.View style={[styles.body, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        <Text style={styles.title}>Stay in the loop</Text>
        <Text style={styles.subtitle}>
          We'll let you know when you earn Betterflies, when your coverage updates, and when something needs your attention.
        </Text>
      </Animated.View>

      <View style={styles.buddyContainer}>
        <Image
          source={require('@/assets/images/buddy-thumbs-up.png')}
          resizeMode="contain"
          style={styles.buddyImage}
        />
      </View>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Image source={require('@/assets/images/footer-glow.png')} resizeMode="cover" style={styles.footerGlow} pointerEvents="none" />
        <Pressable style={styles.button} onPress={() => setShowDialog(true)}>
          <Text style={styles.buttonText}>Next</Text>
        </Pressable>
      </View>

      <Modal visible={showDialog} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.iosDialog}>
            <View style={styles.iosDialogBody}>
              <Text style={styles.iosDialogTitle}>"Betterfly" Would Like to Send You Notifications</Text>
              <Text style={styles.iosDialogMessage}>
                Notifications may include alerts, sounds, and icon badges. These can be configured in Settings.
              </Text>
            </View>
            <View style={styles.iosDialogActions}>
              <Pressable style={styles.iosDialogBtn} onPress={handleDialogResponse}>
                <Text style={styles.iosDialogBtnText}>Don't Allow</Text>
              </Pressable>
              <View style={styles.iosDialogDividerV} />
              <Pressable style={styles.iosDialogBtn} onPress={handleDialogResponse}>
                <Text style={[styles.iosDialogBtnText, styles.iosDialogBtnBold]}>Allow</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceInverse as string },
  topBar: { paddingHorizontal: space['4xl'] },
  body: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: space['4xl'],
    gap: space['2xl'],
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: Colors.alpha.white8,
    borderWidth: 1,
    borderColor: Colors.alpha.white10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space.lg,
  },
  preventionBadge: {
    alignSelf: 'center',
    backgroundColor: Colors.alpha.white12,
    borderWidth: 1,
    borderColor: Colors.alpha.white20,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  preventionBadgeText: {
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
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
    color: Colors.neutral[300],
    textAlign: 'center',
    maxWidth: 320,
  },
  buddyContainer: {
    alignSelf: 'flex-end',
    overflow: 'hidden',
    marginRight: -40,
    marginTop: -60,
  },
  buddyImage: {
    width: 370,
    height: 449,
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
  footer: { paddingTop: space['3xl'], paddingHorizontal: space['4xl'], gap: space.md, zIndex: 2 },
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
  ghostButton: {
    borderRadius: radius.alert,
    paddingVertical: space['2xl'],
    alignItems: 'center',
  },
  ghostButtonText: {
    fontFamily: fontFamily.semibold,
    fontSize: fontSize.base,
    color: Colors.neutral[300],
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: Colors.alpha.black50,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: space['6xl'],
  },
  iosDialog: {
    backgroundColor: 'rgba(240,240,240,0.95)',
    borderRadius: 14,
    width: '100%',
    maxWidth: 300,
    overflow: 'hidden',
  },
  iosDialogBody: {
    paddingTop: 20,
    paddingBottom: 16,
    paddingHorizontal: 20,
    alignItems: 'center',
    gap: 4,
  },
  iosDialogTitle: {
    fontFamily: fontFamily.semibold,
    fontSize: 17,
    lineHeight: 22,
    color: '#000000',
    textAlign: 'center',
  },
  iosDialogMessage: {
    fontFamily: fontFamily.regular,
    fontSize: 13,
    lineHeight: 18,
    color: '#000000',
    textAlign: 'center',
    marginTop: 4,
  },
  iosDialogActions: {
    flexDirection: 'row',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(0,0,0,0.2)',
  },
  iosDialogBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iosDialogDividerV: {
    width: StyleSheet.hairlineWidth,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  iosDialogBtnText: {
    fontFamily: fontFamily.regular,
    fontSize: 17,
    color: '#007AFF',
  },
  iosDialogBtnBold: {
    fontFamily: fontFamily.semibold,
  },
  footerGlow: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
});
