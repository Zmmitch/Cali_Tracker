// src/screens/TemplateEditorScreen.tsx
import React, { useMemo, useState, useEffect } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { LogStackParamList } from '../navigation/LogStackNavigator';
import { SKILLS } from '../data/skillsData';
import type { Skill, Weekday, TrainingCategory } from '../types/training';
import {
  SESSION_TEMPLATES,
  type SessionTemplate,
  type TimeOfDay,
} from '../data/templatesData';

const ACCENT_RED = '#E2493D';

const ALL_CATEGORIES: { key: TrainingCategory; label: string }[] = [
  { key: 'skills', label: 'Skills' },
  { key: 'strength', label: 'Strength' },
  { key: 'mobility', label: 'Mobility' },
  { key: 'grease_the_groove', label: 'Grease the Groove' },
  { key: 'conditioning', label: 'Conditioning' },
  { key: 'rehab', label: 'Rehab' },
  { key: 'freestyle', label: 'Freestyle' },
];

const ALL_TIMES: { key: TimeOfDay; label: string }[] = [
  { key: 'morning', label: 'Morning' },
  { key: 'midday', label: 'Midday' },
  { key: 'evening', label: 'Evening' },
  { key: 'night', label: 'Night' },
];

const ALL_DAYS: Weekday[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

type Props = NativeStackScreenProps<LogStackParamList, 'TemplateEditor'>;

const TemplateEditorScreen: React.FC<Props> = ({ navigation, route }) => {
  // ✅ safer access (prevents crashes if params get weird)
  const templateId = route.params?.templateId;

  const template: SessionTemplate | undefined = useMemo(() => {
    if (!templateId) return undefined;
    return SESSION_TEMPLATES.find(t => t.id === templateId);
  }, [templateId]);

  // ✅ init from template
  const [name, setName] = useState<string>(template?.name ?? 'Template');
  const [description, setDescription] = useState<string>(template?.description ?? '');
  const [skillIds, setSkillIds] = useState<string[]>(
    template?.skillIds ? [...template.skillIds] : [],
  );
  const [scheduledDays, setScheduledDays] = useState<Weekday[]>(
    template?.days ? [...template.days] : [],
  );
  const [setsPlanned, setSetsPlanned] = useState<string>(template?.setsPlanned ?? '');

  const [category, setCategory] = useState<TrainingCategory>(template?.category ?? 'skills');
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay | undefined>(template?.timeOfDay);

  // ✅ OPTIONAL but recommended:
  // If user navigates between templates without unmounting, sync state.
  useEffect(() => {
    if (!template) return;
    setName(template.name ?? 'Template');
    setDescription(template.description ?? '');
    setSkillIds(template.skillIds ? [...template.skillIds] : []);
    setScheduledDays(template.days ? [...template.days] : []);
    setSetsPlanned(template.setsPlanned ?? '');
    setCategory(template.category ?? 'skills');
    setTimeOfDay(template.timeOfDay);
  }, [template?.id]);

  // ✅ Consume pickedSkillId from SkillPicker (dedupe + clear param)
  useEffect(() => {
    const picked = route.params?.pickedSkillId;
    if (!picked) return;

    setSkillIds(prev => (prev.includes(picked) ? prev : [...prev, picked]));

    // ✅ clear so it doesn't re-add (NO any-cast)
    navigation.setParams({ pickedSkillId: undefined });
  }, [route.params?.pickedSkillId, navigation]);

  const selectedSkills: Skill[] = useMemo(
    () =>
      skillIds
        .map(id => SKILLS.find(s => s.id === id))
        .filter((s): s is Skill => Boolean(s)),
    [skillIds],
  );

  const toggleDay = (day: Weekday) => {
    setScheduledDays(prev =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day],
    );
  };

  const handleAddExercise = () => {
    navigation.navigate('SkillPicker', { returnTo: 'TemplateEditor' });
  };

  const handleRemoveSkill = (id: string) => {
    setSkillIds(prev => prev.filter(sid => sid !== id));
  };

  const handleSave = () => {
    if (!template) {
      Alert.alert('Template not found', 'Unable to edit this template.');
      return;
    }

    const trimmedName = name.trim();
    const trimmedDesc = description.trim();
    const trimmedSets = setsPlanned.trim();

    if (!trimmedName) {
      Alert.alert('Template name required', 'Please enter a name for this template.');
      return;
    }
    if (skillIds.length === 0) {
      Alert.alert('Add at least one exercise', 'Your template must include at least one exercise.');
      return;
    }

    const idx = SESSION_TEMPLATES.findIndex(t => t.id === template.id);
    if (idx === -1) {
      Alert.alert('Template not found', 'Unable to save changes.');
      return;
    }

    SESSION_TEMPLATES[idx] = {
      ...SESSION_TEMPLATES[idx],
      name: trimmedName,
      description: trimmedDesc || 'Custom routine',
      skillIds: [...skillIds],
      days: scheduledDays.length > 0 ? [...scheduledDays] : undefined,
      setsPlanned: trimmedSets || undefined,
      category,
      timeOfDay,
    };

    navigation.goBack();
  };

  if (!templateId) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <Text style={{ color: 'white' }}>Missing templateId.</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!template) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <Text style={{ color: 'white' }}>Template not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Edit Template</Text>

          <TouchableOpacity onPress={handleSave}>
            <Text style={styles.saveText}>Save</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24 }}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.label}>Template Name</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Front Lever Session"
            placeholderTextColor="#666"
            style={styles.input}
          />

          <Text style={[styles.label, { marginTop: 16 }]}>Description</Text>
          <TextInput
            value={description}
            onChangeText={setDescription}
            placeholder="Front lever holds, raises & negatives"
            placeholderTextColor="#666"
            style={[styles.input, { height: 70, textAlignVertical: 'top' }]}
            multiline
          />

          {/* Category */}
          <View style={{ marginTop: 20 }}>
            <Text style={styles.label}>Category</Text>
            <Text style={styles.hintText}>
              Helps organize training now and improves AI insights later.
            </Text>

            <View style={styles.pillsRow}>
              {ALL_CATEGORIES.map(c => {
                const selected = category === c.key;
                return (
                  <TouchableOpacity
                    key={c.key}
                    style={[styles.pill, selected && styles.pillSelected]}
                    onPress={() => setCategory(c.key)}
                  >
                    <Text style={[styles.pillText, selected && styles.pillTextSelected]}>
                      {c.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Time of day */}
          <View style={{ marginTop: 20 }}>
            <Text style={styles.label}>Time of Day (optional)</Text>
            <Text style={styles.hintText}>
              Lets you schedule multiple sessions per day later (and improves AI context).
            </Text>

            <View style={styles.pillsRow}>
              {ALL_TIMES.map(t => {
                const selected = timeOfDay === t.key;
                return (
                  <TouchableOpacity
                    key={t.key}
                    style={[styles.pill, selected && styles.pillSelected]}
                    onPress={() => setTimeOfDay(prev => (prev === t.key ? undefined : t.key))}
                  >
                    <Text style={[styles.pillText, selected && styles.pillTextSelected]}>
                      {t.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <Text style={[styles.label, { marginTop: 16 }]}>Sets (optional)</Text>
          <TextInput
            value={setsPlanned}
            onChangeText={setSetsPlanned}
            placeholder="e.g. 3–4 sets per exercise or 4 x 8–12"
            placeholderTextColor="#666"
            style={styles.input}
          />

          {/* Schedule */}
          <View style={{ marginTop: 20 }}>
            <Text style={styles.label}>Schedule (optional)</Text>
            <Text style={styles.hintText}>
              Choose which days you usually run this workout. We’ll show it on your dashboard.
            </Text>

            <View style={styles.pillsRow}>
              {ALL_DAYS.map(day => {
                const selected = scheduledDays.includes(day);
                return (
                  <TouchableOpacity
                    key={day}
                    style={[styles.pill, selected && styles.pillSelected]}
                    onPress={() => toggleDay(day)}
                  >
                    <Text style={[styles.pillText, selected && styles.pillTextSelected]}>
                      {day}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Exercises */}
          <View style={{ marginTop: 20 }}>
            <Text style={styles.label}>Exercises</Text>

            {selectedSkills.length === 0 ? (
              <Text style={styles.emptyText}>
                No exercises yet. Tap &quot;Add Exercise&quot; to choose skills from your library.
              </Text>
            ) : (
              selectedSkills.map(skill => (
                <View key={skill.id} style={styles.exerciseRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.exerciseName}>{skill.name}</Text>
                    <Text style={styles.exerciseMeta}>
                      {skill.type === 'hold' ? 'Hold-based' : 'Rep-based'}
                    </Text>
                  </View>

                  <TouchableOpacity onPress={() => handleRemoveSkill(skill.id)} style={styles.removePill}>
                    <Text style={styles.removeText}>Remove</Text>
                  </TouchableOpacity>
                </View>
              ))
            )}

            <TouchableOpacity style={styles.addExerciseButton} onPress={handleAddExercise}>
              <Text style={styles.addExerciseText}>+ Add Exercise</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default TemplateEditorScreen;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#050509' },
  container: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  headerTitle: { color: '#fff', fontSize: 17, fontWeight: '600' },
  cancelText: { color: '#aaa', fontSize: 14 },
  saveText: { color: ACCENT_RED, fontSize: 14, fontWeight: '600' },

  label: { color: '#aaa', fontSize: 13, marginBottom: 6 },
  hintText: { color: '#666', fontSize: 11, marginBottom: 6 },

  input: {
    backgroundColor: '#101118',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#fff',
    fontSize: 14,
  },

  pillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 6,
    rowGap: 6,
  },
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#333',
    backgroundColor: '#101118',
  },
  pillSelected: { borderColor: ACCENT_RED, backgroundColor: '#231015' },
  pillText: { color: '#aaa', fontSize: 11, fontWeight: '500' },
  pillTextSelected: { color: '#fff' },

  emptyText: { color: '#777', fontSize: 13, marginBottom: 8 },

  exerciseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#22252F',
  },
  exerciseName: { color: 'white', fontSize: 15, fontWeight: '500' },
  exerciseMeta: { color: '#777', fontSize: 12, marginTop: 2 },

  removePill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#444',
  },
  removeText: { color: '#ff6666', fontSize: 11 },

  addExerciseButton: { marginTop: 10, paddingVertical: 8 },
  addExerciseText: { color: '#ccc', fontSize: 13 },
});