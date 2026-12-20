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
import { playFailTestSound } from '@/services/soundEffects';
import { Theme } from '@/constants/Theme';
import { getSectionGradient } from '@/constants/sectionThemes';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TestResultScreen() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{
    sectionId: string;
    score: string;
    passed: string;
    correctCount: string;
    totalQuestions: string;
    xpGained: string;
    newlyUnlocked: string;
    mistakesJson: string;
    outOfLives?: string;
  }>();

  const [sections, setSections] = useState<Section[]>([]);
  const [showMistakesModal, setShowMistakesModal] = useState(false);
  const [hasReviewedMistakes, setHasReviewedMistakes] = useState(false);

  const score = parseInt(params.score || '0', 10);
  const passed = params.passed === '1';
  const outOfLives = params.outOfLives === '1';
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
    if (!passed) {
      playFailTestSound();
    }
  }, [passed]);

  const currentSection = sections.find((s) => s.id === params.sectionId);
  const cardIndex = Math.max((currentSection?.order_index || 1) - 1, 0);
  const gradient = currentSection
    ? getSectionGradient(currentSection.color || currentSection.title, cardIndex)
    : ['#229E67', '#2BB377', '#1C8E5B'];
  const primaryColor = gradient[0];
  const darkColor = gradient[2];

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

  const handlePractice = () => {
    if (params.sectionId) {
      router.replace(`/practice/${params.sectionId}` as any);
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
    <ScrollView
      style={styles.container}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: Math.max(insets.top + 16, 40),
          paddingBottom: Math.max(insets.bottom + 24, 40),
        },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Result Hero Banner */}
      <View
        style={[
          styles.heroCard,
          passed ? styles.heroPassed : styles.heroFailed,
          Theme.shadows.md,
        ]}
      >
        <View style={[styles.iconCircle, passed ? styles.iconCirclePassed : styles.iconCircleFailed]}>
          <Ionicons
            name={passed ? 'trophy' : outOfLives ? 'heart-dislike' : 'alert-circle'}
            size={46}
            color={passed ? '#10B981' : '#EF4444'}
          />
        </View>

        <Text style={styles.sectionTitle}>{currentSection?.title || 'Section Test'}</Text>
        <Text style={styles.scoreText}>
          {correctCount} / {totalQuestions}
        </Text>

        {outOfLives ? (
          <View style={styles.outOfLivesTag}>
            <Ionicons name="heart-dislike" size={14} color="#EF4444" />
            <Text style={styles.outOfLivesTagText}>OUT OF LIVES (3 MISTAKES) • EXAM FAILED</Text>
          </View>
        ) : (
          <Text style={[styles.statusText, { color: passed ? '#065F46' : '#991B1B' }]}>
            {score}% — {passed ? 'PASSED! 🎉' : 'TRY AGAIN'}
          </Text>
        )}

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
            <Ionicons name="flag-outline" size={20} color={primaryColor} />
            <Text style={styles.statLabel}>Passing Threshold</Text>
          </View>
          <Text style={styles.statValue}>{currentSection?.passing_score || 80}%</Text>
        </View>
      </View>

      {/* 3D Tactile Action Buttons */}
      <View style={styles.actionButtons}>
        {mistakes.length > 0 && (
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleReviewMistakes}
            style={[styles.btn, styles.reviewMistakesBtn]}
          >
            <Ionicons name="eye-outline" size={18} color="#D97706" />
            <Text style={styles.reviewMistakesBtnText}>
              Review Mistakes ({mistakes.length}) {!hasReviewedMistakes && '• +10 XP'}
            </Text>
          </TouchableOpacity>
        )}

        {passed ? (
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleContinueNext}
            style={[styles.btn, styles.primaryBtn, { backgroundColor: primaryColor, borderBottomColor: darkColor }]}
          >
            <Text style={styles.primaryBtnText}>
              {nextSection ? 'Continue to Next Section' : 'Return to Journey'}
            </Text>
            <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
          </TouchableOpacity>
        ) : (
          <>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleRetry}
              style={[styles.btn, styles.primaryBtn, { backgroundColor: primaryColor, borderBottomColor: darkColor }]}
            >
              <Ionicons name="refresh" size={18} color="#FFFFFF" />
              <Text style={styles.primaryBtnText}>Retry Final Test</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handlePractice}
              style={[styles.btn, styles.practiceBtn]}
            >
              <Ionicons name="flash-outline" size={18} color="#2563EB" />
              <Text style={styles.practiceBtnText}>Practice Section Questions</Text>
            </TouchableOpacity>
          </>
        )}

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleHome}
          style={[styles.btn, styles.secondaryBtn]}
        >
          <Text style={styles.secondaryBtnText}>Back to Roadmap</Text>
        </TouchableOpacity>
      </View>

      {/* Mistakes Modal */}
      <Modal
        visible={showMistakesModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowMistakesModal(false)}
      >
        <View style={[styles.modalContainer, { paddingTop: Math.max(insets.top, 16) }]}>
          <View style={styles.modalHeader}>
            <View>
              <Text style={styles.modalTitle}>Mistake Review Notebook</Text>
              <Text style={styles.modalSub}>Study the questions you missed</Text>
            </View>
            <TouchableOpacity onPress={() => setShowMistakesModal(false)}>
              <Ionicons name="close-circle" size={28} color="#64748B" />
            </TouchableOpacity>
          </View>

          <ScrollView
            contentContainerStyle={[
              styles.modalContent,
              { paddingBottom: Math.max(insets.bottom + 20, 30) },
            ]}
            showsVerticalScrollIndicator={false}
          >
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
                  <View style={styles.explanationBox}>
                    <Ionicons name="bulb-outline" size={15} color="#D97706" />
                    <Text style={styles.mistakeExp}>{m.explanation}</Text>
                  </View>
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
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 20,
    paddingTop: 40,
    paddingBottom: 40,
  },
  heroCard: {
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1.5,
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
    width: 76,
    height: 76,
    borderRadius: 38,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
    borderBottomWidth: 3,
  },
  iconCirclePassed: {
    backgroundColor: '#D1FAE5',
    borderBottomColor: '#A7F3D0',
  },
  iconCircleFailed: {
    backgroundColor: '#FEE2E2',
    borderBottomColor: '#FCA5A5',
  },
  sectionTitle: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 15,
    color: '#64748B',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  scoreText: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 38,
    color: '#0F172A',
    marginTop: 4,
  },
  statusText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 17,
    marginTop: 4,
  },
  outOfLivesTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#FCA5A5',
    marginTop: 6,
  },
  outOfLivesTagText: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 12,
    color: '#DC2626',
    letterSpacing: 0.3,
  },
  unlockBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D1FAE5',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 14,
    marginTop: 12,
    gap: 6,
  },
  unlockText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 13,
    color: '#065F46',
  },
  xpPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 12,
    gap: 6,
  },
  xpPillText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 13,
    color: '#B45309',
  },
  breakdownCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 20,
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
    gap: 10,
  },
  statLabel: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 14,
    color: '#334155',
  },
  statValue: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    color: '#0F172A',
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
    paddingVertical: 15,
    borderRadius: 18,
    gap: 8,
    borderBottomWidth: 4,
  },
  primaryBtn: {
    backgroundColor: '#10B981',
    borderBottomColor: '#059669',
  },
  primaryBtnText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    color: '#FFFFFF',
  },
  practiceBtn: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    borderBottomWidth: 4,
    borderBottomColor: '#93C5FD',
  },
  practiceBtnText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 15,
    color: '#1D4ED8',
  },
  reviewMistakesBtn: {
    backgroundColor: '#FEF3C7',
    borderWidth: 1,
    borderColor: '#FDE68A',
    borderBottomColor: '#F59E0B',
  },
  reviewMistakesBtnText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 15,
    color: '#D97706',
  },
  secondaryBtn: {
    backgroundColor: '#F1F5F9',
    borderBottomWidth: 3,
    borderBottomColor: '#CBD5E1',
  },
  secondaryBtnText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 15,
    color: '#64748B',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  modalTitle: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 18,
    color: '#0F172A',
  },
  modalSub: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  modalContent: {
    padding: 20,
    paddingBottom: 40,
  },
  mistakeItem: {
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#EF4444',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  mistakeQ: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 15,
    color: '#0F172A',
    marginBottom: 8,
  },
  mistakeAnswerRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 4,
  },
  wrongLabel: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 13,
    color: '#991B1B',
  },
  wrongAns: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 13,
    color: '#991B1B',
    textDecorationLine: 'line-through',
  },
  correctLabel: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 13,
    color: '#065F46',
  },
  correctAns: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 13,
    color: '#065F46',
  },
  explanationBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    backgroundColor: '#FFFBEB',
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#FEF3C7',
  },
  mistakeExp: {
    flex: 1,
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 12,
    color: '#92400E',
  },
});
