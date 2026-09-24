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

interface TabLayoutInfo {
  x: number;
  width: number;
}

export const LiquidGlassTabBar: React.FC<LiquidGlassTabBarProps> = ({
  state,
  descriptors,
  navigation,
}) => {
  const insets = useSafeAreaInsets();
  const [tabLayouts, setTabLayouts] = useState<Record<number, TabLayoutInfo>>({});
  
  // Spring animation values for sliding indicator pill
  const pillTranslateX = useRef(new Animated.Value(0)).current;
  const pillWidth = useRef(new Animated.Value(0)).current;
  const [isReady, setIsReady] = useState(false);

  // Filter routes to only display the 3 visible tabs
  const visibleRoutes = state.routes.filter(
    (route: TabRoute) => route.name === 'index' || route.name === 'review' || route.name === 'profile'
  );

  const activeVisibleIndex = visibleRoutes.findIndex(
    (r: TabRoute) => r.name === state.routes[state.index]?.name
  );

  const currentIdx = activeVisibleIndex >= 0 ? activeVisibleIndex : 0;

  // Handle tab measurement
  const handleTabLayout = (idx: number, event: LayoutChangeEvent) => {
    const { x, width } = event.nativeEvent.layout;
    setTabLayouts((prev) => ({
      ...prev,
      [idx]: { x, width },
    }));
  };

  // Animate pill position whenever active tab changes or layouts update
  useEffect(() => {
    const target = tabLayouts[currentIdx];
    if (!target) return;

    if (!isReady) {
      pillTranslateX.setValue(target.x);
      pillWidth.setValue(target.width);
      setIsReady(true);
      return;
    }

    // Physical spring sliding indicator using tension and friction matching the skill
    Animated.parallel([
      Animated.spring(pillTranslateX, {
        toValue: target.x,
        tension: 68,
        friction: 9,
        useNativeDriver: false,
      }),
      Animated.spring(pillWidth, {
        toValue: target.width,
        tension: 68,
        friction: 9,
        useNativeDriver: false,
      }),
    ]).start();
  }, [currentIdx, tabLayouts, isReady]);

  const getTabConfig = (name: string) => {
    switch (name) {
      case 'index':
        return { label: 'Sections', icon: 'albums' };
      case 'review':
        return { label: 'Review', icon: 'bookmark' };
      case 'profile':
        return { label: 'Profile', icon: 'person' };
      default:
        return { label: name, icon: 'ellipse' };
    }
  };

  const bottomOffset = Math.max(insets.bottom, 16);

  return (
    <View style={[styles.outerContainer, { bottom: bottomOffset }]}>
      {/* Optical Glass Track */}
      <View style={styles.glassTrack}>
        {/* Specular Top Sheen Bevel Line */}
        <View style={styles.specularTopSheen} />

        {/* Physical Sliding Liquid Pill Indicator */}
        {isReady && (
          <Animated.View
            style={[
              styles.liquidPill,
              {
                left: pillTranslateX,
                width: pillWidth,
              },
            ]}
          >
            {/* Top glossy reflection inside the pill */}
            <View style={styles.pillTopGloss} />
          </Animated.View>
        )}

        {/* Tab Buttons */}
        <View style={styles.tabsRow}>
          {visibleRoutes.map((route: TabRoute, idx: number) => {
            const isFocused = state.routes[state.index]?.name === route.name;
            const config = getTabConfig(route.name);

            const onPress = () => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });

              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
              }
            };

            return (
              <TouchableOpacity
                key={route.key}
                activeOpacity={0.8}
                onPress={onPress}
                onLayout={(e) => handleTabLayout(idx, e)}
                style={styles.tabItem}
              >
                <Ionicons
                  name={(isFocused ? config.icon : `${config.icon}-outline`) as any}
                  size={20}
                  color={isFocused ? '#FFFFFF' : '#64748B'}
                  style={styles.tabIcon}
                />
                <Text
                  style={[
                    styles.tabLabel,
                    isFocused ? styles.tabLabelActive : styles.tabLabelInactive,
                  ]}
                  numberOfLines={1}
                >
                  {config.label}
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
    maxWidth: 400,
    height: 64,
    borderRadius: 9999,
    backgroundColor: Platform.OS === 'web' 
      ? 'rgba(255, 255, 255, 0.78)' 
      : 'rgba(255, 255, 255, 0.92)',
    borderWidth: 1.2,
    borderColor: 'rgba(255, 255, 255, 0.95)',
    position: 'relative',
    overflow: 'hidden',
    justifyContent: 'center',
    paddingHorizontal: 6,
    // Deep diffused elevation shadow from skill
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.22,
    shadowRadius: 28,
    elevation: 12,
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
    top: 6,
    bottom: 6,
    borderRadius: 9999,
    backgroundColor: '#6366F1',
    zIndex: 1,
    // Specular glow shadow
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.38,
    shadowRadius: 14,
    elevation: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.45)',
  },
  pillTopGloss: {
    position: 'absolute',
    top: 1,
    left: 10,
    right: 10,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.65)',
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
    paddingHorizontal: 8,
  },
  tabIcon: {
    marginBottom: 0,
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
