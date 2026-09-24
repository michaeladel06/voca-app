import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getSyncQueue, clearSyncQueue, getUserProfile } from './database';

// Replace with your actual Supabase project URL and anon public key
const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://voca-app.supabase.co';
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.dummy_key';

const isNodeSSR = typeof window === 'undefined';

const ssrSafeStorage = {
  getItem: async (key: string): Promise<string | null> => {
    if (isNodeSSR) return null;
    return AsyncStorage.getItem(key);
  },
  setItem: async (key: string, value: string): Promise<void> => {
    if (isNodeSSR) return;
    return AsyncStorage.setItem(key, value);
  },
  removeItem: async (key: string): Promise<void> => {
    if (isNodeSSR) return;
    return AsyncStorage.removeItem(key);
  },
};

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: ssrSafeStorage,
    autoRefreshToken: !isNodeSSR,
    persistSession: !isNodeSSR,
    detectSessionInUrl: false,
  },
});

export type SyncStatusType = 'synced' | 'syncing' | 'offline' | 'error';

export interface SyncState {
  status: SyncStatusType;
  lastSyncedAt: string | null;
  pendingCount: number;
}

export async function checkCloudConnection(): Promise<boolean> {
  try {
    const { error } = await supabase.from('sections').select('id').limit(1);
    // If not reachable or offline network error
    if (error && error.message.includes('fetch')) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export async function syncPendingQueue(): Promise<{ success: boolean; syncedCount: number }> {
  try {
    const queue = await getSyncQueue();
    if (queue.length === 0) {
      return { success: true, syncedCount: 0 };
    }

    // Process each queue item
    let processed = 0;
    for (const item of queue) {
      try {
        const payload = JSON.parse(item.payload);
        if (item.entity_type === 'user_progress') {
          await supabase.from('user_progress').upsert(payload, { onConflict: 'user_id,section_id' });
        } else if (item.entity_type === 'word_progress') {
          await supabase.from('word_progress').upsert(payload, { onConflict: 'user_id,word_id' });
        } else if (item.entity_type === 'test_attempts') {
          await supabase.from('test_attempts').insert(payload);
        } else if (item.entity_type === 'user_profile') {
          await supabase.from('user_profiles').upsert(payload, { onConflict: 'user_id' });
        }
        processed++;
      } catch (err) {
        console.warn('Sync item failed:', err);
      }
    }

    await clearSyncQueue();
    return { success: true, syncedCount: processed };
  } catch (e) {
    console.warn('Sync failed:', e);
    return { success: false, syncedCount: 0 };
  }
}

export async function downloadCloudProgress(userId: string): Promise<boolean> {
  try {
    const { data: profile } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('user_id', userId)
      .single();

    const { data: progress } = await supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', userId);

    if (profile) {
      await AsyncStorage.setItem('@voca_user_profile', JSON.stringify(profile));
    }

    if (progress && progress.length > 0) {
      const map: Record<string, any> = {};
      progress.forEach((p) => {
        map[p.section_id] = p;
      });
      await AsyncStorage.setItem('@voca_user_progress', JSON.stringify(map));
    }

    return true;
  } catch (err) {
    console.warn('Download progress error:', err);
    return false;
  }
}
