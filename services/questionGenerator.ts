import { Question, Word, QuestionType } from '../types';
import { SEED_WORDS } from '../data/seedData';

/**
 * Shuffles an array immutably.
 */
function shuffle<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Gets distinct Arabic distracters for a target word.
 */
function getArabicDistracters(targetWord: Word, pool: Word[], count = 3): string[] {
  const distracters = pool
    .filter((w) => w.meaning.trim() !== targetWord.meaning.trim())
    .map((w) => w.meaning.trim());
  const unique = Array.from(new Set(distracters));
  return shuffle(unique).slice(0, count);
}

/**
 * Gets distinct English distracters for a target word.
 */
function getEnglishDistracters(targetWord: Word, pool: Word[], count = 3): string[] {
  const distracters = pool
    .filter((w) => w.word.toLowerCase() !== targetWord.word.toLowerCase())
    .map((w) => w.word.trim());
  const unique = Array.from(new Set(distracters));
  return shuffle(unique).slice(0, count);
}

/**
 * Builds a single Question of a specific QuestionType for a given Word.
 */
function buildQuestionForWord(
  type: QuestionType,
  word: Word,
  pool: Word[],
  idPrefix: string,
  extraWordsForMatching?: Word[]
): Question {
  const qId = `${idPrefix}_${word.id}_${type}`;

  switch (type) {
    case 'reverse_choice': {
      // Arabic -> English
      const distracters = getEnglishDistracters(word, pool, 3);
      const options = shuffle([word.word, ...distracters]);
      return {
        id: qId,
        section_id: word.section_id,
        type: 'reverse_choice',
        question: `What is the English word for "${word.meaning}"?`,
        question_ar: `ما هي الكلمة الإنجليزية لـ "${word.meaning}"؟`,
        correct_answer: word.word,
        options,
        explanation: `"${word.meaning}" in English is "${word.word}".`,
      };
    }

    case 'true_false': {
      // 50% chance of being True, 50% False with plausible distracter
      const isTrue = Math.random() < 0.5;
      if (isTrue) {
        return {
          id: qId,
          section_id: word.section_id,
          type: 'true_false',
          question: `Does "${word.word}" mean "${word.meaning}"?`,
          question_ar: `هل كلمة "${word.word}" تعني "${word.meaning}"؟`,
          correct_answer: 'True / صح',
          options: ['True / صح', 'False / خطأ'],
          explanation: `Correct! "${word.word}" means "${word.meaning}".`,
        };
      } else {
        const distracters = getArabicDistracters(word, pool, 1);
        const wrongMeaning = distracters[0] || 'غير ذلك';
        return {
          id: qId,
          section_id: word.section_id,
          type: 'true_false',
          question: `Does "${word.word}" mean "${wrongMeaning}"?`,
          question_ar: `هل كلمة "${word.word}" تعني "${wrongMeaning}"؟`,
          correct_answer: 'False / خطأ',
          options: ['True / صح', 'False / خطأ'],
          explanation: `False. "${word.word}" actually means "${word.meaning}".`,
        };
      }
    }

    case 'listening': {
      // Audio listening question
      const distracters = getEnglishDistracters(word, pool, 3);
      const options = shuffle([word.word, ...distracters]);
      return {
        id: qId,
        section_id: word.section_id,
        type: 'listening',
        question: 'Listen carefully and select the spoken English word:',
        question_ar: 'استمع بعناية واختر الكلمة الإنجليزية المنطوقة:',
        audio_prompt: word.word,
        correct_answer: word.word,
        options,
        explanation: `The audio pronounced "${word.word}" (${word.meaning}).`,
      };
    }

    case 'fill_in_blank': {
      // Contextual sentence blank
      let blankSentence = '';
      if (word.example && word.example.toLowerCase().includes(word.word.toLowerCase())) {
        const reg = new RegExp(`\\b${word.word}\\b`, 'i');
        blankSentence = word.example.replace(reg, '___');
      } else {
        blankSentence = `Can you tell me the correct use of "___" in this sentence?`;
      }

      const distracters = getEnglishDistracters(word, pool, 3);
      const options = shuffle([word.word, ...distracters]);
      return {
        id: qId,
        section_id: word.section_id,
        type: 'fill_in_blank',
        question: `Complete the sentence with the correct word:`,
        question_ar: `أكمل الجملة بالكلمة المناسبة:`,
        blank_sentence: blankSentence,
        correct_answer: word.word,
        options,
        explanation: `The blank requires "${word.word}" which translates to "${word.meaning}".`,
      };
    }

    case 'sentence_translation': {
      // Sentence translation to Arabic
      if (word.example && word.example_ar && word.example.length > 5 && word.example_ar.length > 3) {
        // Collect distracter translations
        const distracterSentences = pool
          .filter((w) => w.example_ar && w.example_ar.trim() !== word.example_ar.trim())
          .map((w) => w.example_ar.trim());
        const uniqueSentences = Array.from(new Set(distracterSentences));
        const pickedDistracters = shuffle(uniqueSentences).slice(0, 3);

        if (pickedDistracters.length >= 2) {
          const options = shuffle([word.example_ar.trim(), ...pickedDistracters]);
          return {
            id: qId,
            section_id: word.section_id,
            type: 'sentence_translation',
            question: `Choose the correct Arabic translation for this sentence:`,
            question_ar: `اختر الترجمة العربية الصحيحة للجملة:`,
            blank_sentence: `"${word.example.trim()}"`,
            correct_answer: word.example_ar.trim(),
            options,
            explanation: `"${word.example.trim()}" translates to "${word.example_ar.trim()}".`,
          };
        }
      }
      // Fallback if not enough sentences
      const distracters = getArabicDistracters(word, pool, 3);
      const options = shuffle([word.meaning, ...distracters]);
      return {
        id: qId,
        section_id: word.section_id,
        type: 'multiple_choice',
        question: `What is the Arabic meaning of "${word.word}"?`,
        question_ar: `ما هو المعنى العربي لكلمة "${word.word}"؟`,
        correct_answer: word.meaning,
        options,
        explanation: `"${word.word}" translates to "${word.meaning}".`,
      };
    }

    case 'matching': {
      const matchWords = [word, ...(extraWordsForMatching || [])].slice(0, 4);
      const matching_pairs = matchWords.map((w) => ({
        en: w.word,
        ar: w.meaning,
      }));
      return {
        id: qId,
        section_id: word.section_id,
        type: 'matching',
        question: 'Match each English word with its correct Arabic definition:',
        question_ar: 'طابق كل كلمة إنجليزية بمعناها العربي المناسب:',
        correct_answer: 'MATCH_COMPLETED',
        matching_pairs,
        explanation: 'Well done! All pairs were correctly matched.',
      };
    }

    case 'typing': {
      return {
        id: qId,
        section_id: word.section_id,
        type: 'typing',
        question: `Type the English word for "${word.meaning}":`,
        question_ar: `اكتب الكلمة الإنجليزية لـ "${word.meaning}":`,
        correct_answer: word.word,
        audio_prompt: word.word,
        explanation: `The correct spelling is "${word.word}".`,
      };
    }

    case 'multiple_choice':
    default: {
      // English -> Arabic
      const distracters = getArabicDistracters(word, pool, 3);
      const options = shuffle([word.meaning, ...distracters]);
      return {
        id: qId,
        section_id: word.section_id,
        type: 'multiple_choice',
        question: `What is the Arabic meaning of "${word.word}"?`,
        question_ar: `ما هو المعنى العربي لكلمة "${word.word}"؟`,
        correct_answer: word.meaning,
        options,
        explanation: `"${word.word}" translates to "${word.meaning}".`,
      };
    }
  }
}

