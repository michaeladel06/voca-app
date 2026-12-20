import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
  Platform,
  Image,
  Modal,
  TouchableWithoutFeedback,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Path } from 'react-native-svg';
import { Theme } from '@/constants/Theme';

export interface RoadmapLesson {
  id: string;
  number: number;
  title: string;
  type: 'vocab' | 'practice' | 'test';
  icon: string;
  startIdx?: number;
  endIdx?: number;
  wordCount?: number;
  status: 'completed' | 'available' | 'locked';
}

interface DuolingoRoadmapProps {
  lessons: RoadmapLesson[];
  themeColor: string;
  gradient?: [string, string, string];
  mascotSource?: any;
  onLessonPress: (lesson: RoadmapLesson) => void;
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Authentic Duolingo winding serpentine horizontal offsets (relative to center X)
const HORIZONTAL_OFFSETS = [0, -50, -70, -40, 0, 40, 70, 50];
const NODE_HEIGHT = 125; // Vertical distance per lesson step
const BUTTON_SIZE = 68;

export const DuolingoRoadmap: React.FC<DuolingoRoadmapProps> = ({
  lessons,
  themeColor,
  gradient,
  mascotSource,
  onLessonPress,
}) => {
  // Floating bounce animation for the "START" speech bubble over active node
  const bounceAnim = useRef(new Animated.Value(0)).current;

  // Colors dynamically derived from Section Card
  const primaryColor = gradient ? gradient[0] : (themeColor || '#229E67');
  const midColor = gradient ? gradient[1] : primaryColor;
  const darkColor = gradient ? gradient[2] : '#15803D';

  // Selected lesson for the Duolingo popup card
  const [selectedLesson, setSelectedLesson] = useState<RoadmapLesson | null>(null);

  useEffect(() => {
    // Continuous smooth floating bounce
    const bounceLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(bounceAnim, {
          toValue: -6,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(bounceAnim, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );
    bounceLoop.start();

    return () => {
      bounceLoop.stop();
    };
  }, []);

  const centerX = (SCREEN_WIDTH - 32) / 2;

  // Calculate coordinates for every node
  const nodePositions = lessons.map((_, idx) => {
    const offsetX = HORIZONTAL_OFFSETS[idx % HORIZONTAL_OFFSETS.length];
    return {
      x: centerX + offsetX,
      y: idx * NODE_HEIGHT + 50,
      offsetX,
    };
  });

  const svgTotalHeight = lessons.length * NODE_HEIGHT + 100;

  // Find the first available lesson (current active lesson)
  const activeIndex = lessons.findIndex((l) => l.status === 'available');
  const progressLimit = activeIndex >= 0 ? activeIndex : lessons.length - 1;

  // Build smooth cubic bezier curve segments for specific index ranges
  const buildSvgPathSegment = (fromIdx: number, toIdx: number) => {
    if (nodePositions.length < 2 || toIdx <= fromIdx) return '';
    const clampedFrom = Math.max(0, Math.min(fromIdx, nodePositions.length - 1));
    const clampedTo = Math.max(clampedFrom, Math.min(toIdx, nodePositions.length - 1));
    if (clampedTo === clampedFrom) return '';

    const startNode = nodePositions[clampedFrom];
    let d = `M ${startNode.x} ${startNode.y + BUTTON_SIZE / 2}`;

    for (let i = clampedFrom; i < clampedTo; i++) {
      const p1 = nodePositions[i];
      const p2 = nodePositions[i + 1];

      const startX = p1.x;
      const startY = p1.y + BUTTON_SIZE / 2;
      const endX = p2.x;
      const endY = p2.y + BUTTON_SIZE / 2;

      // Smooth Cubic Bezier
      const cp1X = startX;
      const cp1Y = startY + (endY - startY) * 0.5;
      const cp2X = endX;
      const cp2Y = startY + (endY - startY) * 0.5;

      d += ` C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${endX} ${endY}`;
    }
    return d;
  };

  const completedPathD = buildSvgPathSegment(0, progressLimit);
  const lockedPathD = buildSvgPathSegment(progressLimit, lessons.length - 1);
  const fullPathD = buildSvgPathSegment(0, lessons.length - 1);

  const handleNodeClick = (lesson: RoadmapLesson) => {
    setSelectedLesson(lesson);
  };

  const handleStartSelectedLesson = () => {
    if (selectedLesson) {
      const lessonToStart = selectedLesson;
      setSelectedLesson(null);
      onLessonPress(lessonToStart);
    }
  };

  return (
    <View style={[styles.container, { height: svgTotalHeight }]}>
      {/* Authentic Duolingo Smooth Solid 3D Path */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <Svg width={SCREEN_WIDTH - 32} height={svgTotalHeight}>
          {/* Base ambient soft glow for the whole route */}
          {fullPathD ? (
            <Path
              d={fullPathD}
              stroke={primaryColor + '20'}
              strokeWidth={22}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : null}

          {/* Unreached / Locked Road Ahead (Tactile Duolingo Stone Path) */}
          {lockedPathD ? (
            <>
              {/* 3D bevel shadow */}
              <Path
                d={lockedPathD}
                stroke="#CBD5E1"
                strokeWidth={14}
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Surface track */}
              <Path
                d={lockedPathD}
                stroke="#E2E8F0"
                strokeWidth={10}
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Stepping dashes */}
              <Path
                d={lockedPathD}
                stroke="#F8FAFC"
                strokeWidth={3}
                strokeDasharray="6, 6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </>
          ) : null}

          {/* Completed & Active Road Segment (Vibrant Section Card Color) */}
          {completedPathD ? (
            <>
              {/* 3D bottom bevel shadow */}
              <Path
                d={completedPathD}
                stroke={darkColor}
                strokeWidth={14}
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Luminous surface track */}
              <Path
                d={completedPathD}
                stroke={primaryColor}
                strokeWidth={10}
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Centerline gloss highlight */}
              <Path
                d={completedPathD}
                stroke="rgba(255, 255, 255, 0.55)"
                strokeWidth={3}
                strokeDasharray="6, 6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </>
          ) : null}
        </Svg>
      </View>

      {/* Mascot Side Encounter - dynamically placed on the side opposite the curve */}
      {mascotSource && lessons.length > 2 && (
        <View
          style={[
            styles.mascotEncounter,
            {
              top: NODE_HEIGHT * 1.5,
              right: 12,
            },
          ]}
        >
          <View style={[styles.mascotBubble, { borderColor: primaryColor + '40' }]}>
            <Text style={[styles.mascotBubbleText, { color: darkColor }]}>You got this! 🌟</Text>
          </View>
          <Image source={mascotSource} style={styles.mascotImage} resizeMode="contain" />
        </View>
      )}

      {/* Duolingo Winding Nodes */}
      {lessons.map((lesson, idx) => {
        const pos = nodePositions[idx];
        const isCompleted = lesson.status === 'completed';
        const isAvailable = lesson.status === 'available';
        const isLocked = lesson.status === 'locked';
        const isCurrentActive = idx === activeIndex;

        // Authentic 3D Colors dynamically matched to Section Card Theme
        let surfaceColor = primaryColor;
        let shadowColor = darkColor;

        if (isCompleted) {
          surfaceColor = primaryColor;
          shadowColor = darkColor;
        } else if (isAvailable) {
          if (lesson.type === 'test') {
            surfaceColor = '#FFC800'; // Gold milestone test
            shadowColor = '#D97706';
          } else if (lesson.type === 'practice') {
            surfaceColor = midColor;
            shadowColor = darkColor;
          } else {
            surfaceColor = primaryColor;
            shadowColor = darkColor;
          }
        } else {
          // Locked - Matte Duolingo Stone
          surfaceColor = '#E5E5E5';
          shadowColor = '#AFAFAF';
        }

        // Icon for node
        let nodeIcon: any = 'star';
        if (isCompleted) {
          nodeIcon = 'checkmark';
        } else if (isLocked) {
          nodeIcon = 'lock-closed';
        } else if (lesson.type === 'test') {
          nodeIcon = 'trophy';
        } else if (lesson.type === 'practice') {
          nodeIcon = 'barbell';
        } else {
          nodeIcon = 'star';
        }

        return (
          <View
            key={lesson.id}
            style={[
              styles.nodeWrapper,
              {
                left: pos.x - BUTTON_SIZE / 2,
                top: pos.y,
              },
            ]}
          >
            {/* Duolingo Floating "START" Tooltip above Active Node */}
            {isCurrentActive && (
              <Animated.View
                style={[
                  styles.activeTooltip,
                  {
                    transform: [{ translateY: bounceAnim }],
                  },
                ]}
              >
                <TouchableOpacity
                  activeOpacity={0.9}
                  onPress={() => handleNodeClick(lesson)}
                  style={[
                    styles.tooltipPill,
                    {
                      backgroundColor: primaryColor,
                      borderBottomColor: darkColor,
                    },
                  ]}
                >
                  <Text style={styles.tooltipText} numberOfLines={1}>
                    START
                  </Text>
                </TouchableOpacity>
                <View style={[styles.tooltipArrow, { borderTopColor: primaryColor }]} />
              </Animated.View>
            )}

            {/* Duolingo Progress Ring for Active Node with thematic glow */}
            {isCurrentActive && (
              <View
                style={[
                  styles.outerProgressRing,
                  {
                    borderColor: primaryColor,
                    shadowColor: primaryColor,
                  },
                ]}
              >
                <View style={styles.ringWhiteGap} />
              </View>
            )}

            {/* The 3D Duolingo Chunky Button */}
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => handleNodeClick(lesson)}
              style={[
                styles.duoButton,
                {
                  backgroundColor: surfaceColor,
                  borderBottomColor: shadowColor,
                },
              ]}
            >
              <Ionicons
                name={nodeIcon}
                size={isCompleted ? 32 : isLocked ? 22 : 28}
                color={isLocked ? '#AFAFAF' : '#FFFFFF'}
              />
            </TouchableOpacity>

            {/* Completed 3 Stars underneath */}
            {isCompleted && (
              <View style={styles.starsRow}>
                <Ionicons name="star" size={13} color="#F59E0B" />
                <Ionicons name="star" size={15} color="#F59E0B" style={{ marginTop: -2 }} />
                <Ionicons name="star" size={13} color="#F59E0B" />
              </View>
            )}
          </View>
        );
      })}

      {/* Duolingo Interactive Lesson Details Sheet */}
      <Modal
        visible={Boolean(selectedLesson)}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedLesson(null)}
      >
        <TouchableWithoutFeedback onPress={() => setSelectedLesson(null)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={[styles.modalCard, Theme.shadows.lg]}>
                {/* Top Lesson Title */}
                <View style={styles.modalHeader}>
                  <View style={[styles.modalHeaderBadge, { backgroundColor: primaryColor + '18', borderColor: primaryColor + '40' }]}>
                    <Text style={[styles.modalBadgeText, { color: darkColor }]}>
                      {selectedLesson?.type === 'test'
                        ? 'FINAL MASTERY'
                        : selectedLesson?.type === 'practice'
                        ? 'PRACTICE'
                        : `LESSON ${selectedLesson?.number}`}
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => setSelectedLesson(null)}
                    style={styles.modalCloseBtn}
                  >
                    <Ionicons name="close" size={20} color="#64748B" />
                  </TouchableOpacity>
                </View>

