// src/screens/TemplateBuilderScreen.tsx
import React, { useEffect, useState } from 'react';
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
import { addUserTemplate, type TimeOfDay } from '../data/templatesData';

type Props = NativeStackScreenProps<LogStackParamList, 'TemplateBuilder'>;

const ACCENT_RED = '#E2493D';

const ALL_DAYS: Weekday[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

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

const TemplateBuilderScreen: React.FC<Props> = ({ navigation, route }) => {
  const [name, setName] = useState('New Template');
  const [description, setDescription] = useState('');
  const [skillIds, setSkillIds] = useState<string[]>([]);

  const [category, setCategory] = useState<TrainingCategory>('skills');
  const [scheduledDays, setScheduledDays] = useState<Weekday[]>([]);
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay | undefined>(undefined);

  const [setsBySkill, setSetsBySkill] = useState<Record<string, string>>({});
  const [goalsBySkill, setGoalsBySkill] = useState<Record<string, string>>({});

  // ✅ Consume pickedSkillId from SkillPicker
  useEffect(() => {
    const picked = route.params?.pickedSkillId;
    if (!picked) return;

    // ✅ add skillId (dedupe)
    setSkillIds(prev => (prev.includes(picked) ? prev : [...prev, picked]));

    // ✅ clear so it doesn't re-add (typed)
    navigation.setParams({ pickedSkillId: undefined });
  }, [route.params?.pickedSkillId, navigation]);

  const selectedSkills: Skill[] = skillIds
    .map(id => SKILLS.find(s => s.id === id))
    .filter((s): s is Skill => Boolean(s));

  const handleAddExercise = () => {
    // ✅ open SkillPicker (with required returnTo)
    navigation.navigate('SkillPicker', { returnTo: 'TemplateBuilder' });
  };

  const handleRemoveSkill = (id: string) => {
    setSkillIds(prev => prev.filter(sid => sid !== id));

    setSetsBySkill(prev => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });

    setGoalsBySkill(prev => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  const toggleDay = (day: Weekday) => {
    setScheduledDays(prev =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day],
    );
  };

  const handleSave = () => {
    const trimmedName = name.trim();
    if (!trimmedName) {
      Alert.alert('Template name required', 'Please enter a name for this template.');
      return;
    }

    if (skillIds.length === 0) {
      Alert.alert('Add at least one exercise', 'Your template must include at least one exercise.');
      return;
    }

    const exercises = skillIds.map(skillId => ({
      skillId,
      recommendedSets: setsBySkill[skillId]?.trim() || undefined,
      goalText: goalsBySkill[skillId]?.trim() || undefined,
    }));

    addUserTemplate({
      name: trimmedName,
      description: description.trim(),
      skillIds,
      category,
      days: scheduledDays.length ? scheduledDays : undefined,
      timeOfDay: timeOfDay ?? undefined,
      exercises,
    });

    navigation.navigate('LogHome');
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* ✅ Keep your existing UI here */}
      {/* Make sure your "+ Add Exercise" button calls handleAddExercise */}
      {/* and your Remove button calls handleRemoveSkill(skill.id) */}
    </SafeAreaView>
  );
};

export default TemplateBuilderScreen;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#050509' },
  container: { flex: 1 },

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
  input: {
    backgroundColor: '#101118',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#fff',
    fontSize: 14,
  },

  scheduleHint: { color: '#666', fontSize: 11, marginBottom: 6 },

  daysRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 6,
    rowGap: 6,
  },
  dayPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#333',
    backgroundColor: '#101118',
  },
  dayPillSelected: { borderColor: ACCENT_RED, backgroundColor: '#231015' },
  dayPillText: { color: '#aaa', fontSize: 11, fontWeight: '500' },
  dayPillTextSelected: { color: '#fff' },

  emptyText: { color: '#777', fontSize: 13, marginBottom: 8 },

  exerciseRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#22252F',
    columnGap: 10,
  },
  exerciseName: { color: 'white', fontSize: 15, fontWeight: '500' },
  exerciseMeta: { color: '#777', fontSize: 12, marginTop: 2 },
  prescriptionInput: {
    backgroundColor: '#15161a',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 6,
    color: '#fff',
    fontSize: 12,
  },
  removePill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#444',
    alignSelf: 'center',
  },
  removeText: { color: '#ff6666', fontSize: 11 },

  addExerciseButton: { marginTop: 10, paddingVertical: 8 },
  addExerciseText: { color: '#ccc', fontSize: 13 },
});