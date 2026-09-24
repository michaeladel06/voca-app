import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Section } from '@/types';
import { getSectionTheme } from '@/constants/sectionThemes';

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

  // Retrieve topic-tailored 3D cartoon icon and vibrant theme
  const theme = getSectionTheme(section.title, index);
  const bgColor = section.color || theme.color;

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
        {/* Left Side: 3D Floating Glass Emblem with Professional Vector Icon */}
        <View style={styles.emblemArea}>
          <View style={styles.glassEmblemBadge}>
            <View style={styles.emblemSpecularSheen} />
            <MaterialCommunityIcons
              name={theme.icon as any}
              size={42}
              color="#FFFFFF"
            />
          </View>
          {/* Soft 3D ground shadow underneath emblem */}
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
            /* Big Pure White Lock Icon Only - No circle background, zero gray */
            <View style={styles.lockSignContainer}>
              <Ionicons name="lock-closed" size={38} color="#FFFFFF" />
              <Text style={styles.glassyLockText}>LOCKED</Text>
            </View>
          ) : (
            <>
              {/* Frosted Translucent Mastery Box */}
              <View style={styles.skillBox}>
                <View style={styles.skillBoxTop}>
                  <MaterialCommunityIcons
                    name={theme.icon as any}
                    size={16}
                    color="#FFFFFF"
                    style={{ marginRight: 6 }}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.skillBoxTitle} numberOfLines={1}>
                      {totalWords > 0 ? `${titleMain} Mastery` : 'Empty Topic'}
                    </Text>
                    <Text style={styles.skillBoxSubtitle} numberOfLines={1}>
                      {totalWords > 0 ? `${wordsCompleted}/${totalWords} mastered • ${theme.role}` : 'Waiting for words'}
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
                  <MaterialCommunityIcons
                    name={theme.icon as any}
                    size={12}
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
  emblemArea: {
    width: 96,
    alignItems: 'center',
    justifyContent: 'center',
    paddingRight: 6,
  },
  glassEmblemBadge: {
    width: 78,
    height: 78,
    borderRadius: 26,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.16,
    shadowRadius: 10,
    elevation: 4,
    ...(Platform.OS === 'web' ? {
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
    } : {}),
  },
  emblemSpecularSheen: {
    position: 'absolute',
    top: 2,
    width: 44,
    height: 2,
    borderRadius: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  groundShadow: {
    width: 54,
    height: 7,
    borderRadius: 27,
    backgroundColor: 'rgba(0, 0, 0, 0.14)',
    marginTop: 6,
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
  lockSignContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    gap: 6,
  },
  glassyLockText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    textShadowColor: 'rgba(0, 0, 0, 0.15)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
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
