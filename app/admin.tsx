import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Section, Word, Question, SyncQueueItem } from '@/types';
import {
  getSections,
  getWordsBySectionId,
  getQuestionsBySectionId,
  getSyncQueue,
  clearSyncQueue,
  resetAllData,
  getDb,
} from '@/services/database';
import { syncPendingQueue } from '@/services/supabase';
import { Theme } from '@/constants/Theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function AdminScreen() {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<'sections' | 'vocab' | 'quiz' | 'sync'>('sections');
  const safeTabContentStyle = [
    styles.tabContent,
    { paddingBottom: Math.max(insets.bottom + 24, 40) },
  ];
  const [sections, setSections] = useState<Section[]>([]);
  const [selectedSectionId, setSelectedSectionId] = useState<string>('sec-1');
  const [words, setWords] = useState<Word[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [syncQueue, setSyncQueue] = useState<SyncQueueItem[]>([]);

  // Add word form state
  const [newWord, setNewWord] = useState('');
  const [newMeaning, setNewMeaning] = useState('');
  const [newExample, setNewExample] = useState('');

  const loadData = async () => {
    const [secs, queue] = await Promise.all([getSections(), getSyncQueue()]);
    setSections(secs);
    setSyncQueue(queue);
    if (secs.length > 0) {
      loadSectionWordsAndQuestions(selectedSectionId || secs[0].id);
    }
  };

  const loadSectionWordsAndQuestions = async (secId: string) => {
    setSelectedSectionId(secId);
    const [wList, qList] = await Promise.all([
      getWordsBySectionId(secId),
      getQuestionsBySectionId(secId),
    ]);
    setWords(wList);
    setQuestions(qList);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAddWord = async () => {
    if (!newWord.trim() || !newMeaning.trim()) {
      Alert.alert('Required Fields', 'Please enter both the English word and Arabic meaning.');
      return;
    }

    const db = await getDb();
    const id = `custom_${Date.now()}`;
    const wordItem: Word = {
      id,
      section_id: selectedSectionId,
      word: newWord.trim(),
      meaning: newMeaning.trim(),
      pronunciation: `/${newWord.toLowerCase()}/`,
      example: newExample.trim() || `This is an example sentence using ${newWord}.`,
      example_ar: 'هذه جملة توضيحية.',
      part_of_speech: 'Noun',
      difficulty: 'beginner',
    };

    if (db) {
      await db.runAsync(
        `INSERT INTO words (id, section_id, word, meaning, pronunciation, example, example_ar, part_of_speech, difficulty)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [wordItem.id, wordItem.section_id, wordItem.word, wordItem.meaning, wordItem.pronunciation, wordItem.example, wordItem.example_ar, wordItem.part_of_speech, wordItem.difficulty]
      );
    }

    setWords((prev) => [...prev, wordItem]);
    setNewWord('');
    setNewMeaning('');
    setNewExample('');
    Alert.alert('Word Added', `Added "${wordItem.word}" to section!`);
  };

  const handleManualSync = async () => {
    const res = await syncPendingQueue();
    if (res.success) {
      Alert.alert('Sync Succeeded', `Pushed ${res.syncedCount} items to Supabase.`);
      const queue = await getSyncQueue();
      setSyncQueue(queue);
    } else {
      Alert.alert('Offline Mode', 'Cloud is currently unreachable. Items remain safe in local queue.');
    }
  };

  const handleClearQueue = async () => {
    await clearSyncQueue();
    setSyncQueue([]);
    Alert.alert('Cleared', 'Sync queue has been cleared.');
  };

  return (
    <View style={styles.container}>
      {/* Top Tab Bar */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          onPress={() => setActiveTab('sections')}
          style={[styles.tabBtn, activeTab === 'sections' && styles.tabBtnActive]}
        >
          <Text style={[styles.tabText, activeTab === 'sections' && styles.tabTextActive]}>
            Sections
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setActiveTab('vocab')}
          style={[styles.tabBtn, activeTab === 'vocab' && styles.tabBtnActive]}
        >
          <Text style={[styles.tabText, activeTab === 'vocab' && styles.tabTextActive]}>
            Vocabulary
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setActiveTab('quiz')}
          style={[styles.tabBtn, activeTab === 'quiz' && styles.tabBtnActive]}
        >
          <Text style={[styles.tabText, activeTab === 'quiz' && styles.tabTextActive]}>
            Quizzes
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setActiveTab('sync')}
          style={[styles.tabBtn, activeTab === 'sync' && styles.tabBtnActive]}
        >
          <Text style={[styles.tabText, activeTab === 'sync' && styles.tabTextActive]}>
            Sync Inspector
          </Text>
        </TouchableOpacity>
      </View>

      {/* Tab 1: Section Management */}
      {activeTab === 'sections' && (
        <ScrollView contentContainerStyle={safeTabContentStyle}>
          <Text style={styles.tabTitle}>Curriculum Sections ({sections.length})</Text>
          {sections.map((s) => (
            <View key={s.id} style={[styles.adminCard, Theme.shadows.sm]}>
              <View style={styles.adminCardHeader}>
                <Text style={styles.adminCardTitle}>
                  {s.order_index}. {s.title} ({s.title_ar})
                </Text>
                <View style={styles.badgePill}>
                  <Text style={styles.badgePillText}>{s.difficulty}</Text>
                </View>
              </View>

              <Text style={styles.adminCardSub}>{s.description}</Text>

              <View style={styles.paramRow}>
                <Text style={styles.paramText}>Passing Score: {s.passing_score}%</Text>
                <Text style={styles.paramText}>Status: {s.status?.toUpperCase()}</Text>
              </View>
            </View>
          ))}
        </ScrollView>
      )}

      {/* Tab 2: Vocabulary Management */}
      {activeTab === 'vocab' && (
        <ScrollView contentContainerStyle={safeTabContentStyle}>
          <Text style={styles.tabTitle}>Select Section to Inspect Words:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.sectionPicker}>
            {sections.map((s) => (
              <TouchableOpacity
                key={s.id}
                onPress={() => loadSectionWordsAndQuestions(s.id)}
                style={[
                  styles.pickerPill,
                  selectedSectionId === s.id && styles.pickerPillActive,
                ]}
              >
                <Text
                  style={[
                    styles.pickerText,
                    selectedSectionId === s.id && styles.pickerTextActive,
                  ]}
                >
                  {s.order_index}. {s.title}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Quick Add Word Box */}
          <View style={[styles.addBox, Theme.shadows.sm]}>
            <Text style={styles.addBoxTitle}>+ Add Custom Word to Section</Text>
            <TextInput
              placeholder="English Word (e.g. Cashier)"
              value={newWord}
              onChangeText={setNewWord}
              style={styles.input}
            />
            <TextInput
              placeholder="Arabic Meaning (e.g. أمين الصندوق)"
              value={newMeaning}
              onChangeText={setNewMeaning}
              style={styles.input}
            />
            <TextInput
              placeholder="Example Sentence (Optional)"
              value={newExample}
              onChangeText={setNewExample}
              style={styles.input}
            />

            <TouchableOpacity onPress={handleAddWord} style={styles.addBtn}>
              <Text style={styles.addBtnText}>Save Word to Local Database</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.subTitle}>Current Words in Section ({words.length}):</Text>
          {words.map((w) => (
            <View key={w.id} style={[styles.wordItem, Theme.shadows.sm]}>
              <View style={styles.wordItemTop}>
                <Text style={styles.wordItemWord}>{w.word}</Text>
                <Text style={styles.wordItemMeaning}>{w.meaning}</Text>
              </View>
              <Text style={styles.wordItemEx}>"{w.example}"</Text>
              <Text style={styles.wordItemAr}>"{w.example_ar}"</Text>
            </View>
          ))}
        </ScrollView>
      )}

      {/* Tab 3: Quiz Management */}
      {activeTab === 'quiz' && (
        <ScrollView contentContainerStyle={safeTabContentStyle}>
          <Text style={styles.tabTitle}>Select Section:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.sectionPicker}>
            {sections.map((s) => (
              <TouchableOpacity
                key={s.id}
                onPress={() => loadSectionWordsAndQuestions(s.id)}
                style={[
                  styles.pickerPill,
                  selectedSectionId === s.id && styles.pickerPillActive,
                ]}
              >
                <Text
                  style={[
                    styles.pickerText,
                    selectedSectionId === s.id && styles.pickerTextActive,
                  ]}
                >
                  {s.order_index}. {s.title}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Text style={styles.subTitle}>Questions in Section ({questions.length}):</Text>
          {questions.map((q, idx) => (
            <View key={q.id} style={[styles.qCard, Theme.shadows.sm]}>
              <View style={styles.qHeader}>
                <Text style={styles.qNum}>Q{idx + 1}</Text>
                <Text style={styles.qType}>{q.type.toUpperCase()}</Text>
              </View>
              <Text style={styles.qText}>{q.question}</Text>
              <Text style={styles.qCorrect}>Correct Answer: {q.correct_answer}</Text>
            </View>
          ))}
        </ScrollView>
      )}

      {/* Tab 4: Sync Inspector */}
      {activeTab === 'sync' && (
        <ScrollView contentContainerStyle={safeTabContentStyle}>
          <View style={[styles.syncStatusCard, Theme.shadows.sm]}>
            <Text style={styles.syncStatusTitle}>Offline-First Sync Queue</Text>
            <Text style={styles.syncStatusCount}>
              {syncQueue.length} pending mutation(s)
            </Text>
            <Text style={styles.syncStatusInfo}>
              Every lesson completion and test result is instantly saved into SQLite, then enqueued to sync with Supabase when online.
            </Text>

            <View style={styles.syncBtnRow}>
              <TouchableOpacity onPress={handleManualSync} style={styles.primarySyncBtn}>
                <Ionicons name="cloud-upload" size={16} color="#FFFFFF" />
                <Text style={styles.primarySyncBtnText}>Push Queue to Cloud</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={handleClearQueue} style={styles.dangerSyncBtn}>
                <Text style={styles.dangerSyncBtnText}>Clear Queue</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.subTitle}>Pending Operations:</Text>
          {syncQueue.length === 0 ? (
            <Text style={styles.emptyQueueText}>Queue is empty. Everything is up to date.</Text>
          ) : (
            syncQueue.map((item) => (
              <View key={item.id} style={styles.queueItem}>
                <View style={styles.queueHeader}>
                  <Text style={styles.queueEntity}>{item.entity_type}</Text>
                  <Text style={styles.queueOp}>{item.operation}</Text>
                </View>
                <Text style={styles.queuePayload} numberOfLines={2}>
                  {item.payload}
                </Text>
                <Text style={styles.queueDate}>{item.created_at}</Text>
              </View>
            ))
          )}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.cardBorder,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  tabBtnActive: {
    borderBottomColor: Theme.colors.primary,
  },
  tabText: {
    fontSize: 12,
    fontWeight: '700',
    color: Theme.colors.textSecondary,
  },
  tabTextActive: {
    color: Theme.colors.primary,
  },
  tabContent: {
    padding: 16,
    paddingBottom: 40,
  },
  tabTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Theme.colors.textPrimary,
    marginBottom: 12,
  },
  subTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Theme.colors.textPrimary,
    marginVertical: 12,
  },
  adminCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: Theme.radius.lg,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
  },
  adminCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  adminCardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Theme.colors.textPrimary,
    flex: 1,
  },
  badgePill: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Theme.radius.xs,
  },
  badgePillText: {
    fontSize: 11,
    fontWeight: '600',
    color: Theme.colors.textSecondary,
  },
  adminCardSub: {
    fontSize: 13,
    color: Theme.colors.textSecondary,
    marginBottom: 8,
  },
  paramRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  paramText: {
    fontSize: 12,
    fontWeight: '600',
    color: Theme.colors.primary,
  },
  sectionPicker: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  pickerPill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    backgroundColor: '#FFFFFF',
    borderRadius: Theme.radius.full,
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
    marginRight: 8,
  },
  pickerPillActive: {
    backgroundColor: Theme.colors.primary,
    borderColor: Theme.colors.primary,
  },
  pickerText: {
    fontSize: 12,
    fontWeight: '600',
    color: Theme.colors.textSecondary,
  },
  pickerTextActive: {
    color: '#FFFFFF',
  },
  addBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: Theme.radius.lg,
    padding: 16,
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
    marginBottom: 16,
  },
  addBoxTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Theme.colors.primary,
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: Theme.radius.md,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 13,
    marginBottom: 10,
    color: Theme.colors.textPrimary,
  },
  addBtn: {
    backgroundColor: Theme.colors.primary,
    paddingVertical: 10,
    borderRadius: Theme.radius.md,
    alignItems: 'center',
  },
  addBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  wordItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: Theme.radius.md,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
  },
  wordItemTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  wordItemWord: {
    fontSize: 16,
    fontWeight: '700',
    color: Theme.colors.textPrimary,
  },
  wordItemMeaning: {
    fontSize: 15,
    fontWeight: '600',
    color: Theme.colors.primary,
  },
  wordItemEx: {
    fontSize: 12,
    color: Theme.colors.textSecondary,
  },
  wordItemAr: {
    fontSize: 12,
    color: Theme.colors.textMuted,
    textAlign: 'right',
  },
  qCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: Theme.radius.md,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
  },
  qHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  qNum: {
    fontSize: 13,
    fontWeight: '800',
    color: Theme.colors.primary,
  },
  qType: {
    fontSize: 11,
    fontWeight: '600',
    color: Theme.colors.textSecondary,
  },
  qText: {
    fontSize: 14,
    fontWeight: '600',
    color: Theme.colors.textPrimary,
    marginBottom: 4,
  },
  qCorrect: {
    fontSize: 12,
    fontWeight: '700',
    color: '#059669',
  },
  syncStatusCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: Theme.radius.xl,
    padding: 18,
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
    marginBottom: 16,
  },
  syncStatusTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Theme.colors.textPrimary,
  },
  syncStatusCount: {
    fontSize: 22,
    fontWeight: '900',
    color: Theme.colors.primary,
    marginVertical: 4,
  },
  syncStatusInfo: {
    fontSize: 12,
    color: Theme.colors.textSecondary,
    lineHeight: 18,
    marginBottom: 14,
  },
  syncBtnRow: {
    flexDirection: 'row',
    gap: 10,
  },
  primarySyncBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Theme.colors.primary,
    paddingVertical: 10,
    borderRadius: Theme.radius.md,
    gap: 6,
  },
  primarySyncBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  dangerSyncBtn: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#FEF2F2',
    borderRadius: Theme.radius.md,
    justifyContent: 'center',
  },
  dangerSyncBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: Theme.colors.danger,
  },
  emptyQueueText: {
    fontSize: 13,
    color: Theme.colors.textMuted,
    fontStyle: 'italic',
  },
  queueItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: Theme.radius.md,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
  },
  queueHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  queueEntity: {
    fontSize: 12,
    fontWeight: '700',
    color: Theme.colors.primary,
  },
  queueOp: {
    fontSize: 11,
    fontWeight: '800',
    color: '#D97706',
  },
  queuePayload: {
    fontSize: 11,
    color: Theme.colors.textSecondary,
    fontFamily: 'monospace',
  },
  queueDate: {
    fontSize: 10,
    color: Theme.colors.textMuted,
    marginTop: 4,
  },
});
