// src/screens/AnalyticsScreen.tsx
import React, { useMemo } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';
import { Attempt, Skill } from '../types/training';
import { SKILLS } from '../data/skillsData';

const ACCENT_RED = '#E2493D';

// ---- TEMP MOCK DATA (replace with real attempts later) ----
const MOCK_ATTEMPTS: Attempt[] = [
  {
    id: 'a1',
    skillId: 'planche_tuck',
    date: Date.now() - 1 * 24 * 60 * 60 * 1000,
    formRating: 7,
    difficulty: 7,
    actualHoldSec: 10,
  },
  {
    id: 'a2',
    skillId: 'planche_tuck',
    date: Date.now() - 3 * 24 * 60 * 60 * 1000,
    formRating: 8,
    difficulty: 8,
    actualHoldSec: 12,
  },
  {
    id: 'a3',
    skillId: 'frontlever_negative',
    date: Date.now() - 2 * 24 * 60 * 60 * 1000,
    formRating: 7,
    difficulty: 8,
    actualReps: 4,
  },
  {
    id: 'a4',
    skillId: 'frontlever_negative',
    date: Date.now() - 5 * 24 * 60 * 60 * 1000,
    formRating: 6,
    difficulty: 7,
    actualReps: 3,
  },
  {
    id: 'a5',
    skillId: 'pullups',
    date: Date.now() - 4 * 24 * 60 * 60 * 1000,
    formRating: 8,
    difficulty: 7,
    actualReps: 10,
  },
];

const findSkill = (id: string): Skill | undefined =>
  SKILLS.find(s => s.id === id);

const countSessionsLastXDays = (attempts: Attempt[], days: number) => {
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
  const daysSet = new Set<string>();
  attempts.forEach(a => {
    if (a.date >= cutoff) {
      const d = new Date(a.date);
      const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
      daysSet.add(key);
    }
  });
  return daysSet.size;
};

// volume helper – 7-day / 30-day etc.
const computeVolumeLastXDays = (attempts: Attempt[], days: number) => {
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
  let totalHoldSec = 0;
  let totalReps = 0;

  attempts.forEach(a => {
    if (a.date < cutoff) return;
    const skill = findSkill(a.skillId);
    if (!skill) return;

    if (skill.type === 'hold') {
      totalHoldSec += a.actualHoldSec ?? 0;
    } else {
      totalReps += a.actualReps ?? 0;
    }
  });

  return { totalHoldSec, totalReps };
};

