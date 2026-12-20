import { getSectionGradient, getSectionTheme } from '@/constants/sectionThemes';
import { Section } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Animated, Image, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface SectionCardProps {
  section: Section;
  index: number;
  onPress: (section: Section) => void;
}

export const SectionCard: React.FC<SectionCardProps> = React.memo(({
  section,
  index,
  onPress,
}) => {
  const isLocked = section.status === 'locked';
  const isCompleted = section.status === 'completed';
  const totalWords = section.total_words || 0;
  const wordsCompleted = section.words_completed || 0;

  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.965,
      speed: 40,
      bounciness: 4,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      speed: 30,
      bounciness: 6,
      useNativeDriver: true,
    }).start();
  };

  const percentage = totalWords > 0
    ? Math.round((wordsCompleted / totalWords) * 100)
    : isCompleted ? 100 : 0;

  // Retrieve topic-tailored 3D colorful icon and vibrant theme
  const theme = getSectionTheme(section.title, index);
  const gradient = getSectionGradient(section.color || section.title, index);

  return (
    <Animated.View
      style={{
        marginTop: index === 0 ? 0 : -64,
        zIndex: index + 1,
        transform: [{ scale: scaleAnim }],
      }}
    >
      <TouchableOpacity
        activeOpacity={0.93}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={() => onPress(section)}
        style={[
          styles.cardContainer,
          {
            marginTop: 0,
            zIndex: 1,
            overflow: 'visible',
          },
        ]}
      >
        {/* Premium Luminous Gradient Background */}
        <LinearGradient
          colors={gradient}
          locations={[0, 0.5, 1]}
          start={{ x: 0.1, y: 0.1 }}
          end={{ x: 0.9, y: 0.9 }}
          style={styles.gradientBg}
        />

        {/* Top Specular Light Sheen Highlight */}
        <LinearGradient
          colors={['rgba(255, 255, 255, 0.18)', 'rgba(255, 255, 255, 0.02)', 'transparent']}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={styles.specularSheen}
        />

        {/* Top subtle white pill handle */}
        <View style={styles.topHandleBar} />

        {/* Top Center Title Header across full card width */}
        <View style={styles.cardHeaderRow}>
          <View style={styles.titleColumn}>
            <Text style={styles.titleText} numberOfLines={1}>
              {section.title}
            </Text>
            <Text style={styles.subtitleText} numberOfLines={1}>
              {section.title_ar ? (
                <Text style={styles.arabicSubtitleText}>{section.title_ar} • </Text>
              ) : null}
              {totalWords} {totalWords === 1 ? 'Word' : 'Words'}
            </Text>
          </View>

          <TouchableOpacity hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }} style={styles.starButton}>
            <Ionicons
              name={isCompleted ? 'star' : isLocked ? 'lock-closed' : 'star'}
              size={22}
              color={isCompleted ? '#FDE047' : isLocked ? 'rgba(255, 255, 255, 0.65)' : 'rgba(255, 255, 255, 0.85)'}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.cardContentRow}>
          {/* Left Side: 3D Colorful Mascot/Icon standing freely on card */}
          <View style={styles.emblemArea}>
            <Image
              source={theme.iconSource || { uri: theme.icon3dUrl }}
              style={styles.icon3dImage}
              resizeMode="contain"
            />
            {/* Soft 3D ground shadow underneath */}
            <View style={styles.groundShadow} />
          </View>

          {isLocked ? (
            /* Right Side: Locked Status Box */
            <View style={styles.detailsArea}>
              <View style={styles.skillBox}>
                <View style={styles.skillBoxTop}>
                  <View style={styles.skillIconBadge}>
                    <Ionicons name="lock-closed" size={12} color="#FFFFFF" />
                  </View>
                  <View style={styles.skillTextCol}>
                    <Text style={styles.skillBoxTitle} numberOfLines={1}>
                      Locked Topic
                    </Text>
                    <Text style={styles.skillBoxSubtitle} numberOfLines={1}>
                      Complete earlier topics
                    </Text>
                  </View>
                </View>

                <Text style={styles.percentTextBig}>0%</Text>

                <View style={styles.progressBarTrack}>
                  <Ionicons
                    name="lock-closed"
                    size={10}
                    color="rgba(255, 255, 255, 0.65)"
                    style={styles.progressBarEndIcon}
                  />
                </View>
              </View>

              <View style={styles.actionRow}>
                <Text style={styles.actionLabel}>Locked</Text>
                <View style={styles.playButtonCircle}>
                  <Ionicons name="lock-closed" size={12} color="#FFFFFF" />
                </View>
              </View>
            </View>
          ) : (
            /* Right Side: Details, Mastery Box & Play Button */
            <View style={styles.detailsArea}>
              {/* Frosted Translucent Mastery Box */}
              <View style={styles.skillBox}>
                <View style={styles.skillBoxTop}>
                  <View style={styles.skillIconBadge}>
                    <Ionicons name="sparkles" size={12} color="#FFFFFF" />
                  </View>
                  <View style={styles.skillTextCol}>
                    <Text style={styles.skillBoxTitle} numberOfLines={1}>
                      {theme.role || `${section.title} Skill`}
                    </Text>
                    <Text style={styles.skillBoxSubtitle} numberOfLines={1}>
                      {totalWords > 0 ? `${wordsCompleted}/${totalWords} words` : 'Vocabulary skill'}
                    </Text>
                  </View>
                </View>

                {/* Bold Percentage */}
                <Text style={styles.percentTextBig}>{percentage}%</Text>

                {/* Sleek Progress Track with End Accent Icon */}
                <View style={styles.progressBarTrack}>
                  <View
                    style={[
                      styles.progressBarFill,
                      {
                        width: `${Math.min(100, Math.max(percentage, totalWords > 0 ? 6 : 0))}%`,
                      },
                    ]}
                  />
                  <Ionicons
                    name="sparkles"
                    size={10}
                    color="rgba(255, 255, 255, 0.75)"
                    style={styles.progressBarEndIcon}
                  />
                </View>
              </View>

              {/* Bottom Action Row: Roadmap on left + Circular Play Button on right */}
              <View style={styles.actionRow}>
                <Text style={styles.actionLabel}>
                  {totalWords > 0 ? 'Roadmap' : '+ Add Words'}
                </Text>
                <View style={styles.playButtonCircle}>
                  <Ionicons
                    name="play"
                    size={12}
                    color="#FFFFFF"
                    style={{ marginLeft: 2 }}
                  />
                </View>
              </View>
            </View>
          )}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  cardContainer: {
    width: '100%',
    minHeight: 246,
    marginTop: -64,
    borderTopLeftRadius: 48,
    borderTopRightRadius: 48,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    paddingTop: 20,
    paddingBottom: 78,
    paddingHorizontal: 22,
    overflow: 'visible',
    position: 'relative',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.16,
    shadowRadius: 14,
    elevation: 8,
  },
  gradientBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderTopLeftRadius: 48,
    borderTopRightRadius: 48,
  },

  specularSheen: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 66,
    borderTopLeftRadius: 48,
    borderTopRightRadius: 48,
    pointerEvents: 'none',
  },
  topHandleBar: {
    width: 58,
    height: 3.5,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.55)',
    alignSelf: 'center',
    marginBottom: 14,
    zIndex: 20,
  },
  cardContentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    minHeight: 114,
    zIndex: 10,
  },
  emblemArea: {
    width: 122,
    alignItems: 'center',
    justifyContent: 'center',
    paddingRight: 6,
    alignSelf: 'flex-start',
    marginTop: -12,
  },
  icon3dImage: {
    width: 110,
    height: 110,
  },
  groundShadow: {
    width: 76,
    height: 10,
    borderRadius: 30,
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
    marginBottom: 14,
    position: 'relative',
    paddingHorizontal: 36,
    zIndex: 20,
  },
  titleColumn: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.3,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.22)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  subtitleText: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.95)',
    marginTop: 2,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.16)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  arabicSubtitleText: {
    fontFamily: 'Cairo-Bold',
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.98)',
  },
  starButton: {
    position: 'absolute',
    right: 4,
    top: 2,
  },
  skillBox: {
    backgroundColor: 'rgba(0, 0, 0, 0.16)',
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    ...(Platform.OS === 'web' ? {
      backdropFilter: 'blur(10px)',
      WebkitBackdropFilter: 'blur(10px)',
    } : {}),
  },
  skillBoxTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  skillIconBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  skillTextCol: {
    flex: 1,
  },
  skillBoxTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.2,
  },
  skillBoxSubtitle: {
    fontSize: 10,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.72)',
    marginTop: 1,
  },
  percentTextBig: {
    fontSize: 16,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: -0.3,
    marginTop: 8,
    marginBottom: 6,
  },
  progressBarTrack: {
    width: '100%',
    height: 5,
    borderRadius: 999,
    backgroundColor: 'rgba(0, 0, 0, 0.24)',
    position: 'relative',
    justifyContent: 'center',
    overflow: 'visible',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    shadowColor: '#FFFFFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 3,
  },
  progressBarEndIcon: {
    position: 'absolute',
    right: 0,
    top: -2.5,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 4,
    paddingTop: 2,
  },
  actionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.88)',
    letterSpacing: 0.2,
  },
  playButtonCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 2,
  },
});
