import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Question } from '@/types';
import { getQuestionsBySectionId, savePracticeCompleted } from '@/services/database';
import { QuestionView } from '@/components/QuestionView';
import { ProgressBar } from '@/components/ProgressBar';
import { Theme } from '@/constants/Theme';

export default function PracticeScreen() {
  const { sectionId } = useLocalSearchParams<{ sectionId: string }>();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!sectionId) return;
      const data = await getQuestionsBySectionId(sectionId);
      // Practice can use all questions available
      setQuestions(data);
      setLoading(false);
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
        <Text style={styles.emptyText}>No practice questions available for this section.</Text>
      </View>
    );
  }

  const currentQ = questions[currentIndex];
  const progress = (currentIndex + 1) / questions.length;

  const handleAnswer = async (isCorrect: boolean) => {
    const newScore = isCorrect ? score + 1 : score;
    setScore(newScore);

    // If finished all practice questions
    if (currentIndex >= questions.length - 1) {
      if (sectionId) {
        await savePracticeCompleted(sectionId);
      }
      const percent = Math.round((newScore / questions.length) * 100);

      Alert.alert(
        'Practice Completed! 🎯',
        `You scored ${newScore}/${questions.length} (${percent}%).\n\n+25 XP Earned!\nThe Final Test for this section is now unlocked!`,
        [
          {
            text: 'Review Section',
            onPress: () => router.replace(`/section/${sectionId}` as any),
          },
          {
            text: 'Take Final Test 🚀',
            onPress: () => router.replace(`/test/${sectionId}` as any),
          },
        ]
      );
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  return (
    <View style={styles.container}>
      {/* Top Progress bar */}
      <View style={styles.progressContainer}>
        <ProgressBar progress={progress} height={6} />
      </View>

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
  progressContainer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.cardBorder,
  },
});
