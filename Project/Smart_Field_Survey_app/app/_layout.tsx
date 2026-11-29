import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState, useCallback } from 'react';
import { View } from 'react-native';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { SurveyProvider } from './context/SurveyContext';
import { Palette } from '@/constants/theme';
import SplashScreenView from '@/components/SplashScreenView';

// Keep the native splash screen visible until we hide it manually
SplashScreen.preventAutoHideAsync();

export const unstable_settings = {
  anchor: '(drawer)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [appReady, setAppReady] = useState(false);
  const [showCustomSplash, setShowCustomSplash] = useState(true);

  useEffect(() => {
    async function prepare() {
      try {
        // Simulate any async startup tasks here (e.g., loading fonts, data)
        // Add your initialization logic below if needed
        await new Promise((resolve) => setTimeout(resolve, 300));
      } catch (e) {
        console.warn('Startup error:', e);
      } finally {
        setAppReady(true);
        // Hide the native splash screen once app is ready
        await SplashScreen.hideAsync();
      }
    }

    prepare();
  }, []);

  const handleSplashFinish = useCallback(() => {
    setShowCustomSplash(false);
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SurveyProvider>
        <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
          <View style={{ flex: 1 }}>
            <Stack
              screenOptions={{
                headerStyle: { backgroundColor: Palette.primary },
                headerTintColor: '#FFFFFF',
                headerTitleStyle: { fontWeight: '700' },
              }}
            >
              <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
              <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
              <Stack.Screen name="survey-preview" options={{ title: 'Survey Preview' }} />
              <Stack.Screen name="survey-details" options={{ title: 'Survey Details' }} />
            </Stack>

            {/* Custom animated JS splash screen rendered on top */}
            {appReady && showCustomSplash && (
              <SplashScreenView onFinish={handleSplashFinish} />
            )}
          </View>
          <StatusBar style="light" />
        </ThemeProvider>
      </SurveyProvider>
    </GestureHandlerRootView>
  );
}
