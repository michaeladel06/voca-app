import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { speakWord } from '../services/speech';
import { Theme } from '../constants/Theme';

interface AudioButtonProps {
  text: string;
  size?: number;
  color?: string;
  showSlowButton?: boolean;
}

export const AudioButton: React.FC<AudioButtonProps> = ({
  text,
  size = 22,
  color = Theme.colors.primary,
  showSlowButton = false,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = (slow = false) => {
    setIsPlaying(true);
    speakWord(text, {
      slow,
      onDone: () => setIsPlaying(false),
      onError: () => setIsPlaying(false),
    });
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => handlePlay(false)}
        style={[
          styles.button,
          {
            width: size * 1.8,
            height: size * 1.8,
            borderRadius: (size * 1.8) / 2,
            backgroundColor: isPlaying ? Theme.colors.primaryLight : '#F1F5F9',
          },
        ]}
      >
        <Ionicons
          name={isPlaying ? 'volume-high' : 'volume-medium-outline'}
          size={size}
          color={color}
        />
      </TouchableOpacity>

      {showSlowButton && (
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => handlePlay(true)}
          style={[styles.slowButton]}
        >
          <Ionicons name="speedometer-outline" size={14} color={Theme.colors.textSecondary} />
          <Text style={styles.slowText}>0.6x</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  slowButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Theme.radius.sm,
    gap: 4,
  },
  slowText: {
    fontSize: 11,
    fontWeight: '600',
    color: Theme.colors.textSecondary,
  },
});
