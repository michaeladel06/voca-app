import React, { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Word } from '@/types';
import { getReviewWords, updateWordStatus } from '@/services/database';
import { AudioButton } from '@/components/AudioButton';
import { Theme } from '@/constants/Theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ReviewScreen() {
  const insets = useSafeAreaInsets();
  const [words, setWords] = useState<Word[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadReviewData = async (force = false) => {
    const list = await getReviewWords('guest_user', force);
    setWords(list);
  };

  useFocusEffect(
    useCallback(() => {
      loadReviewData();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadReviewData(true);
    setRefreshing(false);
  };

  const handleMastered = async (wordId: string) => {
    await updateWordStatus(wordId, 'known');
    setWords((prev) => prev.filter((w) => w.id !== wordId));
  };

  const renderWordItem = ({ item }: { item: Word }) => {
    return (
      <View style={[styles.wordCard, Theme.shadows.sm]}>
        <View style={styles.cardTop}>
          <View style={styles.wordHeader}>
            <Text style={styles.wordText}>{item.word}</Text>
            <Text style={styles.pronunciationText}>{item.pronunciation}</Text>
          </View>

          <AudioButton text={item.word} size={22} showSlowButton={true} />
        </View>

        <View style={styles.meaningRow}>
          <Text style={styles.arabicMeaning}>{item.meaning}</Text>
          <View style={styles.posPill}>
            <Text style={styles.posText}>{item.part_of_speech}</Text>
          </View>
        </View>

        <View style={styles.exampleBox}>
          <Text style={styles.exampleEn}>"{item.example}"</Text>
          <Text style={styles.exampleAr}>"{item.example_ar}"</Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => handleMastered(item.id)}
          style={styles.masteredBtn}
        >
          <Ionicons name="checkmark-done" size={16} color="#059669" />
          <Text style={styles.masteredText}>Mark as Mastered (+5 XP)</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Banner */}
      <View style={[styles.headerBanner, { marginTop: Math.max(insets.top, 16) }]}>
        <View style={styles.headerIconWrapper}>
          <Ionicons name="bookmarks" size={24} color="#D97706" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.bannerTitle}>Review Later Queue</Text>
          <Text style={styles.bannerSub}>
            Words you flagged for practice and revision.
          </Text>
        </View>
      </View>

      {words.length === 0 ? (
        <View style={[styles.emptyState, { paddingBottom: Math.max(insets.bottom + 85, 120) }]}>
          <Ionicons name="checkmark-circle-outline" size={64} color="#10B981" />
          <Text style={styles.emptyTitle}>All Caught Up!</Text>
          <Text style={styles.emptySub}>
            You have no pending words in your review list. Keep learning new sections to add words here.
          </Text>
        </View>
      ) : (
        <FlatList
          data={words}
          keyExtractor={(item) => item.id}
          renderItem={renderWordItem}
          contentContainerStyle={[
            styles.listContent,
            { paddingBottom: Math.max(insets.bottom + 85, 120) },
          ]}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  headerBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    margin: 16,
    padding: 16,
    borderRadius: Theme.radius.xl,
    borderWidth: 1,
    borderColor: '#FDE68A',
    gap: 12,
  },
  headerIconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#92400E',
  },
  bannerSub: {
    fontSize: 12,
    color: '#B45309',
    marginTop: 2,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 110,
  },
  wordCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: Theme.radius.lg,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  wordHeader: {
    flex: 1,
  },
  wordText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 20,
    fontWeight: '800',
    color: Theme.colors.textPrimary,
  },
  pronunciationText: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 13,
    color: Theme.colors.textSecondary,
    fontStyle: 'italic',
    marginTop: 2,
  },
  meaningRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  arabicMeaning: {
    fontFamily: 'Cairo-Bold',
    fontSize: 17,
    fontWeight: '700',
    color: Theme.colors.primary,
    writingDirection: 'rtl',
  },
  posPill: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: Theme.radius.xs,
  },
  posText: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 11,
    fontWeight: '600',
    color: Theme.colors.textSecondary,
  },
  exampleBox: {
    backgroundColor: '#F8FAFC',
    padding: 12,
    borderRadius: Theme.radius.md,
    borderLeftWidth: 3,
    borderLeftColor: Theme.colors.accent,
    marginBottom: 12,
  },
  exampleEn: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 13,
    color: Theme.colors.textPrimary,
  },
  exampleAr: {
    fontFamily: 'Cairo-SemiBold',
    fontSize: 13,
    color: Theme.colors.textSecondary,
    marginTop: 4,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  masteredBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ECFDF5',
    paddingVertical: 10,
    borderRadius: Theme.radius.md,
    gap: 6,
  },
  masteredText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#059669',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Theme.colors.textPrimary,
    marginTop: 16,
  },
  emptySub: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
});
