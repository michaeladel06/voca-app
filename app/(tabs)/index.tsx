import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  RefreshControl,
  Animated,
  Platform,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Section, UserProfile } from '@/types';
import { getSections, getUserProfile } from '@/services/database';
import { SectionCard } from '@/components/SectionCard';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

let cachedHomeSections: Section[] = [];
let cachedHomeProfile: UserProfile | null = null;

// Persist header state across remounts to prevent layout jump
let persistedHeaderHidden = false;

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const [sections, setSections] = useState<Section[]>(cachedHomeSections);
  const [profile, setProfile] = useState<UserProfile | null>(cachedHomeProfile);
  const [refreshing, setRefreshing] = useState(false);

  // Full header height including paddingTop + content + paddingBottom + safety buffer
  const headerHeight = Math.max(insets.top, 14) + 54 + 16;
  const headerAnim = useRef(new Animated.Value(persistedHeaderHidden ? -headerHeight : 0)).current;
  const lastScrollY = useRef(0);
  const isHeaderHidden = useRef(persistedHeaderHidden);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const currentY = event.nativeEvent.contentOffset.y;
    const diff = currentY - lastScrollY.current;

    // At the very top (or pull to refresh), ensure header is fully visible
    if (currentY <= 10) {
      if (isHeaderHidden.current) {
        isHeaderHidden.current = false;
        persistedHeaderHidden = false;
        Animated.spring(headerAnim, {
          toValue: 0,
          tension: 85,
          friction: 12,
          useNativeDriver: Platform.OS !== 'web',
        }).start();
      }
    } else if (diff > 4 && currentY > 20) {
      // User is scrolling down: hide header totally
      if (!isHeaderHidden.current) {
        isHeaderHidden.current = true;
        persistedHeaderHidden = true;
        Animated.spring(headerAnim, {
          toValue: -headerHeight,
          tension: 85,
          friction: 12,
          useNativeDriver: Platform.OS !== 'web',
        }).start();
      }
    } else if (diff < -4) {
      // User scrolled up even a little bit: reveal header immediately
      if (isHeaderHidden.current) {
        isHeaderHidden.current = false;
        persistedHeaderHidden = false;
        Animated.spring(headerAnim, {
          toValue: 0,
          tension: 90,
          friction: 12,
          useNativeDriver: Platform.OS !== 'web',
        }).start();
      }
    }

    lastScrollY.current = currentY;
  };

  const loadData = async (force = false) => {
    try {
      const [secs, prof] = await Promise.all([
        getSections('guest_user', force),
        getUserProfile('guest_user', force),
      ]);
      cachedHomeSections = secs;
      cachedHomeProfile = prof;
      setSections(secs);
      setProfile(prof);
    } catch (err) {
      console.warn('Failed to load home screen data:', err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData(true);
    setRefreshing(false);
  };

  const handleSectionPress = useCallback((section: Section) => {
    router.push({
      pathname: `/section/${section.id}`,
      params: {
        title: section.title,
        title_ar: section.title_ar || '',
        description: section.description || '',
        color: section.color || '',
        order_index: (section.order_index || 1).toString(),
        total_words: (section.total_words || 0).toString(),
        words_completed: (section.words_completed || 0).toString(),
        status: section.status || 'available',
      },
    } as any);
  }, []);

  const renderSectionCard = useCallback(({ item, index }: { item: Section; index: number }) => (
    <SectionCard
      section={item}
      index={index}
      onPress={handleSectionPress}
    />
  ), [handleSectionPress]);

  const currentStreak = profile?.streak || 1;

  return (
    <View style={styles.container}>
      {/* Retractable Collapsible Top Header */}
      <Animated.View
        style={[
          styles.topHeader,
          {
            paddingTop: Math.max(insets.top, 14),
            transform: [{ translateY: headerAnim }],
          },
        ]}
      >
        <View style={styles.headerLeft}>
          <Text style={styles.appTitle}>English Journey</Text>
          <Text style={styles.appSubtitle}>
            {sections.length} Topics • Level {profile?.level || 1}
          </Text>
        </View>

        <View style={styles.headerStatsRow}>
          {/* Streak Capsule */}
          <View style={styles.streakBadge}>
            <Text style={styles.streakBadgeEmoji}>🔥</Text>
            <Text style={styles.streakBadgeText}>{currentStreak}d</Text>
          </View>

          {/* XP Capsule */}
          <View style={styles.xpBadge}>
            <Ionicons name="flash" size={13} color="#D97706" />
            <Text style={styles.xpBadgeText}>{profile?.xp || 0}</Text>
          </View>
        </View>
      </Animated.View>

      {/* High-Performance Windowed FlatList */}
      <FlatList
        data={sections}
        renderItem={renderSectionCard}
        keyExtractor={(item) => item.id}
        style={styles.scrollList}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: headerHeight + 8,
            paddingBottom: Math.max(insets.bottom + 85, 120),
          },
        ]}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            progressViewOffset={headerHeight}
          />
        }
        showsVerticalScrollIndicator={false}
        initialNumToRender={5}
        maxToRenderPerBatch={5}
        windowSize={5}
        removeClippedSubviews={Platform.OS === 'android'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF5EE',
  },
  topHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingBottom: 12,
    backgroundColor: '#FAF5EE',
  },
  headerLeft: {
    flex: 1,
  },
  appTitle: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.4,
  },
  appSubtitle: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
    marginTop: 2,
  },
  headerStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF7ED',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FED7AA',
    gap: 4,
  },
  streakBadgeEmoji: {
    fontSize: 13,
  },
  streakBadgeText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 13,
    fontWeight: '800',
    color: '#EA580C',
  },
  xpBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FDE68A',
    gap: 4,
  },
  xpBadgeText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 13,
    fontWeight: '800',
    color: '#B45309',
  },
  scrollList: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 0,
    paddingTop: 8,
    paddingBottom: 130,
  },
});
