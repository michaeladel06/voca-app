import React, { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { UserProfile, Section } from '@/types';
import { getUserProfile, getSections, getSyncQueue, resetAllData } from '@/services/database';
import { syncPendingQueue } from '@/services/supabase';
import { Theme } from '@/constants/Theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const WEEK_DAYS = [
  { key: 'mon', label: 'Mon', dayIndex: 1 },
  { key: 'tue', label: 'Tue', dayIndex: 2 },
  { key: 'wed', label: 'Wed', dayIndex: 3 },
  { key: 'thu', label: 'Thu', dayIndex: 4 },
  { key: 'fri', label: 'Fri', dayIndex: 5 },
  { key: 'sat', label: 'Sat', dayIndex: 6 },
  { key: 'sun', label: 'Sun', dayIndex: 0 },
];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [sections, setSections] = useState<Section[]>([]);
  const [pendingSyncs, setPendingSyncs] = useState<number>(0);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const loadProfile = async () => {
    const [prof, secs, queue] = await Promise.all([
      getUserProfile(),
      getSections(),
      getSyncQueue(),
    ]);
    setProfile(prof);
    setSections(secs);
    setPendingSyncs(queue.length);
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadProfile();
    setRefreshing(false);
  };

  const handleSyncNow = async () => {
    setIsSyncing(true);
    const res = await syncPendingQueue();
    setIsSyncing(false);
    if (res.success) {
      Alert.alert('Synchronized', 'All local progress has been synchronized with the cloud backend.');
      await loadProfile();
    } else {
      Alert.alert('Sync Waiting', 'Working offline. Changes are saved locally and will auto-sync when online.');
    }
  };

  const handleResetData = () => {
    Alert.alert(
      'Reset Local Data',
      'Are you sure you want to reset all your learning progress and XP back to Section 1?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            await resetAllData();
            await loadProfile();
            Alert.alert('Reset Complete', 'Your learning journey has been reset.');
          },
        },
      ]
    );
  };

  const completedCount = sections.filter((s) => s.status === 'completed').length;
  const unlockedCount = sections.filter((s) => s.status !== 'locked').length;

  const currentStreak = profile?.streak || 1;
  const todayDayIndex = new Date().getDay();
  const streakInWeek = Math.min(Math.max(currentStreak % 7 === 0 && currentStreak > 0 ? 7 : currentStreak % 7, 1), 7);
  const streakPercent = Math.round((streakInWeek / 7) * 100);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: Math.max(insets.top + 8, 16),
          paddingBottom: Math.max(insets.bottom + 85, 120),
        },
      ]}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      {/* Profile Header */}
      <View style={[styles.profileHeaderCard, Theme.shadows.md]}>
        <View style={styles.avatarCircle}>
          <Ionicons name="person" size={40} color="#FFFFFF" />
        </View>

        <Text style={styles.userName}>{profile?.name || 'English Learner'}</Text>
        <Text style={styles.userEmail}>{profile?.email || 'Offline Guest Account'}</Text>

        <View style={styles.levelTag}>
          <Ionicons name="ribbon" size={14} color="#FFFFFF" />
          <Text style={styles.levelTagText}>Level {profile?.level || 1} • Advanced Beginner</Text>
        </View>
      </View>

      {/* 7-Day Streak Progress Banner */}
      <View style={[styles.streakCard, Theme.shadows.sm]}>
        <View style={styles.streakCardHeader}>
          <View style={styles.flameCircle}>
            <Text style={styles.flameIcon}>🔥</Text>
          </View>
          <View style={styles.streakInfo}>
            <View style={styles.streakCountRow}>
              <Text style={styles.streakCountNumber}>{currentStreak} Day Streak!</Text>
              <View style={styles.streakGoalBadge}>
                <Text style={styles.streakGoalBadgeText}>{streakInWeek}/7 Days</Text>
              </View>
            </View>
            <Text style={styles.streakMotivation}>
              Practice daily to build permanent vocabulary retention!
            </Text>
          </View>
        </View>

        {/* 7-Day Weekly Tracker */}
        <View style={styles.weekDaysContainer}>
          {WEEK_DAYS.map((day, idx) => {
            const isToday = day.dayIndex === todayDayIndex;
            const isPastCompleted = idx < streakInWeek;
            const isActive = isPastCompleted || isToday;

            return (
              <View key={day.key} style={styles.dayCol}>
                <View
                  style={[
                    styles.dayCircle,
                    isActive && styles.dayCircleActive,
                    isToday && styles.dayCircleToday,
                  ]}
                >
                  {isActive ? (
                    <Ionicons
                      name="flame"
                      size={15}
                      color={isToday ? '#EA580C' : '#F97316'}
                    />
                  ) : (
                    <View style={styles.dayDotInactive} />
                  )}
                </View>
                <Text
                  style={[
                    styles.dayLabel,
                    isActive && styles.dayLabelActive,
                    isToday && styles.dayLabelToday,
                  ]}
                >
                  {day.label}
                </Text>
              </View>
            );
          })}
        </View>

        {/* Streak Progress Track */}
        <View style={styles.streakTrackWrapper}>
          <View style={styles.streakTrack}>
            <View style={[styles.streakFill, { width: `${streakPercent}%` }]} />
          </View>
          <View style={styles.streakFooterRow}>
            <Text style={styles.streakFooterText}>
              {7 - streakInWeek > 0
                ? `${7 - streakInWeek} day${7 - streakInWeek > 1 ? 's' : ''} to 7-day milestone`
                : '7-day goal achieved! 🎉'}
            </Text>
            <Text style={styles.streakRewardText}>+50 XP Bonus</Text>
          </View>
        </View>
      </View>

      {/* Cloud Sync Status Banner */}
      <View style={[styles.syncBanner, Theme.shadows.sm]}>
        <View style={styles.syncLeft}>
          <View
            style={[
              styles.syncDot,
              { backgroundColor: pendingSyncs === 0 ? '#10B981' : '#F59E0B' },
            ]}
          />
          <View>
            <Text style={styles.syncTitle}>
              {pendingSyncs === 0 ? 'Cloud Synchronized' : `${pendingSyncs} items pending sync`}
            </Text>
            <Text style={styles.syncSubtitle}>
              Offline-first: SQLite is your local source of truth
            </Text>
          </View>
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          disabled={isSyncing}
          onPress={handleSyncNow}
          style={styles.syncBtn}
        >
          <Ionicons
            name={isSyncing ? 'refresh-circle' : 'cloud-upload-outline'}
            size={18}
            color={Theme.colors.primary}
          />
          <Text style={styles.syncBtnText}>{isSyncing ? 'Syncing...' : 'Sync'}</Text>
        </TouchableOpacity>
      </View>

      {/* Stats Grid */}
      <Text style={styles.sectionHeader}>Learning Statistics</Text>
      <View style={styles.statsGrid}>
        <View style={[styles.statBox, Theme.shadows.sm]}>
          <Ionicons name="star" size={24} color={Theme.colors.xp} />
          <Text style={styles.statValue}>{(profile?.xp || 0).toLocaleString()}</Text>
          <Text style={styles.statLabel}>Total XP</Text>
        </View>

        <View style={[styles.statBox, Theme.shadows.sm]}>
          <Ionicons name="flame" size={24} color={Theme.colors.streak} />
          <Text style={styles.statValue}>{profile?.streak || 1} Days</Text>
          <Text style={styles.statLabel}>Current Streak</Text>
        </View>

        <View style={[styles.statBox, Theme.shadows.sm]}>
          <Ionicons name="trophy" size={24} color="#059669" />
          <Text style={styles.statValue}>{profile?.tests_passed || 0}</Text>
          <Text style={styles.statLabel}>Final Tests Passed</Text>
        </View>

        <View style={[styles.statBox, Theme.shadows.sm]}>
          <Ionicons name="checkmark-circle" size={24} color={Theme.colors.primary} />
          <Text style={styles.statValue}>{completedCount} / 12</Text>
          <Text style={styles.statLabel}>Sections Finished</Text>
        </View>
      </View>

      {/* Progress Breakdown */}
      <View style={[styles.breakdownCard, Theme.shadows.sm]}>
        <Text style={styles.breakdownTitle}>Curriculum Mastery</Text>

        <View style={styles.breakdownRow}>
          <Text style={styles.breakdownLabel}>Unlocked Sections</Text>
          <Text style={styles.breakdownValue}>{unlockedCount} of 12</Text>
        </View>

        <View style={styles.breakdownRow}>
          <Text style={styles.breakdownLabel}>Total Words Learned</Text>
          <Text style={styles.breakdownValue}>{profile?.words_learned || 0} words</Text>
        </View>

        <View style={styles.breakdownRow}>
          <Text style={styles.breakdownLabel}>Required Test Passing Score</Text>
          <Text style={styles.breakdownValue}>80%</Text>
        </View>
      </View>

      {/* Settings & Admin Menu */}
      <Text style={styles.sectionHeader}>Settings & Tools</Text>

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => router.push('/auth' as any)}
        style={[styles.menuItem, Theme.shadows.sm]}
      >
        <Ionicons name="cloud-outline" size={22} color={Theme.colors.primary} />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={styles.menuTitle}>Cloud Backup & Account</Text>
          <Text style={styles.menuSubtitle}>Login or sign up to backup progress across devices</Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color={Theme.colors.textMuted} />
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => router.push('/admin' as any)}
        style={[styles.menuItem, Theme.shadows.sm]}
      >
        <Ionicons name="speedometer-outline" size={22} color="#8B5CF6" />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={styles.menuTitle}>Admin Dashboard</Text>
          <Text style={styles.menuSubtitle}>Manage sections, words, quizzes, and database inspector</Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color={Theme.colors.textMuted} />
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={handleResetData}
        style={[styles.menuItem, Theme.shadows.sm, { marginTop: 8 }]}
      >
        <Ionicons name="trash-outline" size={22} color={Theme.colors.danger} />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={[styles.menuTitle, { color: Theme.colors.danger }]}>Reset Local Learning Data</Text>
          <Text style={styles.menuSubtitle}>Clear all progress and start fresh from Section 1</Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color={Theme.colors.textMuted} />
      </TouchableOpacity>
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
    paddingBottom: 110,
  },
  profileHeaderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: Theme.radius.xl,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
    marginBottom: 16,
  },
  avatarCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  userName: {
    fontSize: 22,
    fontWeight: '800',
    color: Theme.colors.textPrimary,
  },
  userEmail: {
    fontSize: 13,
    color: Theme.colors.textSecondary,
    marginTop: 2,
  },
  levelTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: Theme.radius.full,
    marginTop: 12,
    gap: 6,
  },
  levelTagText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  syncBanner: {
    backgroundColor: '#FFFFFF',
    borderRadius: Theme.radius.lg,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
    marginBottom: 20,
  },
  syncLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  syncDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  syncTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Theme.colors.textPrimary,
  },
  syncSubtitle: {
    fontSize: 11,
    color: Theme.colors.textSecondary,
  },
  syncBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Theme.radius.md,
    gap: 4,
  },
  syncBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: Theme.colors.primary,
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: '800',
    color: Theme.colors.textPrimary,
    marginBottom: 12,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  statBox: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: Theme.radius.lg,
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: Theme.colors.textPrimary,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: Theme.colors.textSecondary,
    marginTop: 2,
    textAlign: 'center',
  },
  breakdownCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: Theme.radius.lg,
    padding: 16,
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
    marginBottom: 24,
  },
  breakdownTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Theme.colors.textPrimary,
    marginBottom: 12,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  breakdownLabel: {
    fontSize: 13,
    color: Theme.colors.textSecondary,
  },
  breakdownValue: {
    fontSize: 13,
    fontWeight: '700',
    color: Theme.colors.textPrimary,
  },
  menuItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: Theme.radius.lg,
    padding: 16,
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  menuTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Theme.colors.textPrimary,
  },
  menuSubtitle: {
    fontSize: 12,
    color: Theme.colors.textSecondary,
    marginTop: 2,
  },
  streakCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: Theme.radius.xl,
    padding: 18,
    borderWidth: 1.5,
    borderColor: '#FED7AA',
    marginBottom: 16,
  },
  streakCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 14,
  },
  flameCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFF7ED',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FFEDD5',
  },
  flameIcon: {
    fontSize: 22,
  },
  streakInfo: {
    flex: 1,
  },
  streakCountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  streakCountNumber: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.2,
  },
  streakGoalBadge: {
    backgroundColor: '#FFF7ED',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FED7AA',
  },
  streakGoalBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#EA580C',
  },
  streakMotivation: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
    marginTop: 2,
    lineHeight: 16,
  },
  weekDaysContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 10,
    marginBottom: 12,
  },
  dayCol: {
    alignItems: 'center',
    gap: 4,
  },
  dayCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  dayCircleActive: {
    backgroundColor: '#FFF7ED',
    borderColor: '#FDBA74',
  },
  dayCircleToday: {
    borderWidth: 2,
    borderColor: '#EA580C',
    shadowColor: '#EA580C',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 2,
  },
  dayDotInactive: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#CBD5E1',
  },
  dayLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#94A3B8',
  },
  dayLabelActive: {
    color: '#EA580C',
    fontWeight: '700',
  },
  dayLabelToday: {
    color: '#EA580C',
    fontWeight: '800',
  },
  streakTrackWrapper: {
    gap: 6,
  },
  streakTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#F1F5F9',
    overflow: 'hidden',
  },
  streakFill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: '#F97316',
  },
  streakFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  streakFooterText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748B',
  },
  streakRewardText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#D97706',
  },
});