const AnalyticsScreen: React.FC = () => {
  const attempts = useMemo(() => MOCK_ATTEMPTS, []);

  const sessionsThisWeek = useMemo(
    () => countSessionsLastXDays(attempts, 7),
    [attempts]
  );
  const sessions30Days = useMemo(
    () => countSessionsLastXDays(attempts, 30),
    [attempts]
  );
  const streak = 4; // later: compute properly

  // Simple average difficulty / form
  const avgDifficulty = useMemo(() => {
    if (!attempts.length) return 0;
    const sum = attempts.reduce((s, a) => s + (a.difficulty ?? 0), 0);
    return +(sum / attempts.length).toFixed(1);
  }, [attempts]);

  const avgForm = useMemo(() => {
    if (!attempts.length) return 0;
    const sum = attempts.reduce((s, a) => s + (a.formRating ?? 0), 0);
    return +(sum / attempts.length).toFixed(1);
  }, [attempts]);

  // ---- Volume last 7 days (core calisthenics metrics) ----
  const volume7d = useMemo(
    () => computeVolumeLastXDays(attempts, 7),
    [attempts]
  );

  // Holds vs reps mix – good for understanding training bias
  const skillTypeMix = useMemo(() => {
    let holds = 0;
    let reps = 0;
    attempts.forEach(a => {
      const skill = findSkill(a.skillId);
      if (!skill) return;
      if (skill.type === 'hold') holds += 1;
      else reps += 1;
    });
    const total = holds + reps || 1;
    const holdPercent = Math.round((holds / total) * 100);
    const repPercent = 100 - holdPercent;
    return { holds, reps, holdPercent, repPercent };
  }, [attempts]);

  // ---- Fake "sessions per day" for 7-day bar chart ----
  const sessionsLast7 = useMemo(() => {
    const days: { label: string; value: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const label = d
        .toLocaleDateString(undefined, { weekday: 'short' })
        .slice(0, 1);
      const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
      const value = attempts.some(a => {
        const ad = new Date(a.date);
        const aKey = `${ad.getFullYear()}-${ad.getMonth()}-${ad.getDate()}`;
        return aKey === key;
      })
        ? 1
        : 0;
      days.push({ label, value });
    }
    return days;
  }, [attempts]);

  // ---- Skill focus for donut placeholder ----
  const skillFocus = useMemo(() => {
    const map: Record<string, number> = {};
    attempts.forEach(a => {
      map[a.skillId] = (map[a.skillId] ?? 0) + 1;
    });
    const entries = Object.entries(map)
      .map(([id, count]) => ({
        skill: findSkill(id),
        count,
      }))
      .filter(e => e.skill);
    const total = entries.reduce((s, e) => s + e.count, 0) || 1;
    return entries.map(e => ({
      name: e.skill!.name,
      count: e.count,
      percent: Math.round((e.count / total) * 100),
    }));
  }, [attempts]);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header row like the dashboard inspiration */}
        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>Analytics</Text>
          <View style={styles.headerRight}>
            <View style={styles.iconCircle}>
              <Text style={styles.iconCircleText}>?</Text>
            </View>
            <View style={[styles.iconCircle, styles.profileCircle]}>
              <Text style={styles.iconCircleText}>Z</Text>
            </View>
          </View>
        </View>

        {/* Filter pill */}
        <View style={styles.filterRow}>
          <View style={styles.filterPill}>
            <Text style={styles.filterPillText}>Overview ▾</Text>
          </View>
        </View>

        {/* Overview tiles – streak + sessions */}
        <View style={styles.tilesRow}>
          <View style={styles.tile}>
            <Text style={styles.tileLabel}>Streak</Text>
            <Text style={styles.tileValue}>{streak} days</Text>
            <Text style={styles.tileSub}>in a row</Text>
          </View>
          <View style={styles.tile}>
            <Text style={styles.tileLabel}>This week</Text>
            <Text style={styles.tileValue}>{sessionsThisWeek}</Text>
            <Text style={styles.tileSub}>sessions</Text>
          </View>
        </View>

        <View style={styles.tilesRow}>
          <View style={styles.tile}>
            <Text style={styles.tileLabel}>Last 30 days</Text>
            <Text style={styles.tileValue}>{sessions30Days}</Text>
            <Text style={styles.tileSub}>sessions</Text>
          </View>
          <View style={styles.tile}>
            <Text style={styles.tileLabel}>Avg form / diff</Text>
            <Text style={styles.tileValue}>
              {avgForm}/{avgDifficulty}
            </Text>
            <Text style={styles.tileSub}>out of 10</Text>
          </View>
        </View>

        {/* Volume tiles (7-day) */}
        <View style={styles.tilesRow}>
          <View style={styles.tile}>
            <Text style={styles.tileLabel}>Hold time (7d)</Text>
            <Text style={styles.tileValue}>{volume7d.totalHoldSec}s</Text>
            <Text style={styles.tileSub}>static work</Text>
          </View>
          <View style={styles.tile}>
            <Text style={styles.tileLabel}>Reps (7d)</Text>
            <Text style={styles.tileValue}>{volume7d.totalReps}</Text>
            <Text style={styles.tileSub}>total reps</Text>
          </View>
        </View>

        {/* Sessions bar "chart" */}
        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>Sessions (7 days)</Text>
            <Text style={styles.cardHeaderHint}>placeholder chart</Text>
          </View>
          <View style={styles.barChartRow}>
            {sessionsLast7.map((day, index) => (
              <View
                key={`${day.label}-${index}`}
                style={styles.barColumn}
              >
                <View style={styles.barTrack}>
                  <View
                    style={[
                      styles.barFill,
                      { flex: day.value === 0 ? 0.1 : day.value }, // tiny bar if 0
                    ]}
                  />
                  <View style={{ flex: 3 - (day.value || 0.1) }} />
                </View>
                <Text style={styles.barLabel}>{day.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Holds vs reps mix */}
        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>Skill type mix</Text>
            <Text style={styles.cardHeaderHint}>last sessions</Text>
          </View>
          <View style={styles.mixRow}>
            <View style={styles.mixBarTrack}>
              <View
                style={[
                  styles.mixBarFillHold,
                  { flex: skillTypeMix.holdPercent || 1 },
                ]}
              />
              <View
                style={[
                  styles.mixBarFillReps,
                  { flex: skillTypeMix.repPercent || 1 },
                ]}
              />
            </View>
            <View style={styles.mixLegendRow}>
              <Text style={styles.mixLegendText}>
                Holds {skillTypeMix.holdPercent}% ({skillTypeMix.holds})
              </Text>
              <Text style={styles.mixLegendText}>
                Reps {skillTypeMix.repPercent}% ({skillTypeMix.reps})
              </Text>
            </View>
          </View>
        </View>

        {/* Skill focus donut-style placeholder */}
        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>Skill focus</Text>
            <Text style={styles.cardHeaderHint}>last sessions</Text>
          </View>
          <View style={styles.donutRow}>
            {/* Fake donut ring */}
            <View style={styles.donutOuter}>
              <View style={styles.donutInner}>
                <Text style={styles.donutCenterTop}>
                  {skillFocus.length ? 'Top skill' : 'No data'}
                </Text>
                {skillFocus.length > 0 && (
                  <Text style={styles.donutCenterBottom}>
                    {skillFocus[0].name.split(' ')[0]}
                  </Text>
                )}
              </View>
            </View>

            {/* Legend */}
            <View style={{ flex: 1 }}>
              {skillFocus.length === 0 ? (
                <Text style={styles.emptyText}>
                  Log some sessions to see which skills you&apos;re hitting
                  most.
                </Text>
              ) : (
                skillFocus.map((s, idx) => (
                  <View
                    key={`${s.name}-${idx}`}
                    style={styles.legendRow}
                  >
                    <View
                      style={[
                        styles.legendDot,
                        idx === 0
                          ? { backgroundColor: ACCENT_RED }
                          : idx === 1
                          ? { backgroundColor: '#F2994A' }
                          : { backgroundColor: '#2D9CDB' },
                      ]}
                    />
                    <View style={{ flex: 1 }}>
                      <Text style={styles.legendLabel}>{s.name}</Text>
                      <Text style={styles.legendSub}>
                        {s.count} sessions · {s.percent}%
                      </Text>
                    </View>
                  </View>
                ))
              )}
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AnalyticsScreen;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#050509',
  },
  scroll: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  headerTitle: {
    color: 'white',
    fontSize: 26,
    fontWeight: '700',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 8,
  },
  iconCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#15161a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircleText: {
    color: '#bbb',
    fontSize: 14,
    fontWeight: '600',
  },
  profileCircle: {
    backgroundColor: ACCENT_RED,
  },
  filterRow: {
    marginBottom: 8,
  },
  filterPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: '#0B0B10',
    borderWidth: 1,
    borderColor: '#262832',
  },
  filterPillText: {
    color: '#ddd',
    fontSize: 12,
    fontWeight: '500',
  },
  tilesRow: {
    flexDirection: 'row',
    columnGap: 12,
    marginTop: 8,
  },
  tile: {
    flex: 1,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#0B0B10',
    borderWidth: 1,
    borderColor: '#262832',
  },
  tileLabel: {
    color: '#888',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  tileValue: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 4,
  },
  tileSub: {
    color: '#666',
    fontSize: 11,
    marginTop: 2,
  },
  card: {
    marginTop: 16,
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
    marginBottom: 8,
  },
  cardTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  cardHeaderHint: {
    color: '#666',
    fontSize: 11,
  },
  barChartRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  barColumn: {
    alignItems: 'center',
    flex: 1,
  },
  barTrack: {
    width: 14,
    height: 80,
    borderRadius: 999,
    backgroundColor: '#15161a',
    overflow: 'hidden',
    flexDirection: 'column-reverse',
  },
  barFill: {
    backgroundColor: ACCENT_RED,
    borderRadius: 999,
  },
  barLabel: {
    marginTop: 4,
    color: '#777',
    fontSize: 10,
  },
  mixRow: {
    marginTop: 8,
  },
  mixBarTrack: {
    height: 10,
    borderRadius: 999,
    overflow: 'hidden',
    flexDirection: 'row',
    backgroundColor: '#15161a',
  },
  mixBarFillHold: {
    backgroundColor: ACCENT_RED,
  },
  mixBarFillReps: {
    backgroundColor: '#2D9CDB',
  },
  mixLegendRow: {
    marginTop: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  mixLegendText: {
    color: '#aaa',
    fontSize: 11,
  },
  donutRow: {
    flexDirection: 'row',
    marginTop: 4,
    columnGap: 12,
    alignItems: 'center',
  },
  donutOuter: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 10,
    borderColor: '#262832',
    alignItems: 'center',
    justifyContent: 'center',
  },
  donutInner: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#050509',
    alignItems: 'center',
    justifyContent: 'center',
  },
  donutCenterTop: {
    color: '#777',
    fontSize: 11,
  },
  donutCenterBottom: {
    color: 'white',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 2,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 6,
    backgroundColor: ACCENT_RED,
  },
  legendLabel: {
    color: '#ddd',
    fontSize: 13,
  },
  legendSub: {
    color: '#777',
    fontSize: 11,
  },
  emptyText: {
    color: '#666',
    fontSize: 12,
  },
});