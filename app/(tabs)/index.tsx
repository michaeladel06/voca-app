import React, { useState, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  TextInput,
} from 'react-native';
import { useFocusEffect, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Section, UserProfile } from '@/types';
import { getSections, getUserProfile } from '@/services/database';
import { StreakBadge, XpBadge } from '@/components/StreakBadge';
import { SectionCard } from '@/components/SectionCard';
import { Theme } from '@/constants/Theme';

export default function HomeScreen() {
  const [sections, setSections] = useState<Section[]>([]);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'ready' | 'blank'>('all');

  const loadData = async () => {
    try {
      const [secs, prof] = await Promise.all([getSections(), getUserProfile()]);
      setSections(secs);
      setProfile(prof);
    } catch (err) {
      console.warn('Failed to load home screen data:', err);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const handleSectionPress = (section: Section) => {
    router.push(`/section/${section.id}` as any);
  };

  const filteredSections = sections.filter((s) => {
    const matchesSearch =
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.title_ar.includes(search);
    const hasWords = (s.total_words || 0) > 0;
    if (filterType === 'ready') return matchesSearch && hasWords;
    if (filterType === 'blank') return matchesSearch && !hasWords;
    return matchesSearch;
  });

  const totalPopulatedWords = sections.reduce(
    (acc, curr) => acc + (curr.total_words || 0),
    0
  );

  return (
    <View style={styles.container}>
      {/* Top Header matching "My Collection" in reference image */}
      <View style={styles.topHeader}>
        <View style={styles.headerLeft}>
          <View style={styles.appIconCircle}>
            <Ionicons name="library" size={20} color={Theme.colors.primary} />
          </View>
          <View>
            <Text style={styles.headerTitle}>My Collection</Text>
            <Text style={styles.headerSub}>
              {sections.length} Sections • {totalPopulatedWords} Words
            </Text>
          </View>
        </View>

        <View style={styles.headerRight}>
          <StreakBadge streak={profile?.streak || 1} />
          <XpBadge xp={profile?.xp || 0} />
        </View>
      </View>

      {/* Search & Filter Bar */}
      <View style={styles.filterSection}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={17} color={Theme.colors.textMuted} />
          <TextInput
            placeholder="Search sections (e.g. Adjectives, Family)..."
            placeholderTextColor={Theme.colors.textMuted}
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={18} color={Theme.colors.textMuted} />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.filterTabs}>
          <TouchableOpacity
            onPress={() => setFilterType('all')}
            style={[styles.filterTab, filterType === 'all' && styles.filterTabActive]}
          >
            <Text
              style={[
                styles.filterTabText,
                filterType === 'all' && styles.filterTabTextActive,
              ]}
            >
              All ({sections.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setFilterType('ready')}
            style={[styles.filterTab, filterType === 'ready' && styles.filterTabActive]}
          >
            <Text
              style={[
                styles.filterTabText,
                filterType === 'ready' && styles.filterTabTextActive,
              ]}
            >
              Ready with Words ({sections.filter((s) => (s.total_words || 0) > 0).length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setFilterType('blank')}
            style={[styles.filterTab, filterType === 'blank' && styles.filterTabActive]}
          >
            <Text
              style={[
                styles.filterTabText,
                filterType === 'blank' && styles.filterTabTextActive,
              ]}
            >
              Blank ({sections.filter((s) => (s.total_words || 0) === 0).length})
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Stacked Cards List as shown in user reference image */}
      <ScrollView
        style={styles.scrollList}
        contentContainerStyle={styles.scrollContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        showsVerticalScrollIndicator={false}
      >
        {filteredSections.map((section, idx) => (
          <SectionCard
            key={section.id}
            section={section}
            index={idx}
            onPress={handleSectionPress}
          />
        ))}

        {filteredSections.length === 0 && (
          <View style={styles.emptyContainer}>
            <Ionicons name="search-outline" size={48} color={Theme.colors.textMuted} />
            <Text style={styles.emptyTitle}>No matching sections found</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  appIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: Theme.colors.textPrimary,
  },
  headerSub: {
    fontSize: 12,
    fontWeight: '600',
    color: Theme.colors.textSecondary,
    marginTop: 2,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  filterSection: {
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 8,
    backgroundColor: '#FFFFFF',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    borderRadius: Theme.radius.lg,
    paddingHorizontal: 12,
    paddingVertical: 9,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: Theme.colors.textPrimary,
  },
  filterTabs: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
    marginBottom: 4,
  },
  filterTab: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Theme.radius.full,
    backgroundColor: '#F1F5F9',
  },
  filterTabActive: {
    backgroundColor: Theme.colors.primary,
  },
  filterTabText: {
    fontSize: 11,
    fontWeight: '700',
    color: Theme.colors.textSecondary,
  },
  filterTabTextActive: {
    color: '#FFFFFF',
  },
  scrollList: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 60,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    gap: 12,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Theme.colors.textSecondary,
  },
});
