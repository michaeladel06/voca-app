import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SQLite from 'expo-sqlite';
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

const DB_NAME = 'voca_app.db';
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

let dbInstance: SQLite.SQLiteDatabase | null = null;
let dbPromise: Promise<SQLite.SQLiteDatabase | null> | null = null;
const isNative = Platform.OS === 'android' || Platform.OS === 'ios';

function handleDbError(e: unknown) {
  dbInstance = null;
  dbPromise = null;
  console.warn('SQLite operation failed, falling back to local storage:', e);
}

export async function getDb(): Promise<SQLite.SQLiteDatabase | null> {
  if (!isNative) return null;
  if (dbInstance) return dbInstance;
  if (!dbPromise) {
    dbPromise = SQLite.openDatabaseAsync(DB_NAME, { useNewConnection: true })
      .then((db) => {
        dbInstance = db;
        return db;
      })
      .catch((e) => {
        handleDbError(e);
        return null;
      });
  }
  return dbPromise;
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

  const db = await getDb();
  if (db) {
    try {
      await db.execAsync(`
        PRAGMA journal_mode = WAL;

        CREATE TABLE IF NOT EXISTS sections (
          id TEXT PRIMARY KEY NOT NULL,
          title TEXT NOT NULL,
          title_ar TEXT NOT NULL,
          description TEXT NOT NULL,
          description_ar TEXT NOT NULL,
          order_index INTEGER NOT NULL,
          prerequisite_section_id TEXT,
          passing_score INTEGER DEFAULT 80,
          difficulty TEXT NOT NULL,
          icon TEXT NOT NULL,
          color TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS words (
          id TEXT PRIMARY KEY NOT NULL,
          section_id TEXT NOT NULL,
          word TEXT NOT NULL,
          meaning TEXT NOT NULL,
          pronunciation TEXT NOT NULL,
          example TEXT NOT NULL,
          example_ar TEXT NOT NULL,
          part_of_speech TEXT NOT NULL,
          difficulty TEXT NOT NULL,
          audio_url TEXT,
          image_url TEXT,
          related_words TEXT
        );

        CREATE TABLE IF NOT EXISTS questions (
          id TEXT PRIMARY KEY NOT NULL,
          section_id TEXT NOT NULL,
          type TEXT NOT NULL,
          question TEXT NOT NULL,
          question_ar TEXT,
          options TEXT,
          correct_answer TEXT NOT NULL,
          matching_pairs TEXT,
          blank_sentence TEXT,
          audio_prompt TEXT,
          explanation TEXT
        );

        CREATE TABLE IF NOT EXISTS user_progress (
          user_id TEXT NOT NULL,
          section_id TEXT NOT NULL,
          words_completed INTEGER DEFAULT 0,
          practice_completed INTEGER DEFAULT 0,
          test_passed INTEGER DEFAULT 0,
          best_score INTEGER DEFAULT 0,
          last_attempt_at TEXT,
          PRIMARY KEY (user_id, section_id)
        );

        CREATE TABLE IF NOT EXISTS word_progress (
          user_id TEXT NOT NULL,
          word_id TEXT NOT NULL,
          status TEXT NOT NULL,
          review_count INTEGER DEFAULT 0,
          last_reviewed_at TEXT NOT NULL,
          PRIMARY KEY (user_id, word_id)
        );

        CREATE TABLE IF NOT EXISTS test_attempts (
          id TEXT PRIMARY KEY NOT NULL,
          user_id TEXT NOT NULL,
          section_id TEXT NOT NULL,
          score INTEGER NOT NULL,
          passed INTEGER NOT NULL,
          attempt_number INTEGER NOT NULL,
          completed_at TEXT NOT NULL,
          details TEXT
        );

        CREATE TABLE IF NOT EXISTS user_profile (
          user_id TEXT PRIMARY KEY NOT NULL,
          name TEXT NOT NULL,
          email TEXT,
          xp INTEGER DEFAULT 0,
          level INTEGER DEFAULT 1,
          streak INTEGER DEFAULT 1,
          last_active_date TEXT NOT NULL,
          tests_passed INTEGER DEFAULT 0,
          words_learned INTEGER DEFAULT 0
        );

        CREATE TABLE IF NOT EXISTS sync_queue (
          id TEXT PRIMARY KEY NOT NULL,
          user_id TEXT NOT NULL,
          entity_type TEXT NOT NULL,
          entity_id TEXT NOT NULL,
          operation TEXT NOT NULL,
          payload TEXT NOT NULL,
          status TEXT NOT NULL,
          created_at TEXT NOT NULL
        );
      `);

      // Check if sections count matches new book data
      const row = await db.getFirstAsync<{ count: number }>('SELECT count(*) as count FROM sections');
      if (!row || row.count !== SEED_SECTIONS.length) {
        await db.execAsync(`
          DELETE FROM sections;
          DELETE FROM words;
          DELETE FROM questions;
          DELETE FROM user_progress;
          DELETE FROM word_progress;
        `);
        await seedNativeData(db);
      }
      return;
    } catch (e) {
      handleDbError(e);
    }
  }

  // Web or fallback init
  const profile = await AsyncStorage.getItem(PROFILE_KEY);
  if (!profile) {
    await initUserProfile();
  }
}

