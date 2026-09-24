import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Section } from '@/types';
import { Theme } from '@/constants/Theme';

interface SectionCardProps {
  section: Section;
  index: number;
  onPress: (section: Section) => void;
}

export const SectionCard: React.FC<SectionCardProps> = ({
  section,
  index,
  onPress,
}) => {
  const isLocked = section.status === 'locked';
  const isCompleted = section.status === 'completed';
  const totalWords = section.total_words || 0;
  const wordsCompleted = section.words_completed || 0;

  const percentage = totalWords > 0
    ? Math.round((wordsCompleted / totalWords) * 100)
    : isCompleted ? 100 : 0;

  const cardColors = [
    '#10B981', // Emerald green
    '#F59E0B', // Golden amber
    '#3B82F6', // Sky blue
    '#8B5CF6', // Purple
    '#EC4899', // Pink
    '#06B6D4', // Cyan
    '#EF4444', // Red
    '#6366F1', // Indigo
    '#14B8A6', // Teal
  ];

  const bgColor = section.color || cardColors[index % cardColors.length];

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={() => onPress(section)}
      style={[
        styles.cardContainer,
        { backgroundColor: isLocked ? '#94A3B8' : bgColor },
        Theme.shadows.md,
      ]}
    >
      {/* Top subtle handle bar */}
      <View style={styles.topHandleBar} />

      <View style={styles.cardContent}>
        {/* Left Avatar circle */}
        <View style={styles.avatarCircle}>
          <Ionicons
            name={(section.icon as any) || 'book'}
            size={38}
            color="#FFFFFF"
          />
        </View>

        {/* Right Details */}
        <View style={styles.detailsCol}>
          {/* Header Row */}
          <View style={styles.headerRow}>
            <View style={{ flex: 1, paddingRight: 6 }}>
              <Text style={styles.title} numberOfLines={1}>
                {section.title}
              </Text>
              <Text style={styles.subtitle} numberOfLines={1}>
                {section.title_ar} • {totalWords > 0 ? `${totalWords} Words` : 'Blank'}
              </Text>
            </View>

            <Ionicons
              name={isCompleted ? 'star' : isLocked ? 'lock-closed' : 'star-outline'}
              size={20}
              color="#FFFFFF"
            />
          </View>

          {/* Translucent Mastery Progress Box */}
          <View style={styles.skillBox}>
            <View style={styles.skillBoxTop}>
              <View style={styles.skillLabelGroup}>
                <Ionicons
                  name={totalWords > 0 ? 'sparkles' : 'add-circle-outline'}
                  size={13}
                  color="#FFFFFF"
                />
                <Text style={styles.skillBoxLabel}>
                  {totalWords > 0 ? 'Mastery' : 'Waiting for words'}
                </Text>
              </View>
              <Text style={styles.percentText}>{percentage}%</Text>
            </View>

            <View style={styles.progressBarTrack}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: `${Math.min(100, Math.max(percentage, totalWords > 0 ? 5 : 0))}%` },
                ]}
              />
            </View>
          </View>

          {/* Bottom Action Row */}
          <View style={styles.actionRow}>
            <Text style={styles.actionLabel}>
              {totalWords > 0 ? 'Lessons' : 'Add Words'}
            </Text>

            <View style={styles.playButtonCircle}>
              <Ionicons
                name={isLocked ? 'lock-closed' : 'play'}
                size={13}
                color={bgColor}
                style={{ marginLeft: isLocked ? 0 : 2 }}
              />
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    borderRadius: 24,
    marginBottom: 14,
    paddingTop: 10,
    paddingBottom: 16,
    paddingHorizontal: 16,
    overflow: 'hidden',
  },
  topHandleBar: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    alignSelf: 'center',
    marginBottom: 10,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.35)',
  },
  detailsCol: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.2,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.85)',
    marginTop: 2,
  },
  skillBox: {
    backgroundColor: 'rgba(0, 0, 0, 0.12)',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  skillBoxTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  skillLabelGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  skillBoxLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.95)',
  },
  percentText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  progressBarTrack: {
    height: 5,
    borderRadius: 2.5,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 2.5,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 6,
  },
  actionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.9)',
  },
  playButtonCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
