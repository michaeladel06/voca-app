import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Word, WordStatus } from '../types';
import { AudioButton } from './AudioButton';
import { Theme } from '../constants/Theme';

interface VocabCardProps {
  word: Word;
  onStatusChange: (status: WordStatus) => void;
}

export const VocabCard: React.FC<VocabCardProps> = ({ word, onStatusChange }) => {
  const [showDetails, setShowDetails] = useState(true);

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'beginner':
        return '#10B981';
      case 'intermediate':
        return '#F59E0B';
      case 'advanced':
        return '#EF4444';
      default:
        return Theme.colors.primary;
    }
  };

  return (
    <View style={[styles.card, Theme.shadows.md]}>
      {/* Top Header: Part of speech + Difficulty tag */}
      <View style={styles.headerRow}>
        <View style={styles.posPill}>
          <Text style={styles.posText}>{word.part_of_speech}</Text>
        </View>

        <View style={[styles.diffPill, { borderColor: getDifficultyColor(word.difficulty) }]}>
          <Text style={[styles.diffText, { color: getDifficultyColor(word.difficulty) }]}>
            {word.difficulty.toUpperCase()}
          </Text>
        </View>
      </View>

      {/* Main Word & Pronunciation */}
      <View style={styles.centerSection}>
        <Text style={styles.englishWord}>{word.word}</Text>
        <Text style={styles.pronunciation}>{word.pronunciation}</Text>

        <View style={styles.audioRow}>
          <AudioButton text={word.word} size={24} showSlowButton={true} />
        </View>
      </View>

      {/* Arabic Meaning Banner */}
      <View style={styles.meaningBanner}>
        <Text style={styles.arabicMeaning}>{word.meaning}</Text>
      </View>

      {/* Example Sentence Section */}
      <View style={styles.exampleContainer}>
        <View style={styles.exampleHeader}>
          <Ionicons name="chatbubble-ellipses-outline" size={16} color={Theme.colors.primary} />
          <Text style={styles.exampleLabel}>Example in Context</Text>
          <View style={{ marginLeft: 'auto' }}>
            <AudioButton text={word.example} size={16} />
          </View>
        </View>

        <Text style={styles.exampleEnglish}>"{word.example}"</Text>
        <Text style={styles.exampleArabic}>"{word.example_ar}"</Text>
      </View>

      {/* Related Words tags */}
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

      {/* Bottom Action Buttons: Review Later & I Know This */}
      <View style={styles.actionRow}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => onStatusChange('review_later')}
          style={[styles.actionBtn, styles.reviewBtn]}
        >
          <Ionicons name="bookmark-outline" size={18} color="#D97706" />
          <Text style={styles.reviewBtnText}>Review Later</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => onStatusChange('known')}
          style={[styles.actionBtn, styles.knowBtn]}
        >
          <Ionicons name="checkmark-circle-outline" size={18} color="#FFFFFF" />
          <Text style={styles.knowBtnText}>I Know This (+5 XP)</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: Theme.radius.xl,
    padding: 20,
    marginVertical: 12,
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  posPill: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Theme.radius.sm,
  },
  posText: {
    fontSize: 12,
    fontWeight: '600',
    color: Theme.colors.textSecondary,
  },
  diffPill: {
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Theme.radius.sm,
  },
  diffText: {
    fontSize: 11,
    fontWeight: '700',
  },
  centerSection: {
    alignItems: 'center',
    marginBottom: 16,
  },
  englishWord: {
    fontSize: 30,
    fontWeight: '800',
    color: Theme.colors.textPrimary,
    textAlign: 'center',
  },
  pronunciation: {
    fontSize: 15,
    fontStyle: 'italic',
    color: Theme.colors.textSecondary,
    marginTop: 4,
  },
  audioRow: {
    marginTop: 12,
  },
  meaningBanner: {
    backgroundColor: '#F8FAFC',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: Theme.radius.lg,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    marginBottom: 16,
  },
  arabicMeaning: {
    fontSize: 22,
    fontWeight: '700',
    color: Theme.colors.textPrimary,
    textAlign: 'center',
  },
  exampleContainer: {
    backgroundColor: '#F8FAFC',
    borderRadius: Theme.radius.lg,
    padding: 14,
    borderLeftWidth: 4,
    borderLeftColor: Theme.colors.primary,
    marginBottom: 16,
  },
  exampleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 6,
  },
  exampleLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: Theme.colors.primary,
    textTransform: 'uppercase',
  },
  exampleEnglish: {
    fontSize: 15,
    fontWeight: '500',
    color: Theme.colors.textPrimary,
    lineHeight: 22,
  },
  exampleArabic: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    marginTop: 6,
    lineHeight: 20,
    textAlign: 'right',
  },
  relatedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 20,
  },
  relatedLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Theme.colors.textMuted,
  },
  relatedTag: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Theme.radius.sm,
  },
  relatedText: {
    fontSize: 12,
    color: Theme.colors.textSecondary,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: Theme.radius.lg,
    gap: 6,
  },
  reviewBtn: {
    backgroundColor: '#FEF3C7',
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  reviewBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#D97706',
  },
  knowBtn: {
    backgroundColor: Theme.colors.success,
  },
  knowBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