async function seedNativeData(db: SQLite.SQLiteDatabase) {
  for (const s of SEED_SECTIONS) {
    await db.runAsync(
      `INSERT OR REPLACE INTO sections (id, title, title_ar, description, description_ar, order_index, prerequisite_section_id, passing_score, difficulty, icon, color)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [s.id, s.title, s.title_ar, s.description, s.description_ar, s.order_index, s.prerequisite_section_id, s.passing_score, s.difficulty, s.icon, s.color]
    );
  }

  for (const w of SEED_WORDS) {
    await db.runAsync(
      `INSERT OR REPLACE INTO words (id, section_id, word, meaning, pronunciation, example, example_ar, part_of_speech, difficulty, audio_url, image_url, related_words)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [w.id, w.section_id, w.word, w.meaning, w.pronunciation, w.example, w.example_ar, w.part_of_speech, w.difficulty, w.audio_url || '', w.image_url || '', JSON.stringify(w.related_words || [])]
    );
  }

  for (const q of SEED_QUESTIONS) {
    await db.runAsync(
      `INSERT OR REPLACE INTO questions (id, section_id, type, question, question_ar, options, correct_answer, matching_pairs, blank_sentence, audio_prompt, explanation)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        q.id,
        q.section_id,
        q.type,
        q.question,
        q.question_ar || '',
        JSON.stringify(q.options || []),
        q.correct_answer,
        JSON.stringify(q.matching_pairs || []),
        q.blank_sentence || '',
        q.audio_prompt || '',
        q.explanation || ''
      ]
    );
  }

  // Create default guest profile
  await db.runAsync(
    `INSERT OR IGNORE INTO user_profile (user_id, name, email, xp, level, streak, last_active_date, tests_passed, words_learned)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    ['guest_user', 'Learner', null, 0, 1, 1, new Date().toISOString().split('T')[0], 0, 0]
  );

  // Pre-warm in-memory caches for instantaneous initial renders
  try {
    await Promise.all([
      getSections('guest_user'),
      getUserProfile('guest_user'),
    ]);
  } catch (e) {
    // non-fatal
  }
}

// ==========================================
// HIGH PERFORMANCE IN-MEMORY CACHE LAYER
// ==========================================
const cache = {
  sections: new Map<string, Section[]>(),
  wordsBySection: new Map<string, Word[]>(),
  questionsBySection: new Map<string, Question[]>(),
  userProfile: new Map<string, UserProfile>(),
  reviewWords: new Map<string, Word[]>(),
};

// Precomputed static word count per section: O(1) instant lookup
const SECTION_WORD_COUNTS: Record<string, number> = (() => {
  const counts: Record<string, number> = {};
  for (let i = 0; i < SEED_WORDS.length; i++) {
    const sid = SEED_WORDS[i].section_id;
    counts[sid] = (counts[sid] || 0) + 1;
  }
  return counts;
})();

export function invalidateAllCaches(): void {
  cache.sections.clear();
  cache.wordsBySection.clear();
  cache.questionsBySection.clear();
  cache.userProfile.clear();
  cache.reviewWords.clear();
}

export function invalidateSectionsCache(userId = 'guest_user'): void {
  cache.sections.delete(userId);
}

export function invalidateWordsCache(sectionId?: string): void {
  if (sectionId) {
    for (const key of cache.wordsBySection.keys()) {
      if (key.endsWith(`_${sectionId}`)) {
        cache.wordsBySection.delete(key);
      }
    }
  } else {
    cache.wordsBySection.clear();
  }
  cache.reviewWords.clear();
}

export function getCachedSections(userId = 'guest_user'): Section[] | null {
  return cache.sections.get(userId) || null;
}

export function getCachedUserProfile(userId = 'guest_user'): UserProfile | null {
  return cache.userProfile.get(userId) || null;
}

export async function getUserProfile(userId = 'guest_user', forceRefresh = false): Promise<UserProfile> {
  if (!forceRefresh && cache.userProfile.has(userId)) {
    return cache.userProfile.get(userId)!;
  }

  const db = await getDb();
  let profile: UserProfile | null = null;
  if (db) {
    try {
      const row = await db.getFirstAsync<any>(
        'SELECT * FROM user_profile WHERE user_id = ?',
        [userId]
      );
      if (row) {
        profile = {
          user_id: row.user_id,
          name: row.name,
          email: row.email,
          xp: row.xp,
          level: row.level,
          streak: row.streak,
          last_active_date: row.last_active_date,
          tests_passed: row.tests_passed,
          words_learned: row.words_learned,
        };
      }
    } catch (e) {
      handleDbError(e);
    }
  }

  if (!profile) {
    const stored = await AsyncStorage.getItem(PROFILE_KEY);
    if (stored) {
      profile = JSON.parse(stored);
    }
  }

  if (!profile) {
    profile = await initUserProfile(userId);
  }

  cache.userProfile.set(userId, profile);
  return profile;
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
  cache.userProfile.set(userId, profile);
  await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  return profile;
}

export async function addXp(amount: number, userId = 'guest_user'): Promise<UserProfile> {
  const current = await getUserProfile(userId);
  const newXp = current.xp + amount;
  // Calculate level based on XP: Level 1 (0-100), Level 2 (100-300), Level 3 (300-600), etc.
  const newLevel = Math.max(1, Math.floor(Math.sqrt(newXp / 50)) + 1);

  // Check streak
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

  cache.userProfile.set(userId, updated);

  const db = await getDb();
  if (db) {
    try {
      await db.runAsync(
        `UPDATE user_profile SET xp = ?, level = ?, streak = ?, last_active_date = ? WHERE user_id = ?`,
        [updated.xp, updated.level, updated.streak, updated.last_active_date, userId]
      );
    } catch (e) {
      handleDbError(e);
    }
  }
  await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(updated));
  await enqueueSync('user_profile', userId, 'UPDATE', updated);
  return updated;
}

