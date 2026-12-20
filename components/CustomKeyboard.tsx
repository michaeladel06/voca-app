import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface CustomKeyboardProps {
  onKeyPress: (char: string) => void;
  onBackspace: () => void;
  onSpace: () => void;
  onSubmit?: () => void;
  themeColor?: string;
  darkColor?: string;
  submitLabel?: string;
  disabled?: boolean;
}

const ROW_1 = ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'];
const ROW_2 = ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'];
const ROW_3 = ['z', 'x', 'c', 'v', 'b', 'n', 'm'];

export const CustomKeyboard: React.FC<CustomKeyboardProps> = ({
  onKeyPress,
  onBackspace,
  onSpace,
  onSubmit,
  themeColor = '#229E67',
  darkColor = '#1C8E5B',
  submitLabel = 'Done',
  disabled = false,
}) => {
  const insets = useSafeAreaInsets();
  const [isShift, setIsShift] = useState(false);

  const triggerHaptic = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    }
  };

  const handleCharPress = (char: string) => {
    if (disabled) return;
    triggerHaptic();
    const finalChar = isShift ? char.toUpperCase() : char.toLowerCase();
    onKeyPress(finalChar);
    // Auto unshift after single letter like native iOS keyboard unless double-tapped
    if (isShift) {
      setIsShift(false);
    }
  };

  const handleBackspace = () => {
    if (disabled) return;
    triggerHaptic();
    onBackspace();
  };

  const handleSpace = () => {
    if (disabled) return;
    triggerHaptic();
    onSpace();
  };

  const toggleShift = () => {
    if (disabled) return;
    triggerHaptic();
    setIsShift((prev) => !prev);
  };

  const handleSubmit = () => {
    if (disabled || !onSubmit) return;
    triggerHaptic();
    onSubmit();
  };

  return (
    <View
      style={[
        styles.keyboardContainer,
        { paddingBottom: Math.max(insets.bottom, 10) },
      ]}
    >
      {/* Top row */}
      <View style={styles.row}>
        {ROW_1.map((char) => {
          const display = isShift ? char.toUpperCase() : char;
          return (
            <TouchableOpacity
              key={char}
              activeOpacity={0.65}
              disabled={disabled}
              onPress={() => handleCharPress(char)}
              style={styles.keyBtn}
            >
              <Text style={styles.keyText}>{display}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Middle row */}
      <View style={[styles.row, styles.row2]}>
        {ROW_2.map((char) => {
          const display = isShift ? char.toUpperCase() : char;
          return (
            <TouchableOpacity
              key={char}
              activeOpacity={0.65}
              disabled={disabled}
              onPress={() => handleCharPress(char)}
              style={styles.keyBtn}
            >
              <Text style={styles.keyText}>{display}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Bottom row with Shift & Backspace */}
      <View style={styles.row}>
        {/* Shift Key */}
        <TouchableOpacity
          activeOpacity={0.65}
          disabled={disabled}
          onPress={toggleShift}
          style={[
            styles.specialKeyBtn,
            isShift && {
              backgroundColor: themeColor,
              borderColor: darkColor,
              borderBottomColor: darkColor,
            },
          ]}
        >
          <Ionicons
            name={isShift ? 'arrow-up' : 'arrow-up-outline'}
            size={20}
            color={isShift ? '#FFFFFF' : '#0F172A'}
          />
        </TouchableOpacity>

        {ROW_3.map((char) => {
          const display = isShift ? char.toUpperCase() : char;
          return (
            <TouchableOpacity
              key={char}
              activeOpacity={0.65}
              disabled={disabled}
              onPress={() => handleCharPress(char)}
              style={styles.keyBtn}
            >
              <Text style={styles.keyText}>{display}</Text>
            </TouchableOpacity>
          );
        })}

        {/* Backspace Key */}
        <TouchableOpacity
          activeOpacity={0.65}
          disabled={disabled}
          onPress={handleBackspace}
          style={[styles.specialKeyBtn, styles.backspaceKey]}
        >
          <Ionicons name="backspace-outline" size={20} color="#0F172A" />
        </TouchableOpacity>
      </View>

      {/* Space & Action row */}
      <View style={styles.row}>
        {/* Space Bar */}
        <TouchableOpacity
          activeOpacity={0.65}
          disabled={disabled}
          onPress={handleSpace}
          style={[styles.keyBtn, styles.spaceBar]}
        >
          <Text style={styles.spaceBarText}>space</Text>
        </TouchableOpacity>

        {/* Optional Action / Check key */}
        {onSubmit ? (
          <TouchableOpacity
            activeOpacity={0.8}
            disabled={disabled}
            onPress={handleSubmit}
            style={[
              styles.actionKeyBtn,
              { backgroundColor: themeColor, borderBottomColor: darkColor },
            ]}
          >
            <Text style={styles.actionKeyText}>{submitLabel}</Text>
            <Ionicons name="checkmark" size={16} color="#FFFFFF" />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  keyboardContainer: {
    backgroundColor: '#E2E8F0',
    paddingTop: 8,
    paddingHorizontal: 5,
    borderTopWidth: 1,
    borderTopColor: '#CBD5E1',
    gap: 7,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 5,
  },
  row2: {
    paddingHorizontal: 12,
  },
  keyBtn: {
    flex: 1,
    height: 44,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderBottomWidth: 3,
    borderBottomColor: '#CBD5E1',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 1,
  },
  keyText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 18,
    color: '#0F172A',
  },
  specialKeyBtn: {
    flex: 1.35,
    height: 44,
    backgroundColor: '#CBD5E1',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#94A3B8',
    borderBottomWidth: 3,
    borderBottomColor: '#64748B',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 1,
  },
  backspaceKey: {
    backgroundColor: '#CBD5E1',
  },
  spaceBar: {
    flex: 3,
    height: 42,
  },
  spaceBarText: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 13,
    color: '#64748B',
  },
  actionKeyBtn: {
    flex: 1.2,
    height: 42,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    gap: 4,
    borderBottomWidth: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  actionKeyText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 14,
    color: '#FFFFFF',
  },
});
