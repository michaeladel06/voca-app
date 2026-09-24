import React, { useState, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, router, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Section } from '@/types';
import { getSectionById } from '@/services/database';
import { ProgressBar } from '@/components/ProgressBar';
import { Theme } from '@/constants/Theme';

export default function SectionDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [section, setSection] = useState<Section | null>(null);
  const [loading, setLoading] = useState(true);

  const loadSection = async () => {
    if (!id) return;
    const data = await getSectionById(id);
    setSection(data);
    setLoading(false);
  };

  useFocusEffect(
    useCallback(() => {
      loadSection();
    }, [id])
  );

  if (loading || !section) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Theme.colors.primary} />
      </View>
    );
  }

  const isLocked = section.status === 'locked';
  const hasFinishedWords = (section.words_completed || 0) >= (section.total_words || 6);
  const hasFinishedPractice = Boolean(section.practice_completed);
  const hasPassedTest = Boolean(section.test_passed);

  // Vocabulary is ready anytime section is unlocked
  // Practice is recommended after starting vocabulary
  // Final Test is ready when practice has been completed (or test_ready / completed)
  const isFinalTestUnlocked = hasFinishedPractice || hasPassedTest;

  const handleStartVocab = () => {
    router.push(`/learn/${section.id}` as any);
  };

  const handleStartPractice = () => {
    router.push(`/practice/${section.id}` as any);
  };

  const handleStartFinalTest = () => {
    if (!isFinalTestUnlocked) {
      Alert.alert(
        'Practice Required 🔒',
        'Complete the Practice session first to prepare for the Final Test.',
        [{ text: 'Understood' }]
      );
      return;
    }
    router.push(`/test/${section.id}` as any);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Top Banner Card */}
      <View style={[styles.heroCard, Theme.shadows.md]}>
        <View style={styles.heroTop}>
          <View style={[styles.iconCircle, { backgroundColor: section.color || Theme.colors.primary }]}>
            <Ionicons name={(section.icon as any) || 'book'} size={32} color="#FFFFFF" />
          </View>

          <View style={styles.heroInfo}>
            <Text style={styles.heroTitle}>{section.title}</Text>
            <Text style={styles.heroTitleAr}>{section.title_ar}</Text>
            <Text style={styles.difficultyText}>
              Section {section.order_index} • {section.difficulty.toUpperCase()}
            </Text>
          </View>
        </View>

        <Text style={styles.description}>{section.description}</Text>

        <View style={styles.progressRow}>
          <Text style={styles.progressLabel}>
            {section.words_completed || 0} / {section.total_words || 6} words mastered
          </Text>
          <Text style={styles.progressPercent}>
            {Math.round(((section.words_completed || 0) / (section.total_words || 6)) * 100)}%
          </Text>
        </View>

        <ProgressBar
          progress={(section.words_completed || 0) / (section.total_words || 6)}
          color={section.color || Theme.colors.primary}
          height={8}
        />
      </View>

      {/* Main Learning Flow Stage Cards */}
      <Text style={styles.flowTitle}>Stage Requirements</Text>

      {/* Stage 1: Vocabulary */}
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={handleStartVocab}
        style={[styles.stageCard, Theme.shadows.sm]}
      >
        <View style={[styles.stageIcon, { backgroundColor: '#EEF2FF' }]}>
          <Ionicons
            name={hasFinishedWords ? 'checkmark-circle' : 'book-outline'}
            size={24}
            color={hasFinishedWords ? '#10B981' : Theme.colors.primary}
          />
        </View>

        <View style={styles.stageDetails}>
          <View style={styles.stageHeaderRow}>
            <Text style={styles.stageName}>1. Vocabulary Flashcards</Text>
            {hasFinishedWords && (
              <View style={styles.doneBadge}>
                <Text style={styles.doneText}>Completed</Text>
              </View>
            )}
          </View>
          <Text style={styles.stageSub}>
            Learn words, offline pronunciations, and contextual examples.
          </Text>
        </View>

        <Ionicons name="chevron-forward" size={20} color={Theme.colors.textMuted} />
      </TouchableOpacity>

      {/* Stage 2: Practice */}
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={handleStartPractice}
        style={[styles.stageCard, Theme.shadows.sm]}
      >
        <View style={[styles.stageIcon, { backgroundColor: '#FEF3C7' }]}>
          <Ionicons
            name={hasFinishedPractice ? 'checkmark-circle' : 'create-outline'}
            size={24}
            color={hasFinishedPractice ? '#10B981' : '#D97706'}
          />
        </View>

        <View style={styles.stageDetails}>
          <View style={styles.stageHeaderRow}>
            <Text style={styles.stageName}>2. Interactive Practice</Text>
            {hasFinishedPractice && (
              <View style={styles.doneBadge}>
                <Text style={styles.doneText}>Completed</Text>
              </View>
            )}
          </View>
          <Text style={styles.stageSub}>
            Multiple choice, listening audio, matching, & practical situations.
          </Text>
        </View>

        <Ionicons name="chevron-forward" size={20} color={Theme.colors.textMuted} />
      </TouchableOpacity>

      {/* Stage 3: Final Test */}
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={handleStartFinalTest}
        style={[
          styles.stageCard,
          !isFinalTestUnlocked && styles.stageCardLocked,
          Theme.shadows.sm,
        ]}
      >
        <View
          style={[
            styles.stageIcon,
            { backgroundColor: isFinalTestUnlocked ? '#ECFDF5' : '#F1F5F9' },
          ]}
        >
          <Ionicons
            name={hasPassedTest ? 'trophy' : isFinalTestUnlocked ? 'ribbon-outline' : 'lock-closed'}
            size={24}
            color={hasPassedTest ? '#10B981' : isFinalTestUnlocked ? '#059669' : '#94A3B8'}
          />
        </View>

        <View style={styles.stageDetails}>
          <View style={styles.stageHeaderRow}>
            <Text style={[styles.stageName, !isFinalTestUnlocked && styles.lockedText]}>
              3. Final Test (Pass to Unlock Next)
            </Text>
            {hasPassedTest ? (
              <View style={styles.passedBadge}>
                <Text style={styles.passedText}>{section.best_score}% PASSED</Text>
              </View>
            ) : (
              <Text style={styles.reqScoreText}>Req: {section.passing_score}%</Text>
            )}
          </View>
          <Text style={styles.stageSub}>
            {isFinalTestUnlocked
              ? '20 Questions • Score 80%+ to unlock the next section.'
              : 'Complete Stage 2 Practice to unlock this test.'}
          </Text>
        </View>

        <Ionicons
          name={isFinalTestUnlocked ? 'chevron-forward' : 'lock-closed'}
          size={20}
          color={Theme.colors.textMuted}
        />
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  heroCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: Theme.radius.xl,
    padding: 20,
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
    marginBottom: 24,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  heroInfo: {
    flex: 1,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Theme.colors.textPrimary,
  },
  heroTitleAr: {
    fontSize: 16,
    color: Theme.colors.textSecondary,
    marginTop: 2,
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: '700',
    color: Theme.colors.primary,
    marginTop: 4,
  },
  description: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    lineHeight: 20,
    marginBottom: 16,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: Theme.colors.textSecondary,
  },
  progressPercent: {
    fontSize: 13,
    fontWeight: '700',
    color: Theme.colors.textPrimary,
  },
  flowTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Theme.colors.textPrimary,
    marginBottom: 14,
  },
  stageCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: Theme.radius.xl,
    padding: 16,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
  },
  stageCardLocked: {
    backgroundColor: '#F8FAFC',
    opacity: 0.7,
  },
  stageIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  stageDetails: {
    flex: 1,
    marginRight: 8,
  },
  stageHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  stageName: {
    fontSize: 15,
    fontWeight: '700',
    color: Theme.colors.textPrimary,
  },
  lockedText: {
    color: Theme.colors.textMuted,
  },
  stageSub: {
    fontSize: 12,
    color: Theme.colors.textSecondary,
    lineHeight: 17,
  },
  doneBadge: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: Theme.radius.sm,
  },
  doneText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#059669',
  },
  passedBadge: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: Theme.radius.sm,
  },
  passedText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#059669',
  },
  reqScoreText: {
    fontSize: 11,
    fontWeight: '700',
    color: Theme.colors.textMuted,
  },
});