export async function getSections(userId = 'guest_user', forceRefresh = false): Promise<Section[]> {
  if (!forceRefresh && cache.sections.has(userId)) {
    return cache.sections.get(userId)!;
  }

  const db = await getDb();
  let sections: Section[] = [];
  let userProgressMap: Record<string, any> = {};
  let loadedFromDb = false;

  if (db) {
    try {
      const dbSections = await db.getAllAsync<Section>('SELECT * FROM sections ORDER BY order_index ASC');
      const progressList = await db.getAllAsync<any>('SELECT * FROM user_progress WHERE user_id = ?', [userId]);
      if (dbSections && dbSections.length > 0) {
        sections = dbSections;
        progressList.forEach((p) => {
          userProgressMap[p.section_id] = p;
        });
        loadedFromDb = true;
      }
    } catch (e) {
      handleDbError(e);
    }
  }

  if (!loadedFromDb) {
    sections = [...SEED_SECTIONS].sort((a, b) => a.order_index - b.order_index);
    const stored = await AsyncStorage.getItem(PROGRESS_KEY);
    if (stored) {
      userProgressMap = JSON.parse(stored);
    }
  }

  // Compute status and unlock rules:
  // Rule 1: Section 1 (order_index === 1) is unlocked by default.
  // Rule 2: Section n unlocks ONLY IF Section n-1 test has been PASSED!
  let previousSectionPassed = true; // Section 1 has no prereq

  const result = sections.map((s, index) => {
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

    // Set flag for the next section in line
    previousSectionPassed = isPassed;

    return {
      ...s,
      status: computedStatus,
      words_completed: prog.words_completed || 0,
      practice_completed: Boolean(prog.practice_completed),
      test_passed: isPassed,
      best_score: prog.best_score || 0,
      total_words: SECTION_WORD_COUNTS[s.id] || 0,
    };
  });

  cache.sections.set(userId, result);
  return result;
}

