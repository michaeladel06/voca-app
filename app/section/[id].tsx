import React, { useState, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Image,
} from 'react-native';
import { useLocalSearchParams, router, useFocusEffect } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Section, Word } from '@/types';
import { getSectionById, getWordsBySectionId } from '@/services/database';
import { ProgressBar } from '@/components/ProgressBar';
import { Theme } from '@/constants/Theme';
import { getSectionTheme } from '@/constants/sectionThemes';

interface LessonNode {
  id: string;
  number: number;
  title: string;
  type: 'vocab' | 'practice' | 'test';
  icon: string;
  startIdx?: number;
  endIdx?: number;
  wordCount?: number;
  status: 'locked' | 'available' | 'completed';
}

export default function SectionDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [section, setSection] = useState<Section | null>(null);
  const [words, setWords] = useState<Word[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    if (!id) return;
    const [sec, wList] = await Promise.all([
      getSectionById(id),
      getWordsBySectionId(id),
    ]);
    setSection(sec);
    setWords(wList);
    setLoading(false);
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [id])
  );

  if (loading || !section) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Theme.colors.primary} />
      </View>
    );
  }

  // Construct Roadmap Lessons
  const lessons: LessonNode[] = [];
  const WORDS_PER_LESSON = 20;

  if (words.length > 0) {
    const generalWords = words.filter((w) => w.part_of_speech !== 'Verb');
    const verbWords = words.filter((w) => w.part_of_speech === 'Verb');

    if (generalWords.length > 0) {
      const totalVocabLessons = Math.ceil(generalWords.length / WORDS_PER_LESSON);

      for (let i = 0; i < totalVocabLessons; i++) {
        const s = i * WORDS_PER_LESSON;
        const e = Math.min((i + 1) * WORDS_PER_LESSON, generalWords.length);
        const count = e - s;

        // Completed if section words_completed >= e
        const isCompleted = (section.words_completed || 0) >= e;
        // Available if previous lesson completed or i === 0
        const isAvailable = i === 0 || (section.words_completed || 0) >= s;

        lessons.push({
          id: `lesson_vocab_${i + 1}`,
          number: i + 1,
          title: `Lesson ${i + 1}: Core Vocabulary (${s + 1} - ${e})`,
          type: 'vocab',
          icon: 'book',
          startIdx: s,
          endIdx: e,
          wordCount: count,
          status: isCompleted ? 'completed' : isAvailable ? 'available' : 'locked',
        });
      }
    }

    // If section contains Action Verbs for this situation, build a dedicated Action Verbs lesson!
    if (verbWords.length > 0) {
      const s = generalWords.length;
      const e = words.length;
      const isCompleted = (section.words_completed || 0) >= e;
      const isAvailable = generalWords.length === 0 || (section.words_completed || 0) >= s;

      lessons.push({
        id: 'lesson_action_verbs',
        number: lessons.length + 1,
        title: `Lesson ${lessons.length + 1}: Action Verbs (${verbWords.length} Verbs)`,
        type: 'vocab',
        icon: 'flash',
        startIdx: s,
        endIdx: e,
        wordCount: verbWords.length,
        status: isCompleted ? 'completed' : isAvailable ? 'available' : 'locked',
      });
    }

    // Practice Lesson
    const isPracticeCompleted = Boolean(section.practice_completed);
    const isPracticeAvailable = (section.words_completed || 0) >= Math.min(words.length, 10);
    lessons.push({
      id: 'lesson_practice',
      number: lessons.length + 1,
      title: `Lesson ${lessons.length + 1}: Interactive Practice`,
      type: 'practice',
      icon: 'barbell',
      status: isPracticeCompleted
        ? 'completed'
        : isPracticeAvailable
        ? 'available'
        : 'locked',
    });

    // Final Test Lesson
    const isTestPassed = Boolean(section.test_passed);
    const isTestAvailable = isPracticeCompleted || isTestPassed;
    lessons.push({
      id: 'lesson_test',
      number: lessons.length + 1,
      title: `Lesson ${lessons.length + 1}: Final Mastery Test`,
      type: 'test',
      icon: 'trophy',
      status: isTestPassed ? 'completed' : isTestAvailable ? 'available' : 'locked',
    });
  }

  const handleLessonPress = (lesson: LessonNode) => {
    if (lesson.status === 'locked') {
      Alert.alert(
        'Lesson Locked 🔒',
        'Complete the preceding lessons on this roadmap to unlock this stage.',
        [{ text: 'OK' }]
      );
      return;
    }

    if (lesson.type === 'vocab') {
      router.push({
        pathname: `/learn/${section.id}`,
        params: {
          start: lesson.startIdx?.toString() || '0',
          end: lesson.endIdx?.toString() || words.length.toString(),
          lessonTitle: lesson.title,
        },
      } as any);
    } else if (lesson.type === 'practice') {
      router.push(`/practice/${section.id}` as any);
    } else if (lesson.type === 'test') {
      router.push(`/test/${section.id}` as any);
    }
  };

  const completedLessons = lessons.filter((l) => l.status === 'completed').length;
  const roadmapProgress = lessons.length > 0 ? completedLessons / lessons.length : 0;

  const theme = section ? getSectionTheme(section.title, section.order_index) : null;
  const sectionBg = section?.color || theme?.color || Theme.colors.primary;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Hero Header Card */}
      <View style={[styles.heroCard, { backgroundColor: sectionBg }, Theme.shadows.md]}>
        <View style={styles.heroTop}>
          <View style={styles.heroIconWrapper}>
            {theme?.icon3dUrl ? (
              <Image
                source={{ uri: theme.icon3dUrl }}
                style={{ width: 44, height: 44 }}
                resizeMode="contain"
              />
            ) : (
              <Ionicons name="book" size={32} color="#FFFFFF" />
            )}
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.heroTitle}>{section.title}</Text>
            <Text style={styles.heroTitleAr}>{section.title_ar}</Text>
            <Text style={styles.heroMeta}>
              Section {section.order_index} • {words.length} Vocabulary Words
            </Text>
          </View>
        </View>

        {/* Progress box */}
        <View style={styles.masteryBox}>
          <View style={styles.masteryTop}>
            <Text style={styles.masteryLabel}>Roadmap Progress</Text>
            <Text style={styles.masteryPercent}>
              {Math.round(roadmapProgress * 100)}%
            </Text>
          </View>
          <ProgressBar
            progress={roadmapProgress}
            color="#FFFFFF"
            backgroundColor="rgba(255,255,255,0.3)"
            height={7}
          />
        </View>
      </View>

      {/* Roadmap Section Header */}
      <View style={styles.roadmapHeadingRow}>
        <Ionicons name="git-commit-outline" size={22} color={Theme.colors.primary} />
        <Text style={styles.roadmapHeadingText}>Section Lessons Roadmap</Text>
      </View>

      {/* Roadmap Path */}
      {words.length === 0 ? (
        <View style={[styles.blankStateCard, Theme.shadows.sm]}>
          <Ionicons name="document-text-outline" size={48} color={Theme.colors.textMuted} />
          <Text style={styles.blankTitle}>No Words in this Section Yet</Text>
          <Text style={styles.blankSub}>
            (لا توجد كلمات مضافة بعد)
          </Text>
          <Text style={styles.blankDesc}>
            This section is ready and waiting for content. You can add words to it anytime via the Admin Dashboard.
          </Text>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.push('/admin' as any)}
            style={styles.addWordsBtn}
          >
            <Ionicons name="add-circle" size={18} color="#FFFFFF" />
            <Text style={styles.addWordsBtnText}>+ Add Words in Admin Dashboard</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.roadmapList}>
          {lessons.map((lesson, idx) => {
            const isCompleted = lesson.status === 'completed';
            const isAvailable = lesson.status === 'available';
            const isLocked = lesson.status === 'locked';

            const nodeBg = isCompleted
              ? '#10B981'
              : isAvailable
              ? section.color || Theme.colors.primary
              : '#CBD5E1';

            return (
              <View key={lesson.id} style={styles.roadmapNodeContainer}>
                {/* Connecting line */}
                {idx > 0 && (
                  <View
                    style={[
                      styles.connectingLine,
                      {
                        backgroundColor: isLocked ? '#E2E8F0' : '#10B981',
                      },
                    ]}
                  />
                )}

                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={() => handleLessonPress(lesson)}
                  style={[
                    styles.lessonCard,
                    isLocked && styles.lessonCardLocked,
                    Theme.shadows.sm,
                  ]}
                >
                  {/* Circular Node Icon */}
                  <View style={[styles.nodeCircle, { backgroundColor: nodeBg }]}>
                    <Ionicons
                      name={
                        isCompleted
                          ? 'checkmark'
                          : isLocked
                          ? 'lock-closed'
                          : (lesson.icon as any)
                      }
                      size={22}
                      color="#FFFFFF"
                    />
                  </View>

                  {/* Lesson Details */}
                  <View style={styles.lessonDetails}>
                    <View style={styles.lessonTitleRow}>
                      <Text style={[styles.lessonTitle, isLocked && styles.lessonTitleLocked]}>
                        {lesson.title}
                      </Text>
                      {isCompleted && (
                        <View style={styles.statusPillCompleted}>
                          <Text style={styles.statusPillCompletedText}>Done ✓</Text>
                        </View>
                      )}
                      {isAvailable && (
                        <View style={styles.statusPillActive}>
                          <Text style={styles.statusPillActiveText}>Start ▶</Text>
                        </View>
                      )}
                    </View>

                    <Text style={styles.lessonSubtitle}>
                      {lesson.id === 'lesson_action_verbs'
                        ? `${lesson.wordCount} essential action verbs used in this situation`
                        : lesson.type === 'vocab'
                        ? `${lesson.wordCount} vocabulary items with audio & Arabic meanings`
                        : lesson.type === 'practice'
                        ? 'Reinforce words with interactive quizzes'
                        : `Final scored evaluation (80% passing target)`}
                    </Text>
                  </View>

                  <Ionicons
                    name={isLocked ? 'lock-closed' : 'chevron-forward'}
                    size={20}
                    color={Theme.colors.textMuted}
                  />
                </TouchableOpacity>
              </View>
            );
          })}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 16,
    paddingBottom: 50,
  },
  heroCard: {
    borderRadius: 28,
    padding: 22,
    marginBottom: 20,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 14,
  },
  heroIconWrapper: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.35)',
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  heroTitleAr: {
    fontSize: 15,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.85)',
    marginTop: 2,
  },
  heroMeta: {
    fontSize: 12,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.75)',
    marginTop: 4,
  },
  masteryBox: {
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
    borderRadius: 18,
    padding: 14,
  },
  masteryTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  masteryLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  masteryPercent: {
    fontSize: 12,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  roadmapHeadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  roadmapHeadingText: {
    fontSize: 18,
    fontWeight: '800',
    color: Theme.colors.textPrimary,
  },
  roadmapList: {
    width: '100%',
  },
  roadmapNodeContainer: {
    position: 'relative',
    marginBottom: 14,
  },
  connectingLine: {
    position: 'absolute',
    left: 36,
    top: -14,
    width: 4,
    height: 14,
    zIndex: 1,
  },
  lessonCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: Theme.radius.xl,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
  },
  lessonCardLocked: {
    backgroundColor: '#F8FAFC',
    opacity: 0.75,
  },
  nodeCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  lessonDetails: {
    flex: 1,
    marginRight: 8,
  },
  lessonTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  lessonTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Theme.colors.textPrimary,
    flex: 1,
  },
  lessonTitleLocked: {
    color: Theme.colors.textMuted,
  },
  statusPillCompleted: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: Theme.radius.sm,
  },
  statusPillCompletedText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#059669',
  },
  statusPillActive: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: Theme.radius.sm,
  },
  statusPillActiveText: {
    fontSize: 11,
    fontWeight: '700',
    color: Theme.colors.primary,
  },
  lessonSubtitle: {
    fontSize: 12,
    color: Theme.colors.textSecondary,
    lineHeight: 16,
  },
  blankStateCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: Theme.radius.xl,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
    marginTop: 10,
  },
  blankTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Theme.colors.textPrimary,
    marginTop: 12,
  },
  blankSub: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    marginTop: 4,
  },
  blankDesc: {
    fontSize: 13,
    color: Theme.colors.textMuted,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 18,
    marginBottom: 18,
  },
  addWordsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: Theme.radius.lg,
    gap: 8,
  },
  addWordsBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
