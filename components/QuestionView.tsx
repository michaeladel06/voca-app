import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated,
  TextInput,
  Keyboard,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Question } from '../types';
import { AudioButton } from './AudioButton';
import { speakWord } from '../services/speech';
import { playCorrectQuestionSound, playWrongQuestionSound } from '../services/soundEffects';
import { Theme } from '../constants/Theme';
import { CustomKeyboard } from './CustomKeyboard';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface QuestionViewProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  themeColor?: string;
  darkColor?: string;
  onAnswer: (isCorrect: boolean, userAnswer: string) => void;
}

export const QuestionView: React.FC<QuestionViewProps> = ({
  question,
  questionNumber,
  totalQuestions,
  themeColor,
  darkColor,
  onAnswer,
}) => {
  const insets = useSafeAreaInsets();
  const primary = themeColor || Theme.colors.primary;
  const shadow = darkColor || '#15803D';

  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [typedText, setTypedText] = useState('');
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // Matching type state
  const [selectedEn, setSelectedEn] = useState<string | null>(null);
  const [selectedAr, setSelectedAr] = useState<string | null>(null);
  const [matchedEn, setMatchedEn] = useState<string[]>([]);
  const [matchedAr, setMatchedAr] = useState<string[]>([]);
  const [shuffledEnList, setShuffledEnList] = useState<string[]>([]);
  const [shuffledArList, setShuffledArList] = useState<string[]>([]);
  const [allMatched, setAllMatched] = useState(false);

  useEffect(() => {
    // Reset state for new question
    setSelectedOption(null);
    setTypedText('');
    setIsAnswered(false);
    setIsCorrect(false);
    setSelectedEn(null);
    setSelectedAr(null);
    setMatchedEn([]);
    setMatchedAr([]);
    setAllMatched(false);

    // Setup matching pairs with independent random positions
    if (question.type === 'matching' && question.matching_pairs && question.matching_pairs.length > 0) {
      const en = question.matching_pairs.map((p) => p.en);
      const ar = question.matching_pairs.map((p) => p.ar);

      // Random shuffle for English list
      const shuffledEn = [...en].sort(() => Math.random() - 0.5);

      // Random shuffle for Arabic list
      let shuffledAr = [...ar].sort(() => Math.random() - 0.5);

      // Derange so the correct answer is NEVER in the opposite box on the same row
      if (shuffledEn.length > 1) {
        for (let tries = 0; tries < 25; tries++) {
          let hasSameRowMatch = false;
          for (let i = 0; i < shuffledEn.length; i++) {
            const pair = question.matching_pairs.find((p) => p.en === shuffledEn[i]);
            if (pair && pair.ar === shuffledAr[i]) {
              hasSameRowMatch = true;
              const swapIdx = (i + 1) % shuffledAr.length;
              const temp = shuffledAr[i];
              shuffledAr[i] = shuffledAr[swapIdx];
              shuffledAr[swapIdx] = temp;
            }
          }
          if (!hasSameRowMatch) break;
        }
      }

      setShuffledEnList(shuffledEn);
      setShuffledArList(shuffledAr);
    } else {
      setShuffledEnList([]);
      setShuffledArList([]);
    }

    // Dismiss any native keyboard on typing questions
    if (question.type === 'typing') {
      Keyboard.dismiss();
    }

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
    if (correct) {
      playCorrectQuestionSound();
    } else {
      playWrongQuestionSound();
    }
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
      const newMatchedEn = [...matchedEn, en];
      const newMatchedAr = [...matchedAr, ar];
      setMatchedEn(newMatchedEn);
      setMatchedAr(newMatchedAr);
      setSelectedEn(null);
      setSelectedAr(null);

      if (newMatchedEn.length === (question.matching_pairs?.length || 0)) {
        setAllMatched(true);
        setIsCorrect(true);
        setIsAnswered(true);
        playCorrectQuestionSound();
      } else {
        playCorrectQuestionSound();
      }
    } else {
      // Wrong pair flash and sound
      playWrongQuestionSound();
      setTimeout(() => {
        setSelectedEn(null);
        setSelectedAr(null);
      }, 500);
    }
  };

  const handleTypingSubmit = () => {
    if (isAnswered || !typedText.trim()) return;
    const cleanUser = typedText.trim().toLowerCase().replace(/[.,!?'"]/g, '');
    const cleanTarget = question.correct_answer.trim().toLowerCase().replace(/[.,!?'"]/g, '');

    let correct = cleanUser === cleanTarget;

    // Accept slash or comma alternatives (e.g. "Hungry / Starving" accepts either "hungry" or "starving")
    if (!correct && (question.correct_answer.includes('/') || question.correct_answer.includes(',') || question.correct_answer.includes(' or '))) {
      const parts = question.correct_answer
        .split(/[/,]| or /i)
        .map((p) => p.trim().toLowerCase().replace(/[.,!?'"]/g, ''))
        .filter(Boolean);
      if (parts.includes(cleanUser)) {
        correct = true;
      }
    }

    setIsCorrect(correct);
    setIsAnswered(true);
    if (correct) {
      playCorrectQuestionSound();
    } else {
      playWrongQuestionSound();
    }
  };

  const handleNext = () => {
    const finalAnswer =
      question.type === 'typing'
        ? typedText.trim()
        : selectedOption || (allMatched ? 'MATCH_SUCCESS' : '');
    onAnswer(isCorrect, finalAnswer);
  };

  const getTypeBadgeLabel = (type: string) => {
    switch (type) {
      case 'typing':
        return 'TYPE IN ENGLISH';
      case 'multiple_choice':
        return 'ENGLISH ➔ ARABIC';
      case 'reverse_choice':
        return 'ARABIC ➔ ENGLISH';
      case 'true_false':
        return 'TRUE OR FALSE';
      case 'listening':
        return 'LISTENING & AUDIO';
      case 'fill_in_blank':
        return 'FILL IN THE BLANK';
      case 'sentence_translation':
        return 'SENTENCE TRANSLATION';
      case 'matching':
        return 'MATCH THE PAIRS';
      case 'situation':
        return 'SITUATION';
      default:
        return type.replace('_', ' ').toUpperCase();
    }
  };

  return (
    <View style={styles.outerContainer}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={[
          styles.content,
          {
            paddingBottom:
              question.type === 'typing' && !isAnswered
                ? 16
                : Math.max(insets.bottom + 24, 40),
          },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
      {/* Question Prompt Card */}
      <View style={[styles.promptCard, Theme.shadows.sm]}>
        <View style={styles.promptTopRow}>
          <View style={[styles.typeBadge, { backgroundColor: primary + '14', borderColor: primary + '30' }]}>
            <Text style={[styles.typeText, { color: primary }]}>
              {getTypeBadgeLabel(question.type)}
            </Text>
          </View>
          <Text style={styles.counterText}>
            {questionNumber} / {totalQuestions}
          </Text>
        </View>

        <Text style={styles.questionText}>{question.question}</Text>
        {question.question_ar ? (
          <Text style={styles.questionArText}>{question.question_ar}</Text>
        ) : null}

        {/* Listening audio trigger */}
        {question.type === 'listening' && (
          <View style={styles.audioPromptWrapper}>
            <AudioButton text={question.audio_prompt || ''} size={30} showSlowButton={true} />
            <Text style={styles.audioHint}>Tap to hear the sentence / word</Text>
          </View>
        )}

        {/* Fill in the blank sentence */}
        {question.type === 'fill_in_blank' && question.blank_sentence ? (
          <View style={styles.sentenceWrapper}>
            <Text style={styles.blankSentence}>
              {question.blank_sentence.replace('___', selectedOption || '_____')}
            </Text>
          </View>
        ) : null}

        {/* Sentence translation prompt */}
        {question.type === 'sentence_translation' && question.blank_sentence ? (
          <View style={styles.sentenceWrapper}>
            <Text style={styles.blankSentence}>
              {question.blank_sentence}
            </Text>
          </View>
        ) : null}
      </View>

      {/* Typing Question Input Section */}
      {question.type === 'typing' && (
        <View style={styles.typingContainer}>
          <View
            style={[
              styles.typingInputWrapper,
              isAnswered && (isCorrect ? styles.typingInputCorrect : styles.typingInputWrong),
            ]}
          >
            <Ionicons
              name="create-outline"
              size={22}
              color={isAnswered ? (isCorrect ? '#10B981' : '#EF4444') : primary}
              style={{ marginRight: 10 }}
            />
            <TextInput
              style={styles.typingInput}
              placeholder="Type the English word here..."
              placeholderTextColor="#94A3B8"
              value={typedText}
              onChangeText={setTypedText}
              autoCapitalize="none"
              autoCorrect={false}
              spellCheck={false}
              showSoftInputOnFocus={false}
              caretHidden={false}
              editable={!isAnswered}
              onFocus={() => Keyboard.dismiss()}
            />
            {typedText.length > 0 && !isAnswered && (
              <TouchableOpacity
                onPress={() => setTypedText('')}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Ionicons name="close-circle" size={20} color="#94A3B8" />
              </TouchableOpacity>
            )}
          </View>

          {/* 3D Check Answer Button */}
          {!isAnswered && (
            <TouchableOpacity
              activeOpacity={0.85}
              disabled={!typedText.trim()}
              onPress={handleTypingSubmit}
              style={[
                styles.checkBtn,
                typedText.trim()
                  ? { backgroundColor: primary, borderBottomColor: shadow }
                  : { backgroundColor: '#E2E8F0', borderBottomColor: '#CBD5E1' },
              ]}
            >
              <Text
                style={[
                  styles.checkBtnText,
                  { color: typedText.trim() ? '#FFFFFF' : '#94A3B8' },
                ]}
              >
                Check Answer
              </Text>
              <Ionicons
                name="checkmark-circle"
                size={18}
                color={typedText.trim() ? '#FFFFFF' : '#94A3B8'}
              />
            </TouchableOpacity>
          )}
        </View>
      )}

      {/* Answer Options for Multiple Choice / Fill / Listening / Situation */}
      {question.type !== 'matching' && question.type !== 'typing' && question.options ? (
        <View style={styles.optionsList}>
          {question.options.map((opt, idx) => {
            const isSelected = selectedOption === opt;
            const isRight = opt.trim().toLowerCase() === question.correct_answer.trim().toLowerCase();

            let optionStyle: any = styles.optionBtn;
            let textStyle: any = styles.optionText;
            let indexStyle: any = styles.optionIndex;
            let indexTextStyle: any = styles.optionIndexText;

            if (isAnswered) {
              if (isRight) {
                optionStyle = [styles.optionBtn, styles.optionCorrect];
                textStyle = [styles.optionText, styles.textCorrect];
                indexStyle = [styles.optionIndex, styles.indexCorrect];
                indexTextStyle = [styles.optionIndexText, styles.indexTextActive];
              } else if (isSelected && !isCorrect) {
                optionStyle = [styles.optionBtn, styles.optionWrong];
                textStyle = [styles.optionText, styles.textWrong];
                indexStyle = [styles.optionIndex, styles.indexWrong];
                indexTextStyle = [styles.optionIndexText, styles.indexTextActive];
              }
            } else if (isSelected) {
              optionStyle = [
                styles.optionBtn,
                {
                  borderColor: primary,
                  borderBottomColor: shadow,
                  backgroundColor: primary + '0E',
                },
              ];
              indexStyle = [styles.optionIndex, { backgroundColor: primary }];
              indexTextStyle = [styles.optionIndexText, { color: '#FFFFFF' }];
            }

            const isArabic = /[\u0600-\u06FF]/.test(opt);
            const isTrueFalse = question.type === 'true_false';
            const isTrueOpt = opt.toLowerCase().includes('true');

            return (
              <TouchableOpacity
                key={idx}
                activeOpacity={0.85}
                disabled={isAnswered}
                onPress={() => handleSelectOption(opt)}
                style={[optionStyle, Theme.shadows.sm]}
              >
                <View style={indexStyle}>
                  {isTrueFalse ? (
                    <Ionicons
                      name={isTrueOpt ? 'checkmark' : 'close'}
                      size={18}
                      color={indexTextStyle[1]?.color || (isSelected ? '#FFFFFF' : isTrueOpt ? '#10B981' : '#EF4444')}
                    />
                  ) : (
                    <Text style={indexTextStyle}>{String.fromCharCode(65 + idx)}</Text>
                  )}
                </View>
                <Text
                  style={[
                    textStyle,
                    isArabic && {
                      fontFamily: 'Cairo-Bold',
                      textAlign: 'right',
                      writingDirection: 'rtl',
                    },
                  ]}
                >
                  {opt}
                </Text>
                {isAnswered && isRight ? (
                  <Ionicons name="checkmark-circle" size={24} color="#10B981" style={styles.optIcon} />
                ) : null}
                {isAnswered && isSelected && !isCorrect ? (
                  <Ionicons name="close-circle" size={24} color="#EF4444" style={styles.optIcon} />
                ) : null}
              </TouchableOpacity>
            );
          })}
        </View>
      ) : null}

      {/* Matching pairs layout with randomized positions */}
      {question.type === 'matching' && question.matching_pairs ? (
        <View style={[styles.matchingContainer, Theme.shadows.sm]}>
          <Text style={styles.matchingInstruction}>Tap an English word then its Arabic meaning:</Text>
          <View style={styles.matchingColumns}>
            {/* English column (Left) */}
            <View style={styles.matchingCol}>
              {shuffledEnList.map((enWord, idx) => {
                const isMatched = matchedEn.includes(enWord);
                const isSelected = selectedEn === enWord;

                return (
                  <TouchableOpacity
                    key={`en-${idx}`}
                    activeOpacity={0.85}
                    disabled={isMatched || isAnswered}
                    onPress={() => handleMatchSelect('en', enWord)}
                    style={[
                      styles.matchBtn,
                      isSelected && {
                        borderColor: primary,
                        borderBottomColor: shadow,
                        backgroundColor: primary + '14',
                      },
                      isMatched && styles.matchCompleted,
                    ]}
                  >
                    <Text
                      style={[
                        styles.matchBtnText,
                        isSelected && { color: primary },
                        isMatched && styles.matchCompletedText,
                      ]}
                      numberOfLines={2}
                      ellipsizeMode="tail"
                    >
                      {enWord}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Arabic column (Right) */}
            <View style={styles.matchingCol}>
              {shuffledArList.map((arMeaning, idx) => {
                const isMatched = matchedAr.includes(arMeaning);
                const isSelected = selectedAr === arMeaning;

                return (
                  <TouchableOpacity
                    key={`ar-${idx}`}
                    activeOpacity={0.85}
                    disabled={isMatched || isAnswered}
                    onPress={() => handleMatchSelect('ar', arMeaning)}
                    style={[
                      styles.matchBtn,
                      isSelected && {
                        borderColor: primary,
                        borderBottomColor: shadow,
                        backgroundColor: primary + '14',
                      },
                      isMatched && styles.matchCompleted,
                    ]}
                  >
                    <Text
                      style={[
                        styles.matchBtnArabicText,
                        isSelected && { color: primary },
                        isMatched && styles.matchCompletedText,
                      ]}
                      numberOfLines={2}
                      ellipsizeMode="tail"
                    >
                      {arMeaning}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>
      ) : null}

      {/* Instant Feedback Banner & 3D Continue Button */}
      {isAnswered && (
        <View style={[styles.feedbackBox, isCorrect ? styles.correctBox : styles.wrongBox]}>
          <View style={styles.feedbackHeader}>
            <Ionicons
              name={isCorrect ? 'checkmark-circle' : 'close-circle'}
              size={24}
              color={isCorrect ? '#059669' : '#DC2626'}
            />
            <Text style={[styles.feedbackTitle, isCorrect ? styles.correctTitle : styles.wrongTitle]}>
              {isCorrect ? 'Excellent! Well done' : 'Incorrect answer'}
            </Text>
          </View>

          {!isCorrect && (
            <Text style={styles.feedbackExplanation}>
              Correct answer: <Text style={styles.boldText}>{question.correct_answer}</Text>
            </Text>
          )}

          {question.explanation ? (
            <Text style={styles.explanationText}>
              💡 {question.explanation}
            </Text>
          ) : null}

          {/* 3D Tactile Continue Button */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleNext}
            style={[
              styles.continueBtn,
              isCorrect ? styles.continueBtnCorrect : styles.continueBtnWrong,
            ]}
          >
            <Text style={styles.continueBtnText}>Continue</Text>
            <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      )}
      </ScrollView>

      {/* Custom In-App English Keyboard for Typing questions */}
      {question.type === 'typing' && !isAnswered && (
        <CustomKeyboard
          onKeyPress={(char) => setTypedText((prev) => prev + char)}
          onBackspace={() => setTypedText((prev) => prev.slice(0, -1))}
          onSpace={() => setTypedText((prev) => prev + ' ')}
          onSubmit={handleTypingSubmit}
          themeColor={primary}
          darkColor={shadow}
          submitLabel="Check"
          disabled={isAnswered}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  promptCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderTopColor: '#F1F5F9',
    borderLeftColor: '#F1F5F9',
    borderRightColor: '#F1F5F9',
    borderBottomWidth: 4,
    borderBottomColor: '#E2E8F0',
  },
  promptTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  typeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
  },
  typeText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 11,
    letterSpacing: 0.5,
  },
  counterText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 12,
    color: '#94A3B8',
  },
  questionText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 18,
    color: '#0F172A',
    lineHeight: 26,
    marginBottom: 6,
  },
  questionArText: {
    fontFamily: 'Cairo-Bold',
    fontSize: 16,
    color: '#64748B',
    lineHeight: 24,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  audioPromptWrapper: {
    alignItems: 'center',
    marginTop: 14,
    padding: 12,
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  audioHint: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 12,
    color: '#64748B',
    marginTop: 6,
  },
  sentenceWrapper: {
    marginTop: 14,
    padding: 14,
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  blankSentence: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 16,
    color: '#0F172A',
    lineHeight: 24,
  },
  optionsList: {
    gap: 12,
    marginBottom: 8,
  },
  optionBtn: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderBottomWidth: 4,
    borderBottomColor: '#CBD5E1',
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionCorrect: {
    borderColor: '#10B981',
    borderBottomColor: '#059669',
    backgroundColor: '#ECFDF5',
  },
  optionWrong: {
    borderColor: '#EF4444',
    borderBottomColor: '#DC2626',
    backgroundColor: '#FEF2F2',
  },
  optionIndex: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  indexCorrect: {
    backgroundColor: '#10B981',
  },
  indexWrong: {
    backgroundColor: '#EF4444',
  },
  optionIndexText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 13,
    color: '#64748B',
  },
  indexTextActive: {
    color: '#FFFFFF',
  },
  optionText: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 15,
    color: '#0F172A',
    flex: 1,
    lineHeight: 20,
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
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderBottomWidth: 4,
    borderBottomColor: '#CBD5E1',
  },
  matchingInstruction: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 13,
    color: '#64748B',
    marginBottom: 14,
    textAlign: 'center',
  },
  matchingColumns: {
    flexDirection: 'row',
    gap: 12,
  },
  matchingCol: {
    flex: 1,
    gap: 12,
  },
  matchBtn: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderBottomWidth: 3.5,
    borderBottomColor: '#CBD5E1',
    borderRadius: 16,
    height: 64,
    minHeight: 64,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  matchCompleted: {
    borderColor: '#10B981',
    borderBottomColor: '#059669',
    backgroundColor: '#ECFDF5',
    opacity: 0.65,
  },
  matchBtnText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 14,
    color: '#0F172A',
    textAlign: 'center',
  },
  matchBtnArabicText: {
    fontFamily: 'Cairo-Bold',
    fontSize: 14,
    color: '#0F172A',
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  matchCompletedText: {
    color: '#065F46',
  },
  feedbackBox: {
    marginTop: 18,
    padding: 18,
    borderRadius: 24,
    borderWidth: 1.5,
    borderBottomWidth: 4,
  },
  correctBox: {
    backgroundColor: '#ECFDF5',
    borderColor: '#A7F3D0',
    borderBottomColor: '#059669',
  },
  wrongBox: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FECACA',
    borderBottomColor: '#DC2626',
  },
  feedbackHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  feedbackTitle: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
  },
  correctTitle: {
    color: '#065F46',
  },
  wrongTitle: {
    color: '#991B1B',
  },
  feedbackExplanation: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 14,
    color: '#0F172A',
    marginTop: 4,
  },
  boldText: {
    fontFamily: 'PlusJakartaSans-Bold',
  },
  explanationText: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 13,
    color: '#64748B',
    marginTop: 6,
  },
  continueBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 20,
    marginTop: 14,
    gap: 6,
    borderBottomWidth: 4,
  },
  continueBtnCorrect: {
    backgroundColor: '#10B981',
    borderBottomColor: '#059669',
  },
  continueBtnWrong: {
    backgroundColor: '#EF4444',
    borderBottomColor: '#DC2626',
  },
  continueBtnText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 15,
    color: '#FFFFFF',
  },
  typingContainer: {
    gap: 14,
    marginBottom: 16,
  },
  typingInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderBottomWidth: 4,
    borderBottomColor: '#CBD5E1',
  },
  typingInputCorrect: {
    borderColor: '#10B981',
    borderBottomColor: '#059669',
    backgroundColor: '#ECFDF5',
  },
  typingInputWrong: {
    borderColor: '#EF4444',
    borderBottomColor: '#DC2626',
    backgroundColor: '#FEF2F2',
  },
  typingInput: {
    flex: 1,
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    color: '#0F172A',
    paddingVertical: 2,
  },
  checkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 15,
    borderRadius: 18,
    borderBottomWidth: 4,
  },
  checkBtnText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 15,
  },
});