export async function getSectionById(sectionId: string, userId = 'guest_user'): Promise<Section | null> {
  const all = await getSections(userId);
  return all.find((s) => s.id === sectionId) || null;
}

export async function getWordsBySectionId(
  sectionId: string,
  userId = 'guest_user',
  forceRefresh = false
): Promise<Word[]> {
  const cacheKey = `${userId}_${sectionId}`;
  if (!forceRefresh && cache.wordsBySection.has(cacheKey)) {
    return cache.wordsBySection.get(cacheKey)!;
  }

  const db = await getDb();
  let words: Word[] = [];
  let progressMap: Record<string, WordStatus> = {};
  let loadedFromDb = false;

  if (db) {
    try {
      const rawWords = await db.getAllAsync<any>('SELECT * FROM words WHERE section_id = ?', [sectionId]);
      const rawProgress = await db.getAllAsync<any>('SELECT word_id, status FROM word_progress WHERE user_id = ?', [userId]);
      if (rawWords && rawWords.length > 0) {
        words = rawWords.map((w) => ({
          ...w,
          related_words: w.related_words ? JSON.parse(w.related_words) : [],
        }));
        rawProgress.forEach((p) => {
          progressMap[p.word_id] = p.status as WordStatus;
        });
        loadedFromDb = true;
      }
    } catch (e) {
      handleDbError(e);
    }
  }

  if (!loadedFromDb) {
    words = SEED_WORDS.filter((w) => w.section_id === sectionId);
    const stored = await AsyncStorage.getItem(WORD_PROGRESS_KEY);
    if (stored) {
      progressMap = JSON.parse(stored);
    }
  }

  const result = words.map((w) => ({
    ...w,
    user_status: progressMap[w.id] || 'new',
  }));

  cache.wordsBySection.set(cacheKey, result);
  return result;
}

export async function getQuestionsBySectionId(
  sectionId: string,
  forceRefresh = false
): Promise<Question[]> {
  if (!forceRefresh && cache.questionsBySection.has(sectionId)) {
    return cache.questionsBySection.get(sectionId)!;
  }

  const db = await getDb();
  let questions: Question[] = [];
  if (db) {
    try {
      const raw = await db.getAllAsync<any>('SELECT * FROM questions WHERE section_id = ?', [sectionId]);
      if (raw && raw.length > 0) {
        questions = raw.map((q) => ({
          ...q,
          options: q.options ? JSON.parse(q.options) : [],
          matching_pairs: q.matching_pairs ? JSON.parse(q.matching_pairs) : undefined,
        }));
      }
    } catch (e) {
      handleDbError(e);
    }
  }

  if (questions.length === 0) {
    questions = SEED_QUESTIONS.filter((q) => q.section_id === sectionId);
  }

  cache.questionsBySection.set(sectionId, questions);
  return questions;
}

