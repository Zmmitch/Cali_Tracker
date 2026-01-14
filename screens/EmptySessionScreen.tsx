// src/screens/EmptySessionScreen.tsx
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { LogStackParamList } from '../navigation/LogStackNavigator';
import { SKILLS } from '../data/skillsData';
import type { Skill } from '../types/training';
import { SESSION_TEMPLATES } from '../data/templatesData';

import { createSession, getSessionById, updateSession } from '../data/sessionsData';

type Props = NativeStackScreenProps<LogStackParamList, 'EmptySession'>;

const ACCENT_RED = '#E2493D';

type SessionRow = {
  id: string;
  skillId: string;
  value: string;
  form: string;
  diff: string;
};

const getSkillById = (id: string | null): Skill | null =>
  id ? SKILLS.find(s => s.id === id) ?? null : null;

const defaultValueForSkill = (skill: Skill | null): string => {
  if (!skill) return '';
  return skill.type === 'hold' ? '10s' : '5';
};

const createRowForSkill = (skillId: string): SessionRow => {
  const skill = getSkillById(skillId);
  return {
    id: `row_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    skillId,
    value: defaultValueForSkill(skill),
    form: '7',
    diff: '7',
  };
};

const toLocalRows = (
  rows: { skillId: string; value: string; form: string; diff: string }[],
) =>
  rows.map(r => ({
    id: `row_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    skillId: r.skillId,
    value: r.value,
    form: r.form,
    diff: r.diff,
  }));

const EmptySessionScreen: React.FC<Props> = ({ navigation, route }) => {
  const [rows, setRows] = useState<SessionRow[]>([]);
  const [didAutoOpenPicker, setDidAutoOpenPicker] = useState(false);

  const resumeSessionId = route.params?.resumeSessionId;
  const fromTemplateId = route.params?.fromTemplateId;

  const today = new Date().toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  const addRowForSkill = useCallback((skillId: string) => {
    setRows(prev => [...prev, createRowForSkill(skillId)]);
  }, []);

  // ✅ Consume pickedSkillId from SkillPicker (no callbacks)
  useEffect(() => {
    const picked = route.params?.pickedSkillId;
    if (!picked) return;

    addRowForSkill(picked);

    // ✅ clear so it doesn't re-add on re-render / focus
    navigation.setParams({ pickedSkillId: undefined });
  }, [route.params?.pickedSkillId, addRowForSkill, navigation]);

  // ✅ Prefill: resume session > template
  useEffect(() => {
    if (rows.length > 0) return;

    if (resumeSessionId) {
      const session = getSessionById(resumeSessionId);
      if (session) {
        setRows(toLocalRows(session.rows));
        return;
      }
    }

    if (fromTemplateId) {
      const template = SESSION_TEMPLATES.find(t => t.id === fromTemplateId);
      if (template) {
        setRows(template.skillIds.map(createRowForSkill));
      }
    }
  }, [resumeSessionId, fromTemplateId, rows.length]);

  // ✅ Auto-open SkillPicker if empty session has no rows (but NOT for resume/template)
  useEffect(() => {
    if (didAutoOpenPicker) return;
    if (resumeSessionId || fromTemplateId) return; // don’t interfere with prefill flows
    if (rows.length > 0) return;

    setDidAutoOpenPicker(true);

    // Use typed nav (no casts)
    navigation.navigate('SkillPicker', { returnTo: 'EmptySession' });
  }, [didAutoOpenPicker, rows.length, resumeSessionId, fromTemplateId, navigation]);

  const updateRow = (rowId: string, patch: Partial<SessionRow>) => {
    setRows(prev => prev.map(r => (r.id === rowId ? { ...r, ...patch } : r)));
  };

  // ✅ Add Exercise should just open SkillPicker
  const handleAddExercise = () => {
    navigation.navigate('SkillPicker', { returnTo: 'EmptySession' });
  };

  const grouped = useMemo(() => {
    const map: Record<string, SessionRow[]> = {};
    rows.forEach(row => {
      if (!map[row.skillId]) map[row.skillId] = [];
      map[row.skillId].push(row);
    });

    const seen = new Set<string>();
    const orderedSkillIds: string[] = [];
    rows.forEach(r => {
      if (!seen.has(r.skillId)) {
        seen.add(r.skillId);
        orderedSkillIds.push(r.skillId);
      }
    });

    return orderedSkillIds.map(skillId => ({
      skillId,
      rows: map[skillId],
    }));
  }, [rows]);

  // ✅ Save / Finish: update draft OR create new
  const handleSaveSession = (status: 'in_progress' | 'completed') => {
    if (rows.length === 0) {
      navigation.goBack();
      return;
    }

    const mainSkillId = rows[0]?.skillId ?? null;

    const storedRows = rows.map(r => ({
      skillId: r.skillId,
      value: r.value,
      form: r.form,
      diff: r.diff,
    }));

    if (resumeSessionId) {
      updateSession({
        id: resumeSessionId,
        status,
        mainSkillId,
        templateId: fromTemplateId,
        rows: storedRows,
      });
    } else {
      createSession({
        status,
        mainSkillId,
        rows: storedRows,
        templateId: fromTemplateId,
      });
    }

    navigation.goBack();
  };

  // ---- UI below (kept as your style) ----
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.title}>
                {resumeSessionId ? 'Resume Session' : 'Empty Session'}
              </Text>
              <Text style={styles.dateText}>{today}</Text>
            </View>

            <TouchableOpacity
              style={styles.finishPill}
              onPress={() => handleSaveSession('completed')}
            >
              <Text style={styles.finishText}>Finish</Text>
            </TouchableOpacity>
          </View>

          {/* ✅ Empty state (when no rows) */}
          {rows.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.helperText}>
                Add your first exercise to start logging.
              </Text>

              <TouchableOpacity
                style={styles.addExerciseButton}
                onPress={handleAddExercise}
              >
                <Text style={styles.addExerciseText}>+ Add Exercise</Text>
              </TouchableOpacity>

              <Text style={styles.emptyHint}>
                Tip: you can log holds (seconds) or reps.
              </Text>
            </View>
          ) : (
            <>
              {/* Your existing grouped rendering goes here */}
              {grouped.map(group => {
                const skill = getSkillById(group.skillId);
                const skillName = skill?.name ?? 'Unknown skill';

                return (
                  <View key={group.skillId} style={styles.exerciseBlock}>
                    <Text style={styles.exerciseName}>{skillName}</Text>

                    {/* Example header row - keep yours if different */}
                    <View style={styles.setHeaderRow}>
                      <Text style={[styles.setHeaderText, { flex: 2 }]}>Value</Text>
                      <Text style={[styles.setHeaderText, { flex: 1, textAlign: 'center' }]}>
                        Form
                      </Text>
                      <Text style={[styles.setHeaderText, { flex: 1, textAlign: 'center' }]}>
                        Diff
                      </Text>
                    </View>

                    {group.rows.map(r => (
                      <View key={r.id} style={styles.setRow}>
                        <View style={[styles.valueBox, { flex: 2 }]}>
                          <TextInput
                            value={r.value}
                            onChangeText={txt => updateRow(r.id, { value: txt })}
                            style={styles.valueInput}
                          />
                        </View>

                        <View style={[styles.smallBox, { flex: 1 }]}>
                          <TextInput
                            value={r.form}
                            onChangeText={txt => updateRow(r.id, { form: txt })}
                            style={styles.smallInput}
                            keyboardType="numeric"
                          />
                        </View>

                        <View style={[styles.smallBox, { flex: 1 }]}>
                          <TextInput
                            value={r.diff}
                            onChangeText={txt => updateRow(r.id, { diff: txt })}
                            style={styles.smallInput}
                            keyboardType="numeric"
                          />
                        </View>
                      </View>
                    ))}

                    {/* Add set */}
                    <TouchableOpacity
                      style={styles.addSetButton}
                      onPress={() => addRowForSkill(group.skillId)}
                    >
                      <Text style={styles.addSetText}>+ Add set</Text>
                    </TouchableOpacity>
                  </View>
                );
              })}

              {/* Add exercise */}
              <TouchableOpacity
                style={styles.addExerciseButton}
                onPress={handleAddExercise}
              >
                <Text style={styles.addExerciseText}>+ Add Exercise</Text>
              </TouchableOpacity>

              {/* Bottom buttons */}
              <View style={styles.bottomButtons}>
                <TouchableOpacity
                  style={styles.saveButton}
                  onPress={() => handleSaveSession('in_progress')}
                >
                  <Text style={styles.saveButtonText}>Save Draft</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => navigation.goBack()}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default EmptySessionScreen;

