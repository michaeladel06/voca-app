import React, { useState, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { useFocusEffect, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Section } from '@/types';
import { getSections } from '@/services/database';
import { ProgressBar } from '@/components/ProgressBar';
import { Theme } from '@/constants/Theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

let cachedSectionsList: Section[] = [];

export default function SectionsScreen() {
  const insets = useSafeAreaInsets();
  const [sections, setSections] = useState<Section[]>(cachedSectionsList);
  const [search, setSearch] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');

  const loadSections = async () => {
    const list = await getSections();
    cachedSectionsList = list;
    setSections(list);
  };

  useFocusEffect(
    useCallback(() => {
      loadSections();
    }, [])
  );

  const filteredSections = sections.filter((s) => {
    const matchesSearch =
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.title_ar.includes(search) ||
      s.description.toLowerCase().includes(search.toLowerCase());
    const matchesDiff =
      selectedDifficulty === 'all' || s.difficulty === selectedDifficulty;
    return matchesSearch && matchesDiff;
  });

  const handlePress = (section: Section) => {
    if (section.status === 'locked') {
      Alert.alert(
        'Section Locked 🔒',
        `Complete preceding sections and achieve ${section.passing_score}% on the final test to unlock this section.`,
        [{ text: 'OK' }]
      );
      return;
    }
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
  };

  const renderSectionItem = ({ item }: { item: Section }) => {
    const isLocked = item.status === 'locked';
    const isCompleted = item.status === 'completed';

    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => handlePress(item)}
        style={[styles.card, isLocked && styles.cardLocked, Theme.shadows.sm]}
      >
        <View style={styles.cardHeader}>
          <View
            style={[
              styles.iconWrapper,
              { backgroundColor: isLocked ? '#CBD5E1' : item.color || Theme.colors.primary },
            ]}
          >
            <Ionicons
              name={(item.icon as any) || 'book'}
              size={22}
              color="#FFFFFF"
            />
          </View>

          <View style={styles.headerInfo}>
            <View style={styles.titleRow}>
              <Text style={[styles.title, isLocked && styles.titleLocked]}>
                {item.order_index}. {item.title}
              </Text>
              {isCompleted ? (
                <View style={styles.badgePassed}>
                  <Ionicons name="checkmark-circle" size={14} color="#059669" />
                  <Text style={styles.badgePassedText}>Passed</Text>
                </View>
              ) : isLocked ? (
                <Ionicons name="lock-closed" size={16} color={Theme.colors.textMuted} />
              ) : (
                <View style={styles.badgeActive}>
                  <Text style={styles.badgeActiveText}>Active</Text>
                </View>
              )}
            </View>

            <Text style={styles.titleAr}>{item.title_ar}</Text>
          </View>
        </View>

        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>

        {/* Progress & Difficulty row */}
        <View style={styles.metaRow}>
          <View style={styles.difficultyTag}>
            <Text style={styles.difficultyText}>{item.difficulty.toUpperCase()}</Text>
          </View>

          <Text style={styles.progressText}>
            {item.words_completed || 0} / {item.total_words || 6} words
          </Text>
        </View>

        <ProgressBar
          progress={(item.words_completed || 0) / (item.total_words || 6)}
          color={item.color || Theme.colors.primary}
          height={6}
          style={{ marginTop: 8 }}
        />
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Search Input */}
      <View style={[styles.searchBar, { marginTop: Math.max(insets.top, 14) }]}>
        <Ionicons name="search-outline" size={18} color={Theme.colors.textMuted} />
        <TextInput
          placeholder="Search sections by name or topic..."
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

      {/* Difficulty Filters */}
      <View style={styles.filterRow}>
        {['all', 'beginner', 'intermediate', 'advanced'].map((lvl) => (
          <TouchableOpacity
            key={lvl}
            onPress={() => setSelectedDifficulty(lvl)}
            style={[
              styles.filterPill,
              selectedDifficulty === lvl && styles.filterPillActive,
            ]}
          >
            <Text
              style={[
                styles.filterPillText,
                selectedDifficulty === lvl && styles.filterPillTextActive,
              ]}
            >
              {lvl.charAt(0).toUpperCase() + lvl.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* List */}
      <FlatList
        data={filteredSections}
        keyExtractor={(item) => item.id}
        renderItem={renderSectionItem}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: Math.max(insets.bottom + 85, 120) },
        ]}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: Theme.radius.lg,
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: Theme.colors.textPrimary,
  },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginVertical: 12,
    gap: 8,
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: Theme.radius.full,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
  },
  filterPillActive: {
    backgroundColor: Theme.colors.primary,
    borderColor: Theme.colors.primary,
  },
  filterPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: Theme.colors.textSecondary,
  },
  filterPillTextActive: {
    color: '#FFFFFF',
  },
  listContent: {
    padding: 16,
    paddingTop: 0,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: Theme.radius.xl,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
  },
  cardLocked: {
    opacity: 0.75,
    backgroundColor: '#F8FAFC',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  headerInfo: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: Theme.colors.textPrimary,
    flex: 1,
  },
  titleLocked: {
    color: Theme.colors.textMuted,
  },
  titleAr: {
    fontSize: 13,
    color: Theme.colors.textSecondary,
    marginTop: 2,
  },
  badgePassed: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Theme.radius.sm,
    gap: 4,
  },
  badgePassedText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#059669',
  },
  badgeActive: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Theme.radius.sm,
  },
  badgeActiveText: {
    fontSize: 11,
    fontWeight: '700',
    color: Theme.colors.primary,
  },
  description: {
    fontSize: 13,
    color: Theme.colors.textSecondary,
    lineHeight: 18,
    marginBottom: 12,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  difficultyTag: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: Theme.radius.xs,
  },
  difficultyText: {
    fontSize: 10,
    fontWeight: '700',
    color: Theme.colors.textSecondary,
  },
  progressText: {
    fontSize: 12,
    fontWeight: '600',
    color: Theme.colors.textSecondary,
  },
});
