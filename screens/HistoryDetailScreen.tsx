// src/screens/HistoryDetailScreen.tsx
import React, { useMemo } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';

import { LogStackParamList } from '../navigation/LogStackNavigator';
import {
  getSessions,
  LoggedSessionRow,
  Session,
  parseNumericValue,
  parseForm,
  parseDifficulty,
} from '../data/sessionsData';
import { SKILLS } from '../data/skillsData';
import type { Skill } from '../types/training';

type HistoryDetailRouteProp = RouteProp<LogStackParamList, 'HistoryDetail'>;

const getSkillById = (id: string): Skill | null =>
  SKILLS.find(s => s.id === id) ?? null;

const HistoryDetailScreen: React.FC = () => {
  const route = useRoute<HistoryDetailRouteProp>();
  const { sessionId } = route.params;

  const session: Session | undefined = useMemo(
    () => getSessions().find(s => s.id === sessionId),
    [sessionId],
  );

  if (!session) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <Text style={styles.text}>Session not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const date = new Date(session.createdAt);
  const dateLabel = date.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const mainSkill = session.mainSkillId
    ? getSkillById(session.mainSkillId)
    : null;
  const sessionTitle = mainSkill?.name ?? 'Session';

  // Group rows by skillId
  const groupedRows = useMemo(() => {
    const map = new Map<string, LoggedSessionRow[]>();

    session.rows.forEach(row => {
      const existing = map.get(row.skillId) ?? [];
      existing.push(row);
      map.set(row.skillId, existing);
    });

    return Array.from(map.entries()); // [ [skillId, rows[]], ... ]
  }, [session]);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header */}
        <Text style={styles.title}>{sessionTitle}</Text>
        <Text style={styles.subtitle}>
          {dateLabel} • {session.status === 'completed' ? 'Completed' : 'Draft'}
        </Text>

        {/* 👇 If you already added the summary card (EXERCISES / TOTAL SETS / AVG FORM / AVG DIFF),
            keep it here above the grouped exercises. */}

        {/* Grouped exercises */}
        {groupedRows.map(([skillId, rows]) => {
          const skill = getSkillById(skillId);
          const label = skill?.name ?? 'Exercise';

          // --- per-skill BEST set (for this session only) ---
          const numericValues = rows
            .map(r => parseNumericValue(r.value))
            .filter((n): n is number => n != null);
          const bestNumeric =
            numericValues.length > 0 ? Math.max(...numericValues) : null;

          const isHold = skill?.type === 'hold';
          const bestLabel =
            bestNumeric != null
              ? isHold
                ? `${bestNumeric}s`
                : `${bestNumeric} reps`
              : null;

          return (
            <View key={skillId} style={styles.exerciseGroup}>
              {/* Exercise header + best set */}
              <View style={styles.exerciseHeaderRow}>
                <Text style={styles.exerciseTitle}>{label}</Text>
                {bestLabel && (
                  <Text style={styles.bestText}>Best: {bestLabel}</Text>
                )}
              </View>

              {/* Sets for this exercise */}
              {rows.map((row, idx) => {
                // --- parsing + display normalisation ---
                const numeric = parseNumericValue(row.value);
                const valueDisplay =
                  skill?.type === 'hold'
                    ? // always show "Xs" for holds
                      (numeric != null ? `${numeric}s` : row.value || '-')
                    : numeric != null
                    ? String(numeric)
                    : row.value || '-';

                const formNum = parseForm(row.form);
                const diffNum = parseDifficulty(row.diff);

                return (
                  <View key={`${skillId}_${idx}`} style={styles.setCard}>
                    <Text style={styles.setLabel}>Set {idx + 1}</Text>
                    <Text style={styles.rowLine}>Value: {valueDisplay}</Text>
                    <Text style={styles.rowLine}>
                      Form: {formNum ?? row.form}/10 • Difficulty:{' '}
                      {diffNum ?? row.diff}/10
                    </Text>
                  </View>
                );
              })}
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
};

export default HistoryDetailScreen;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#050509',
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  text: { color: '#fff' },

  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    color: '#aaa',
    fontSize: 13,
    marginBottom: 16,
  },

  exerciseGroup: {
    marginBottom: 18,
  },
  exerciseHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  exerciseTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  bestText: {
    color: '#bbb',
    fontSize: 12,
    fontWeight: '500',
  },

  setCard: {
    backgroundColor: '#111214',
    borderRadius: 14,
    padding: 10,
    marginBottom: 6,
  },
  setLabel: {
    color: '#bbb',
    fontSize: 12,
    marginBottom: 2,
  },
  rowLine: {
    color: '#ddd',
    fontSize: 13,
  },
});
