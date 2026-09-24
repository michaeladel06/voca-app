import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Question, MatchingPair } from '../types';
import { AudioButton } from './AudioButton';
import { speakWord } from '../services/speech';
import { Theme } from '../constants/Theme';

interface QuestionViewProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (isCorrect: boolean, userAnswer: string) => void;
}

export const QuestionView: React.FC<QuestionViewProps> = ({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
}) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // Matching type state
  const [selectedEn, setSelectedEn] = useState<string | null>(null);
  const [selectedAr, setSelectedAr] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [allMatched, setAllMatched] = useState(false);

  useEffect(() => {
    // Reset state for new question
    setSelectedOption(null);
    setIsAnswered(false);
    setIsCorrect(false);
    setSelectedEn(null);
    setSelectedAr(null);
    setMatchedPairs([]);
    setAllMatched(false);

    // Auto-play audio prompt if listening type
    if (question.type === 'listening' && question.audio_prompt) {
      speakWord(question.audio_prompt);
    }
  }, [question.id]);

  const handleSelectOption = (option: string) => {
    if (isAnswered) return;
    setSelectedOption(option);
    const correct = option.trim().toLowerCase() === question.correct_answer.trim().toLowerCase();
    setIsCorrect(correct);
    setIsAnswered(true);
  };

  const handleMatchSelect = (type: 'en' | 'ar', value: string) => {
    if (isAnswered) return;

    if (type === 'en') {
      setSelectedEn(value);
      if (selectedAr) {
        checkMatchPair(value, selectedAr);
      }
    } else {
      setSelectedAr(value);
      if (selectedEn) {
        checkMatchPair(selectedEn, value);
      }
    }
  };

  const checkMatchPair = (en: string, ar: string) => {
    const pair = question.matching_pairs?.find((p) => p.en === en && p.ar === ar);
    if (pair) {
      const newMatched = [...matchedPairs, en];
      setMatchedPairs(newMatched);
      setSelectedEn(null);
      setSelectedAr(null);

      if (newMatched.length === (question.matching_pairs?.length || 0)) {
        setAllMatched(true);
        setIsCorrect(true);
        setIsAnswered(true);
      }
    } else {
      // Wrong pair flash
      setTimeout(() => {
        setSelectedEn(null);
        setSelectedAr(null);
      }, 500);
    }
  };

  const handleNext = () => {
    onAnswer(isCorrect, selectedOption || (allMatched ? 'MATCH_SUCCESS' : ''));
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Progress header */}
      <View style={styles.questionCounter}>
        <Text style={styles.counterText}>
          Question {questionNumber} of {totalQuestions}
        </Text>
        <View style={styles.typeBadge}>
          <Text style={styles.typeText}>{question.type.replace('_', ' ').toUpperCase()}</Text>
        </View>
      </View>

      {/* Question Prompt */}
      <View style={styles.promptCard}>
        <Text style={styles.questionText}>{question.question}</Text>
        {question.question_ar && (
          <Text style={styles.questionArText}>{question.question_ar}</Text>
        )}

        {/* Listening audio trigger */}
        {question.type === 'listening' && (
          <View style={styles.audioPromptWrapper}>
            <AudioButton text={question.audio_prompt || ''} size={30} showSlowButton={true} />
            <Text style={styles.audioHint}>Tap to hear the word</Text>
          </View>
        )}

        {/* Fill in the blank sentence */}
        {question.type === 'fill_in_blank' && question.blank_sentence && (
          <View style={styles.sentenceWrapper}>
            <Text style={styles.blankSentence}>
              {question.blank_sentence.replace('___', selectedOption || '_____')}
            </Text>
          </View>
        )}
      </View>

      {/* Answer Options for Multiple Choice / Fill / Listening / Situation */}
      {question.type !== 'matching' && question.options && (
        <View style={styles.optionsList}>
          {question.options.map((opt, idx) => {
            const isSelected = selectedOption === opt;
            const isRight = opt.trim().toLowerCase() === question.correct_answer.trim().toLowerCase();

            let optionStyle: any = styles.optionBtn;
            let textStyle: any = styles.optionText;

            if (isAnswered) {
              if (isRight) {
                optionStyle = [styles.optionBtn, styles.optionCorrect];
                textStyle = [styles.optionText, styles.textCorrect];
              } else if (isSelected && !isCorrect) {
                optionStyle = [styles.optionBtn, styles.optionWrong];
                textStyle = [styles.optionText, styles.textWrong];
              }
            } else if (isSelected) {
              optionStyle = [styles.optionBtn, styles.optionSelected];
            }

            return (
              <TouchableOpacity
                key={idx}
                activeOpacity={0.7}
                disabled={isAnswered}
                onPress={() => handleSelectOption(opt)}
                style={[optionStyle, Theme.shadows.sm]}
              >
                <View style={styles.optionIndex}>
                  <Text style={styles.optionIndexText}>{String.fromCharCode(65 + idx)}</Text>
                </View>
                <Text style={textStyle}>{opt}</Text>
                {isAnswered && isRight && (
                  <Ionicons name="checkmark-circle" size={22} color="#10B981" style={styles.optIcon} />
                )}
                {isAnswered && isSelected && !isCorrect && (
                  <Ionicons name="close-circle" size={22} color="#EF4444" style={styles.optIcon} />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      {/* Matching pairs layout */}
      {question.type === 'matching' && question.matching_pairs && (
        <View style={styles.matchingContainer}>
          <Text style={styles.matchingInstruction}>Tap an English word then its Arabic meaning:</Text>
          <View style={styles.matchingColumns}>
            {/* English column */}
            <View style={styles.matchingCol}>
              {question.matching_pairs.map((pair, idx) => {
                const isMatched = matchedPairs.includes(pair.en);
                const isSelected = selectedEn === pair.en;

                return (
                  <TouchableOpacity
                    key={`en-${idx}`}
                    disabled={isMatched || isAnswered}
                    onPress={() => handleMatchSelect('en', pair.en)}
                    style={[
                      styles.matchBtn,
                      isSelected && styles.matchSelected,
                      isMatched && styles.matchCompleted,
                    ]}
                  >
                    <Text
                      style={[
                        styles.matchBtnText,
                        isSelected && styles.matchSelectedText,
                        isMatched && styles.matchCompletedText,
                      ]}
                    >
                      {pair.en}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Arabic column */}
            <View style={styles.matchingCol}>
              {question.matching_pairs.map((pair, idx) => {
                const isMatched = matchedPairs.includes(pair.en);
                const isSelected = selectedAr === pair.ar;

                return (
                  <TouchableOpacity
                    key={`ar-${idx}`}
                    disabled={isMatched || isAnswered}
                    onPress={() => handleMatchSelect('ar', pair.ar)}
                    style={[
                      styles.matchBtn,
                      isSelected && styles.matchSelected,
                      isMatched && styles.matchCompleted,
                    ]}
                  >
                    <Text
                      style={[
                        styles.matchBtnText,
                        isSelected && styles.matchSelectedText,
                        isMatched && styles.matchCompletedText,
                      ]}
                    >
                      {pair.ar}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>
      )}

      {/* Feedback & Continue Footer */}
      {isAnswered && (
        <View style={[styles.feedbackBox, isCorrect ? styles.correctBox : styles.wrongBox]}>
          <View style={styles.feedbackHeader}>
            <Ionicons
              name={isCorrect ? 'checkmark-circle' : 'alert-circle'}
              size={24}
              color={isCorrect ? '#10B981' : '#EF4444'}
            />
            <Text style={[styles.feedbackTitle, isCorrect ? styles.correctTitle : styles.wrongTitle]}>
              {isCorrect ? 'Great Job! Correct' : 'Incorrect'}
            </Text>
          </View>

          {!isCorrect && (
            <Text style={styles.feedbackExplanation}>
              Correct answer: <Text style={{ fontWeight: '700' }}>{question.correct_answer}</Text>
            </Text>
          )}

          {question.explanation && (
            <Text style={styles.explanationText}>{question.explanation}</Text>
          )}

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleNext}
            style={[styles.continueBtn, { backgroundColor: isCorrect ? '#10B981' : '#EF4444' }]}
          >
            <Text style={styles.continueBtnText}>Continue</Text>
            <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  questionCounter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  counterText: {
    fontSize: 13,
    fontWeight: '600',
    color: Theme.colors.textSecondary,
  },
  typeBadge: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Theme.radius.sm,
  },
  typeText: {
    fontSize: 11,
    fontWeight: '700',
    color: Theme.colors.primary,
  },
  promptCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: Theme.radius.xl,
    padding: 20,
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
    marginBottom: 20,
    alignItems: 'center',
  },
  questionText: {
    fontSize: 18,
    fontWeight: '700',
    color: Theme.colors.textPrimary,
    textAlign: 'center',
    lineHeight: 26,
  },
  questionArText: {
    fontSize: 15,
    color: Theme.colors.textSecondary,
    textAlign: 'center',
    marginTop: 6,
  },
  audioPromptWrapper: {
    alignItems: 'center',
    marginTop: 16,
  },
  audioHint: {
    fontSize: 12,
    color: Theme.colors.textMuted,
    marginTop: 6,
  },
  sentenceWrapper: {
    marginTop: 16,
    backgroundColor: '#F8FAFC',
    padding: 12,
    borderRadius: Theme.radius.md,
    width: '100%',
  },
  blankSentence: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.primary,
    textAlign: 'center',
  },
  optionsList: {
    gap: 12,
  },
  optionBtn: {
    backgroundColor: '#FFFFFF',
    borderRadius: Theme.radius.lg,
    padding: 16,
    borderWidth: 1.5,
    borderColor: Theme.colors.cardBorder,
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionSelected: {
    borderColor: Theme.colors.primary,
    backgroundColor: '#EEF2FF',
  },
  optionCorrect: {
    borderColor: '#10B981',
    backgroundColor: '#ECFDF5',
  },
  optionWrong: {
    borderColor: '#EF4444',
    backgroundColor: '#FEF2F2',
  },
  optionIndex: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  optionIndexText: {
    fontSize: 13,
    fontWeight: '700',
    color: Theme.colors.textSecondary,
  },
  optionText: {
    fontSize: 15,
    fontWeight: '600',
    color: Theme.colors.textPrimary,
    flex: 1,
  },
  textCorrect: {
    color: '#065F46',
  },
  textWrong: {
    color: '#991B1B',
  },
  optIcon: {
    marginLeft: 8,
  },
  matchingContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: Theme.radius.lg,
    padding: 16,
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
  },
  matchingInstruction: {
    fontSize: 13,
    color: Theme.colors.textSecondary,
    marginBottom: 12,
    textAlign: 'center',
  },
  matchingColumns: {
    flexDirection: 'row',
    gap: 12,
  },
  matchingCol: {
    flex: 1,
    gap: 10,
  },
  matchBtn: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderRadius: Theme.radius.md,
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  matchSelected: {
    borderColor: Theme.colors.primary,
    backgroundColor: '#EEF2FF',
  },
  matchCompleted: {
    borderColor: '#10B981',
    backgroundColor: '#D1FAE5',
    opacity: 0.6,
  },
  matchBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: Theme.colors.textPrimary,
    textAlign: 'center',
  },
  matchSelectedText: {
    color: Theme.colors.primary,
  },
  matchCompletedText: {
    color: '#065F46',
  },
  feedbackBox: {
    marginTop: 24,
    padding: 18,
    borderRadius: Theme.radius.xl,
    borderWidth: 1,
  },
  correctBox: {
    backgroundColor: '#ECFDF5',
    borderColor: '#A7F3D0',
  },
  wrongBox: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FECACA',
  },
  feedbackHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  feedbackTitle: {
    fontSize: 17,
    fontWeight: '700',
  },
  correctTitle: {
    color: '#065F46',
  },
  wrongTitle: {
    color: '#991B1B',
  },
  feedbackExplanation: {
    fontSize: 14,
    color: Theme.colors.textPrimary,
    marginTop: 4,
  },
  explanationText: {
    fontSize: 13,
    color: Theme.colors.textSecondary,
    marginTop: 6,
    fontStyle: 'italic',
  },
  continueBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: Theme.radius.lg,
    marginTop: 16,
    gap: 6,
  },
  continueBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
