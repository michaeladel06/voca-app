import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Theme } from '../constants/Theme';

interface StreakBadgeProps {
  streak: number;
}

export const StreakBadge: React.FC<StreakBadgeProps> = ({ streak }) => {
  return (
    <View style={styles.container}>
      <Ionicons name="flame" size={18} color={Theme.colors.streak} />
      <Text style={styles.text}>{streak}d</Text>
    </View>
  );
};

interface XpBadgeProps {
  xp: number;
}

export const XpBadge: React.FC<XpBadgeProps> = ({ xp }) => {
  return (
    <View style={[styles.container, styles.xpContainer]}>
      <Ionicons name="star" size={16} color={Theme.colors.accent} />
      <Text style={[styles.text, styles.xpText]}>{xp.toLocaleString()} XP</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF7ED',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Theme.radius.full,
    borderWidth: 1,
    borderColor: '#FFEDD5',
    gap: 4,
  },
  xpContainer: {
    backgroundColor: '#FEF3C7',
    borderColor: '#FDE68A',
  },
  text: {
    fontSize: 13,
    fontWeight: '700',
    color: Theme.colors.streak,
  },
  xpText: {
    color: '#B45309',
  },
});
