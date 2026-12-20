export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export type SectionStatus = 'locked' | 'available' | 'in_progress' | 'test_ready' | 'passed' | 'completed';

export type WordStatus = 'new' | 'learning' | 'review_later' | 'known';

export type QuestionType = 
  | 'multiple_choice' 
  | 'listening' 
  | 'matching' 
  | 'fill_in_blank' 
  | 'situation'
  | 'reverse_choice'
  | 'true_false'
  | 'sentence_translation'
  | 'typing';

export interface Section {
  id: string;
  title: string;
  title_ar: string;
  description: string;
  description_ar: string;
  order_index: number;
  prerequisite_section_id: string | null;
  passing_score: number; // e.g. 80
  difficulty: Difficulty;
  icon: string;
  color: string;
  total_words?: number;
  // Computed / user progress fields
  status?: SectionStatus;
  words_completed?: number;
  practice_completed?: boolean;
  test_passed?: boolean;
  best_score?: number;
}

export interface Word {
  id: string;
  section_id: string;
  word: string;
  meaning: string; // Arabic meaning
  pronunciation: string; // Phonetic/IPA e.g. /ˈfɪt.ɪŋ ˌruːm/
  example: string;
  example_ar: string; // Arabic translation of example
  part_of_speech: string; // Noun, Verb, Adjective, Phrase
  difficulty: Difficulty;
  audio_url?: string;
  image_url?: string;
  related_words?: string[]; // Array of related words
  // Computed user state
  user_status?: WordStatus;
  review_count?: number;
  last_reviewed_at?: string;
}

export interface MatchingPair {
  en: string;
  ar: string;
}

export interface Question {
  id: string;
  section_id: string;
  type: QuestionType;
  question: string;
  question_ar?: string;
  options?: string[]; // For multiple choice / situation
  correct_answer: string;
  matching_pairs?: MatchingPair[]; // For matching type
  blank_sentence?: string; // e.g. "Can I try this jacket in the ___?"
  audio_prompt?: string; // Text to speak via TTS
  explanation?: string;
}

export interface UserProgress {
  user_id: string;
  section_id: string;
  words_completed: number;
  practice_completed: number; // 0 or 1
  test_passed: number; // 0 or 1
  best_score: number;
  last_attempt_at?: string;
}

export interface WordProgress {
  user_id: string;
  word_id: string;
  status: WordStatus;
  review_count: number;
  last_reviewed_at: string;
}

export interface TestAttempt {
  id: string;
  user_id: string;
  section_id: string;
  score: number;
  passed: number; // 0 or 1
  attempt_number: number;
  completed_at: string;
  details?: string; // JSON of mistakes & answers
}

export interface UserProfile {
  user_id: string;
  name: string;
  email: string | null;
  xp: number;
  level: number;
  streak: number;
  last_active_date: string;
  tests_passed: number;
  words_learned: number;
}

export interface SyncQueueItem {
  id: string;
  user_id: string;
  entity_type: 'user_progress' | 'word_progress' | 'test_attempts' | 'user_profile';
  entity_id: string;
  operation: 'INSERT' | 'UPDATE' | 'DELETE';
  payload: string; // JSON string
  status: 'pending' | 'synced' | 'failed';
  created_at: string;
}
