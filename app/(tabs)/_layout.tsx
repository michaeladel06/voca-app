import { Tabs } from 'expo-router';
import { LiquidGlassTabBar } from '@/components/LiquidGlassTabBar';

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <LiquidGlassTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        animation: 'fade',
        freezeOnBlur: true,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Sections',
        }}
      />
      <Tabs.Screen
        name="review"
        options={{
          title: 'Review',
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
        }}
      />
      {/* Hidden secondary routes */}
      <Tabs.Screen
        name="sections"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
