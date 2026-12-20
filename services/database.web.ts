import AsyncStorage from '@react-native-async-storage/async-storage';
import { 
  Section, 
  Word, 
  Question, 
  UserProfile, 
  WordStatus, 
  TestAttempt, 
  SyncQueueItem 
} from '../types';
import { SEED_SECTIONS, SEED_WORDS, SEED_QUESTIONS } from '../data/seedData';

const PROFILE_KEY = '@voca_user_profile';
const PROGRESS_KEY = '@voca_user_progress';
const WORD_PROGRESS_KEY = '@voca_word_progress';
const TEST_ATTEMPTS_KEY = '@voca_test_attempts';
const SYNC_QUEUE_KEY = '@voca_sync_queue';
const CUSTOM_WORDS_KEY = '@voca_custom_words';
const SEEN_INTROS_KEY = '@voca_seen_section_intros';

const seenSectionIntros = new Set<string>();

export function hasSeenSectionIntro(sectionId: string): boolean {
  return seenSectionIntros.has(sectionId);
}

export async function markSectionIntroSeen(sectionId: string): Promise<void> {
  if (!sectionId || seenSectionIntros.has(sectionId)) return;
  seenSectionIntros.add(sectionId);
  try {
    await AsyncStorage.setItem(SEEN_INTROS_KEY, JSON.stringify(Array.from(seenSectionIntros)));
  } catch (e) {
    console.warn('Failed to save seen section intro:', e);
  }
}

const SCHEMA_VERSION_KEY = '@voca_schema_version_situational_verbs_v2';

export async function getDb(): Promise<any> {
  return null;
}

export async function initDatabase(): Promise<void> {
  try {
    const storedIntros = await AsyncStorage.getItem(SEEN_INTROS_KEY);
    if (storedIntros) {
      const parsed = JSON.parse(storedIntros);
      if (Array.isArray(parsed)) {
        parsed.forEach((id) => {
          if (typeof id === 'string') seenSectionIntros.add(id);
        });
      }
    }
  } catch (e) {
    // non-fatal
  }

  const version = await AsyncStorage.getItem(SCHEMA_VERSION_KEY);
  if (!version) {
    await AsyncStorage.removeItem(PROGRESS_KEY);
    await AsyncStorage.removeItem(WORD_PROGRESS_KEY);
    await AsyncStorage.removeItem(TEST_ATTEMPTS_KEY);
    await AsyncStorage.removeItem(SYNC_QUEUE_KEY);
    await AsyncStorage.setItem(SCHEMA_VERSION_KEY, 'v1');
    await initUserProfile();
  } else {
    const profile = await AsyncStorage.getItem(PROFILE_KEY);
    if (!profile) {
      await initUserProfile();
    }
  }
}

export async function getUserProfile(userId = 'guest_user'): Promise<UserProfile> {
  const stored = await AsyncStorage.getItem(PROFILE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  return initUserProfile(userId);
}

export async function initUserProfile(userId = 'guest_user'): Promise<UserProfile> {
  const profile: UserProfile = {
    user_id: userId,
    name: 'Learner',
    email: null,
    xp: 0,
    level: 1,
    streak: 1,
    last_active_date: new Date().toISOString().split('T')[0],
    tests_passed: 0,
    words_learned: 0,
  };
  await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  return profile;
}

export async function addXp(amount: number, userId = 'guest_user'): Promise<UserProfile> {
  const current = await getUserProfile(userId);
  const newXp = current.xp + amount;
  const newLevel = Math.max(1, Math.floor(Math.sqrt(newXp / 50)) + 1);

  const today = new Date().toISOString().split('T')[0];
  let streak = current.streak;
  if (current.last_active_date !== today) {
    const lastDate = new Date(current.last_active_date);
    const diffDays = Math.round((new Date(today).getTime() - lastDate.getTime()) / (1000 * 3600 * 24));
    if (diffDays === 1) {
      streak += 1;
    } else if (diffDays > 1) {
      streak = 1;
    }
  }

  const updated: UserProfile = {
    ...current,
    xp: newXp,
    level: newLevel,
    streak,
    last_active_date: today,
  };

  await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(updated));
  await enqueueSync('user_profile', userId, 'UPDATE', updated);
  return updated;
}

