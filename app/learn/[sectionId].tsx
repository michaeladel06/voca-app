import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Word, WordStatus } from '@/types';
import { getWordsBySectionId, updateWordStatus, markWordsCompleted } from '@/services/database';
import { VocabCard } from '@/components/VocabCard';
import { ProgressBar } from '@/components/ProgressBar';
import { Theme } from '@/constants/Theme';

export default function LearnVocabScreen() {
  const { sectionId, start, end, lessonTitle } = useLocalSearchParams<{
    sectionId: string;
    start?: string;
    end?: string;
    lessonTitle?: string;
  }>();

  const [words, setWords] = useState<Word[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!sectionId) return;
      const data = await getWordsBySectionId(sectionId);
      if (start !== undefined && end !== undefined) {
        const s = parseInt(start, 10);
        const e = parseInt(end, 10);
        setWords(data.slice(s, e));
      } else {
        setWords(data);
      }
      setLoading(false);
    }
    load();
  }, [sectionId, start, end]);

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={Theme.colors.primary} />
      </View>
    );
  }

  if (words.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <Ionicons name="document-text-outline" size={56} color={Theme.colors.textMuted} />
        <Text style={styles.emptyTitle}>Blank Section</Text>
        <Text style={styles.emptyText}>
          No vocabulary words are added to this section yet.
        </Text>
        <TouchableOpacity
          onPress={() => router.push('/admin' as any)}
          style={styles.addWordBtn}
        >
          <Ionicons name="add-circle-outline" size={18} color="#FFFFFF" />
          <Text style={styles.addWordBtnText}>Add Words in Admin</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const currentWord = words[currentIndex];
  const progress = (currentIndex + 1) / words.length;

  const handleStatusChange = async (status: WordStatus) => {
    await updateWordStatus(currentWord.id, status);

    // If last word in this lesson
    if (currentIndex >= words.length - 1) {
      if (sectionId) {
        await markWordsCompleted(sectionId, words.length);
      }
      Alert.alert(
        `${lessonTitle || 'Lesson'} Completed! 🎉`,
        'Great progress! Ready to continue your roadmap journey?',
        [
          {
            text: 'Stay Here',
            style: 'cancel',
          },
          {
            text: 'Back to Roadmap →',
            onPress: () => router.back(),
          },
        ]
      );
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < words.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  return (
    <View style={styles.container}>
      {/* Top Header Progress */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <Text style={styles.headerCount}>
            {lessonTitle || 'Vocabulary'} • Word {currentIndex + 1} of {words.length}
          </Text>
          <View style={styles.xpBonusPill}>
            <Ionicons name="star" size={14} color="#F59E0B" />
            <Text style={styles.xpBonusText}>+5 XP</Text>
          </View>
        </View>

        <ProgressBar progress={progress} height={6} />
      </View>

      {/* Main Flashcard View */}
      <View style={styles.cardContainer}>
        <VocabCard word={currentWord} onStatusChange={handleStatusChange} />
      </View>

      {/* Navigation Footer */}
      <View style={styles.footerNav}>
        <TouchableOpacity
          activeOpacity={0.7}
          disabled={currentIndex === 0}
          onPress={handlePrev}
          style={[styles.navBtn, currentIndex === 0 && styles.navBtnDisabled]}
        >
          <Ionicons
            name="arrow-back"
            size={20}
            color={currentIndex === 0 ? Theme.colors.textMuted : Theme.colors.textPrimary}
          />
          <Text style={[styles.navBtnText, currentIndex === 0 && styles.navTextDisabled]}>
            Previous
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.7}
          disabled={currentIndex === words.length - 1}
          onPress={handleNext}
          style={[styles.navBtn, currentIndex === words.length - 1 && styles.navBtnDisabled]}
        >
          <Text style={[styles.navBtnText, currentIndex === words.length - 1 && styles.navTextDisabled]}>
            Next
          </Text>
          <Ionicons
            name="arrow-forward"
            size={20}
            color={currentIndex === words.length - 1 ? Theme.colors.textMuted : Theme.colors.textPrimary}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 10,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Theme.colors.textPrimary,
  },
  emptyText: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    textAlign: 'center',
    marginBottom: 10,
  },
  addWordBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: Theme.radius.lg,
    gap: 6,
  },
  addWordBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.cardBorder,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  headerCount: {
    fontSize: 14,
    fontWeight: '700',
    color: Theme.colors.textPrimary,
  },
  xpBonusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Theme.radius.full,
    gap: 4,
  },
  xpBonusText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#B45309',
  },
  cardContainer: {
    flex: 1,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  footerNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: Theme.colors.cardBorder,
  },
  navBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: Theme.radius.md,
    backgroundColor: '#F1F5F9',
    gap: 6,
  },
  navBtnDisabled: {
    opacity: 0.4,
  },
  navBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: Theme.colors.textPrimary,
  },
  navTextDisabled: {
    color: Theme.colors.textMuted,
  },
});
