export interface LessonChunk {
  startIdx: number;
  endIdx: number;
  wordCount: number;
}

/**
 * Splits section vocabulary words into bite-sized lessons of 10 words.
 *
 * Rules:
 * - Each lesson is 10 words.
 * - If the remainder at the end is 5 words or more, it becomes its own lesson.
 * - If the remainder is less than 5 words, it is added to the lesson before it.
 * - If a section has less than 5 words in total, it forms a single lesson.
 */
export function chunkWordsIntoLessons(totalWords: number): LessonChunk[] {
  if (totalWords <= 0) return [];

  const chunks: LessonChunk[] = [];
  let currentStart = 0;

  while (currentStart < totalWords) {
    const remaining = totalWords - currentStart;

    if (remaining >= 10) {
      const leftoverAfter10 = remaining - 10;
      // If taking 10 leaves less than 5 words at the end, merge those leftover words into this lesson!
      if (leftoverAfter10 > 0 && leftoverAfter10 < 5) {
        const end = totalWords;
        chunks.push({
          startIdx: currentStart,
          endIdx: end,
          wordCount: end - currentStart,
        });
        break;
      } else {
        // Take standard 10 words
        const end = currentStart + 10;
        chunks.push({
          startIdx: currentStart,
          endIdx: end,
          wordCount: 10,
        });
        currentStart = end;
      }
    } else if (remaining >= 5) {
      // 5 or more words remaining: make its own lesson
      chunks.push({
        startIdx: currentStart,
        endIdx: totalWords,
        wordCount: remaining,
      });
      break;
    } else {
      // Less than 5 words remaining
      if (chunks.length > 0) {
        // Add it to the lesson before
        const prev = chunks[chunks.length - 1];
        prev.endIdx = totalWords;
        prev.wordCount = prev.endIdx - prev.startIdx;
      } else {
        // First lesson and total < 5
        chunks.push({
          startIdx: 0,
          endIdx: totalWords,
          wordCount: remaining,
        });
      }
      break;
    }
  }

  return chunks;
}
