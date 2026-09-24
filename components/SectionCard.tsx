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

  // Curated color palette inspired by the card stack in the image
  const cardColors = [
    '#10B981', // Emerald green (like card 1 in image)
    '#F59E0B', // Golden amber/orange (like card 2 in image)
    '#3B82F6', // Sky blue (like card 3 in image)
    '#8B5CF6', // Purple
    '#EC4899', // Pink
    '#06B6D4', // Cyan
    '#EF4444', // Coral red
    '#6366F1', // Indigo
    '#14B8A6', // Teal
  ];

  const bgColor = section.color || cardColors[index % cardColors.length];

  return (
    <TouchableOpacity
      activeOpacity={0.92}
      onPress={() => onPress(section)}
      style={[
        styles.cardContainer,
        { backgroundColor: isLocked ? '#94A3B8' : bgColor },
        Theme.shadows.md,
      ]}
    >
      {/* Top pill bar indicator like the image */}
      <View style={styles.topHandleBar} />

      <View style={styles.cardContent}>
        {/* Left Side: Avatar/Illustration circle */}
        <View style={styles.avatarWrapper}>
          <View style={styles.avatarCircle}>
            <Ionicons
              name={(section.icon as any) || 'book'}
              size={44}
              color="#FFFFFF"
            />
          </View>
        </View>

        {/* Right Side: Title, Star, Progress Box & Action */}
        <View style={styles.detailsCol}>
          {/* Header Row: Title & Star */}
          <View style={styles.headerRow}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <Text style={styles.title} numberOfLines={1}>
                {section.title}
              </Text>
              <Text style={styles.subtitle} numberOfLines={1}>
                {section.title_ar} • {totalWords > 0 ? `${totalWords} Words` : 'Blank Section'}
              </Text>
            </View>

            <TouchableOpacity style={styles.starButton}>
              <Ionicons
                name={isCompleted ? 'star' : 'star-outline'}
                size={22}
                color="#FFFFFF"
              />
            </TouchableOpacity>
          </View>

          {/* Translucent Glass Skill/Progress Box */}
          <View style={styles.skillBox}>
            <View style={styles.skillBoxTop}>
              <View style={styles.skillBoxLabelRow}>
                <Ionicons
                  name={totalWords > 0 ? 'sparkles' : 'hourglass-outline'}
                  size={14}
                  color="#FFFFFF"
                />
                <Text style={styles.skillBoxLabel}>
                  {totalWords > 0 ? 'Mastery Skill' : 'Waiting for words'}
                </Text>
              </View>

              <Text style={styles.percentText}>{percentage}%</Text>
            </View>

            {/* Custom Smooth Progress Bar */}
            <View style={styles.progressBarTrack}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: `${Math.min(100, Math.max(percentage, 5))}%` },
                ]}
              />
            </View>
          </View>

          {/* Bottom Action Row: "Lessons" + Play Button */}
          <View style={styles.actionRow}>
            <Text style={styles.actionLabel}>
              {totalWords > 0 ? 'Roadmap Lessons' : 'Configure Words'}
            </Text>

            <View style={styles.playButtonCircle}>
              <Ionicons
                name={isLocked ? 'lock-closed' : 'play'}
                size={14}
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
    borderRadius: 32,
    marginBottom: -18, // slight stack overlap like the reference image
    paddingTop: 12,
    paddingBottom: 22,
    paddingHorizontal: 18,
    position: 'relative',
    overflow: 'hidden',
  },
  topHandleBar: {
    width: 42,
    height: 4.5,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.45)',
    alignSelf: 'center',
    marginBottom: 12,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarWrapper: {
    width: 90,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  avatarCircle: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.35)',
  },
  detailsCol: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  subtitle: {
    fontSize: 13,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.85)',
    marginTop: 2,
  },
  starButton: {
    padding: 4,
  },
  skillBox: {
    backgroundColor: 'rgba(0, 0, 0, 0.14)',
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
  },
  skillBoxTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  skillBoxLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  skillBoxLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.95)',
  },
  percentText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  progressBarTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 3,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 8,
  },
  actionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.9)',
  },
  playButtonCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 2,
  },
});
