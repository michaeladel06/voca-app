import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { supabase, downloadCloudProgress, syncPendingQueue } from '@/services/supabase';
import { getUserProfile } from '@/services/database';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Theme } from '@/constants/Theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function AuthScreen() {
  const insets = useSafeAreaInsets();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Missing Info', 'Please enter your email and password.');
      return;
    }

    setLoading(true);
    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password: password.trim(),
          options: {
            data: {
              name: name.trim() || 'Learner',
            },
          },
        });

        if (error) {
          Alert.alert('Sign Up Notice', error.message);
        } else {
          const profile = await getUserProfile();
          profile.name = name.trim() || 'Learner';
          profile.email = email.trim();
          if (data.user?.id) profile.user_id = data.user.id;
          await AsyncStorage.setItem('@voca_user_profile', JSON.stringify(profile));

          // Sync local progress to user's new account
          await syncPendingQueue();
          Alert.alert(
            'Account Created! 🎉',
            'Your local progress has been linked to your cloud account. You can now restore progress on any device!',
            [{ text: 'Continue', onPress: () => router.back() }]
          );
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password: password.trim(),
        });

        if (error) {
          // If offline or invalid credentials
          Alert.alert('Sign In Error', error.message);
        } else if (data.user) {
          // Restore progress from cloud
          await downloadCloudProgress(data.user.id);
          Alert.alert(
            'Welcome Back! ☁️',
            'Your cloud progress and achievements have been restored.',
            [{ text: 'Great!', onPress: () => router.back() }]
          );
        }
      }
    } catch (e: any) {
      Alert.alert('Network or Auth Error', e.message || 'Could not reach auth server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: Math.max(insets.top + 20, 20),
          paddingBottom: Math.max(insets.bottom + 20, 20),
        },
      ]}
    >
      <View style={[styles.card, Theme.shadows.md]}>
        <View style={styles.iconCircle}>
          <Ionicons name="cloud-done-outline" size={36} color={Theme.colors.primary} />
        </View>

        <Text style={styles.title}>
          {isSignUp ? 'Create Cloud Account' : 'Cloud Progress Sync'}
        </Text>
        <Text style={styles.subTitle}>
          Preserve your English learning journey, streak, and XP safely across devices and re-installs.
        </Text>

        {isSignUp && (
          <View style={styles.inputWrapper}>
            <Ionicons name="person-outline" size={18} color={Theme.colors.textMuted} />
            <TextInput
              placeholder="Your Name (e.g. Michael)"
              placeholderTextColor={Theme.colors.textMuted}
              value={name}
              onChangeText={setName}
              style={styles.input}
            />
          </View>
        )}

        <View style={styles.inputWrapper}>
          <Ionicons name="mail-outline" size={18} color={Theme.colors.textMuted} />
          <TextInput
            placeholder="Email address"
            placeholderTextColor={Theme.colors.textMuted}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />
        </View>

        <View style={styles.inputWrapper}>
          <Ionicons name="lock-closed-outline" size={18} color={Theme.colors.textMuted} />
          <TextInput
            placeholder="Password"
            placeholderTextColor={Theme.colors.textMuted}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={styles.input}
          />
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          disabled={loading}
          onPress={handleSubmit}
          style={styles.submitBtn}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.submitBtnText}>
              {isSignUp ? 'Create Account & Sync' : 'Sign In & Restore Progress'}
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => setIsSignUp(!isSignUp)}
          style={styles.switchBtn}
        >
          <Text style={styles.switchText}>
            {isSignUp
              ? 'Already have an account? Sign In'
              : "Don't have an account yet? Create one"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: Theme.radius.xl,
    padding: 24,
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
    alignItems: 'center',
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: Theme.colors.textPrimary,
    textAlign: 'center',
  },
  subTitle: {
    fontSize: 13,
    color: Theme.colors.textSecondary,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 18,
    marginBottom: 20,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: Theme.radius.lg,
    paddingHorizontal: 14,
    paddingVertical: 12,
    width: '100%',
    marginBottom: 12,
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: Theme.colors.textPrimary,
  },
  submitBtn: {
    backgroundColor: Theme.colors.primary,
    width: '100%',
    paddingVertical: 14,
    borderRadius: Theme.radius.lg,
    alignItems: 'center',
    marginTop: 10,
  },
  submitBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  switchBtn: {
    marginTop: 16,
    padding: 8,
  },
  switchText: {
    fontSize: 13,
    fontWeight: '600',
    color: Theme.colors.primary,
  },
});
