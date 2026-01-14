// src/screens/LogHistoryScreen.tsx
import React, { useMemo } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { LogStackParamList } from '../navigation/LogStackNavigator';
import { getSessions, LoggedSession } from '../data/sessionsData';
import { SKILLS } from '../data/skillsData';
import { SESSION_TEMPLATES } from '../data/templatesData';

const ACCENT_RED = '#E2493D';

type Props = NativeStackScreenProps<LogStackParamList, 'LogHistory'>;

const LogHistoryScreen: React.FC<Props> = ({ navigation }) => {
  const sessions = useMemo<LoggedSession[]>(() => getSessions(), []);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>‹ Back</Text>
          </TouchableOpacity>

          <Text style={styles.title}>History</Text>

          <View style={{ width: 40 }} />
        </View>

        {sessions.length === 0 ? (
          <Text style={styles.emptyText}>
            You haven&apos;t logged any sessions yet. Start a workout to see it
            appear here.
          </Text>
        ) : (
          sessions.map(session => {
            const date = new Date(session.createdAt);
            const dateLabel = date.toLocaleDateString(undefined, {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
            });

            const template = session.templateId
              ? SESSION_TEMPLATES.find(t => t.id === session.templateId)
              : undefined;

            const mainSkill = session.mainSkillId
              ? SKILLS.find(s => s.id === session.mainSkillId)
              : undefined;

            const title =
              template?.name ||
              mainSkill?.name ||
              (session.status === 'completed'
                ? 'Completed Session'
                : 'Session Draft');

            const uniqueSkillIds = Array.from(
              new Set(session.rows.map(r => r.skillId)),
            );
            const exerciseCount = uniqueSkillIds.length;
            const setCount = session.rows.length;

            return (
              <View key={session.id} style={styles.sessionCard}>
                <View style={styles.cardHeaderRow}>
                  <Text style={styles.sessionTitle} numberOfLines={1}>
                    {title}
                  </Text>

                  <View
                    style={[
                      styles.statusChip,
                      session.status === 'completed' &&
                        styles.statusCompletedChip,
                    ]}
                  >
                    <Text style={styles.statusChipText}>
                      {session.status === 'completed'
                        ? 'Completed'
                        : 'In Progress'}
                    </Text>
                  </View>
                </View>

                <Text style={styles.dateText}>{dateLabel}</Text>

                <View style={styles.metaRow}>
                  <Text style={styles.metaText}>
                    {exerciseCount} {exerciseCount === 1 ? 'exercise' : 'exercises'}
                  </Text>
                  <Text style={styles.metaDot}>•</Text>
                  <Text style={styles.metaText}>
                    {setCount} {setCount === 1 ? 'set' : 'sets'}
                  </Text>
                  {template && (
                    <>
                      <Text style={styles.metaDot}>•</Text>
                      <Text style={styles.metaText}>From template</Text>
                    </>
                  )}
                </View>
              </View>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default LogHistoryScreen;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#050509',
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 12,
    marginBottom: 12,
  },
  backText: {
    color: '#888',
    fontSize: 14,
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
  emptyText: {
    color: '#777',
    fontSize: 14,
    marginTop: 8,
  },
  sessionCard: {
    marginTop: 10,
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: '#0B0B10',
    borderWidth: 1,
    borderColor: '#262832',
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  sessionTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
    flex: 1,
    marginRight: 8,
  },
  statusChip: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: '#15161a',
  },
  statusCompletedChip: {
    backgroundColor: '#144d38',
  },
  statusChipText: {
    color: '#ddd',
    fontSize: 11,
    fontWeight: '500',
  },
  dateText: {
    color: '#aaa',
    fontSize: 12,
    marginTop: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  metaText: {
    color: '#888',
    fontSize: 12,
  },
  metaDot: {
    color: '#555',
    fontSize: 12,
    marginHorizontal: 6,
  },
});