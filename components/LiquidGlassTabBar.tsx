import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Platform,
  LayoutChangeEvent,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export interface TabRoute {
  key: string;
  name: string;
}

export interface LiquidGlassTabBarProps {
  state: {
    index: number;
    routes: TabRoute[];
  };
  descriptors: Record<string, any>;
  navigation: {
    navigate: (name: string) => void;
    emit: (event: any) => any;
  };
}

const TABS = [
  {
    name: 'index',
    label: 'Sections',
    icon: 'albums',
    color: '#229E67', // Emerald Green (matches Card 1 Saint Nicholas)
    bgTint: 'rgba(34, 158, 103, 0.12)',
    borderTint: 'rgba(34, 158, 103, 0.28)',
  },
  {
    name: 'review',
    label: 'Review',
    icon: 'bookmark',
    color: '#D97706', // Honey Amber Gold (matches Card 2 Brother Kababik)
    bgTint: 'rgba(217, 119, 6, 0.12)',
    borderTint: 'rgba(217, 119, 6, 0.28)',
  },
  {
    name: 'profile',
    label: 'Profile',
    icon: 'person',
    color: '#4F75E2', // Soft Azure Blue (matches Card 3 Deer Vixen)
    bgTint: 'rgba(79, 117, 226, 0.12)',
    borderTint: 'rgba(79, 117, 226, 0.28)',
  },
];

export const LiquidGlassTabBar: React.FC<LiquidGlassTabBarProps> = ({
  state,
  navigation,
}) => {
  const insets = useSafeAreaInsets();
  // Pre-calculate width from screen dimensions for frame-zero positioning
  // onLayout only corrects if the actual size differs (e.g., iPad split view)
  const screenWidth = Dimensions.get('window').width;
  const preCalcWidth = Math.min(screenWidth - 40, 390);
  const [containerWidth, setContainerWidth] = useState(preCalcWidth);

  // Animated index driven on Native UI Thread for 60/120 FPS buttery smoothness
  const animatedIndex = useRef(new Animated.Value(0)).current;

  // Identify active tab index
  const activeRouteName = state.routes[state.index]?.name || 'index';
  const targetIndex = Math.max(
    0,
    TABS.findIndex((t) => t.name === activeRouteName)
  );

  const activeTab = TABS[targetIndex] || TABS[0];

  useEffect(() => {
    Animated.spring(animatedIndex, {
      toValue: targetIndex,
      tension: 75,
      friction: 10,
      useNativeDriver: Platform.OS !== 'web',
    }).start();
  }, [targetIndex]);

  const handleContainerLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    if (w > 0 && Math.abs(w - containerWidth) > 2) {
      setContainerWidth(w);
    }
  };

  const TRACK_PADDING = 6;
  const tabWidth = containerWidth > 0 ? (containerWidth - TRACK_PADDING * 2) / TABS.length : 0;

  const translateX = animatedIndex.interpolate({
    inputRange: [0, 1, 2],
    outputRange: [0, tabWidth, tabWidth * 2],
  });

  const bottomOffset = Math.max(insets.bottom, 16);

  return (
    <View style={[styles.outerContainer, { bottom: bottomOffset }]}>
      {/* Optical Glass Track */}
      <View style={styles.glassTrack} onLayout={handleContainerLayout}>
        {/* Specular Top Sheen Highlight */}
        <View style={styles.specularTopSheen} />

        {/* Frosted Translucent Liquid Glass Pill Indicator */}
        {tabWidth > 0 && (
          <Animated.View
            style={[
              styles.liquidPill,
              {
                width: tabWidth,
                transform: [{ translateX }],
                backgroundColor: activeTab.bgTint,
                borderColor: activeTab.borderTint,
                shadowColor: activeTab.color,
              },
            ]}
          >
            {/* Inner glass refraction layer */}
            <View style={styles.pillGlassHighlight} />
            {/* Top specular edge gloss line */}
            <View style={styles.pillTopGloss} />
            {/* Bottom ambient refraction reflection */}
            <View style={styles.pillBottomReflection} />
          </Animated.View>
        )}

        {/* Tab Buttons Row */}
        <View style={styles.tabsRow}>
          {TABS.map((tab, idx) => {
            const isFocused = targetIndex === idx;

            const onPress = () => {
              const route = state.routes.find((r) => r.name === tab.name);
              if (route) {
                const event = navigation.emit({
                  type: 'tabPress',
                  target: route.key,
                  canPreventDefault: true,
                });

                if (!isFocused && !event.defaultPrevented) {
                  navigation.navigate(tab.name);
                }
              }
            };

            return (
              <TouchableOpacity
                key={tab.name}
                activeOpacity={0.7}
                onPress={onPress}
                style={styles.tabItem}
              >
                <Ionicons
                  name={(isFocused ? tab.icon : `${tab.icon}-outline`) as any}
                  size={20}
                  color={isFocused ? tab.color : '#64748B'}
                />
                <Text
                  style={[
                    styles.tabLabel,
                    isFocused
                      ? [styles.tabLabelActive, { color: tab.color }]
                      : styles.tabLabelInactive,
                  ]}
                  numberOfLines={1}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    position: 'absolute',
    left: 20,
    right: 20,
    alignItems: 'center',
    zIndex: 999,
  },
  glassTrack: {
    width: '100%',
    maxWidth: 390,
    height: 62,
    borderRadius: 9999,
    backgroundColor: Platform.OS === 'web'
      ? 'rgba(255, 255, 255, 0.82)'
      : 'rgba(255, 255, 255, 0.94)',
    borderWidth: 1.2,
    borderColor: 'rgba(255, 255, 255, 0.95)',
    position: 'relative',
    overflow: 'hidden',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 8,
    ...(Platform.OS === 'web' ? {
      backdropFilter: 'blur(24px) saturate(180%)',
      WebkitBackdropFilter: 'blur(24px) saturate(180%)',
    } : {}),
  },
  specularTopSheen: {
    position: 'absolute',
    top: 0,
    left: '10%',
    right: '10%',
    height: 1.5,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 1,
    zIndex: 3,
  },
  liquidPill: {
    position: 'absolute',
    top: 5,
    bottom: 5,
    left: 6,
    borderRadius: 9999,
    borderWidth: 1.2,
    zIndex: 1,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.20,
    shadowRadius: 10,
    elevation: 3,
    overflow: 'hidden',
    ...(Platform.OS === 'web' ? {
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
    } : {}),
  },
  pillGlassHighlight: {
    ...StyleSheet.absoluteFill,
    borderRadius: 9999,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
  },
  pillTopGloss: {
    position: 'absolute',
    top: 1,
    left: 14,
    right: 14,
    height: 1.5,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    borderRadius: 1,
  },
  pillBottomReflection: {
    position: 'absolute',
    bottom: 1.5,
    left: 18,
    right: 18,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
    borderRadius: 1,
  },
  tabsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    height: '100%',
    paddingHorizontal: 6,
    zIndex: 2,
  },
  tabItem: {
    flex: 1,
    height: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  tabLabel: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 13,
    letterSpacing: 0.2,
  },
  tabLabelActive: {
    fontFamily: 'PlusJakartaSans-Bold',
  },
  tabLabelInactive: {
    fontFamily: 'PlusJakartaSans-Medium',
    color: '#64748B',
  },
});
