// React Core
import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
// Expo Core
import { Slot } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
// Tanstack Query
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
// Font Google
import {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
} from '@expo-google-fonts/plus-jakarta-sans';
import { useFonts } from 'expo-font';
// Style CSS
import "../global.css";

// Setup for Tanstack Query
const queryClient = new QueryClient();
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <Slot />
      </QueryClientProvider>
    </SafeAreaProvider>
    // <Provider store={store}>
    // </Provider>
  );
}