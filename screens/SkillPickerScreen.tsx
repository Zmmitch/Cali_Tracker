// src/screens/SkillPickerScreen.tsx
import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { SKILLS } from '../data/skillsData';
import type { LogStackParamList } from '../navigation/LogStackNavigator';
import type { Skill } from '../types/training';

type Props = NativeStackScreenProps<LogStackParamList, 'SkillPicker'>;

const SkillPickerScreen: React.FC<Props> = ({ route, navigation }) => {
  const [query, setQuery] = useState('');

  const filtered: Skill[] = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SKILLS;
    return SKILLS.filter(s => `${s.family} ${s.name}`.toLowerCase().includes(q));
  }, [query]);

  const handlePick = (skillId: string) => {
    const { returnTo } = route.params;

    // ✅ Typed returns (no "never", no parent hacks, no setParams)
    if (returnTo === 'EmptySession') {
      navigation.navigate('EmptySession', { pickedSkillId: skillId });
      return;
    }

    if (returnTo === 'TemplateBuilder') {
      navigation.navigate('TemplateBuilder', { pickedSkillId: skillId });
      return;
    }

    // returnTo === 'TemplateEditor' (templateId REQUIRED)
    navigation.navigate('SkillPicker', { returnTo: 'TemplateEditor' });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>{'‹ Back'}</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Choose skill</Text>

        <TextInput
          placeholder="Search skills"
          placeholderTextColor="#777"
          value={query}
          onChangeText={setQuery}
          style={styles.searchInput}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.row} onPress={() => handlePick(item.id)}>
            <Text style={styles.skillName}>{item.name}</Text>
            <Text style={styles.skillMeta}>
              {item.family} · {item.type === 'hold' ? 'Hold' : 'Reps'}
            </Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

export default SkillPickerScreen;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#050509' },
  header: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 10 },
  backText: { color: '#888', fontSize: 13, marginBottom: 4 },
  title: { color: 'white', fontSize: 20, fontWeight: '700', marginBottom: 10 },
  searchInput: {
    backgroundColor: '#101118',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    color: 'white',
    fontSize: 14,
  },
  listContent: { paddingHorizontal: 16, paddingBottom: 24 },
  row: {
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#262832',
  },
  skillName: { color: 'white', fontSize: 15, fontWeight: '500' },
  skillMeta: { color: '#777', fontSize: 12, marginTop: 2 },
});