// src/screens/HistoryScreen.tsx
import React, { useMemo } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { LogStackParamList } from '../navigation/LogStackNavigator';
import { getSessions, Session } from '../data/sessionsData';
import { SKILLS } from '../data/skillsData';
import type { Skill } from '../types/training';

type Props = NativeStackScreenProps<LogStackParamList, 'LogHistory'>;

const getSkillById = (id: string | null): Skill | null =>
  id ? SKILLS.find(s => s.id === id) ?? null : null;

const HistoryScreen: React.FC<Props> = ({ navigation }) => {
  const sessions = useMemo(() => getSessions(), []);

  const renderItem = ({ item }: { item: Session }) => {
    const date = new Date(item.createdAt);
    const dateLabel = date.toLocaleDateString(undefined, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });

    const mainSkill = getSkillById(item.mainSkillId);
    const mainLabel = mainSkill?.name ?? 'Ad-hoc session';

    const uniqueSkillIds = Array.from(new Set(item.rows.map(r => r.skillId)));
    const exerciseCount = uniqueSkillIds.length;
    const setsCount = item.rows.length;

    return (
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() =>
          navigation.navigate('HistoryDetail', { sessionId: item.id })
        }
      >
        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>{mainLabel}</Text>
            <View
              style={[
                styles.statusChip,
                item.status === 'completed'
                  ? styles.statusCompleted
                  : styles.statusInProgress,
              ]}
            >
              <Text style={styles.statusText}>
                {item.status === 'completed' ? 'Completed' : 'Draft'}
              </Text>
            </View>
          </View>

          <Text style={styles.dateText}>{dateLabel}</Text>

          {/* High-level stats */}
          <View style={styles.statsRow}>
            <Text style={styles.statText}>
              {exerciseCount} {exerciseCount === 1 ? 'exercise' : 'exercises'}
            </Text>
            <Text style={styles.dot}>•</Text>
            <Text style={styles.statText}>
              {setsCount} {setsCount === 1 ? 'set' : 'sets'}
            </Text>
            {item.templateId && (
              <>
                <Text style={styles.dot}>•</Text>
                <Text style={styles.statText}>From template</Text>
              </>
            )}
          </View>

          {/* Workout breakdown */}
          <View style={styles.exerciseList}>
            {uniqueSkillIds.map(skillId => {
              const skill = getSkillById(skillId);
              const label = skill?.name ?? 'Exercise';
              const rowsForSkill = item.rows.filter(r => r.skillId === skillId);
              const setCount = rowsForSkill.length;
              const valuesPreview = rowsForSkill.map(r => r.value).join(', ');

              return (
                <View key={skillId} style={styles.exerciseRow}>
                  <Text style={styles.exerciseName}>{label}</Text>
                  <Text style={styles.exerciseMeta}>
                    {setCount} {setCount === 1 ? 'set' : 'sets'}
                    {valuesPreview ? ` • ${valuesPreview}` : ''}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>History</Text>
          <View style={{ width: 40 }} />
        </View>

        {sessions.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No sessions yet</Text>
            <Text style={styles.emptySubtitle}>
              Start an empty session or use a template to log your first
              workout.
            </Text>
          </View>
        ) : (
          <FlatList
            data={sessions}
            keyExtractor={item => item.id}
            renderItem={renderItem}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

export default HistoryScreen;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#050509',
  },
  container: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  backText: {
    color: '#888',
    fontSize: 14,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  card: {
    borderRadius: 16,
    backgroundColor: '#0B0B10',
    borderWidth: 1,
    borderColor: '#262832',
    padding: 12,
    marginBottom: 10,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  cardTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  statusChip: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  statusCompleted: {
    backgroundColor: '#123821',
  },
  statusInProgress: {
    backgroundColor: '#3a2a12',
  },
  statusText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '500',
  },
  dateText: {
    color: '#888',
    fontSize: 12,
    marginBottom: 4,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    color: '#bbb',
    fontSize: 12,
  },
  dot: {
    color: '#555',
    marginHorizontal: 4,
  },
  exerciseList: {
    marginTop: 8,
    borderTopColor: '#22252F',
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 6,
  },
  exerciseRow: {
    paddingVertical: 4,
  },
  exerciseName: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '500',
  },
  exerciseMeta: {
    color: '#888',
    fontSize: 11,
    marginTop: 1,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  emptyTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 6,
  },
  emptySubtitle: {
    color: '#888',
    fontSize: 13,
    textAlign: 'center',
  },
});
