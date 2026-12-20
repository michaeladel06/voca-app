import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { useLocalSearchParams, router, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Question, Section } from '@/types';
import { getQuestionsBySectionId, getSectionById, getWordsBySectionId, saveTestAttempt } from '@/services/database';
import { QuestionView } from '@/components/QuestionView';
import { Theme } from '@/constants/Theme';
import { getSectionTheme, getSectionGradient } from '@/constants/sectionThemes';
import { playFailTestSound } from '@/services/soundEffects';
import { generate25Questions } from '@/services/questionGenerator';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export interface MistakeDetail {
  question: string;
  userAnswer: string;
  correctAnswer: string;
  explanation?: string;
}

export default function FinalTestScreen() {
  const insets = useSafeAreaInsets();
  const { sectionId } = useLocalSearchParams<{ sectionId: string }>();

  const [questions, setQuestions] = useState<Question[]>([]);
  const [section, setSection] = useState<Section | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [mistakes, setMistakes] = useState<MistakeDetail[]>([]);
  const [loading, setLoading] = useState(true);
  const [passingScore, setPassingScore] = useState(80);

  // Duolingo 3 Lives / 3 Tries rule
  const [lives, setLives] = useState(3);

  const startTimeRef = useRef<number>(Date.now());

  useEffect(() => {
    async function load() {
      if (!sectionId) return;
      const [sec, qList, words] = await Promise.all([
        getSectionById(sectionId),
        getQuestionsBySectionId(sectionId),
        getWordsBySectionId(sectionId),
      ]);

      if (sec) {
        setSection(sec);
        setPassingScore(sec.passing_score || 80);
      }

      // Generate exactly 25 diverse questions without duplicating words
      const testPool = generate25Questions(sectionId, words, qList);
      setQuestions(testPool);
      setLoading(false);
      startTimeRef.current = Date.now();
    }
    load();
  }, [sectionId]);

  const cardIndex = Math.max((section?.order_index || 1) - 1, 0);
  const theme = section ? getSectionTheme(section.title, cardIndex) : null;
  const gradient: [string, string, string] = section
    ? getSectionGradient(section.color || section.title, cardIndex)
    : ['#229E67', '#2BB377', '#1C8E5B'];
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
        <Ionicons name="alert-circle-outline" size={56} color={Theme.colors.textMuted} />
        <Text style={styles.emptyTitle}>No Questions Found</Text>
        <Text style={styles.emptyText}>There are no test questions added to this section yet.</Text>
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
      'Quit Final Test? ⚠️',
      'If you exit now, this test attempt will be cancelled and progress lost.',
      [
        { text: 'Keep Going', style: 'cancel' },
        { text: 'Exit Test', style: 'destructive', onPress: () => router.back() },
      ]
    );
  };

  const handleAnswer = async (isCorrect: boolean, userAnswer: string) => {
    const newCorrect = isCorrect ? correctCount + 1 : correctCount;
    setCorrectCount(newCorrect);

    let updatedMistakes = [...mistakes];
    let currentLives = lives;

    if (!isCorrect) {
      currentLives = lives - 1;
      setLives(currentLives);

      updatedMistakes.push({
        question: currentQ.question,
        userAnswer: userAnswer || 'Skipped',
        correctAnswer: currentQ.correct_answer,
        explanation: currentQ.explanation,
      });
      setMistakes(updatedMistakes);
    }

    // CHECK IF 3 WRONG ANSWERS HIT -> WHOLE EXAM FAILS
    if (currentLives <= 0) {
      playFailTestSound();

      const finalScorePercent = Math.round((newCorrect / questions.length) * 100);
      const durationSeconds = Math.round((Date.now() - startTimeRef.current) / 1000);

      if (sectionId) {
        await saveTestAttempt(
          sectionId,
          finalScorePercent,
          false,
          JSON.stringify({
            durationSeconds,
            totalQuestions: questions.length,
            correctCount: newCorrect,
            mistakes: updatedMistakes,
            failedByLives: true,
          })
        );
      }

      Alert.alert(
        'Exam Failed 💔',
        'You made 3 mistakes and ran out of tries! Review the section lessons and try again.',
        [
          {
            text: 'View Results',
            onPress: () => {
              router.replace({
                pathname: '/result',
                params: {
                  sectionId,
                  score: finalScorePercent.toString(),
                  passed: '0',
                  correctCount: newCorrect.toString(),
                  totalQuestions: questions.length.toString(),
                  xpGained: '0',
                  newlyUnlocked: '0',
                  mistakesJson: JSON.stringify(updatedMistakes),
                  outOfLives: '1',
                },
              } as any);
            },
          },
        ]
      );
      return;
    }

    // Check if test completed naturally
    if (currentIndex >= questions.length - 1) {
      const finalScorePercent = Math.round((newCorrect / questions.length) * 100);
      const passed = finalScorePercent >= passingScore;
      const durationSeconds = Math.round((Date.now() - startTimeRef.current) / 1000);

      if (!passed) {
        playFailTestSound();
      }

      if (sectionId) {
        const result = await saveTestAttempt(
          sectionId,
          finalScorePercent,
          passed,
          JSON.stringify({
            durationSeconds,
            totalQuestions: questions.length,
            correctCount: newCorrect,
            mistakes: updatedMistakes,
          })
        );

        // Navigate to Test Result Screen
        router.replace({
          pathname: '/result',
          params: {
            sectionId,
            score: finalScorePercent.toString(),
            passed: passed ? '1' : '0',
            correctCount: newCorrect.toString(),
            totalQuestions: questions.length.toString(),
            xpGained: result.xpGained.toString(),
            newlyUnlocked: result.newlyUnlocked ? '1' : '0',
            mistakesJson: JSON.stringify(updatedMistakes),
          },
        } as any);
      }
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Top Header with 3D Back, Hearts, and Progress */}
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
            <Text style={styles.headerTitle}>FINAL TEST</Text>
            <Text style={styles.headerTarget}>
              Question {currentIndex + 1} of {questions.length} • Target {passingScore}%
            </Text>
          </View>

          {/* 3 Hearts / 3 Tries Tactile Capsule */}
          <View style={styles.heartsCapsule}>
            {[1, 2, 3].map((heartIndex) => {
              const isAlive = heartIndex <= lives;
              return (
                <Ionicons
                  key={heartIndex}
                  name={isAlive ? 'heart' : 'heart-outline'}
                  size={18}
                  color={isAlive ? '#EF4444' : '#CBD5E1'}
                  style={{ marginHorizontal: 1 }}
                />
              );
            })}
            <Text style={[styles.heartsText, lives === 1 && { color: '#EF4444' }]}>
              {lives}
            </Text>
          </View>
        </View>

        {/* Tactile Rounded Progress Track */}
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
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
    gap: 12,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderBottomWidth: 3,
    borderBottomColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitleCol: {
    flex: 1,
  },
  headerTitle: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 15,
    color: '#0F172A',
    letterSpacing: 0.2,
  },
  headerTarget: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  heartsCapsule: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    borderBottomWidth: 2,
    borderBottomColor: '#EF4444',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 16,
    gap: 4,
  },
  heartsText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 13,
    color: '#DC2626',
    marginLeft: 2,
  },
  progressTrack: {
    height: 10,
    borderRadius: 5,
    backgroundColor: '#E2E8F0',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 5,
    position: 'relative',
  },
  progressSheen: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.45)',
  },
});
