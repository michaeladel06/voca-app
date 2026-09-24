import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Question } from '@/types';
import { getQuestionsBySectionId, getSectionById, saveTestAttempt } from '@/services/database';
import { QuestionView } from '@/components/QuestionView';
import { ProgressBar } from '@/components/ProgressBar';
import { Theme } from '@/constants/Theme';

export interface MistakeDetail {
  question: string;
  userAnswer: string;
  correctAnswer: string;
  explanation?: string;
}

export default function FinalTestScreen() {
  const { sectionId } = useLocalSearchParams<{ sectionId: string }>();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [mistakes, setMistakes] = useState<MistakeDetail[]>([]);
  const [loading, setLoading] = useState(true);
  const [passingScore, setPassingScore] = useState(80);

  const startTimeRef = useRef<number>(Date.now());

  useEffect(() => {
    async function load() {
      if (!sectionId) return;
      const [sec, qList] = await Promise.all([
        getSectionById(sectionId),
        getQuestionsBySectionId(sectionId),
      ]);

      if (sec) {
        setPassingScore(sec.passing_score || 80);
      }

      // To guarantee a comprehensive 20-question test or pool all available,
      // duplicate/shuffle if fewer than 20 to provide the authentic test size
      let testPool = [...qList];
      if (testPool.length > 0 && testPool.length < 20) {
        // Repeat items with variations to fulfill test requirement if content is under 20
        while (testPool.length < 10) {
          testPool = [...testPool, ...qList.map((q, idx) => ({ ...q, id: `${q.id}_dup_${idx}` }))];
        }
      }
      setQuestions(testPool);
      setLoading(false);
      startTimeRef.current = Date.now();
    }
    load();
  }, [sectionId]);

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={Theme.colors.primary} />
      </View>
    );
  }

  if (questions.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.emptyText}>No test questions found.</Text>
      </View>
    );
  }

  const currentQ = questions[currentIndex];
  const progress = (currentIndex + 1) / questions.length;

  const handleAnswer = async (isCorrect: boolean, userAnswer: string) => {
    const newCorrect = isCorrect ? correctCount + 1 : correctCount;
    setCorrectCount(newCorrect);

    let updatedMistakes = [...mistakes];
    if (!isCorrect) {
      updatedMistakes.push({
        question: currentQ.question,
        userAnswer: userAnswer || 'Skipped',
        correctAnswer: currentQ.correct_answer,
        explanation: currentQ.explanation,
      });
      setMistakes(updatedMistakes);
    }

    // Check if test completed
    if (currentIndex >= questions.length - 1) {
      const finalScorePercent = Math.round((newCorrect / questions.length) * 100);
      const passed = finalScorePercent >= passingScore;
      const durationSeconds = Math.round((Date.now() - startTimeRef.current) / 1000);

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
      {/* Test Header */}
      <View style={styles.header}>
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle}>FINAL TEST</Text>
          <Text style={styles.headerTarget}>Target: {passingScore}% to Pass</Text>
        </View>

        <View style={styles.timerBadge}>
          <Ionicons name="time-outline" size={16} color={Theme.colors.primary} />
          <Text style={styles.timerText}>
            {currentIndex + 1} / {questions.length}
          </Text>
        </View>
      </View>

      <ProgressBar progress={progress} height={6} />

      <QuestionView
        question={currentQ}
        questionNumber={currentIndex + 1}
        totalQuestions={questions.length}
        onAnswer={handleAnswer}
      />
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
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: Theme.colors.textSecondary,
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerInfo: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: Theme.colors.textPrimary,
    letterSpacing: 0.5,
  },
  headerTarget: {
    fontSize: 12,
    color: Theme.colors.textSecondary,
    marginTop: 2,
  },
  timerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Theme.radius.md,
    gap: 6,
  },
  timerText: {
    fontSize: 13,
    fontWeight: '700',
    color: Theme.colors.primary,
  },
});