/**
 * Generates an exact list of 25 distinct, diverse questions for a section.
 * Prioritizes distinct vocabulary words without duplicate words across questions.
 */
export function generate25Questions(
  sectionId: string,
  sectionWords: Word[],
  existingQuestions: Question[] = []
): Question[] {
  const targetCount = 25;

  // Fallback pool for distracters if section has very few words
  const distracterPool =
    sectionWords.length >= 8
      ? sectionWords
      : [...sectionWords, ...SEED_WORDS.filter((w) => w.section_id !== sectionId)];

  const result: Question[] = [];
  const usedWords = new Set<string>();

  // 1. Incorporate existing handcrafted questions first (if any)
  for (const q of existingQuestions) {
    if (result.length >= targetCount) break;
    result.push(q);

    // Track word if question focuses on a specific word
    if (q.audio_prompt) {
      usedWords.add(q.audio_prompt.toLowerCase());
    }
    if (q.correct_answer && q.type !== 'matching' && q.type !== 'sentence_translation') {
      usedWords.add(q.correct_answer.toLowerCase());
    }
  }

  if (sectionWords.length === 0) {
    return result;
  }

  // 2. Prepare available words from the section
  const availableWords = shuffle(sectionWords);

  // Available question types rotation
  const questionTypeCycle: QuestionType[] = [
    'multiple_choice',     // English -> Arabic
    'typing',              // Type English word
    'reverse_choice',      // Arabic -> English
    'listening',           // Audio prompt -> English
    'true_false',          // Quick True/False
    'fill_in_blank',       // Sentence blank
    'sentence_translation',// Sentence translation
    'typing',              // Type English word
    'reverse_choice',      // Arabic -> English
    'multiple_choice',     // English -> Arabic
    'true_false',          // Quick True/False
    'listening',           // Audio prompt
  ];

  let typeIndex = 0;

  // Pass 1: Test unused words first (ZERO duplicates)
  for (const word of availableWords) {
    if (result.length >= targetCount) break;
    if (usedWords.has(word.word.toLowerCase()) || usedWords.has(word.meaning.toLowerCase())) {
      continue;
    }

    const type = questionTypeCycle[typeIndex % questionTypeCycle.length];
    typeIndex++;

    const newQ = buildQuestionForWord(type, word, distracterPool, `gen_${sectionId}_p1`);
    result.push(newQ);
    usedWords.add(word.word.toLowerCase());
  }

  // If section had enough words (>=25), result is now full with 25 distinct words!
  // Pass 2: If section has fewer words (e.g. 10 or 15 words) and we still need to reach 25:
  // Cycle back over the words using DIFFERENT question types than previously used!
  let wordIndex = 0;
  while (result.length < targetCount && availableWords.length > 0) {
    const word = availableWords[wordIndex % availableWords.length];
    wordIndex++;

    // Pick a complementary question type
    const type = questionTypeCycle[typeIndex % questionTypeCycle.length];
    typeIndex++;

    // For matching, grab 3 adjacent words
    const extraForMatching = availableWords.filter((w) => w.id !== word.id).slice(0, 3);

    const newQ = buildQuestionForWord(
      type,
      word,
      distracterPool,
      `gen_${sectionId}_p2_${result.length}`,
      extraForMatching
    );
    result.push(newQ);
  }

  // Slice to exactly 25
  return result.slice(0, targetCount);
}
