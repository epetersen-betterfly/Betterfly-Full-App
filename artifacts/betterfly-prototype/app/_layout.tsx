import {
  AlumniSans_800ExtraBold,
} from "@expo-google-fonts/alumni-sans";
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from "@expo-google-fonts/inter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { ErrorBoundary } from "@/components/ErrorBoundary";
import { AppStateProvider } from "@/context/AppStateContext";
import Colors from "@/constants/colors";

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

function RootLayoutNav() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "fade",
        contentStyle: { backgroundColor: Colors.surfaceDefault as string },
      }}
    >
      <Stack.Screen name="index" options={{ animation: "fade" }} />
      <Stack.Screen name="welcome" options={{ animation: "fade" }} />
      <Stack.Screen name="signup" options={{ animation: "fade" }} />
      <Stack.Screen name="signup-email" options={{ animation: "fade" }} />
      <Stack.Screen name="signing-in" options={{ animation: "fade" }} />
      <Stack.Screen name="details-confirmed" options={{ animation: "fade" }} />
      <Stack.Screen name="boring-stuff" options={{ animation: "fade" }} />
      <Stack.Screen name="value-prop" />
      <Stack.Screen name="solid-foundation" options={{ animation: "fade" }} />
      <Stack.Screen name="health-data-consent" />
      <Stack.Screen name="health-connect" options={{ animation: "fade" }} />
      <Stack.Screen name="notifications-permission" />
      <Stack.Screen name="staying-healthy" options={{ animation: "fade" }} />
      <Stack.Screen name="biomarker-intro" options={{ animation: "fade" }} />
      <Stack.Screen name="sanctuary" options={{ animation: "fade" }} />
      <Stack.Screen name="good-business" options={{ animation: "fade" }} />
      <Stack.Screen name="whats-next" options={{ animation: "fade" }} />
      <Stack.Screen name="marketplace-intro" options={{ animation: "fade" }} />
      <Stack.Screen name="health-data-explain" options={{ animation: "fade" }} />
      <Stack.Screen name="review-insurance" options={{ animation: "fade" }} />
      <Stack.Screen name="change-request" />
      <Stack.Screen name="insurance-addons" />
      <Stack.Screen name="coverage-amount" />
      <Stack.Screen name="select-premium" />
      <Stack.Screen name="non-eligible" options={{ animation: "fade" }} />
      <Stack.Screen name="prevention-info" options={{ animation: "fade" }} />
      <Stack.Screen name="wearables-sync" options={{ animation: "fade" }} />
      <Stack.Screen name="hipaa-consent" />
      <Stack.Screen name="coverage-summary" options={{ animation: "fade" }} />
      <Stack.Screen name="benefit-detail" options={{ presentation: "modal" }} />
      <Stack.Screen name="enrollment-coverage" />
      <Stack.Screen name="enrollment-confirm" />
      <Stack.Screen name="enrollment-complete" options={{ animation: "fade" }} />
      <Stack.Screen name="marketplace" />
      <Stack.Screen name="choose-plan" />
      <Stack.Screen name="health-checkup" />
      <Stack.Screen name="activity-level" />
      <Stack.Screen name="review-enrollment" />
      <Stack.Screen name="enrolled-confirm" options={{ animation: "fade" }} />
      <Stack.Screen name="life-insurance-detail" />
      <Stack.Screen name="plan-detail" options={{ presentation: "modal" }} />
      <Stack.Screen name="activation" options={{ animation: "fade" }} />
      <Stack.Screen name="home" options={{ animation: "fade" }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false, animation: "fade" }} />
      <Stack.Screen name="buddy-stories" options={{ presentation: 'fullScreenModal', animation: 'slide_from_bottom' }} />
      <Stack.Screen name="missions" />
      <Stack.Screen name="+not-found" />
    </Stack>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    AlumniSans_800ExtraBold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) return null;

  return (
    <SafeAreaProvider>
      <ErrorBoundary>
        <QueryClientProvider client={queryClient}>
          <GestureHandlerRootView>
            <KeyboardProvider>
              <AppStateProvider>
                <RootLayoutNav />
              </AppStateProvider>
            </KeyboardProvider>
          </GestureHandlerRootView>
        </QueryClientProvider>
      </ErrorBoundary>
    </SafeAreaProvider>
  );
}
