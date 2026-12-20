import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { useLocalSearchParams, router, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Question, Section } from '@/types';
import { getQuestionsBySectionId, getSectionById, getWordsBySectionId, savePracticeCompleted } from '@/services/database';
import { QuestionView } from '@/components/QuestionView';
import { Theme } from '@/constants/Theme';
import { getSectionTheme, getSectionGradient } from '@/constants/sectionThemes';
import { playCorrectQuestionSound } from '@/services/soundEffects';
import { generate25Questions } from '@/services/questionGenerator';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function PracticeScreen() {
  const insets = useSafeAreaInsets();
  const { sectionId } = useLocalSearchParams<{ sectionId: string }>();

  const [questions, setQuestions] = useState<Question[]>([]);
  const [section, setSection] = useState<Section | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showCompletionModal, setShowCompletionModal] = useState(false);

  useEffect(() => {
    async function load() {
      if (!sectionId) return;
      const [sec, data, words] = await Promise.all([
        getSectionById(sectionId),
        getQuestionsBySectionId(sectionId),
        getWordsBySectionId(sectionId),
      ]);
      if (sec) {
        setSection(sec);
      }
      const pool = generate25Questions(sectionId, words, data);
      setQuestions(pool);
      setLoading(false);
    }
    load();
  }, [sectionId]);

  const cardIndex = Math.max((section?.order_index || 1) - 1, 0);
  const gradient: [string, string, string] = section
    ? getSectionGradient(section.color || section.title, cardIndex)
    : ['#3B82F6', '#60A5FA', '#1D4ED8'];
  const primaryColor = gradient[0];
  const darkColor = gradient[2];

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={primaryColor} />
      </View>
    );
  }

  if (questions.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <Ionicons name="school-outline" size={56} color={Theme.colors.textMuted} />
        <Text style={styles.emptyTitle}>No Practice Questions</Text>
        <Text style={styles.emptyText}>There are no practice questions available for this section yet.</Text>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => router.back()}
          style={[styles.backHomeBtn, { backgroundColor: primaryColor, borderBottomColor: darkColor }]}
        >
          <Text style={styles.backHomeBtnText}>Back to Roadmap</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const currentQ = questions[currentIndex];
  const progressPercent = Math.min(100, Math.round(((currentIndex + 1) / questions.length) * 100));

  const handleExitConfirm = () => {
    Alert.alert(
      'Quit Practice? 💡',
      'You can always return to practice these questions anytime to prepare for the Final Test.',
      [
        { text: 'Keep Practicing', style: 'cancel' },
        { text: 'Exit', style: 'destructive', onPress: () => router.back() },
      ]
    );
  };

  const handleAnswer = async (isCorrect: boolean) => {
    const newScore = isCorrect ? score + 1 : score;
    setScore(newScore);

    if (currentIndex >= questions.length - 1) {
      if (sectionId) {
        await savePracticeCompleted(sectionId);
      }
      playCorrectQuestionSound();
      setShowCompletionModal(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const percent = Math.round((score / questions.length) * 100);

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Top Header with 3D Back, Badge, and Duolingo-style Progress */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top + 8, 16) }]}>
        <View style={styles.headerTopRow}>
          {/* 3D Round Back Button */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleExitConfirm}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            style={styles.backBtn}
          >
            <Ionicons name="close" size={22} color="#0F172A" />
          </TouchableOpacity>

          {/* Title & Target */}
          <View style={styles.headerTitleCol}>
            <Text style={styles.headerTitle}>PRACTICE SESSION</Text>
            <Text style={styles.headerTarget}>
              Question {currentIndex + 1} of {questions.length} • {section?.title || 'Practice'}
            </Text>
          </View>

          {/* Practice Badge Capsule */}
          <View style={[styles.practiceBadge, { backgroundColor: primaryColor + '15', borderColor: primaryColor + '30' }]}>
            <Ionicons name="flash" size={14} color={primaryColor} />
            <Text style={[styles.practiceBadgeText, { color: primaryColor }]}>PRACTICE</Text>
          </View>
        </View>

        {/* Tactile Rounded Progress Track with Specular Sheen */}
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${progressPercent}%`,
                backgroundColor: primaryColor,
              },
            ]}
          >
            <View style={styles.progressSheen} />
          </View>
        </View>
      </View>

      <QuestionView
        question={currentQ}
        questionNumber={currentIndex + 1}
        totalQuestions={questions.length}
        themeColor={primaryColor}
        darkColor={darkColor}
        onAnswer={handleAnswer}
      />

      {/* Completion Celebration Modal */}
      <Modal
        visible={showCompletionModal}
        transparent
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, Theme.shadows.lg]}>
            <View style={[styles.modalIconCircle, { backgroundColor: primaryColor + '15' }]}>
              <Ionicons name="trophy" size={44} color={primaryColor} />
            </View>

            <Text style={styles.modalTitle}>Practice Complete! 🎯</Text>
            <Text style={styles.modalSubtitle}>
              You scored {score} / {questions.length} ({percent}%)
            </Text>

            <View style={styles.xpRewardPill}>
              <Ionicons name="sparkles" size={16} color="#B45309" />
              <Text style={styles.xpRewardText}>+25 XP Earned • Final Test Unlocked!</Text>
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity
                activeOpacity={0.85}
                style={[
                  styles.tactileBtn,
                  { backgroundColor: primaryColor, borderBottomColor: darkColor },
                ]}
                onPress={() => {
                  setShowCompletionModal(false);
                  router.replace(`/test/${sectionId}` as any);
                }}
              >
                <Text style={styles.tactileBtnText}>Take Final Test 🚀</Text>
                <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.85}
                style={styles.tactileOutlineBtn}
                onPress={() => {
                  setShowCompletionModal(false);
                  router.replace(`/section/${sectionId}` as any);
                }}
              >
                <Text style={styles.tactileOutlineBtnText}>Review Section</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 12,
  },
  emptyTitle: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 20,
    color: '#0F172A',
  },
  emptyText: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
  },
  backHomeBtn: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 18,
    borderBottomWidth: 4,
    marginTop: 8,
  },
  backHomeBtnText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 14,
    color: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 18,
    paddingBottom: 14,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
    zIndex: 10,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: '#CBD5E1',
  },
  headerTitleCol: {
    flex: 1,
    paddingHorizontal: 12,
  },
  headerTitle: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 14,
    color: '#0F172A',
    letterSpacing: 0.6,
  },
  headerTarget: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 11,
    color: '#64748B',
    marginTop: 1,
  },
  practiceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    borderWidth: 1,
  },
  practiceBadgeText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 11,
    letterSpacing: 0.5,
  },
  progressTrack: {
    height: 10,
    backgroundColor: '#E2E8F0',
    borderRadius: 10,
    overflow: 'hidden',
    position: 'relative',
  },
  progressFill: {
    height: '100%',
    borderRadius: 10,
    position: 'relative',
  },
  progressSheen: {
    position: 'absolute',
    top: 1,
    left: 2,
    right: 2,
    height: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.45)',
    borderRadius: 3,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalCard: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  modalIconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 22,
    color: '#0F172A',
    textAlign: 'center',
  },
  modalSubtitle: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 15,
    color: '#64748B',
    marginTop: 6,
    textAlign: 'center',
  },
  xpRewardPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 16,
    marginBottom: 24,
  },
  xpRewardText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 13,
    color: '#B45309',
  },
  modalActions: {
    width: '100%',
    gap: 10,
  },
  tactileBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    width: '100%',
    paddingVertical: 14,
    borderRadius: 18,
    borderBottomWidth: 4,
  },
  tactileBtnText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 15,
    color: '#FFFFFF',
  },
  tactileOutlineBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    paddingVertical: 12,
    borderRadius: 18,
    backgroundColor: '#F1F5F9',
    borderBottomWidth: 3,
    borderBottomColor: '#CBD5E1',
  },
  tactileOutlineBtnText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 14,
    color: '#475569',
  },
});
