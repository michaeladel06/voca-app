import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  ScrollView,
  Animated,
} from 'react-native';
import { useLocalSearchParams, router, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Word, WordStatus, Section } from '@/types';
import {
  getWordsBySectionId,
  getSectionById,
  updateWordStatus,
  markWordsCompleted,
} from '@/services/database';
import { VocabCard } from '@/components/VocabCard';
import { Theme } from '@/constants/Theme';
import { getSectionTheme, getSectionGradient } from '@/constants/sectionThemes';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function LearnVocabScreen() {
  const insets = useSafeAreaInsets();
  const { sectionId, start, end, lessonTitle } = useLocalSearchParams<{
    sectionId: string;
    start?: string;
    end?: string;
    lessonTitle?: string;
  }>();

  const [words, setWords] = useState<Word[]>([]);
  const [section, setSection] = useState<Section | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  // Card slide transition animation
  const cardFadeAnim = useState(new Animated.Value(1))[0];
  const cardSlideAnim = useState(new Animated.Value(0))[0];

  useEffect(() => {
    async function load() {
      if (!sectionId) return;
      const [data, sec] = await Promise.all([
        getWordsBySectionId(sectionId),
        getSectionById(sectionId),
      ]);
      if (sec) setSection(sec);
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

  const cardIndex = Math.max((section?.order_index || 1) - 1, 0);
  const theme = section ? getSectionTheme(section.title, cardIndex) : null;
  const gradient: [string, string, string] = section
    ? getSectionGradient(section.color || section.title, cardIndex)
    : ['#229E67', '#2BB377', '#1C8E5B'];
  const primaryColor = gradient[0];
  const darkColor = gradient[2];

  const animateCardTransition = (callback: () => void) => {
    Animated.parallel([
      Animated.timing(cardFadeAnim, {
        toValue: 0,
        duration: 120,
        useNativeDriver: true,
      }),
      Animated.timing(cardSlideAnim, {
        toValue: -15,
        duration: 120,
        useNativeDriver: true,
      }),
    ]).start(() => {
      callback();
      cardSlideAnim.setValue(15);
      Animated.parallel([
        Animated.timing(cardFadeAnim, {
          toValue: 1,
          duration: 180,
          useNativeDriver: true,
        }),
        Animated.spring(cardSlideAnim, {
          toValue: 0,
          speed: 20,
          bounciness: 4,
          useNativeDriver: true,
        }),
      ]).start();
    });
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={primaryColor} />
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
          activeOpacity={0.85}
          onPress={() => router.push('/admin' as any)}
          style={[styles.addWordBtn, { backgroundColor: primaryColor, borderBottomColor: darkColor }]}
        >
          <Ionicons name="add-circle-outline" size={18} color="#FFFFFF" />
          <Text style={styles.addWordBtnText}>Add Words in Admin</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const currentWord = words[currentIndex];
  const progressPercent = Math.min(100, Math.round(((currentIndex + 1) / words.length) * 100));

  const handleStatusChange = async (status: WordStatus) => {
    await updateWordStatus(currentWord.id, status);

    // If last word in this lesson
    if (currentIndex >= words.length - 1) {
      if (sectionId) {
        const completedCount = end !== undefined ? parseInt(end, 10) : words.length;
        await markWordsCompleted(sectionId, completedCount);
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
      animateCardTransition(() => {
        setCurrentIndex((prev) => prev + 1);
      });
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      animateCardTransition(() => {
        setCurrentIndex((prev) => prev - 1);
      });
    }
  };

  const handleNext = () => {
    if (currentIndex < words.length - 1) {
      animateCardTransition(() => {
        setCurrentIndex((prev) => prev + 1);
      });
    }
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      {/* Top Header with Duolingo-style Progress Track */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top + 8, 16) }]}>
        <View style={styles.headerTopRow}>
          {/* 3D Round Back Button */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.back()}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            style={styles.backBtn}
          >
            <Ionicons name="arrow-back" size={20} color="#0F172A" />
          </TouchableOpacity>

          {/* Title & Counter */}
          <View style={styles.headerTitleCol}>
            <Text style={styles.headerLessonTitle} numberOfLines={1}>
              {lessonTitle || section?.title || 'Vocabulary'}
            </Text>
            <Text style={styles.headerCounterText}>
              Word {currentIndex + 1} of {words.length}
            </Text>
          </View>

          {/* 3D Golden XP Pill */}
          <View style={styles.xpBonusPill}>
            <Ionicons name="star" size={14} color="#D97706" />
            <Text style={styles.xpBonusText}>+5 XP</Text>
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
            {/* Top Sheen */}
            <View style={styles.progressSheen} />
          </View>
        </View>
      </View>

      {/* Main Flashcard View */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={[
            styles.cardWrapper,
            {
              opacity: cardFadeAnim,
              transform: [{ translateY: cardSlideAnim }],
            },
          ]}
        >
          <VocabCard
            word={currentWord}
            themeColor={primaryColor}
            darkColor={darkColor}
            onStatusChange={handleStatusChange}
          />
        </Animated.View>
      </ScrollView>

      {/* Modern 3D Navigation Footer */}
      <View style={[styles.footerNav, { paddingBottom: Math.max(insets.bottom + 8, 16) }]}>
        <TouchableOpacity
          activeOpacity={0.85}
          disabled={currentIndex === 0}
          onPress={handlePrev}
          style={[styles.navBtn, currentIndex === 0 && styles.navBtnDisabled]}
        >
          <Ionicons
            name="arrow-back"
            size={18}
            color={currentIndex === 0 ? '#94A3B8' : '#0F172A'}
          />
          <Text style={[styles.navBtnText, currentIndex === 0 && styles.navTextDisabled]}>
            Previous
          </Text>
        </TouchableOpacity>

        {/* Center Word Indicator Capsule */}
        <View style={styles.stepCapsule}>
          <Text style={styles.stepCapsuleText}>
            {currentIndex + 1} / {words.length}
          </Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.85}
          disabled={currentIndex === words.length - 1}
          onPress={handleNext}
          style={[styles.navBtn, currentIndex === words.length - 1 && styles.navBtnDisabled]}
        >
          <Text
            style={[
              styles.navBtnText,
              currentIndex === words.length - 1 && styles.navTextDisabled,
            ]}
          >
            Next
          </Text>
          <Ionicons
            name="arrow-forward"
            size={18}
            color={currentIndex === words.length - 1 ? '#94A3B8' : '#0F172A'}
          />
        </TouchableOpacity>
      </View>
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
    marginBottom: 10,
  },
  addWordBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    borderBottomWidth: 4,
    gap: 8,
  },
  addWordBtnText: {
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
  headerLessonTitle: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 15,
    color: '#0F172A',
    letterSpacing: -0.2,
  },
  headerCounterText: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  xpBonusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    borderWidth: 1,
    borderColor: '#FDE68A',
    borderBottomWidth: 2,
    borderBottomColor: '#F59E0B',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
    gap: 4,
  },
  xpBonusText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 12,
    color: '#B45309',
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
  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  cardWrapper: {
    width: '100%',
    maxWidth: 480,
  },
  footerNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingTop: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  navBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderBottomWidth: 3,
    borderBottomColor: '#CBD5E1',
    gap: 6,
  },
  navBtnDisabled: {
    opacity: 0.4,
  },
  navBtnText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 13,
    color: '#0F172A',
  },
  navTextDisabled: {
    color: '#94A3B8',
  },
  stepCapsule: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  stepCapsuleText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 12,
    color: '#475569',
  },
});
