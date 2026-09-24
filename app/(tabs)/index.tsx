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
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      s.title.toLowerCase().includes(q) ||
      s.title_ar.includes(q)
    );
  });

  return (
    <View style={styles.container}>
      {/* Clean, Simple Top Header */}
      <View style={styles.topHeader}>
        <View>
          <Text style={styles.headerTitle}>Sections</Text>
          <Text style={styles.headerSubtitle}>
            {sections.length} English Topics
          </Text>
        </View>

        <View style={styles.headerBadges}>
          <StreakBadge streak={profile?.streak || 1} />
          <XpBadge xp={profile?.xp || 0} />
        </View>
      </View>

      {/* Simple Search Input */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={18} color={Theme.colors.textMuted} />
          <TextInput
            placeholder="Search sections (e.g. Adjectives, Food, Travel)..."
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
      </View>

      {/* Cards List */}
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
            <Ionicons name="search-outline" size={40} color={Theme.colors.textMuted} />
            <Text style={styles.emptyText}>No sections match "{search}"</Text>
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
  headerTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: Theme.colors.textPrimary,
  },
  headerSubtitle: {
    fontSize: 12,
    color: Theme.colors.textSecondary,
    fontWeight: '600',
    marginTop: 2,
  },
  headerBadges: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    borderRadius: Theme.radius.lg,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: Theme.colors.textPrimary,
  },
  scrollList: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 110,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    gap: 10,
  },
  emptyText: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
  },
});