export async function updateWordStatus(
  wordId: string,
  status: WordStatus,
  userId = 'guest_user'
): Promise<void> {
  const now = new Date().toISOString();
  const db = await getDb();

  // Invalidate in-memory caches
  invalidateWordsCache();
  cache.sections.delete(userId);

  if (db) {
    try {
      await db.runAsync(
        `INSERT INTO word_progress (user_id, word_id, status, review_count, last_reviewed_at)
         VALUES (?, ?, ?, 1, ?)
         ON CONFLICT(user_id, word_id) DO UPDATE SET
         status = excluded.status,
         review_count = review_count + 1,
         last_reviewed_at = excluded.last_reviewed_at`,
        [userId, wordId, status, now]
      );
    } catch (e) {
      handleDbError(e);
    }
  }

  // Update AsyncStorage
  const stored = await AsyncStorage.getItem(WORD_PROGRESS_KEY);
  const map = stored ? JSON.parse(stored) : {};
  map[wordId] = status;
  await AsyncStorage.setItem(WORD_PROGRESS_KEY, JSON.stringify(map));

  // If marked known, award +5 XP
  if (status === 'known') {
    await addXp(5, userId);
    // increment words_learned
    const profile = await getUserProfile(userId);
    profile.words_learned = (profile.words_learned || 0) + 1;
    cache.userProfile.set(userId, profile);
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
  cache.sections.delete(userId);

  const db = await getDb();
  if (db) {
    try {
      await db.runAsync(
        `INSERT INTO user_progress (user_id, section_id, words_completed, practice_completed, test_passed, best_score, last_attempt_at)
         VALUES (?, ?, ?, 0, 0, 0, ?)
         ON CONFLICT(user_id, section_id) DO UPDATE SET
         words_completed = MAX(words_completed, excluded.words_completed)`,
        [userId, sectionId, count, new Date().toISOString()]
      );
    } catch (e) {
      handleDbError(e);
    }
  }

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
  cache.sections.delete(userId);

  const db = await getDb();
  const now = new Date().toISOString();

  if (db) {
    try {
      await db.runAsync(
        `INSERT INTO user_progress (user_id, section_id, words_completed, practice_completed, test_passed, best_score, last_attempt_at)
         VALUES (?, ?, 10, 1, 0, 0, ?)
         ON CONFLICT(user_id, section_id) DO UPDATE SET
         practice_completed = 1,
         last_attempt_at = excluded.last_attempt_at`,
        [userId, sectionId, now]
      );
    } catch (e) {
      handleDbError(e);
    }
  }

  const stored = await AsyncStorage.getItem(PROGRESS_KEY);
  const map = stored ? JSON.parse(stored) : {};
  if (!map[sectionId]) {
    map[sectionId] = { words_completed: 10, practice_completed: 1, test_passed: 0, best_score: 0 };
  } else {
    map[sectionId].practice_completed = 1;
    map[sectionId].last_attempt_at = now;
  }
  await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(map));

  // Reward +25 XP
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
  cache.sections.delete(userId);
  cache.userProfile.delete(userId);

  const db = await getDb();
  const now = new Date().toISOString();
  const attemptId = `att_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
  let xpGained = passed ? 250 : 25; // Motivation XP

  // Save attempt
  if (db) {
    try {
      await db.runAsync(
        `INSERT INTO test_attempts (id, user_id, section_id, score, passed, attempt_number, completed_at, details)
         VALUES (?, ?, ?, ?, ?, 1, ?, ?)`,
        [attemptId, userId, sectionId, score, passed ? 1 : 0, now, details]
      );

      // Update progress
      await db.runAsync(
        `INSERT INTO user_progress (user_id, section_id, words_completed, practice_completed, test_passed, best_score, last_attempt_at)
         VALUES (?, ?, 10, 1, ?, ?, ?)
         ON CONFLICT(user_id, section_id) DO UPDATE SET
         test_passed = CASE WHEN excluded.test_passed = 1 THEN 1 ELSE test_passed END,
         best_score = MAX(best_score, excluded.best_score),
         last_attempt_at = excluded.last_attempt_at`,
        [userId, sectionId, passed ? 1 : 0, score, now]
      );
    } catch (e) {
      handleDbError(e);
    }
  }

  // Update AsyncStorage
  const stored = await AsyncStorage.getItem(PROGRESS_KEY);
  const map = stored ? JSON.parse(stored) : {};
  const currentProg = map[sectionId] || { words_completed: 10, practice_completed: 1, test_passed: 0, best_score: 0 };
  const wasAlreadyPassed = currentProg.test_passed === 1;

  currentProg.test_passed = passed || wasAlreadyPassed ? 1 : 0;
  currentProg.best_score = Math.max(currentProg.best_score || 0, score);
  currentProg.last_attempt_at = now;
  map[sectionId] = currentProg;
  await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(map));

  // Update profile
  const profile = await getUserProfile(userId);
  if (passed && !wasAlreadyPassed) {
    profile.tests_passed = (profile.tests_passed || 0) + 1;
    cache.userProfile.set(userId, profile);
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

export async function getReviewWords(userId = 'guest_user', forceRefresh = false): Promise<Word[]> {
  if (!forceRefresh && cache.reviewWords.has(userId)) {
    return cache.reviewWords.get(userId)!;
  }

  const db = await getDb();
  let result: Word[] = [];
  let loadedFromDb = false;

  if (db) {
    try {
      const raw = await db.getAllAsync<any>(
        `SELECT w.*, p.status as user_status, p.review_count, p.last_reviewed_at 
         FROM words w 
         INNER JOIN word_progress p ON w.id = p.word_id 
         WHERE p.user_id = ? AND p.status = 'review_later'
         ORDER BY p.last_reviewed_at DESC`,
        [userId]
      );
      result = raw.map((w) => ({
        ...w,
        related_words: w.related_words ? JSON.parse(w.related_words) : [],
      }));
      loadedFromDb = true;
    } catch (e) {
      handleDbError(e);
    }
  }

  if (!loadedFromDb) {
    const stored = await AsyncStorage.getItem(WORD_PROGRESS_KEY);
    if (stored) {
      const map: Record<string, WordStatus> = JSON.parse(stored);
      result = SEED_WORDS.filter((w) => map[w.id] === 'review_later').map((w) => ({
        ...w,
        user_status: 'review_later',
      }));
    }
  }

  cache.reviewWords.set(userId, result);
  return result;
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

  const db = await getDb();
  if (db) {
    try {
      await db.runAsync(
        `INSERT INTO sync_queue (id, user_id, entity_type, entity_id, operation, payload, status, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [item.id, item.user_id, item.entity_type, item.entity_id, item.operation, item.payload, item.status, item.created_at]
      );
    } catch (e) {
      handleDbError(e);
    }
  }

  const stored = await AsyncStorage.getItem(SYNC_QUEUE_KEY);
  const queue: SyncQueueItem[] = stored ? JSON.parse(stored) : [];
  queue.push(item);
  await AsyncStorage.setItem(SYNC_QUEUE_KEY, JSON.stringify(queue));
}