// keep your styles as-is
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#050509' },
  scroll: { flex: 1 },
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 16 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { color: 'white', fontSize: 24, fontWeight: '700' },
  dateText: { color: '#aaa', fontSize: 12, marginTop: 4 },
  finishPill: {
    backgroundColor: ACCENT_RED,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  finishText: { color: 'white', fontWeight: '600', fontSize: 14 },

  helperText: { color: '#999', fontSize: 13, marginTop: 10, marginBottom: 16 },
  emptyCard: {
    borderRadius: 18,
    padding: 14,
    backgroundColor: '#0B0B10',
    borderWidth: 1,
    borderColor: '#262832',
    marginBottom: 16,
    marginTop: 14,
  },
  exerciseBlock: {
    borderRadius: 18,
    padding: 14,
    backgroundColor: '#0B0B10',
    borderWidth: 1,
    borderColor: '#262832',
    marginBottom: 16,
  },
  exerciseName: { color: 'white', fontSize: 15, fontWeight: '600', marginBottom: 8 },
  setHeaderRow: { flexDirection: 'row', marginBottom: 6 },
  setHeaderText: {
    color: '#777',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  setRow: { flexDirection: 'row', alignItems: 'center', columnGap: 8, marginBottom: 8 },
  valueBox: { borderRadius: 10, paddingHorizontal: 8, backgroundColor: '#15161a', justifyContent: 'center' },
  valueInput: { color: 'white', fontSize: 13, paddingVertical: 4 },
  smallBox: { borderRadius: 8, paddingHorizontal: 6, backgroundColor: '#15161a', justifyContent: 'center' },
  smallInput: { color: 'white', fontSize: 13, textAlign: 'center', paddingVertical: 4 },
  addSetButton: { marginTop: 4, paddingVertical: 6 },
  addSetText: { color: '#ccc', fontSize: 13 },
  addExerciseButton: { marginTop: 4, marginBottom: 12, paddingVertical: 10, alignItems: 'center' },
  addExerciseText: { color: '#ddd', fontSize: 14, fontWeight: '500' },
  emptyHint: { color: '#777', fontSize: 13 },

  bottomButtons: { marginTop: 8, marginBottom: 24, rowGap: 12 },
  saveButton: { backgroundColor: ACCENT_RED, borderRadius: 999, paddingVertical: 14, alignItems: 'center' },
  saveButtonText: { color: 'white', fontSize: 16, fontWeight: '600' },
  cancelButton: { paddingVertical: 12, alignItems: 'center' },
  cancelButtonText: { color: '#ff5555', fontSize: 14, fontWeight: '500' },
});