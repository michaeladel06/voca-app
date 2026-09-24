import { getSectionTheme } from '@/constants/sectionThemes';
import { Section } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { BlurView, BlurTargetView } from 'expo-blur';
import React from 'react';
import { Image, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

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
  const blurTargetRef = React.useRef<View>(null);
  const isLocked = section.status === 'locked';
  const isCompleted = section.status === 'completed';
  const totalWords = section.total_words || 0;
  const wordsCompleted = section.words_completed || 0;

  const percentage = totalWords > 0
    ? Math.round((wordsCompleted / totalWords) * 100)
    : isCompleted ? 100 : 0;

  // Retrieve topic-tailored 3D colorful icon and vibrant theme
  const theme = getSectionTheme(section.title, index);
  const bgColor = section.color || theme.color;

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
          overflow: isLocked ? 'hidden' : 'visible',
        },
      ]}
    >
      {/* Native Blur Target for Android */}
      <BlurTargetView ref={blurTargetRef} style={StyleSheet.absoluteFill} />

      {/* Frosted Glass Blur Overlay for Locked Cards */}
      {isLocked && (
        <BlurView
          intensity={60}
          tint="dark"
          blurMethod="dimezisBlurView"
          blurTarget={blurTargetRef}
          style={styles.lockedBlurOverlay}
        />
      )}

      {/* Top subtle white pill handle */}
      <View style={styles.topHandleBar} />

      {/* Top Center Title Header across full card width */}
      <View style={styles.cardHeaderRow}>
        <View style={styles.titleColumn}>
          <Text style={styles.titleText} numberOfLines={1}>
            {section.title}
          </Text>
          <Text style={styles.subtitleText} numberOfLines={1}>
            {section.title_ar ? `${section.title_ar} • ` : ''}{totalWords} {totalWords === 1 ? 'Word' : 'Words'}
          </Text>
        </View>

        <TouchableOpacity hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }} style={styles.starButton}>
          <Ionicons
            name={isCompleted ? 'star' : isLocked ? 'lock-closed' : 'star'}
            size={22}
            color={isCompleted ? '#FDE047' : 'rgba(255, 255, 255, 0.85)'}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.cardContentRow}>
        {/* Left Side: 3D Colorful Mascot/Icon standing freely on card */}
        <View style={styles.emblemArea}>
          <Image
            source={{ uri: theme.icon3dUrl }}
            style={styles.icon3dImage}
            blurRadius={isLocked ? 12 : 0}
            resizeMode="contain"
          />
          {/* Soft 3D ground shadow underneath */}
          <View style={styles.groundShadow} />
        </View>

        {isLocked ? (
          /* Big Pure White Lock Icon Only - centered across entire card */
          <View style={styles.lockSignContainer} pointerEvents="none">
            <Ionicons name="lock-closed" size={42} color="#FFFFFF" />
            <Text style={styles.glassyLockText}>LOCKED</Text>
          </View>
        ) : (
          /* Right Side: Details, Mastery Box & Play Button */
          <View style={styles.detailsArea}>
            {/* Frosted Translucent Mastery Box */}
            <View style={styles.skillBox}>
              <View style={styles.skillBoxTop}>
                <View style={{ flex: 1, paddingRight: 8 }}>
                  <Text style={styles.skillBoxTitle} numberOfLines={1}>
                    {totalWords > 0 ? `${section.title} Mastery` : section.title}
                  </Text>
                  <Text style={styles.skillBoxSubtitle} numberOfLines={1}>
                    {totalWords > 0 ? `${wordsCompleted}/${totalWords} words completed` : '0 words'}
                  </Text>
                </View>
                <View style={styles.percentBadge}>
                  <Text style={styles.percentText}>{percentage}%</Text>
                </View>
              </View>

              {/* Sleek Rounded 3D Capsule Progress Bar */}
              <View style={styles.progressBarTrack}>
                <View
                  style={[
                    styles.progressBarFill,
                    {
                      width: `${Math.min(100, Math.max(percentage, totalWords > 0 ? 6 : 0))}%`,
                      backgroundColor: percentage === 100 ? '#FDE047' : '#FFFFFF',
                    },
                  ]}
                >
                  <View style={styles.progressBarShine} />
                </View>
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
          </View>
        )}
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
    overflow: 'visible',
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
    zIndex: 20,
  },
  cardContentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    minHeight: 88,
  },
  emblemArea: {
    width: 105,
    alignItems: 'center',
    justifyContent: 'center',
    paddingRight: 6,
    alignSelf: 'flex-start',
    marginTop: -20,
  },
  icon3dImage: {
    width: 84,
    height: 84,
  },
  groundShadow: {
    width: 56,
    height: 8,
    borderRadius: 28,
    backgroundColor: 'rgba(0, 0, 0, 0.14)',
    marginTop: -2,
  },
  detailsArea: {
    flex: 1,
    paddingLeft: 4,
    paddingRight: 10,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    position: 'relative',
    paddingHorizontal: 36,
    zIndex: 20,
  },
  titleColumn: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleText: {
    fontSize: 21,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.3,
    textAlign: 'center',
  },
  subtitleText: {
    fontSize: 13,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.88)',
    marginTop: 2,
    textAlign: 'center',
  },
  starButton: {
    position: 'absolute',
    right: 4,
    top: 2,
  },
  lockSignContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    zIndex: 20,
  },
  lockedBlurOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderTopLeftRadius: 38,
    borderTopRightRadius: 38,
    backgroundColor: 'rgba(0, 0, 0, 0.08)',
    zIndex: 5,
    ...(Platform.OS === 'web' ? {
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
    } : {}),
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
    backgroundColor: 'rgba(0, 0, 0, 0.14)',
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    ...(Platform.OS === 'web' ? {
      backdropFilter: 'blur(8px)',
    } : {}),
  },
  skillBoxTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  skillBoxTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  skillBoxSubtitle: {
    fontSize: 10,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.76)',
    marginTop: 1,
  },
  percentBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    paddingHorizontal: 7,
    paddingVertical: 2.5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.28)',
  },
  percentText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  progressBarTrack: {
    width: '100%',
    height: 7,
    borderRadius: 999,
    backgroundColor: 'rgba(0, 0, 0, 0.22)',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 999,
    position: 'relative',
    overflow: 'hidden',
  },
  progressBarShine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 2.5,
    backgroundColor: 'rgba(255, 255, 255, 0.45)',
    borderRadius: 999,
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
});
