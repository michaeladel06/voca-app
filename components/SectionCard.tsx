import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Section } from '@/types';

interface SectionCardProps {
  section: Section;
  index: number;
  onPress: (section: Section) => void;
}

const MASCOTS = [
  { emoji: '🎅', role: 'Magic Guy', icon: 'sparkles' },
  { emoji: '🧔‍♂️', role: "Santa's delivery guy", icon: 'flash' },
  { emoji: '🦌', role: "Swift scout", icon: 'snow' },
  { emoji: '🧙‍♂️', role: 'Spell caster', icon: 'flame' },
  { emoji: '🦊', role: 'Clever guide', icon: 'leaf' },
  { emoji: '🧑‍🚀', role: 'Star voyager', icon: 'planet' },
  { emoji: '🦁', role: 'Kingdom guard', icon: 'shield' },
  { emoji: '🦉', role: 'Night scholar', icon: 'book' },
  { emoji: '👨‍🍳', role: 'Flavor artist', icon: 'restaurant' },
  { emoji: '🤖', role: 'Cyber unit', icon: 'hardware-chip' },
  { emoji: '🐼', role: 'Zen master', icon: 'heart' },
  { emoji: '🦸‍♂️', role: 'City defender', icon: 'trophy' },
];

const CARD_COLORS = [
  '#27966A', // Emerald / Pine Green (Match Santa card in image)
  '#EEA638', // Warm Amber / Honey Orange (Match Delivery Guy card in image)
  '#7CA5D8', // Pastel Sky / Periwinkle Blue (Match Reindeer card in image)
  '#E8687A', // Coral Pink
  '#876BCE', // Lavender Violet
  '#26A59E', // Mint Aqua Teal
  '#E57E37', // Tangelo
  '#5977D4', // Deep Cornflower Blue
];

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

  const mascot = MASCOTS[index % MASCOTS.length];
  const bgColor = section.color || CARD_COLORS[index % CARD_COLORS.length];

  // Split title into two words for two-tone typography (e.g. Saint Nicholas / Daily Adjectives)
  const titleParts = (section.title || '').trim().split(' ');
  const titlePrefix = titleParts.length > 1 ? titleParts[0] : 'Topic';
  const titleMain = titleParts.length > 1 ? titleParts.slice(1).join(' ') : titleParts[0];

  return (
    <TouchableOpacity
      activeOpacity={0.92}
      onPress={() => onPress(section)}
      style={[
        styles.cardContainer,
        {
          backgroundColor: bgColor,
          marginTop: index === 0 ? 0 : -32,
          zIndex: index + 1,
        },
      ]}
    >
      {/* Top subtle white pill handle */}
      <View style={styles.topHandleBar} />

      <View style={styles.cardContentRow}>
        {/* Left Side: 3D Mascot Character standing freely on card */}
        <View style={styles.mascotArea}>
          <View style={styles.mascotFigure}>
            <Text style={styles.mascotEmoji}>{mascot.emoji}</Text>
          </View>
          {/* Soft ground shadow underneath character's feet */}
          <View style={styles.groundShadow} />
        </View>

        {/* Right Side: Details, Star, Mastery Box & Play Button */}
        <View style={styles.detailsArea}>
          {/* Header Row: Title & Star */}
          <View style={styles.headerRow}>
            <View style={styles.titleColumn}>
              <Text style={styles.titleText} numberOfLines={1}>
                <Text style={styles.titleLight}>{titlePrefix} </Text>
                <Text style={styles.titleBold}>{titleMain}</Text>
              </Text>
              <Text style={styles.subtitleText} numberOfLines={1}>
                {section.title_ar} {totalWords > 0 ? `• ${totalWords} Words` : '• Blank'}
              </Text>
            </View>

            <TouchableOpacity hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <Ionicons
                name={isCompleted ? 'star' : isLocked ? 'lock-closed' : 'star'}
                size={22}
                color={isCompleted ? '#FDE047' : 'rgba(255, 255, 255, 0.85)'}
              />
            </TouchableOpacity>
          </View>

          {isLocked ? (
            /* Big Glassy Lock Sign */
            <View style={styles.glassyLockBox}>
              <View style={styles.lockTopSheen} />
              <View style={styles.lockCircleGlow}>
                <Ionicons name="lock-closed" size={26} color="#FFFFFF" />
              </View>
              <Text style={styles.glassyLockText}>LOCKED</Text>
            </View>
          ) : (
            <>
              {/* Frosted Translucent Mastery Box */}
              <View style={styles.skillBox}>
                <View style={styles.skillBoxTop}>
                  <Ionicons
                    name={mascot.icon as any}
                    size={14}
                    color="#FFFFFF"
                    style={{ marginRight: 6 }}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.skillBoxTitle} numberOfLines={1}>
                      {totalWords > 0 ? `${titleMain} Skill` : 'Empty Topic'}
                    </Text>
                    <Text style={styles.skillBoxSubtitle} numberOfLines={1}>
                      {totalWords > 0 ? `${wordsCompleted}/${totalWords} mastered` : 'Waiting for words'}
                    </Text>
                  </View>
                </View>

                {/* Progress Row */}
                <View style={styles.skillBoxProgressRow}>
                  <Text style={styles.percentText}>{percentage}%</Text>
                  <View style={styles.progressBarTrack}>
                    <View
                      style={[
                        styles.progressBarFill,
                        { width: `${Math.min(100, Math.max(percentage, totalWords > 0 ? 8 : 0))}%` },
                      ]}
                    />
                  </View>
                  <Ionicons
                    name={mascot.icon as any}
                    size={10}
                    color="rgba(255, 255, 255, 0.6)"
                    style={{ marginLeft: 4 }}
                  />
                </View>
              </View>

              {/* Bottom Action Row: Profile/Roadmap label + Circular Play Button */}
              <View style={styles.actionRow}>
                <Text style={styles.actionLabel}>
                  {totalWords > 0 ? 'Roadmap' : '+ Add Words'}
                </Text>
                <View style={styles.playButtonCircle}>
                  <Ionicons
                    name="play"
                    size={13}
                    color="#FFFFFF"
                    style={{ marginLeft: 2 }}
                  />
                </View>
              </View>
            </>
          )}
        </View>

        {/* Far Right 3-Dots Card Slider Indicator */}
        <View style={styles.dotsIndicator}>
          <View style={styles.miniDot} />
          <View style={[styles.miniDot, styles.miniDotActive]} />
          <View style={styles.miniDot} />
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    width: '100%',
    borderTopLeftRadius: 38,
    borderTopRightRadius: 38,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    paddingTop: 14,
    paddingBottom: 42,
    paddingHorizontal: 22,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.14,
    shadowRadius: 12,
    elevation: 8,
  },
  topHandleBar: {
    width: 58,
    height: 3.5,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.45)',
    alignSelf: 'center',
    marginBottom: 12,
  },
  cardContentRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  mascotArea: {
    width: 105,
    alignItems: 'center',
    justifyContent: 'center',
    paddingRight: 6,
  },
  mascotFigure: {
    height: 110,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mascotEmoji: {
    fontSize: 66,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.18)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 8,
  },
  groundShadow: {
    width: 52,
    height: 8,
    borderRadius: 26,
    backgroundColor: 'rgba(0, 0, 0, 0.14)',
    marginTop: -4,
  },
  detailsArea: {
    flex: 1,
    paddingLeft: 4,
    paddingRight: 10,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  titleColumn: {
    flex: 1,
    paddingRight: 6,
  },
  titleText: {
    fontSize: 19,
    color: '#FFFFFF',
    letterSpacing: -0.2,
  },
  titleLight: {
    fontWeight: '400',
    color: 'rgba(255, 255, 255, 0.95)',
  },
  titleBold: {
    fontWeight: '800',
    color: '#FFFFFF',
  },
  subtitleText: {
    fontSize: 12,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.82)',
    marginTop: 2,
  },
  glassyLockBox: {
    backgroundColor: 'rgba(0, 0, 0, 0.12)',
    borderRadius: 20,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginVertical: 4,
    borderWidth: 1.2,
    borderColor: 'rgba(255, 255, 255, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 3,
    ...(Platform.OS === 'web' ? {
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
    } : {}),
  },
  lockTopSheen: {
    position: 'absolute',
    top: 0,
    left: '15%',
    right: '15%',
    height: 1.5,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    borderRadius: 1,
  },
  lockCircleGlow: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.55)',
    shadowColor: '#FFFFFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    marginBottom: 6,
  },
  glassyLockText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  skillBox: {
    backgroundColor: 'rgba(0, 0, 0, 0.13)',
    borderRadius: 16,
    paddingVertical: 9,
    paddingHorizontal: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    ...(Platform.OS === 'web' ? {
      backdropFilter: 'blur(8px)',
    } : {}),
  },
  skillBoxTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  skillBoxTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  skillBoxSubtitle: {
    fontSize: 10,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.72)',
    marginTop: 1,
  },
  skillBoxProgressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  percentText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  progressBarTrack: {
    flex: 1,
    height: 4.5,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.28)',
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
    fontSize: 11,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.92)',
  },
  playButtonCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.38)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dotsIndicator: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3.5,
    paddingLeft: 2,
  },
  miniDot: {
    width: 3.5,
    height: 3.5,
    borderRadius: 2,
    backgroundColor: 'rgba(0, 0, 0, 0.18)',
  },
  miniDotActive: {
    height: 8,
    borderRadius: 3,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
});
