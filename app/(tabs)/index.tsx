import React, { useState, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import { useFocusEffect, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Section, UserProfile } from '@/types';
import { getSections, getUserProfile } from '@/services/database';
import { ProgressBar } from '@/components/ProgressBar';
import { StreakBadge, XpBadge } from '@/components/StreakBadge';
import { RoadmapNode } from '@/components/RoadmapNode';
import { Theme } from '@/constants/Theme';

export default function HomeScreen() {
  const [sections, setSections] = useState<Section[]>([]);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    try {
      const [secs, prof] = await Promise.all([getSections(), getUserProfile()]);
      setSections(secs);
      setProfile(prof);
    } catch (err) {
      console.warn('Failed to load home screen data:', err);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  // Find active / current section (first one that is available, in_progress, or test_ready)
  const currentSection =
    sections.find(
      (s) =>
        s.status === 'in_progress' ||
        s.status === 'test_ready' ||
        s.status === 'available'
    ) || sections[0];

  const handleSectionPress = (section: Section) => {
    if (section.status === 'locked') {
      Alert.alert(
        'Section Locked 🔒',
        `To unlock "${section.title}", you must pass the final test of the preceding section with at least ${section.passing_score}% score.`,
        [{ text: 'Understood' }]
      );
      return;
    }
    router.push(`/section/${section.id}` as any);
  };

  const handleContinueLearning = () => {
    if (!currentSection) return;
    router.push(`/section/${currentSection.id}` as any);
  };

  const completedCount = sections.filter((s) => s.status === 'completed').length;
  const overallPercentage = sections.length > 0 ? (completedCount / sections.length) * 100 : 0;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      {/* Top Gamification Header Stats */}
      <View style={styles.statsHeader}>
        <StreakBadge streak={profile?.streak || 1} />
        <XpBadge xp={profile?.xp || 0} />
        <View style={styles.levelBadge}>
          <Text style={styles.levelText}>Lvl {profile?.level || 1}</Text>
        </View>
      </View>

      {/* Hero "Current Section" Card */}
      {currentSection && (
        <View style={[styles.heroCard, Theme.shadows.md]}>
          <View style={styles.heroTop}>
            <View>
              <Text style={styles.heroSubtitle}>CURRENT SECTION</Text>
              <Text style={styles.heroTitle}>{currentSection.title}</Text>
              <Text style={styles.heroTitleAr}>{currentSection.title_ar}</Text>
            </View>

            <View
              style={[
                styles.iconCircle,
                { backgroundColor: currentSection.color || Theme.colors.primary },
              ]}
            >
              <Ionicons
                name={(currentSection.icon as any) || 'book'}
                size={26}
                color="#FFFFFF"
              />
            </View>
          </View>

          {/* Progress row */}
          <View style={styles.progressRow}>
            <Text style={styles.wordsLabel}>
              {currentSection.words_completed || 0} / {currentSection.total_words || 6} words
            </Text>
            <Text style={styles.percentLabel}>
              {Math.round(
                ((currentSection.words_completed || 0) /
                  (currentSection.total_words || 6)) *
                  100
              )}
              %
            </Text>
          </View>

          <ProgressBar
            progress={
              (currentSection.words_completed || 0) /
              (currentSection.total_words || 6)
            }
            color={currentSection.color || Theme.colors.primary}
            height={8}
          />

          {/* Action button */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleContinueLearning}
            style={[styles.continueButton, { backgroundColor: currentSection.color || Theme.colors.primary }]}
          >
            <Ionicons name="play" size={18} color="#FFFFFF" />
            <Text style={styles.continueButtonText}>Continue Learning</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Quick Summary Grid */}
      <View style={styles.summaryGrid}>
        <View style={[styles.summaryItem, Theme.shadows.sm]}>
          <Ionicons name="book-outline" size={20} color={Theme.colors.primary} />
          <Text style={styles.summaryNumber}>{profile?.words_learned || 0}</Text>
          <Text style={styles.summaryLabel}>Words Learned</Text>
        </View>

        <View style={[styles.summaryItem, Theme.shadows.sm]}>
          <Ionicons name="ribbon-outline" size={20} color={Theme.colors.success} />
          <Text style={styles.summaryNumber}>{profile?.tests_passed || 0}</Text>
          <Text style={styles.summaryLabel}>Tests Passed</Text>
        </View>

        <View style={[styles.summaryItem, Theme.shadows.sm]}>
          <Ionicons name="pie-chart-outline" size={20} color={Theme.colors.accent} />
          <Text style={styles.summaryNumber}>{Math.round(overallPercentage)}%</Text>
          <Text style={styles.summaryLabel}>Overall Mastery</Text>
        </View>
      </View>

      {/* Roadmap Path */}
      <View style={styles.roadmapHeader}>
        <Ionicons name="trail-sign-outline" size={20} color={Theme.colors.primary} />
        <Text style={styles.roadmapTitle}>Section Roadmap</Text>
      </View>

      <View style={styles.roadmapContainer}>
        {sections.map((section, index) => {
          const isCurrent = currentSection?.id === section.id;
          return (
            <View key={section.id} style={styles.nodeWrapper}>
              {/* Connector line between nodes */}
              {index > 0 && (
                <View
                  style={[
                    styles.connectorLine,
                    {
                      backgroundColor:
                        section.status !== 'locked' ? Theme.colors.primary : '#CBD5E1',
                    },
                  ]}
                />
              )}
              <RoadmapNode
                section={section}
                isCurrent={isCurrent}
                onPress={handleSectionPress}
              />
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  statsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  levelBadge: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: Theme.radius.full,
    borderWidth: 1,
    borderColor: '#E0E7FF',
  },
  levelText: {
    fontSize: 13,
    fontWeight: '700',
    color: Theme.colors.primary,
  },
  heroCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: Theme.radius.xl,
    padding: 20,
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
    marginBottom: 20,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  heroSubtitle: {
    fontSize: 11,
    fontWeight: '800',
    color: Theme.colors.textMuted,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Theme.colors.textPrimary,
    marginTop: 2,
  },
  heroTitleAr: {
    fontSize: 15,
    color: Theme.colors.textSecondary,
    marginTop: 2,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  wordsLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: Theme.colors.textSecondary,
  },
  percentLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: Theme.colors.textPrimary,
  },
  continueButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: Theme.radius.lg,
    marginTop: 18,
    gap: 8,
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  summaryGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  summaryItem: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: Theme.radius.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
  },
  summaryNumber: {
    fontSize: 18,
    fontWeight: '800',
    color: Theme.colors.textPrimary,
    marginTop: 6,
  },
  summaryLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: Theme.colors.textSecondary,
    marginTop: 2,
    textAlign: 'center',
  },
  roadmapHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  roadmapTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Theme.colors.textPrimary,
  },
  roadmapContainer: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  nodeWrapper: {
    width: '100%',
    alignItems: 'center',
    position: 'relative',
  },
  connectorLine: {
    width: 4,
    height: 32,
    borderRadius: 2,
    alignSelf: 'center',
  },
});
