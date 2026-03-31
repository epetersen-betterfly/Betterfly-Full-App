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
import Colors from "@/constants/colors";

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

function RootLayoutNav() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
        contentStyle: { backgroundColor: Colors.surfaceDefault as string },
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="signup" />
      <Stack.Screen name="verify" />
      <Stack.Screen name="confirm-details" />
      <Stack.Screen name="buddy-intro" options={{ animation: "fade" }} />
      <Stack.Screen name="confirm-dob" />
      <Stack.Screen name="accept-terms" />
      <Stack.Screen name="health-connect" options={{ animation: "fade" }} />
      <Stack.Screen name="protection-info" options={{ animation: "fade" }} />
      <Stack.Screen name="review-insurance" />
      <Stack.Screen name="change-request" />
      <Stack.Screen name="insurance-addons" />
      <Stack.Screen name="select-premium" />
      <Stack.Screen name="add-dependents" options={{ animation: "fade" }} />
      <Stack.Screen name="non-eligible" options={{ animation: "fade" }} />
      <Stack.Screen name="insurance-submitted" options={{ animation: "fade" }} />
      <Stack.Screen name="prevention-info" options={{ animation: "fade" }} />
      <Stack.Screen name="daily-habits-info" />
      <Stack.Screen name="buddy-coach" options={{ animation: "fade" }} />
      <Stack.Screen name="data-authorization" />
      <Stack.Screen name="ai-personalization" options={{ animation: "fade" }} />
      <Stack.Screen name="health-intro" options={{ animation: "fade" }} />
      <Stack.Screen name="health-questions" />
      <Stack.Screen name="wearables-sync" options={{ animation: "fade" }} />
      <Stack.Screen name="hipaa-consent" />
      <Stack.Screen name="coverage-summary" options={{ animation: "fade" }} />
      <Stack.Screen name="benefit-detail" options={{ presentation: "modal" }} />
      <Stack.Screen name="enrollment-coverage" />
      <Stack.Screen name="enrollment-dependents" />
      <Stack.Screen name="enrollment-beneficiaries" />
      <Stack.Screen name="enrollment-questions" />
      <Stack.Screen name="enrollment-confirm" />
      <Stack.Screen name="enrollment-complete" options={{ animation: "fade" }} />
      <Stack.Screen name="marketplace" />
      <Stack.Screen name="plan-detail" options={{ presentation: "modal" }} />
      <Stack.Screen name="activation" options={{ animation: "fade" }} />
      <Stack.Screen name="home" options={{ animation: "fade" }} />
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
              <RootLayoutNav />
            </KeyboardProvider>
          </GestureHandlerRootView>
        </QueryClientProvider>
      </ErrorBoundary>
    </SafeAreaProvider>
  );
}
