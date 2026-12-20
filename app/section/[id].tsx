import React, { useState, useCallback, useRef, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Image,
  Animated,
  BackHandler,
} from 'react-native';
import { useLocalSearchParams, router, useFocusEffect, Stack } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Section, Word } from '@/types';
import {
  getSectionById,
  getWordsBySectionId,
  hasSeenSectionIntro,
  markSectionIntroSeen,
} from '@/services/database';
import { ProgressBar } from '@/components/ProgressBar';
import { SectionIntroCard } from '@/components/SectionIntroCard';
import { DuolingoRoadmap } from '@/components/DuolingoRoadmap';
import { Theme } from '@/constants/Theme';
import { getSectionTheme, getSectionGradient } from '@/constants/sectionThemes';
import { chunkWordsIntoLessons } from '@/services/lessonChunker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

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
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{
    id: string;
    title?: string;
    title_ar?: string;
    description?: string;
    color?: string;
    order_index?: string;
    total_words?: string;
    words_completed?: string;
    status?: string;
  }>();

  const id = params.id;
  const [section, setSection] = useState<Section | null>(() => {
    if (params.id && params.title) {
      return {
        id: params.id,
        title: params.title,
        title_ar: params.title_ar || '',
        description: params.description || '',
        description_ar: '',
        prerequisite_section_id: null,
        difficulty: 'beginner' as const,
        icon: 'book',
        color: params.color || '#229E67',
        order_index: params.order_index ? parseInt(params.order_index, 10) : 1,
        total_words: params.total_words ? parseInt(params.total_words, 10) : 0,
        words_completed: params.words_completed ? parseInt(params.words_completed, 10) : 0,
        status: (params.status as any) || 'available',
        passing_score: 80,
      };
    }
    return null;
  });
  const [words, setWords] = useState<Word[]>([]);
  const [loading, setLoading] = useState(!section);
  const hasPriorProgress =
    (params.words_completed ? parseInt(params.words_completed, 10) > 0 : false) ||
    Boolean(params.status && params.status !== 'available' && params.status !== 'locked');

  const [showIntro, setShowIntro] = useState<boolean>(() => {
    if (!id) return false;
    if (hasSeenSectionIntro(id) || hasPriorProgress) {
      return false;
    }
    return true;
  });
  const [openedFromRoadmap, setOpenedFromRoadmap] = useState(false);
  const lastSectionIdRef = useRef(id);

  const roadmapScaleAnim = useRef(new Animated.Value(1)).current;
  const roadmapOpacityAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!id) return;
    if (lastSectionIdRef.current !== id) {
      lastSectionIdRef.current = id;
      const shouldShow = !hasSeenSectionIntro(id);
      setOpenedFromRoadmap(false);
      setShowIntro(shouldShow);
      markSectionIntroSeen(id);
    } else {
      markSectionIntroSeen(id);
    }
  }, [id]);

  const handleStartSection = () => {
    if (id) {
      markSectionIntroSeen(id);
    }
    setOpenedFromRoadmap(false);
    setShowIntro(false);
  };

  const handleExitToMain = () => {
    if (openedFromRoadmap) {
      setOpenedFromRoadmap(false);
      setShowIntro(false);
      return;
    }
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)');
    }
  };

  useEffect(() => {
    if (!showIntro) return;
    const backAction = () => {
      handleExitToMain();
      return true;
    };
    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);
    return () => backHandler.remove();
  }, [showIntro, openedFromRoadmap]);

  const loadData = async () => {
    if (!id) return;
    const [sec, wList] = await Promise.all([
      getSectionById(id),
      getWordsBySectionId(id),
    ]);
    if (sec) {
      setSection(sec);
      if ((sec.words_completed || 0) > 0 || sec.practice_completed || sec.test_passed) {
        markSectionIntroSeen(id);
      }
    }
    if (wList) setWords(wList);
    setLoading(false);
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [id])
  );

  if (!section) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Theme.colors.primary} />
      </View>
    );
  }

  // Construct Roadmap Lessons
  const lessons: LessonNode[] = [];

  if (words.length > 0) {
    // 10 words per lesson rule (with >= 5 remainder becoming its own lesson, < 5 added to previous lesson)
    const chunks = chunkWordsIntoLessons(words.length);

    chunks.forEach((chunk, i) => {
      const s = chunk.startIdx;
      const e = chunk.endIdx;
      const count = chunk.wordCount;

      // Completed if section words_completed >= e
      const isCompleted = (section.words_completed || 0) >= e;
      // Available if previous lesson completed or i === 0
      const isAvailable = i === 0 || (section.words_completed || 0) >= s;

      lessons.push({
        id: `lesson_vocab_${i + 1}`,
        number: i + 1,
        title: `Lesson ${i + 1}: Vocabulary (${s + 1} - ${e})`,
        type: 'vocab',
        icon: 'book',
        startIdx: s,
        endIdx: e,
        wordCount: count,
        status: isCompleted ? 'completed' : isAvailable ? 'available' : 'locked',
      });
    });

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

  const cardIndex = Math.max((section?.order_index || 1) - 1, 0);
  const theme = section ? getSectionTheme(section.title, cardIndex) : null;
  const gradient: [string, string, string] = section
    ? getSectionGradient(section.color || section.title, cardIndex)
    : ['#229E67', '#2BB377', '#1C8E5B'];
  const bottomColor = gradient[2] || gradient[0];
  const sectionBg = gradient[0] || section?.color || theme?.color || Theme.colors.primary;

  return (
    <View style={{ flex: 1, backgroundColor: showIntro ? bottomColor : '#F8FAFC' }}>
      <Stack.Screen
        options={{
          headerShown: false,
          contentStyle: { backgroundColor: showIntro ? bottomColor : '#F8FAFC' },
        }}
      />
      {showIntro && section ? (
        <SectionIntroCard
          section={section}
          gradient={gradient}
          wordCount={words.length || section.total_words || 0}
          lessonCount={lessons.length || Math.max(Math.ceil((section.total_words || 20) / 20) + 2, 3)}
          onStartSection={handleStartSection}
          onClose={handleExitToMain}
        />
      ) : (
        <Animated.View
          style={{
            flex: 1,
            opacity: roadmapOpacityAnim,
            transform: [{ scale: roadmapScaleAnim }],
          }}
        >
          <ScrollView
            style={styles.container}
            contentContainerStyle={[
          styles.content,
          {
            paddingTop: Math.max(insets.top + 10, 20),
            paddingBottom: Math.max(insets.bottom + 24, 40),
          },
        ]}
      >
        {/* Hero Header Card with Authentic Section Card Gradient */}
        <View style={[styles.heroCardContainer, Theme.shadows.md]}>
          <LinearGradient
            colors={gradient}
            locations={[0, 0.5, 1]}
            start={{ x: 0.1, y: 0.1 }}
            end={{ x: 0.9, y: 0.9 }}
            style={styles.heroGradientBg}
          >
            {/* Top Specular Light Sheen Highlight */}
            <LinearGradient
              colors={['rgba(255, 255, 255, 0.22)', 'rgba(255, 255, 255, 0.03)', 'transparent']}
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 1 }}
              style={StyleSheet.absoluteFill}
              pointerEvents="none"
            />

            <View style={styles.heroTop}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => router.back()}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                style={styles.heroBackBtn}
              >
                <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  setOpenedFromRoadmap(true);
                  setShowIntro(true);
                }}
                style={styles.heroIconWrapper}
              >
                {theme?.iconSource || theme?.icon3dUrl ? (
                  <Image
                    source={theme.iconSource || { uri: theme.icon3dUrl }}
                    style={{ width: 44, height: 44 }}
                    resizeMode="contain"
                  />
                ) : (
                  <Ionicons name="book" size={32} color="#FFFFFF" />
                )}
              </TouchableOpacity>
              <View style={{ flex: 1 }}>
                <Text style={styles.heroTitle}>{section.title}</Text>
                <Text style={styles.heroTitleAr}>{section.title_ar}</Text>
                <Text style={styles.heroMeta}>
                  Section {section.order_index} • {words.length} Vocabulary Words
                </Text>
              </View>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  setOpenedFromRoadmap(true);
                  setShowIntro(true);
                }}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                style={{ padding: 6, borderRadius: 16, backgroundColor: 'rgba(255, 255, 255, 0.2)' }}
              >
                <Ionicons name="information-circle-outline" size={22} color="#FFFFFF" />
              </TouchableOpacity>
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
          </LinearGradient>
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
        <DuolingoRoadmap
          lessons={lessons}
          themeColor={sectionBg}
          gradient={gradient}
          mascotSource={theme?.iconSource || (theme?.icon3dUrl ? { uri: theme.icon3dUrl } : undefined)}
          onLessonPress={handleLessonPress}
        />
      )}
        </ScrollView>
      </Animated.View>
    )}
  </View>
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
  heroCardContainer: {
    borderRadius: 28,
    marginBottom: 20,
    overflow: 'hidden',
  },
  heroGradientBg: {
    padding: 22,
    borderRadius: 28,
    position: 'relative',
    overflow: 'hidden',
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  heroBackBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    alignItems: 'center',
    justifyContent: 'center',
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
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  heroTitleAr: {
    fontFamily: 'Cairo-Bold',
    fontSize: 16,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.95)',
    marginTop: 2,
    writingDirection: 'rtl',
  },
  heroMeta: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 12,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.8)',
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
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  masteryPercent: {
    fontFamily: 'PlusJakartaSans-Bold',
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
    fontFamily: 'PlusJakartaSans-Bold',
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
    fontFamily: 'PlusJakartaSans-Bold',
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
    fontFamily: 'PlusJakartaSans-Bold',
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
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 11,
    fontWeight: '700',
    color: Theme.colors.primary,
  },
  lessonSubtitle: {
    fontFamily: 'PlusJakartaSans-Medium',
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
