import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, Platform, Pressable, StyleSheet, Text, View, Modal } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { fontFamily, fontSize } from '@/constants/typography';
import { space, radius } from '@/constants/spacing';

export default function NotificationsPermissionScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === 'web';
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;
  const [showDialog, setShowDialog] = useState(false);

  const handleEnable = () => {
    setShowDialog(true);
  };

  const handleDialogResponse = () => {
    setShowDialog(false);
    router.push('/protection-info');
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#021a0d', '#042914', '#0d3d1f', '#0a2e1a']}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topBar, { paddingTop: topPad + space.md }]}>
        <View style={styles.progressBarTrack}>
          <View style={[styles.progressBarFill, { width: '34%' }]} />
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.iconCircle}>
          <Feather name="bell" size={48} color={Colors.green[400]} />
        </View>
        <Text style={styles.title}>Stay in the loop</Text>
        <Text style={styles.subtitle}>
          Get notified about your daily goals, insurance updates, rewards earned, and personalized health insights.
        </Text>

        <View style={styles.benefitsList}>
          <View style={styles.benefitRow}>
            <View style={styles.benefitIcon}>
              <Feather name="target" size={16} color={Colors.green[400]} />
            </View>
            <Text style={styles.benefitText}>Daily goal reminders</Text>
          </View>
          <View style={styles.benefitRow}>
            <View style={styles.benefitIcon}>
              <Feather name="shield" size={16} color={Colors.green[400]} />
            </View>
            <Text style={styles.benefitText}>Insurance coverage updates</Text>
          </View>
          <View style={styles.benefitRow}>
            <View style={styles.benefitIcon}>
              <Feather name="gift" size={16} color={Colors.green[400]} />
            </View>
            <Text style={styles.benefitText}>Rewards & milestone alerts</Text>
          </View>
        </View>
      </View>

      <Image
        source={require('@/assets/images/glow-ellipse-teal.png')}
        resizeMode="cover"
        style={styles.glowEllipse}
      />

      <View style={[styles.footer, { paddingBottom: bottomPad + space.lg }]}>
        <Pressable style={styles.ghostButton} onPress={() => router.push('/protection-info')}>
          <Text style={styles.ghostButtonText}>Not now</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={handleEnable}>
          <Text style={styles.buttonText}>Enable Notifications</Text>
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
  container: { flex: 1, backgroundColor: '#042914' },
  topBar: { paddingHorizontal: space['4xl'] },
  progressBarTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.15)',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.lime[400],
  },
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
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space.lg,
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: 56,
    lineHeight: 60,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: 16,
    lineHeight: 24,
    color: Colors.neutral[300],
    textAlign: 'center',
    maxWidth: 320,
  },
  benefitsList: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    padding: space['3xl'],
    gap: space['2xl'],
    alignSelf: 'stretch',
    marginTop: space.lg,
  },
  benefitRow: { flexDirection: 'row', alignItems: 'center', gap: space.lg },
  benefitIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  benefitText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: 20,
    color: Colors.neutral[300],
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
  footer: { paddingHorizontal: space['4xl'], gap: space.md, zIndex: 2 },
  button: {
    backgroundColor: Colors.green[950],
    borderRadius: 28,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontSize: 16,
    color: '#FFFFFF',
  },
  ghostButton: {
    borderRadius: 28,
    paddingVertical: 16,
    alignItems: 'center',
  },
  ghostButtonText: {
    fontFamily: fontFamily.semibold,
    fontSize: 16,
    color: Colors.neutral[300],
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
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
});