export async function getSections(userId = 'guest_user'): Promise<Section[]> {
  const sections = [...SEED_SECTIONS].sort((a, b) => a.order_index - b.order_index);
  const stored = await AsyncStorage.getItem(PROGRESS_KEY);
  const userProgressMap: Record<string, any> = stored ? JSON.parse(stored) : {};

  let previousSectionPassed = true;

  return sections.map((s, index) => {
    const prog = userProgressMap[s.id] || {
      words_completed: 0,
      practice_completed: 0,
      test_passed: 0,
      best_score: 0,
    };

    const isFirst = index === 0;
    const isUnlocked = isFirst || previousSectionPassed;
    const isPassed = prog.test_passed === 1;

    let computedStatus: Section['status'] = 'locked';
    if (isPassed) {
      computedStatus = 'completed';
    } else if (isUnlocked) {
      if (prog.practice_completed === 1) {
        computedStatus = 'test_ready';
      } else if (prog.words_completed > 0 || prog.practice_completed > 0) {
        computedStatus = 'in_progress';
      } else {
        computedStatus = 'available';
      }
    }

    previousSectionPassed = isPassed;

    return {
      ...s,
      status: computedStatus,
      words_completed: prog.words_completed || 0,
      practice_completed: Boolean(prog.practice_completed),
      test_passed: isPassed,
      best_score: prog.best_score || 0,
      total_words: SEED_WORDS.filter((w) => w.section_id === s.id).length,
    };
  });
}

export async function getSectionById(sectionId: string, userId = 'guest_user'): Promise<Section | null> {
  const all = await getSections(userId);
  return all.find((s) => s.id === sectionId) || null;
}

export async function getWordsBySectionId(sectionId: string, userId = 'guest_user'): Promise<Word[]> {
  const baseWords = SEED_WORDS.filter((w) => w.section_id === sectionId);
  const customStr = await AsyncStorage.getItem(CUSTOM_WORDS_KEY);
  const customWords: Word[] = customStr ? JSON.parse(customStr) : [];
  const words = [...baseWords, ...customWords.filter((w) => w.section_id === sectionId)];

  const stored = await AsyncStorage.getItem(WORD_PROGRESS_KEY);
  const progressMap: Record<string, WordStatus> = stored ? JSON.parse(stored) : {};

  return words.map((w) => ({
    ...w,
    user_status: progressMap[w.id] || 'new',
  }));
}

export async function getQuestionsBySectionId(sectionId: string): Promise<Question[]> {
  return SEED_QUESTIONS.filter((q) => q.section_id === sectionId);
}

export async function updateWordStatus(
  wordId: string,
  status: WordStatus,
  userId = 'guest_user'
): Promise<void> {
  const now = new Date().toISOString();
  const stored = await AsyncStorage.getItem(WORD_PROGRESS_KEY);
  const map = stored ? JSON.parse(stored) : {};
  map[wordId] = status;
  await AsyncStorage.setItem(WORD_PROGRESS_KEY, JSON.stringify(map));

  if (status === 'known') {
    await addXp(5, userId);
    const profile = await getUserProfile(userId);
    profile.words_learned = (profile.words_learned || 0) + 1;
    await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  }

  await enqueueSync('word_progress', `${userId}_${wordId}`, 'UPDATE', {
    user_id: userId,
    word_id: wordId,
    status,
    last_reviewed_at: now,
  });
}

export async function markWordsCompleted(sectionId: string, count: number, userId = 'guest_user') {
  const stored = await AsyncStorage.getItem(PROGRESS_KEY);
  const map = stored ? JSON.parse(stored) : {};
  if (!map[sectionId]) {
    map[sectionId] = { words_completed: count, practice_completed: 0, test_passed: 0, best_score: 0 };
  } else {
    map[sectionId].words_completed = Math.max(map[sectionId].words_completed || 0, count);
  }
  await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(map));
  await enqueueSync('user_progress', `${userId}_${sectionId}`, 'UPDATE', map[sectionId]);
}