export async function getSyncQueue(): Promise<SyncQueueItem[]> {
  const db = await getDb();
  if (db) {
    try {
      return (await db.getAllAsync<SyncQueueItem>('SELECT * FROM sync_queue WHERE status = ?', ['pending'])) || [];
    } catch (e) {
      handleDbError(e);
    }
  }
  const stored = await AsyncStorage.getItem(SYNC_QUEUE_KEY);
  return stored ? JSON.parse(stored) : [];
}

export async function clearSyncQueue(): Promise<void> {
  const db = await getDb();
  if (db) {
    try {
      await db.runAsync('DELETE FROM sync_queue');
    } catch (e) {
      handleDbError(e);
    }
  }
  await AsyncStorage.removeItem(SYNC_QUEUE_KEY);
}

export async function resetAllData(): Promise<void> {
  const db = await getDb();
  if (db) {
    try {
      await db.execAsync(`
        DELETE FROM user_progress;
        DELETE FROM word_progress;
        DELETE FROM test_attempts;
        DELETE FROM sync_queue;
        UPDATE user_profile SET xp = 0, level = 1, streak = 1, tests_passed = 0, words_learned = 0;
      `);
    } catch (e) {
      handleDbError(e);
    }
  }
  await AsyncStorage.removeItem(PROGRESS_KEY);
  await AsyncStorage.removeItem(WORD_PROGRESS_KEY);
  await AsyncStorage.removeItem(TEST_ATTEMPTS_KEY);
  await AsyncStorage.removeItem(SYNC_QUEUE_KEY);
  await AsyncStorage.removeItem(SEEN_INTROS_KEY);
  seenSectionIntros.clear();
  invalidateAllCaches();
  await initUserProfile();
}
