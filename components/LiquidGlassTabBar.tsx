import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Platform,
  LayoutChangeEvent,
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
  { name: 'index', label: 'Sections', icon: 'albums' },
  { name: 'review', label: 'Review', icon: 'bookmark' },
  { name: 'profile', label: 'Profile', icon: 'person' },
];

export const LiquidGlassTabBar: React.FC<LiquidGlassTabBarProps> = ({
  state,
  navigation,
}) => {
  const insets = useSafeAreaInsets();
  const [containerWidth, setContainerWidth] = useState(0);

  // Animated index driven on Native UI Thread for 60/120 FPS buttery smoothness
  const animatedIndex = useRef(new Animated.Value(0)).current;

  // Identify active tab index
  const activeRouteName = state.routes[state.index]?.name || 'index';
  const targetIndex = Math.max(
    0,
    TABS.findIndex((t) => t.name === activeRouteName)
  );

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
    if (w > 0 && w !== containerWidth) {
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

        {/* Hardware-Accelerated Sliding Liquid Pill */}
        {tabWidth > 0 && (
          <Animated.View
            style={[
              styles.liquidPill,
              {
                width: tabWidth,
                transform: [{ translateX }],
              },
            ]}
          >
            {/* Specular internal gloss line */}
            <View style={styles.pillTopGloss} />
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
                  color={isFocused ? '#FFFFFF' : '#64748B'}
                />
                <Text
                  style={[
                    styles.tabLabel,
                    isFocused ? styles.tabLabelActive : styles.tabLabelInactive,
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
    paddingHorizontal: 6,
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    elevation: 10,
  },
  specularTopSheen: {
    position: 'absolute',
    top: 0,
    left: '12%',
    right: '12%',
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
    backgroundColor: '#6366F1',
    zIndex: 1,
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.45)',
  },
  pillTopGloss: {
    position: 'absolute',
    top: 1,
    left: 12,
    right: 12,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: 1,
  },
  tabsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    height: '100%',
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
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  tabLabelActive: {
    color: '#FFFFFF',
  },
  tabLabelInactive: {
    color: '#64748B',
  },
});