export async function savePracticeCompleted(sectionId: string, userId = 'guest_user'): Promise<void> {
  const now = new Date().toISOString();
  const stored = await AsyncStorage.getItem(PROGRESS_KEY);
  const map = stored ? JSON.parse(stored) : {};
  if (!map[sectionId]) {
    map[sectionId] = { words_completed: 10, practice_completed: 1, test_passed: 0, best_score: 0 };
  } else {
    map[sectionId].practice_completed = 1;
    map[sectionId].last_attempt_at = now;
  }
  await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(map));
  await addXp(25, userId);
  await enqueueSync('user_progress', `${userId}_${sectionId}`, 'UPDATE', map[sectionId]);
}

export async function saveTestAttempt(
  sectionId: string,
  score: number,
  passed: boolean,
  details: string,
  userId = 'guest_user'
): Promise<{ xpGained: number; newlyUnlocked: boolean }> {
  const now = new Date().toISOString();
  const attemptId = `att_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
  let xpGained = passed ? 250 : 25;

  const stored = await AsyncStorage.getItem(PROGRESS_KEY);
  const map = stored ? JSON.parse(stored) : {};
  const currentProg = map[sectionId] || { words_completed: 10, practice_completed: 1, test_passed: 0, best_score: 0 };
  const wasAlreadyPassed = currentProg.test_passed === 1;

  currentProg.test_passed = passed || wasAlreadyPassed ? 1 : 0;
  currentProg.best_score = Math.max(currentProg.best_score || 0, score);
  currentProg.last_attempt_at = now;
  map[sectionId] = currentProg;
  await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(map));

  const profile = await getUserProfile(userId);
  if (passed && !wasAlreadyPassed) {
    profile.tests_passed = (profile.tests_passed || 0) + 1;
    await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  }

  await addXp(xpGained, userId);

  await enqueueSync('test_attempts', attemptId, 'INSERT', {
    id: attemptId,
    user_id: userId,
    section_id: sectionId,
    score,
    passed: passed ? 1 : 0,
    completed_at: now,
  });

  return {
    xpGained,
    newlyUnlocked: passed && !wasAlreadyPassed,
  };
}

export async function getReviewWords(userId = 'guest_user'): Promise<Word[]> {
  const stored = await AsyncStorage.getItem(WORD_PROGRESS_KEY);
  if (!stored) return [];
  const map: Record<string, WordStatus> = JSON.parse(stored);
  return SEED_WORDS.filter((w) => map[w.id] === 'review_later').map((w) => ({
    ...w,
    user_status: 'review_later',
  }));
}

export async function enqueueSync(
  entityType: SyncQueueItem['entity_type'],
  entityId: string,
  operation: SyncQueueItem['operation'],
  payload: any,
  userId = 'guest_user'
): Promise<void> {
  const item: SyncQueueItem = {
    id: `sync_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
    user_id: userId,
    entity_type: entityType,
    entity_id: entityId,
    operation,
    payload: JSON.stringify(payload),
    status: 'pending',
    created_at: new Date().toISOString(),
  };

  const stored = await AsyncStorage.getItem(SYNC_QUEUE_KEY);
  const queue: SyncQueueItem[] = stored ? JSON.parse(stored) : [];
  queue.push(item);
  await AsyncStorage.setItem(SYNC_QUEUE_KEY, JSON.stringify(queue));
}

export async function getSyncQueue(): Promise<SyncQueueItem[]> {
  const stored = await AsyncStorage.getItem(SYNC_QUEUE_KEY);
  return stored ? JSON.parse(stored) : [];
}

export async function clearSyncQueue(): Promise<void> {
  await AsyncStorage.removeItem(SYNC_QUEUE_KEY);
}

export async function resetAllData(): Promise<void> {
  await AsyncStorage.removeItem(PROGRESS_KEY);
  await AsyncStorage.removeItem(WORD_PROGRESS_KEY);
  await AsyncStorage.removeItem(TEST_ATTEMPTS_KEY);
  await AsyncStorage.removeItem(SYNC_QUEUE_KEY);
  await AsyncStorage.removeItem(SEEN_INTROS_KEY);
  seenSectionIntros.clear();
  await initUserProfile();
}
