import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import 'react-native-reanimated';

import { useColorScheme } from '@/components/useColorScheme';
import { initDatabase } from '@/services/database';
import { Theme } from '@/constants/Theme';

export {
  ErrorBoundary,
} from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [dbReady, setDbReady] = useState(false);
  const [fontsLoaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    async function prepare() {
      try {
        await initDatabase();
      } catch (e) {
        console.warn('DB initialization error:', e);
      } finally {
        setDbReady(true);
      }
    }
    prepare();
  }, []);

  useEffect(() => {
    if (fontsLoaded && dbReady) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, dbReady]);

  if (!fontsLoaded || !dbReady) {
    return null;
  }

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack
        screenOptions={{
          animation: 'ios_from_right',
          gestureEnabled: true,
          fullScreenGestureEnabled: true,
          headerStyle: {
            backgroundColor: '#FFFFFF',
          },
          headerTintColor: Theme.colors.primary,
          headerTitleStyle: {
            fontWeight: '700',
            fontSize: 17,
          },
          headerShadowVisible: false,
          contentStyle: {
            backgroundColor: Theme.colors.background,
          },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="section/[id]"
          options={{
            title: 'Section Overview',
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="learn/[sectionId]"
          options={{
            title: 'Vocabulary Cards',
            headerBackTitle: 'Section',
          }}
        />
        <Stack.Screen
          name="practice/[sectionId]"
          options={{
            title: 'Practice Session',
            headerBackTitle: 'Section',
          }}
        />
        <Stack.Screen
          name="test/[sectionId]"
          options={{
            title: 'Final Test',
            headerBackVisible: false,
          }}
        />
        <Stack.Screen
          name="result"
          options={{
            headerShown: false,
            gestureEnabled: false,
          }}
        />
        <Stack.Screen
          name="admin"
          options={{
            title: 'Admin Dashboard',
            presentation: 'modal',
          }}
        />
        <Stack.Screen
          name="auth"
          options={{
            title: 'Cloud Backup & Sync',
            presentation: 'modal',
          }}
        />
      </Stack>
    </ThemeProvider>
  );
}
