import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  Animated,
  Easing,
  NativeSyntheticEvent,
  NativeScrollEvent,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NavigationBar } from 'expo-navigation-bar';
import { Section } from '@/types';
import { getSectionGradient, getSectionTheme } from '@/constants/sectionThemes';
import { SEED_SECTIONS } from '@/data/seedData';

interface SectionIntroCardProps {
  section: Section;
  gradient?: [string, string, string];
  wordCount: number;
  lessonCount: number;
  onStartSection: () => void;
  onClose: () => void;
}

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const SectionIntroCard: React.FC<SectionIntroCardProps> = ({
  section,
  gradient: propGradient,
  wordCount,
  lessonCount,
  onStartSection,
  onClose,
}) => {
  const insets = useSafeAreaInsets();
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollRef = useRef<any>(null);
  const scrollX = useRef(new Animated.Value(0)).current;

  const cardIndex = Math.max((section.order_index || 1) - 1, 0);
  const theme = getSectionTheme(section.title, cardIndex);
  const gradient: [string, string, string] = propGradient || getSectionGradient(
    section.color || section.title,
    cardIndex
  );

  // Ensure both English and Arabic titles & descriptions are always reliably present
  const seedMatch = SEED_SECTIONS.find(
    (s) => s.id === section.id || s.title?.toLowerCase() === (section.title || '').trim().toLowerCase()
  );

  const englishTitle = (section.title || seedMatch?.title || '').trim();
  const arabicTitle = (section.title_ar || seedMatch?.title_ar || '').trim();

  const slides = [
    {
      titleEnglish: englishTitle,
      titleArabic: arabicTitle,
      subtitle: `${wordCount} Vocabulary Words`,
      badge: '100 % Section Ready',
    },
    {
      titleEnglish: 'Topic Overview',
      titleArabic: undefined,
      subtitle: section.description || seedMatch?.description || 'Master essential vocabulary and expressions',
      badge: theme.role || 'Language Skills',
    },
    {
      titleEnglish: 'Roadmap Journey',
      titleArabic: undefined,
      subtitle: `${lessonCount} Lessons, Exercises & Tests`,
      badge: 'Step-by-Step Path',
    },
    {
      titleEnglish: 'Start Learning!',
      titleArabic: undefined,
      subtitle: 'Unlock progress & boost your daily streak',
      badge: '100 % Motivation',
    },
  ];

  const cardWidth = SCREEN_WIDTH;

  const fadeAnim = useRef(new Animated.Value(1)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const mascotTranslateY = useRef(new Animated.Value(18)).current;
  const isExitingRef = useRef(false);

  useEffect(() => {
    Animated.spring(mascotTranslateY, {
      toValue: 0,
      friction: 8,
      tension: 40,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleStart = () => {
    if (isExitingRef.current) return;
    isExitingRef.current = true;

    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 180,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1.04,
        duration: 180,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onStartSection();
    });
  };

  const handleClose = () => {
    if (isExitingRef.current) return;
    isExitingRef.current = true;
    onClose();
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const slide = Math.round(event.nativeEvent.contentOffset.x / cardWidth);
    if (slide >= 0 && slide < slides.length && slide !== activeSlide) {
      setActiveSlide(slide);
    }
  };

  const handleDotPress = (index: number) => {
    scrollRef.current?.scrollTo({ x: index * cardWidth, animated: true });
    setActiveSlide(index);
  };

  const handlePlayPress = () => {
    if (activeSlide < slides.length - 1) {
      const nextSlide = activeSlide + 1;
      scrollRef.current?.scrollTo({ x: nextSlide * cardWidth, animated: true });
      setActiveSlide(nextSlide);
    } else {
      handleStart();
    }
  };

  return (
    <Animated.View
      style={[
        styles.fullScreenContainer,
        {
          backgroundColor: gradient[2],
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }],
        },
      ]}
    >
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <NavigationBar style="light" />

      {/* Rich Full-Screen Theme Gradient */}
      <LinearGradient
        colors={gradient}
        locations={[0, 0.5, 1]}
        start={{ x: 0.1, y: 0.05 }}
        end={{ x: 0.9, y: 0.95 }}
        style={StyleSheet.absoluteFill}
      />

      {/* Top Specular Sheen Highlight */}
      <LinearGradient
        colors={['rgba(255, 255, 255, 0.22)', 'rgba(255, 255, 255, 0.03)', 'transparent']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 0.7 }}
        style={styles.specularSheen}
      />

      {/* Top Action Bar - Absolute overlay with rock-solid padding */}
      <View style={[styles.topBar, { paddingTop: (insets.top > 0 ? insets.top : 24) + 10 }]}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handleClose}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          style={styles.iconCircleBtn}
        >
          <Ionicons name="close" size={24} color="#FFFFFF" />
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handleStart}
          style={styles.skipBtn}
        >
          <Text style={styles.skipBtnText}>Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Giant Mascot Character Illustration in upper center - Centered with zero layout shift */}
      <Animated.View
        style={[
          styles.heroMascotArea,
          { transform: [{ translateY: mascotTranslateY }] },
        ]}
      >
        {theme?.iconSource || theme?.icon3dUrl ? (
          <Image
            source={theme.iconSource || { uri: theme.icon3dUrl }}
            style={styles.mascotImage}
            resizeMode="contain"
          />
        ) : (
          <Ionicons name="sparkles" size={160} color="rgba(255, 255, 255, 0.9)" />
        )}

        {/* Soft ambient ground shadow */}
        <View style={styles.mascotShadow} />
      </Animated.View>

      {/* Bottom Content Area: Paging Carousel */}
      <View style={[styles.bottomSection, { paddingBottom: Math.max(insets.bottom, 20) + 12 }]}>
        <Animated.ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { x: scrollX } } }],
            {
              useNativeDriver: false,
              listener: (event: NativeSyntheticEvent<NativeScrollEvent>) => {
                const slide = Math.round(event.nativeEvent.contentOffset.x / cardWidth);
                if (slide >= 0 && slide < slides.length && slide !== activeSlide) {
                  setActiveSlide(slide);
                }
              },
            }
          )}
          scrollEventThrottle={16}
          style={styles.slidesScrollView}
        >
          {slides.map((s, idx) => (
            <View key={idx} style={[styles.slideSlide, { width: cardWidth }]}>
              <View style={styles.textContainer}>
                {/* English Title */}
                <Text
                  style={styles.mainTitleLine}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  minimumFontScale={0.75}
                >
                  {s.titleEnglish}
                </Text>

                {/* Arabic Section Name - only shown for Slide 1 */}
                {s.titleArabic ? (
                  <Text
                    style={styles.arabicTitleLine}
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    minimumFontScale={0.75}
                  >
                    {s.titleArabic}
                  </Text>
                ) : null}

                {/* Subtitle */}
                <Text style={styles.subtitleText} numberOfLines={1}>
                  {s.subtitle}
                </Text>

                {/* Status Badge */}
                <Text style={styles.badgeText} numberOfLines={1}>
                  {s.badge}
                </Text>
              </View>
            </View>
          ))}
        </Animated.ScrollView>

        {/* Bottom Navigation Row: Dots on Left, Play Pill Button on Right */}
        <View style={styles.bottomNavRow}>
          {/* Smooth Real-time Animated Pagination Dots */}
          <View style={styles.dotsRow}>
            {slides.map((_, idx) => {
              const inputRange = [
                (idx - 1) * cardWidth,
                idx * cardWidth,
                (idx + 1) * cardWidth,
              ];

              const dotWidth = scrollX.interpolate({
                inputRange,
                outputRange: [8, 26, 8],
                extrapolate: 'clamp',
              });

              const dotOpacity = scrollX.interpolate({
                inputRange,
                outputRange: [0.35, 1, 0.35],
                extrapolate: 'clamp',
              });

              return (
                <TouchableOpacity
                  key={idx}
                  activeOpacity={0.8}
                  onPress={() => handleDotPress(idx)}
                  hitSlop={{ top: 12, bottom: 12, left: 8, right: 8 }}
                >
                  <Animated.View
                    style={[
                      styles.dot,
                      {
                        width: dotWidth,
                        opacity: dotOpacity,
                      },
                    ]}
                  />
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Play Pill Button */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handlePlayPress}
            style={styles.playButton}
          >
            <Ionicons name="play" size={24} color="#FFFFFF" style={styles.playIcon} />
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  fullScreenContainer: {
    flex: 1,
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  specularSheen: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 220,
    zIndex: 1,
  },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    zIndex: 20,
  },
  iconCircleBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  skipBtn: {
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  skipBtnText: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 14,
    color: '#FFFFFF',
    letterSpacing: 0.2,
  },
  heroMascotArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingTop: 48,
    zIndex: 5,
  },
  mascotImage: {
    width: SCREEN_WIDTH * 0.74,
    height: SCREEN_HEIGHT * 0.38,
    maxWidth: 320,
    maxHeight: 340,
  },
  mascotShadow: {
    width: 150,
    height: 15,
    borderRadius: 40,
    backgroundColor: 'rgba(0, 0, 0, 0.16)',
    marginTop: 8,
  },
  bottomSection: {
    zIndex: 10,
  },
  slidesScrollView: {
    maxHeight: 220,
  },
  slideSlide: {
    paddingHorizontal: 32,
    justifyContent: 'flex-end',
  },
  textContainer: {
    marginBottom: 8,
  },
  mainTitleLine: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 32,
    color: '#FFFFFF',
    lineHeight: 38,
    letterSpacing: -0.5,
    textAlign: 'left',
    textShadowColor: 'rgba(0, 0, 0, 0.25)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },
  arabicTitleLine: {
    fontFamily: 'Cairo-Bold',
    fontSize: 27,
    color: '#FFFFFF',
    lineHeight: 38,
    marginTop: 2,
    marginBottom: 4,
    textAlign: 'right',
    writingDirection: 'rtl',
    textShadowColor: 'rgba(0, 0, 0, 0.25)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },
  subtitleText: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 15,
    color: 'rgba(255, 255, 255, 0.94)',
    marginTop: 6,
    textAlign: 'left',
    letterSpacing: 0.1,
  },
  badgeText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.85)',
    marginTop: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  bottomNavRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 32,
    paddingTop: 16,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
    shadowColor: '#FFFFFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 4,
  },
  playButton: {
    width: 92,
    height: 52,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.32)',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playIcon: {
    marginLeft: 3,
  },
});
