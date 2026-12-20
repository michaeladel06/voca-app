import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Section } from '../types';
import { Theme } from '../constants/Theme';

interface RoadmapNodeProps {
  section: Section;
  isCurrent?: boolean;
  onPress: (section: Section) => void;
}

export const RoadmapNode: React.FC<RoadmapNodeProps> = ({
  section,
  isCurrent = false,
  onPress,
}) => {
  const isLocked = section.status === 'locked';
  const isCompleted = section.status === 'completed';
  const isReady = section.status === 'test_ready';

  const getNodeBackground = () => {
    if (isCompleted) return Theme.colors.success;
    if (isLocked) return '#E2E8F0';
    return section.color || Theme.colors.primary;
  };

  const getStatusIcon = () => {
    if (isCompleted) return 'checkmark-circle';
    if (isLocked) return 'lock-closed';
    if (isReady) return 'flash';
    return 'play';
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => onPress(section)}
        style={[
          styles.nodeCircle,
          {
            backgroundColor: getNodeBackground(),
            borderColor: isCurrent ? Theme.colors.accent : 'transparent',
            borderWidth: isCurrent ? 4 : 0,
          },
          Theme.shadows.md,
        ]}
      >
        <Ionicons
          name={section.icon as any || 'book-outline'}
          size={28}
          color={isLocked ? Theme.colors.textMuted : '#FFFFFF'}
        />

        {/* Small floating badge */}
        <View
          style={[
            styles.badge,
            {
              backgroundColor: isCompleted
                ? '#10B981'
                : isLocked
                ? '#94A3B8'
                : Theme.colors.accent,
            },
          ]}
        >
          <Ionicons
            name={getStatusIcon()}
            size={12}
            color="#FFFFFF"
          />
        </View>
      </TouchableOpacity>

      {/* Info card underneath */}
      <View style={styles.labelContainer}>
        <View style={styles.titleRow}>
          <Text style={[styles.title, isLocked && styles.lockedText]}>
            {section.order_index}. {section.title}
          </Text>
        </View>
        <Text style={styles.titleAr}>{section.title_ar}</Text>
        
        {isCompleted ? (
          <View style={styles.completedTag}>
            <Ionicons name="trophy" size={12} color="#059669" />
            <Text style={styles.completedText}>Completed ({section.best_score || 100}%)</Text>
          </View>
        ) : isLocked ? (
          <Text style={styles.lockedSubtext}>Pass previous test to unlock</Text>
        ) : (
          <Text style={styles.readySubtext}>
            {isReady ? 'Test Ready! 🎯' : `${section.words_completed || 0} / ${section.total_words || 6} words`}
          </Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 18,
    width: '100%',
  },
  nodeCircle: {
    width: 74,
    height: 74,
    borderRadius: 37,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  labelContainer: {
    alignItems: 'center',
    marginTop: 8,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Theme.radius.md,
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
    maxWidth: 240,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  title: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 15,
    fontWeight: '700',
    color: Theme.colors.textPrimary,
    textAlign: 'center',
  },
  lockedText: {
    color: Theme.colors.textMuted,
  },
  titleAr: {
    fontFamily: 'Cairo-Bold',
    fontSize: 13,
    color: Theme.colors.textSecondary,
    marginTop: 2,
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  completedTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: Theme.radius.sm,
    marginTop: 6,
    gap: 4,
  },
  completedText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#059669',
  },
  lockedSubtext: {
    fontSize: 11,
    color: Theme.colors.textMuted,
    marginTop: 4,
  },
  readySubtext: {
    fontSize: 12,
    fontWeight: '600',
    color: Theme.colors.primary,
    marginTop: 4,
  },
});
