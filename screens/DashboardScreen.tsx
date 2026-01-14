// src/screens/DashboardScreen.tsx
import React, { useMemo, useState, useCallback } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';

import type { Weekday } from '../types/training';
import { SESSION_TEMPLATES, type TimeOfDay } from '../data/templatesData';

import {
  getSessions,
  getThisWeekStats,
  getTrainingStreakDays,
  type Session,
} from '../data/sessionsData';

console.log(
  '📊 DASHBOARD TEMPLATES',
  SESSION_TEMPLATES.map(t => ({
    id: t.id,
    name: t.name,
    days: t.days,
    timeOfDay: t.timeOfDay,
  })),
);

const ACCENT_RED = '#E2493D';

// Helper to get Weekday from Date
const getWeekdayLabel = (date: Date): Weekday => {
  const mapping: Weekday[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return mapping[date.getDay()] as Weekday;
};

type PlannedTemplate = {
  templateId: string;
  name: string;
  color: string;
  days: Weekday[];
  timeOfDay?: TimeOfDay;
};

const TIME_LABELS: Record<TimeOfDay, string> = {
  morning: 'Morning',
  midday: 'Midday',
  evening: 'Evening',
  night: 'Night',
};

const TIME_ORDER: TimeOfDay[] = ['morning', 'midday', 'evening', 'night'];

// Date helpers
const startOfDayMs = (d: Date) => {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x.getTime();
};
const startOfNextDayMs = (d: Date) => {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  x.setDate(x.getDate() + 1);
  return x.getTime();
};

const DashboardScreen: React.FC = () => {
  const navigation = useNavigation<any>();

  const today = useMemo(() => new Date(), []);
  const todayLabel = useMemo(
    () =>
      today.toLocaleDateString(undefined, {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      }),
    [today],
  );

  const todayWeekday = useMemo(() => getWeekdayLabel(today), [today]);

  // ✅ Pull sessions when screen is focused (so coming back from logging refreshes UI)
  const [sessions, setSessions] = useState<Session[]>([]);

  // ✅ Forces dashboard to re-read SESSION_TEMPLATES after schedule changes
  const [scheduleTick, setScheduleTick] = useState(0);

  useFocusEffect(
    useCallback(() => {
      setSessions(getSessions());
      setScheduleTick(t => t + 1); // ✅ rerun plannedTemplates memo
    }, []),
  );

  // ✅ Stats (use helpers you already added in sessionsData.ts)
  const stats = useMemo(() => getThisWeekStats(new Date()), [sessions]);
  const streak = useMemo(() => getTrainingStreakDays(new Date()), [sessions]);

  // Today bounds
  const todayStart = useMemo(() => startOfDayMs(today), [today]);
  const tomorrowStart = useMemo(() => startOfNextDayMs(today), [today]);

  // Sessions that happened today
  const sessionsToday = useMemo(
    () => sessions.filter(s => s.createdAt >= todayStart && s.createdAt < tomorrowStart),
    [sessions, todayStart, tomorrowStart],
  );

  // ✅ Map templateId -> most recent session today (status + id)
  const todayTemplateStatus = useMemo(() => {
    const map = new Map<string, { status: 'completed' | 'in_progress'; sessionId: string }>();

    const sorted = [...sessionsToday].sort((a, b) => b.createdAt - a.createdAt);

    for (const s of sorted) {
      if (!s.templateId) continue;
      if (map.has(s.templateId)) continue;
      map.set(s.templateId, { status: s.status, sessionId: s.id });
    }

    return map;
  }, [sessionsToday]);

  // All templates that have a schedule attached
  const plannedTemplates: PlannedTemplate[] = useMemo(
    () =>
      SESSION_TEMPLATES.filter(t => t.days && t.days.length > 0).map(t => ({
        templateId: t.id,
        name: t.name,
        color: t.color ?? ACCENT_RED,
        days: t.days as Weekday[],
        timeOfDay: (t as any).timeOfDay as TimeOfDay | undefined,
      })),
    [scheduleTick], // ✅ IMPORTANT (was [])
  );

  // Templates planned for today
  const todaysPlanned = useMemo(
    () => plannedTemplates.filter(t => t.days.includes(todayWeekday)),
    [plannedTemplates, todayWeekday],
  );

  console.log('📅 TODAY CHECK', {
    todayWeekday,
    todaysPlanned: todaysPlanned.map(t => ({
      id: t.templateId,
      name: t.name,
      days: t.days,
    })),
  });

  // Group today's planned by time
  const todaysByTime = useMemo(() => {
    const map: Record<TimeOfDay, PlannedTemplate[]> = {
      morning: [],
      midday: [],
      evening: [],
      night: [],
    };

    for (const tpl of todaysPlanned) {
      if (tpl.timeOfDay) map[tpl.timeOfDay].push(tpl);
    }

    for (const key of TIME_ORDER) {
      map[key].sort((a, b) => a.name.localeCompare(b.name));
    }

    return map;
  }, [todaysPlanned]);

  const todaysUnscheduledTime = useMemo(
    () => todaysPlanned.filter(t => !t.timeOfDay),
    [todaysPlanned],
  );

  // Upcoming plan (next 5 days)
  const upcoming = useMemo(() => {
    const days: { label: string; templates: PlannedTemplate[]; weekday: Weekday }[] = [];

    for (let i = 1; i <= 5; i++) {
      const d = new Date();
      d.setDate(today.getDate() + i);

      const weekday = getWeekdayLabel(d);
      const label = d.toLocaleDateString(undefined, {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      });

      const templatesForDay = plannedTemplates.filter(t => t.days.includes(weekday));
      days.push({ label, templates: templatesForDay, weekday });
    }

    return days;
  }, [today, plannedTemplates]);

  // ✅ PATCHED VISUALS
  const renderRoutineRow = (t: PlannedTemplate) => {
    const entry = todayTemplateStatus.get(t.templateId);

    const isCompleted = entry?.status === 'completed';
    const isDraft = entry?.status === 'in_progress';

    let buttonLabel: 'Start' | 'Resume' | 'View' = 'Start';
    if (isCompleted) buttonLabel = 'View';
    else if (isDraft) buttonLabel = 'Resume';

    const timeLabel = t.timeOfDay ? TIME_LABELS[t.timeOfDay] : null;

    return (
      <View
        key={t.templateId}
        style={[styles.routineRow, isCompleted && styles.routineRowCompleted]}
      >
        <View
          style={[
            styles.routineDot,
            { backgroundColor: t.color ?? ACCENT_RED },
            isCompleted && styles.routineDotCompleted,
          ]}
        />

        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', columnGap: 8 }}>
            <Text style={[styles.routineName, isCompleted && styles.routineNameCompleted]}>
              {t.name}
            </Text>

            {isCompleted && <Text style={styles.completedPill}>✓ Completed</Text>}
            {isDraft && !isCompleted && <Text style={styles.draftPill}>Draft</Text>}
          </View>

          <Text style={styles.routineMeta}>
            {timeLabel ? `${timeLabel} • ` : ''}
            {isCompleted
              ? 'Nice work 💪'
              : isDraft
              ? 'Continue where you left off'
              : 'Not started yet'}
          </Text>
        </View>

        <TouchableOpacity
          style={[
            styles.startButton,
            isCompleted && styles.startButtonView,
            isDraft && styles.startButtonResume,
          ]}
          onPress={() => {
            if (buttonLabel === 'View' && entry?.sessionId) {
              navigation.navigate('Log' as never, {
                screen: 'HistoryDetail',
                params: { sessionId: entry.sessionId },
              } as never);
              return;
            }

            navigation.navigate('Log' as never, {
              screen: 'EmptySession',
              params: {
                fromTemplateId: t.templateId,
                resumeSessionId: isDraft ? entry?.sessionId : undefined,
              },
            } as never);
          }}
          activeOpacity={0.85}
        >
          <Text style={styles.startButtonText}>{buttonLabel}</Text>
        </TouchableOpacity>
      </View>
    );
  };

  const renderTimeSection = (key: TimeOfDay) => {
    const list = todaysByTime[key];
    if (list.length === 0) return null;

    return (
      <View style={{ marginTop: 12 }}>
        <Text style={styles.timeHeader}>{TIME_LABELS[key]}</Text>
        {list.map(renderRoutineRow)}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.appTitle}>
            Cali<Text style={styles.appTitleAccent}>Tracker</Text>
          </Text>
          <Text style={styles.dateLabel}>Today</Text>
          <Text style={styles.dateValue}>{todayLabel}</Text>
        </View>

        {/* Streak / quick metrics */}
        <View style={styles.streakCard}>
          <View style={styles.streakRow}>
            <Text style={styles.streakFlame}>🔥</Text>
            <View>
              <Text style={styles.streakLabel}>Training streak</Text>
              <Text style={styles.streakValue}>
                {streak} {streak === 1 ? 'day' : 'days'} in a row
              </Text>
            </View>
          </View>
          <View style={styles.streakMetricsRow}>
            <View style={styles.streakMetric}>
              <Text style={styles.metricLabel}>This week</Text>
              <Text style={styles.metricValue}>
                {stats.sessionsCount} {stats.sessionsCount === 1 ? 'session' : 'sessions'}
              </Text>
            </View>
            <View style={styles.streakMetric}>
              <Text style={styles.metricLabel}>Skills hit</Text>
              <Text style={styles.metricValue}>
                {stats.skillsHit} {stats.skillsHit === 1 ? 'skill' : 'skills'}
              </Text>
            </View>
          </View>
        </View>

        {/* Today’s Workout */}
        <View style={[styles.card, { marginTop: 16 }]}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>Today&apos;s Workout</Text>

            <TouchableOpacity
            onPress={() =>
              navigation.navigate('Log' as never, {
                screen: 'ScheduleEditor',
              } as never)
            }
          >
            <Text style={styles.cardLink}>Edit schedule</Text>
          </TouchableOpacity>
          </View>

          {todaysPlanned.length === 0 ? (
            <View style={{ marginTop: 6 }}>
              <Text style={styles.emptyText}>No routine scheduled for today.</Text>
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={() =>
                  navigation.navigate('Log' as never, {
                    screen: 'EmptySession',
                  } as never)
                }
              >
                <Text style={styles.primaryButtonText}>Log Freestyle Session</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <>
              {TIME_ORDER.map(renderTimeSection)}

              {todaysUnscheduledTime.length > 0 && (
                <View style={{ marginTop: 12 }}>
                  <Text style={styles.timeHeaderMuted}>Unscheduled time</Text>
                  {todaysUnscheduledTime.map(renderRoutineRow)}
                </View>
              )}
            </>
          )}
        </View>

        {/* Upcoming */}
        <View style={[styles.card, { marginTop: 16 }]}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>Upcoming</Text>
          </View>

          {upcoming.map(day => {
            const grouped: Record<TimeOfDay, PlannedTemplate[]> = {
              morning: [],
              midday: [],
              evening: [],
              night: [],
            };
            const noTime: PlannedTemplate[] = [];

            for (const t of day.templates) {
              if (t.timeOfDay) grouped[t.timeOfDay].push(t);
              else noTime.push(t);
            }

            return (
              <View key={day.label} style={styles.upcomingBlock}>
                <Text style={styles.upcomingDate}>{day.label}</Text>

                {day.templates.length === 0 ? (
                  <Text style={styles.upcomingRest}>Rest / freestyle</Text>
                ) : (
                  <>
                    {TIME_ORDER.map(k => {
                      const list = grouped[k];
                      if (list.length === 0) return null;
                      return (
                        <View key={k} style={{ marginTop: 6 }}>
                          <Text style={styles.upcomingTimeLabel}>{TIME_LABELS[k]}</Text>
                          {list.map(t => (
                            <Text key={t.templateId} style={styles.upcomingRoutine}>
                              • {t.name}
                            </Text>
                          ))}
                        </View>
                      );
                    })}

                    {noTime.length > 0 && (
                      <View style={{ marginTop: 6 }}>
                        <Text style={styles.upcomingTimeLabelMuted}>Unscheduled time</Text>
                        {noTime.map(t => (
                          <Text key={t.templateId} style={styles.upcomingRoutine}>
                            • {t.name}
                          </Text>
                        ))}
                      </View>
                    )}
                  </>
                )}
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default DashboardScreen;

// styles (includes patched visuals)
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#050509' },
  scroll: { flex: 1, paddingHorizontal: 16, paddingTop: 8 },

  header: { marginBottom: 12 },
  appTitle: { color: 'white', fontSize: 26, fontWeight: '700' },
  appTitleAccent: { color: ACCENT_RED },
  dateLabel: { color: '#666', fontSize: 12, marginTop: 4 },
  dateValue: { color: '#bbb', fontSize: 14 },

  streakCard: {
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: '#0B0B10',
    borderWidth: 1,
    borderColor: '#262832',
  },
  streakRow: { flexDirection: 'row', alignItems: 'center' },
  streakFlame: { fontSize: 28, marginRight: 10 },
  streakLabel: { color: '#888', fontSize: 12 },
  streakValue: { color: 'white', fontSize: 16, fontWeight: '600', marginTop: 2 },
  streakMetricsRow: { flexDirection: 'row', marginTop: 10 },
  streakMetric: { flex: 1 },
  metricLabel: { color: '#777', fontSize: 11 },
  metricValue: { color: '#fff', fontSize: 13, fontWeight: '500', marginTop: 2 },

  card: {
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: '#0B0B10',
    borderWidth: 1,
    borderColor: '#262832',
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: { color: 'white', fontSize: 16, fontWeight: '600' },
  cardLink: { color: ACCENT_RED, fontSize: 12, fontWeight: '500' },

  emptyText: { color: '#666', fontSize: 13, marginTop: 8 },
  primaryButton: {
    marginTop: 10,
    borderRadius: 999,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: ACCENT_RED,
  },
  primaryButtonText: { color: 'white', fontSize: 14, fontWeight: '600' },

  timeHeader: {
    color: '#bbb',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 6,
  },
  timeHeaderMuted: {
    color: '#666',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 6,
  },

  routineRow: {
    marginTop: 10,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  routineRowCompleted: {
    opacity: 0.92,
  },

  routineDot: { width: 10, height: 10, borderRadius: 5, marginRight: 8 },
  routineDotCompleted: {
    opacity: 0.8,
  },

  routineName: { color: 'white', fontSize: 14, fontWeight: '600' },
  routineNameCompleted: {
    opacity: 0.95,
  },

  routineMeta: { color: '#888', fontSize: 11, marginTop: 2 },

  completedPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: 'rgba(25,195,125,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(25,195,125,0.35)',
    color: '#c7ffe7',
    fontSize: 11,
    fontWeight: '700',
  },
  draftPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: 'rgba(245,165,36,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(245,165,36,0.32)',
    color: '#ffe7b8',
    fontSize: 11,
    fontWeight: '700',
  },

  startButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: ACCENT_RED,
  },
  startButtonView: {
    backgroundColor: '#262832',
    borderWidth: 1,
    borderColor: '#343748',
  },
  startButtonResume: {
    backgroundColor: '#b83e35',
  },

  startButtonText: { color: 'white', fontSize: 12, fontWeight: '600' },

  upcomingBlock: {
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#1f2230',
  },
  upcomingDate: { color: '#bbb', fontSize: 13, fontWeight: '600' },
  upcomingRest: { color: '#666', fontSize: 13, marginTop: 6 },
  upcomingTimeLabel: { color: '#888', fontSize: 11, marginTop: 2 },
  upcomingTimeLabelMuted: { color: '#666', fontSize: 11, marginTop: 2 },
  upcomingRoutine: { color: 'white', fontSize: 13, marginTop: 2 },
});