                <Text style={styles.modalTitle}>{selectedLesson?.title}</Text>
                <Text style={styles.modalDesc}>
                  {selectedLesson?.type === 'test'
                    ? 'Final scored evaluation. Score 80% or higher to pass this topic and earn your mastery badge!'
                    : selectedLesson?.type === 'practice'
                    ? 'Interactive vocabulary exercises and questions to reinforce your memory.'
                    : `Learn and master ${selectedLesson?.wordCount || 20} vocabulary words with native pronunciation and real examples.`}
                </Text>

                {/* Duolingo 3D Big Action Button */}
                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={handleStartSelectedLesson}
                  style={[
                    styles.modalStartBtn,
                    { backgroundColor: primaryColor, borderBottomColor: darkColor },
                    selectedLesson?.status === 'locked' && styles.modalBtnLocked,
                  ]}
                >
                  <Text style={styles.modalStartBtnText}>
                    {selectedLesson?.status === 'locked'
                      ? 'LOCKED 🔒'
                      : selectedLesson?.status === 'completed'
                      ? 'REVIEW (+10 XP) ▶'
                      : 'START (+10 XP) ▶'}
                  </Text>
                </TouchableOpacity>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    width: '100%',
    alignItems: 'center',
    marginVertical: 8,
  },
  nodeWrapper: {
    position: 'absolute',
    alignItems: 'center',
    width: BUTTON_SIZE,
    zIndex: 10,
  },
  // Authentic Duolingo 3D Button
  duoButton: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: BUTTON_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 7,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderTopWidth: 0,
    borderColor: 'rgba(0, 0, 0, 0.06)',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },
  outerProgressRing: {
    position: 'absolute',
    top: -8,
    left: -8,
    width: BUTTON_SIZE + 16,
    height: BUTTON_SIZE + 16,
    borderRadius: (BUTTON_SIZE + 16) / 2,
    borderWidth: 4,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: -1,
  },
  ringWhiteGap: {
    width: BUTTON_SIZE + 8,
    height: BUTTON_SIZE + 8,
    borderRadius: (BUTTON_SIZE + 8) / 2,
    backgroundColor: '#FFFFFF',
  },
  activeTooltip: {
    position: 'absolute',
    top: -46,
    width: 120,
    left: (BUTTON_SIZE - 120) / 2,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 30,
  },
  tooltipPill: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 14,
    borderBottomWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 5,
    elevation: 5,
  },
  tooltipText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 13,
    color: '#FFFFFF',
    letterSpacing: 0.6,
    textAlign: 'center',
    includeFontPadding: false,
  },
  tooltipArrow: {
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 6,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    marginTop: -1,
  },
  starsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 6,
  },
  mascotEncounter: {
    position: 'absolute',
    alignItems: 'center',
    zIndex: 8,
  },
  mascotImage: {
    width: 80,
    height: 80,
  },
  mascotBubble: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginBottom: 4,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  mascotBubbleText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 11,
    color: '#0F172A',
  },
  // Modal Sheet Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalCard: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 22,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  modalHeaderBadge: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  modalBadgeText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 11,
    color: '#059669',
    letterSpacing: 0.5,
  },
  modalCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 18,
    color: '#0F172A',
    marginBottom: 8,
  },
  modalDesc: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 14,
    color: '#64748B',
    lineHeight: 20,
    marginBottom: 20,
  },
  modalStartBtn: {
    backgroundColor: '#58CC02',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
    borderBottomWidth: 5,
    borderBottomColor: '#46A302',
  },
  modalBtnLocked: {
    backgroundColor: '#CBD5E1',
    borderBottomColor: '#94A3B8',
  },
  modalStartBtnText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 15,
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
});
