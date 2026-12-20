import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Word, WordStatus } from '../types';
import { speakWord } from '../services/speech';
import { playPassWordSound } from '../services/soundEffects';
import { Theme } from '../constants/Theme';

interface VocabCardProps {
  word: Word;
  themeColor?: string;
  darkColor?: string;
  onStatusChange: (status: WordStatus) => void;
}

export const VocabCard: React.FC<VocabCardProps> = ({
  word,
  themeColor,
  darkColor,
  onStatusChange,
}) => {
  const primary = themeColor || Theme.colors.primary;
  const shadow = darkColor || '#15803D';

  const [isPlayingWord, setIsPlayingWord] = useState(false);
  const [isPlayingSlow, setIsPlayingSlow] = useState(false);
  const [isPlayingExample, setIsPlayingExample] = useState(false);

  // Tactile press animation for buttons
  const knowPressAnim = useRef(new Animated.Value(0)).current;
  const reviewPressAnim = useRef(new Animated.Value(0)).current;
  const soundPressAnim = useRef(new Animated.Value(0)).current;

  const handlePlayWord = (slow = false) => {
    if (slow) {
      setIsPlayingSlow(true);
    } else {
      setIsPlayingWord(true);
    }

    Animated.sequence([
      Animated.timing(soundPressAnim, {
        toValue: 2,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(soundPressAnim, {
        toValue: 0,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    speakWord(word.word, {
      slow,
      onDone: () => {
        setIsPlayingWord(false);
        setIsPlayingSlow(false);
      },
      onError: () => {
        setIsPlayingWord(false);
        setIsPlayingSlow(false);
      },
    });
  };

  const handlePlayExample = () => {
    if (!word.example) return;
    setIsPlayingExample(true);
    speakWord(word.example, {
      slow: false,
      onDone: () => setIsPlayingExample(false),
      onError: () => setIsPlayingExample(false),
    });
  };

  const getDifficultyBadge = (diff: string) => {
    switch (diff?.toLowerCase()) {
      case 'beginner':
        return { label: 'A1 • Beginner', color: '#10B981', bg: '#ECFDF5', border: '#A7F3D0' };
      case 'intermediate':
        return { label: 'B1 • Intermediate', color: '#F59E0B', bg: '#FFFBEB', border: '#FDE68A' };
      case 'advanced':
        return { label: 'C1 • Advanced', color: '#EF4444', bg: '#FEF2F2', border: '#FECACA' };
      default:
        return { label: 'Core Word', color: primary, bg: primary + '14', border: primary + '30' };
    }
  };

  const diffBadge = getDifficultyBadge(word.difficulty);

  const handlePressInKnow = () => {
    Animated.spring(knowPressAnim, {
      toValue: 3,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOutKnow = () => {
    Animated.spring(knowPressAnim, {
      toValue: 0,
      useNativeDriver: true,
    }).start();
  };

  const handlePressInReview = () => {
    Animated.spring(reviewPressAnim, {
      toValue: 3,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOutReview = () => {
    Animated.spring(reviewPressAnim, {
      toValue: 0,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={[styles.card, Theme.shadows.md]}>
      {/* Top Header Row: Part of Speech + Difficulty Level */}
      <View style={styles.headerRow}>
        <View style={[styles.posBadge, { backgroundColor: primary + '14', borderColor: primary + '30' }]}>
          <Text style={[styles.posText, { color: primary }]}>
            {word.part_of_speech || 'Vocabulary'}
          </Text>
        </View>

        <View style={[styles.diffBadge, { backgroundColor: diffBadge.bg, borderColor: diffBadge.border }]}>
          <View style={[styles.diffDot, { backgroundColor: diffBadge.color }]} />
          <Text style={[styles.diffText, { color: diffBadge.color }]}>
            {diffBadge.label}
          </Text>
        </View>
      </View>

      {/* Main English Word & Phonetics Hero */}
      <View style={styles.heroSection}>
        <Text style={styles.englishWord} numberOfLines={2}>
          {word.word}
        </Text>

        {word.pronunciation ? (
          <Text style={styles.pronunciation}>
            {word.pronunciation.startsWith('/') ? word.pronunciation : `[ ${word.pronunciation} ]`}
          </Text>
        ) : null}

        {/* Chunky 3D Audio Pronunciation Controls */}
        <View style={styles.audioControlsRow}>
          {/* Main 3D Audio Button */}
          <Animated.View style={{ transform: [{ translateY: soundPressAnim }] }}>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => handlePlayWord(false)}
              style={[
                styles.mainAudioBtn,
                {
                  backgroundColor: primary,
                  borderBottomColor: shadow,
                },
              ]}
            >
              <Ionicons
                name={isPlayingWord ? 'volume-high' : 'volume-medium-outline'}
                size={26}
                color="#FFFFFF"
              />
              <Text style={styles.mainAudioText}>Listen</Text>
            </TouchableOpacity>
          </Animated.View>

          {/* Slow Turtle 3D Audio Button */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => handlePlayWord(true)}
            style={[
              styles.slowAudioBtn,
              isPlayingSlow && { backgroundColor: primary + '18', borderColor: primary },
            ]}
          >
            <Ionicons
              name="speedometer-outline"
              size={16}
              color={isPlayingSlow ? primary : '#64748B'}
            />
            <Text style={[styles.slowAudioText, isPlayingSlow && { color: primary }]}>
              0.6x Slow
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Arabic Meaning Highlight Card */}
      <View style={[styles.meaningBanner, { backgroundColor: primary + '0E', borderColor: primary + '30' }]}>
        <View style={styles.meaningTop}>
          <Ionicons name="language" size={14} color={primary} />
          <Text style={[styles.meaningLabel, { color: primary }]}>ARABIC MEANING</Text>
        </View>
        <Text style={styles.arabicMeaning}>
          {word.meaning}
        </Text>
      </View>

      {/* Contextual Example Box */}
      {word.example ? (
        <View style={styles.exampleContainer}>
          <View style={styles.exampleHeader}>
            <View style={styles.exampleHeaderLeft}>
              <Ionicons name="chatbubble-ellipses-outline" size={15} color={primary} />
              <Text style={[styles.exampleLabel, { color: primary }]}>EXAMPLE IN CONTEXT</Text>
            </View>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={handlePlayExample}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              style={[styles.exampleSpeakerBtn, { backgroundColor: primary + '18' }]}
            >
              <Ionicons
                name={isPlayingExample ? 'volume-high' : 'volume-medium-outline'}
                size={14}
                color={primary}
              />
            </TouchableOpacity>
          </View>

          <Text style={styles.exampleEnglish}>
            "{word.example}"
          </Text>

          {word.example_ar ? (
            <Text style={styles.exampleArabic}>
              "{word.example_ar}"
            </Text>
          ) : null}
        </View>
      ) : null}

      {/* Related Tags (if available) */}
      {word.related_words && word.related_words.length > 0 && (
        <View style={styles.relatedRow}>
          <Text style={styles.relatedLabel}>Related:</Text>
          {word.related_words.map((rel, idx) => (
            <View key={idx} style={styles.relatedTag}>
              <Text style={styles.relatedText}>{rel}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Bottom 3D Chunky Action Buttons */}
      <View style={styles.actionRow}>
        {/* Review Later 3D Button */}
        <Animated.View style={{ flex: 1, transform: [{ translateY: reviewPressAnim }] }}>
          <TouchableOpacity
            activeOpacity={0.9}
            onPressIn={handlePressInReview}
            onPressOut={handlePressOutReview}
            onPress={() => onStatusChange('review_later')}
            style={styles.reviewBtn}
          >
            <Ionicons name="bookmark-outline" size={18} color="#D97706" />
            <Text style={styles.reviewBtnText}>Review Later</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Mastered / I Know This 3D Button */}
        <Animated.View style={{ flex: 1.3, transform: [{ translateY: knowPressAnim }] }}>
          <TouchableOpacity
            activeOpacity={0.9}
            onPressIn={handlePressInKnow}
            onPressOut={handlePressOutKnow}
            onPress={() => {
              playPassWordSound();
              onStatusChange('known');
            }}
            style={[
              styles.knowBtn,
              {
                backgroundColor: primary,
                borderBottomColor: shadow,
              },
            ]}
          >
            <Ionicons name="checkmark-circle" size={19} color="#FFFFFF" />
            <Text style={styles.knowBtnText}>I Know This (+5 XP)</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: 22,
    borderWidth: 1,
    borderTopColor: '#F1F5F9',
    borderLeftColor: '#F1F5F9',
    borderRightColor: '#F1F5F9',
    borderBottomWidth: 6,
    borderBottomColor: '#E2E8F0',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  posBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
    borderWidth: 1,
  },
  posText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 12,
    letterSpacing: 0.3,
  },
  diffBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    borderWidth: 1,
    gap: 6,
  },
  diffDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  diffText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 11,
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: 18,
  },
  englishWord: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 34,
    color: '#0F172A',
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  pronunciation: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 16,
    fontStyle: 'italic',
    color: '#64748B',
    marginTop: 4,
  },
  audioControlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginTop: 14,
  },
  mainAudioBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    height: 48,
    borderRadius: 24,
    borderBottomWidth: 4,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
  },
  mainAudioText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 14,
    color: '#FFFFFF',
    letterSpacing: 0.2,
  },
  slowAudioBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderBottomWidth: 3,
    borderBottomColor: '#CBD5E1',
    gap: 6,
  },
  slowAudioText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 12,
    color: '#64748B',
  },
  meaningBanner: {
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 20,
    borderWidth: 1.5,
    marginBottom: 16,
  },
  meaningTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 4,
  },
  meaningLabel: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 10,
    letterSpacing: 0.8,
  },
  arabicMeaning: {
    fontFamily: 'Cairo-Bold',
    fontSize: 24,
    color: '#0F172A',
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  exampleContainer: {
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 16,
  },
  exampleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  exampleHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  exampleLabel: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 11,
    letterSpacing: 0.6,
  },
  exampleSpeakerBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  exampleEnglish: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 15,
    color: '#1E293B',
    lineHeight: 22,
  },
  exampleArabic: {
    fontFamily: 'Cairo-SemiBold',
    fontSize: 14,
    color: '#64748B',
    marginTop: 6,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  relatedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 18,
  },
  relatedLabel: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 11,
    color: '#94A3B8',
  },
  relatedTag: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 10,
  },
  relatedText: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 12,
    color: '#475569',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 4,
  },
  reviewBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 18,
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FDE68A',
    borderBottomWidth: 4,
    borderBottomColor: '#F59E0B',
    gap: 6,
  },
  reviewBtnText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 13,
    color: '#B45309',
  },
  knowBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 18,
    borderBottomWidth: 5,
    gap: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 4,
  },
  knowBtnText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 14,
    color: '#FFFFFF',
  },
});
