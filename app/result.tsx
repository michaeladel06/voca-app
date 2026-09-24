import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Section } from '@/types';
import { getSections, addXp } from '@/services/database';
import { MistakeDetail } from './test/[sectionId]';
import { Theme } from '@/constants/Theme';

export default function TestResultScreen() {
  const params = useLocalSearchParams<{
    sectionId: string;
    score: string;
    passed: string;
    correctCount: string;
    totalQuestions: string;
    xpGained: string;
    newlyUnlocked: string;
    mistakesJson: string;
  }>();

  const [sections, setSections] = useState<Section[]>([]);
  const [showMistakesModal, setShowMistakesModal] = useState(false);
  const [hasReviewedMistakes, setHasReviewedMistakes] = useState(false);

  const score = parseInt(params.score || '0', 10);
  const passed = params.passed === '1';
  const correctCount = parseInt(params.correctCount || '0', 10);
  const totalQuestions = parseInt(params.totalQuestions || '0', 10);
  const wrongCount = totalQuestions - correctCount;
  const xpGained = parseInt(params.xpGained || '0', 10);
  const newlyUnlocked = params.newlyUnlocked === '1';

  let mistakes: MistakeDetail[] = [];
  try {
    if (params.mistakesJson) {
      mistakes = JSON.parse(params.mistakesJson);
    }
  } catch (e) {
    // fallback
  }

  useEffect(() => {
    async function load() {
      const list = await getSections();
      setSections(list);
    }
    load();
  }, []);

  const currentSection = sections.find((s) => s.id === params.sectionId);
  // Find next section in order
  const nextSection = currentSection
    ? sections.find((s) => s.order_index === currentSection.order_index + 1)
    : null;

  const handleReviewMistakes = async () => {
    setShowMistakesModal(true);
    if (!hasReviewedMistakes && mistakes.length > 0) {
      await addXp(10); // Reward +10 XP for reviewing mistakes per Section 11 of PRD
      setHasReviewedMistakes(true);
    }
  };

  const handleContinueNext = () => {
    if (nextSection) {
      router.replace(`/section/${nextSection.id}` as any);
    } else {
      router.replace('/(tabs)');
    }
  };

  const handleRetry = () => {
    if (params.sectionId) {
      router.replace(`/test/${params.sectionId}` as any);
    }
  };

  const handleHome = () => {
    router.replace('/(tabs)');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Result Hero Banner */}
      <View
        style={[
          styles.heroCard,
          passed ? styles.heroPassed : styles.heroFailed,
          Theme.shadows.lg,
        ]}
      >
        <View style={styles.iconCircle}>
          <Ionicons
            name={passed ? 'trophy' : 'alert-circle'}
            size={50}
            color={passed ? '#10B981' : '#EF4444'}
          />
        </View>

        <Text style={styles.sectionTitle}>{currentSection?.title || 'Section Test'}</Text>
        <Text style={styles.scoreText}>
          {correctCount} / {totalQuestions}
        </Text>
        <Text style={[styles.statusText, { color: passed ? '#065F46' : '#991B1B' }]}>
          {score}% — {passed ? 'PASSED! 🎉' : 'TRY AGAIN'}
        </Text>

        {passed && newlyUnlocked && nextSection && (
          <View style={styles.unlockBanner}>
            <Ionicons name="lock-open" size={16} color="#059669" />
            <Text style={styles.unlockText}>
              "{nextSection.title}" is now unlocked!
            </Text>
          </View>
        )}

        <View style={styles.xpPill}>
          <Ionicons name="star" size={16} color="#B45309" />
          <Text style={styles.xpPillText}>+{xpGained} XP Earned</Text>
        </View>
      </View>

      {/* Breakdown Card */}
      <View style={[styles.breakdownCard, Theme.shadows.sm]}>
        <View style={styles.statRow}>
          <View style={styles.statLeft}>
            <Ionicons name="checkmark-circle" size={20} color="#10B981" />
            <Text style={styles.statLabel}>Correct Answers</Text>
          </View>
          <Text style={[styles.statValue, { color: '#10B981' }]}>{correctCount}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.statRow}>
          <View style={styles.statLeft}>
            <Ionicons name="close-circle" size={20} color="#EF4444" />
            <Text style={styles.statLabel}>Wrong Answers</Text>
          </View>
          <Text style={[styles.statValue, { color: '#EF4444' }]}>{wrongCount}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.statRow}>
          <View style={styles.statLeft}>
            <Ionicons name="flag-outline" size={20} color={Theme.colors.primary} />
            <Text style={styles.statLabel}>Required Passing Score</Text>
          </View>
          <Text style={styles.statValue}>{currentSection?.passing_score || 80}%</Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        {mistakes.length > 0 && (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleReviewMistakes}
            style={[styles.btn, styles.reviewMistakesBtn]}
          >
            <Ionicons name="eye-outline" size={18} color="#D97706" />
            <Text style={styles.reviewMistakesBtnText}>
              Review Mistakes ({mistakes.length}) {!hasReviewedMistakes && '+10 XP'}
            </Text>
          </TouchableOpacity>
        )}

        {passed ? (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleContinueNext}
            style={[styles.btn, styles.primaryBtn]}
          >
            <Text style={styles.primaryBtnText}>
              {nextSection ? 'Continue to Next Section' : 'Return to Journey'}
            </Text>
            <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleRetry}
            style={[styles.btn, styles.primaryBtn, { backgroundColor: Theme.colors.primary }]}
          >
            <Ionicons name="refresh" size={18} color="#FFFFFF" />
            <Text style={styles.primaryBtnText}>Retry Final Test</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={handleHome}
          style={[styles.btn, styles.secondaryBtn]}
        >
          <Text style={styles.secondaryBtnText}>Back to Home Roadmap</Text>
        </TouchableOpacity>
      </View>

      {/* Mistakes Modal */}
      <Modal
        visible={showMistakesModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowMistakesModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Mistake Review Notebook</Text>
            <TouchableOpacity onPress={() => setShowMistakesModal(false)}>
              <Ionicons name="close-circle" size={26} color={Theme.colors.textMuted} />
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.modalContent}>
            {mistakes.map((m, idx) => (
              <View key={idx} style={styles.mistakeItem}>
                <Text style={styles.mistakeQ}>
                  {idx + 1}. {m.question}
                </Text>

                <View style={styles.mistakeAnswerRow}>
                  <Text style={styles.wrongLabel}>Your Answer: </Text>
                  <Text style={styles.wrongAns}>{m.userAnswer}</Text>
                </View>

                <View style={styles.mistakeAnswerRow}>
                  <Text style={styles.correctLabel}>Correct Answer: </Text>
                  <Text style={styles.correctAns}>{m.correctAnswer}</Text>
                </View>

                {m.explanation && (
                  <Text style={styles.mistakeExp}>💡 {m.explanation}</Text>
                )}
              </View>
            ))}
          </ScrollView>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  content: {
    padding: 20,
    paddingTop: 40,
    paddingBottom: 40,
  },
  heroCard: {
    borderRadius: Theme.radius.xl,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
  },
  heroPassed: {
    backgroundColor: '#ECFDF5',
    borderColor: '#A7F3D0',
  },
  heroFailed: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FECACA',
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Theme.colors.textSecondary,
  },
  scoreText: {
    fontSize: 36,
    fontWeight: '900',
    color: Theme.colors.textPrimary,
    marginTop: 4,
  },
  statusText: {
    fontSize: 18,
    fontWeight: '800',
    marginTop: 4,
  },
  unlockBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D1FAE5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Theme.radius.md,
    marginTop: 12,
    gap: 6,
  },
  unlockText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#065F46',
  },
  xpPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Theme.radius.full,
    marginTop: 12,
    gap: 6,
  },
  xpPillText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#B45309',
  },
  breakdownCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: Theme.radius.xl,
    padding: 18,
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
    marginBottom: 24,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },
  statLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Theme.colors.textPrimary,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '800',
    color: Theme.colors.textPrimary,
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 8,
  },
  actionButtons: {
    gap: 12,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: Theme.radius.lg,
    gap: 8,
  },
  primaryBtn: {
    backgroundColor: '#10B981',
  },
  primaryBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  reviewMistakesBtn: {
    backgroundColor: '#FEF3C7',
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  reviewMistakesBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#D97706',
  },
  secondaryBtn: {
    backgroundColor: '#F1F5F9',
  },
  secondaryBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: Theme.colors.textSecondary,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.cardBorder,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Theme.colors.textPrimary,
  },
  modalContent: {
    padding: 20,
    paddingBottom: 40,
  },
  mistakeItem: {
    backgroundColor: '#F8FAFC',
    borderRadius: Theme.radius.lg,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#EF4444',
  },
  mistakeQ: {
    fontSize: 15,
    fontWeight: '700',
    color: Theme.colors.textPrimary,
    marginBottom: 8,
  },
  mistakeAnswerRow: {
    flexDirection: 'row',
    marginTop: 4,
  },
  wrongLabel: {
    fontSize: 13,
    color: '#991B1B',
    fontWeight: '600',
  },
  wrongAns: {
    fontSize: 13,
    color: '#991B1B',
    textDecorationLine: 'line-through',
  },
  correctLabel: {
    fontSize: 13,
    color: '#065F46',
    fontWeight: '600',
  },
  correctAns: {
    fontSize: 13,
    color: '#065F46',
    fontWeight: '700',
  },
  mistakeExp: {
    fontSize: 12,
    color: Theme.colors.textSecondary,
    marginTop: 8,
    fontStyle: 'italic',
  },
});
