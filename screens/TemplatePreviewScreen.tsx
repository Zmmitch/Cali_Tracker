// src/screens/TemplatePreviewScreen.tsx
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

import { SKILLS } from '../data/skillsData';
import type { Skill } from '../types/training';
import {
  SESSION_TEMPLATES,
  SessionTemplate,
} from '../data/templatesData';
import type { LogStackParamList } from '../navigation/LogStackNavigator';

const ACCENT_RED = '#E2493D';

type Props = NativeStackScreenProps<LogStackParamList, 'TemplatePreview'>;

const TemplatePreviewScreen: React.FC<Props> = ({ route, navigation }) => {
  const { templateId } = route.params;

  const template: SessionTemplate | undefined = useMemo(
    () => SESSION_TEMPLATES.find(t => t.id === templateId),
    [templateId],
  );

  const skills: Skill[] = useMemo(() => {
    if (!template) return [];
    return template.skillIds
      .map(id => SKILLS.find(s => s.id === id))
      .filter((s): s is Skill => Boolean(s));
  }, [template]);

  // Map skillId -> per-exercise config (recommendedSets / goalText)
  const exerciseMetaBySkill = useMemo(() => {
    const map = new Map<string, { recommendedSets?: string; goalText?: string }>();
    if (template?.exercises) {
      template.exercises.forEach(ex => {
        map.set(ex.skillId, {
          recommendedSets: ex.recommendedSets,
          goalText: ex.goalText,
        });
      });
    }
    return map;
  }, [template]);

  const stats = useMemo(() => {
    let holds = 0;
    let reps = 0;

    skills.forEach(s => {
      if (s.type === 'hold') holds += 1;
      if (s.type === 'reps') reps += 1;
    });

    return {
      total: skills.length,
      holds,
      reps,
    };
  }, [skills]);

  if (!template) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={{ padding: 16 }}>
          <Text style={{ color: 'white' }}>Template not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  // Friendly schedule label like: "Mon • Wed • Fri"
  const scheduleLabel =
    template.days && template.days.length > 0
      ? template.days.join(' • ')
      : null;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* Header -------------------------------------------------------- */}
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.closeText}>‹ Back</Text>
          </TouchableOpacity>

          <Text style={styles.title} numberOfLines={1}>
            {template.name}
          </Text>

          {/* Right action: Edit for user templates, Done for examples */}
          {template.kind === 'user' ? (
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('TemplateEditor', {
                  templateId: template.id,
                })
              }
            >
              <Text style={styles.doneText}>Edit</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text style={styles.doneText}>Done</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Description + quick summary ----------------------------------- */}
        <View style={styles.summaryBlock}>
          {!!template.description && (
            <Text style={styles.subtitle}>{template.description}</Text>
          )}

          <View style={styles.summaryChipsRow}>
            <View style={styles.summaryChip}>
              <Text style={styles.summaryChipText}>
                {stats.total} {stats.total === 1 ? 'exercise' : 'exercises'}
              </Text>
            </View>

            <View style={styles.summaryChip}>
              <Text style={styles.summaryChipText}>{template.tag}</Text>
            </View>

            {scheduleLabel && (
              <View style={styles.summaryChip}>
                <Text style={styles.summaryChipText}>{scheduleLabel}</Text>
              </View>
            )}
          </View>

          {/* Small stat card */}
          <View style={styles.statsCard}>
            <View style={styles.statsColumn}>
              <Text style={styles.statsLabel}>HOLD SKILLS</Text>
              <Text style={styles.statsValue}>{stats.holds}</Text>
            </View>
            <View style={styles.statsDivider} />
            <View style={styles.statsColumn}>
              <Text style={styles.statsLabel}>REP SKILLS</Text>
              <Text style={styles.statsValue}>{stats.reps}</Text>
            </View>
          </View>
        </View>

        {/* Exercises list ------------------------------------------------ */}
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.sectionLabel}>Exercises in this session</Text>

          <View style={styles.exerciseCard}>
            {skills.length === 0 ? (
              <Text style={styles.emptyText}>
                No exercises found for this template.
              </Text>
            ) : (
              skills.map((skill, index) => {
                const meta = exerciseMetaBySkill.get(skill.id);

                return (
                  <View
                    key={skill.id}
                    style={[
                      styles.exerciseRow,
                      index === skills.length - 1 && { borderBottomWidth: 0 },
                    ]}
                  >
                    <View style={{ flex: 1 }}>
                      {/* Top row: name + sets pill */}
                      <View style={styles.exerciseTopRow}>
                        <Text style={styles.exerciseName}>{skill.name}</Text>
                        {meta?.recommendedSets && (
                          <View style={styles.setsPill}>
                            <Text style={styles.setsPillText}>
                              {meta.recommendedSets}
                            </Text>
                          </View>
                        )}
                      </View>

                      {/* Meta line */}
                      <Text style={styles.exerciseMeta}>
                        {skill.family} •{' '}
                        {skill.type === 'hold' ? 'Hold-based' : 'Rep-based'}
                        {skill.variant ? ` • ${skill.variant}` : ''}
                      </Text>

                      {/* Goal / coaching cue */}
                      {meta?.goalText && (
                        <Text style={styles.exerciseGoal}>{meta.goalText}</Text>
                      )}
                    </View>
                  </View>
                );
              })
            )}
          </View>
        </ScrollView>

        {/* Start button -------------------------------------------------- */}
        <TouchableOpacity
          style={styles.startButton}
          onPress={() =>
            navigation.navigate('EmptySession', {
              fromTemplateId: template.id,
            })
          }
        >
          <Text style={styles.startButtonText}>Start Workout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default TemplatePreviewScreen;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#050509' },
  container: { flex: 1 },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
    alignItems: 'center',
  },
  closeText: {
    color: '#888',
    fontSize: 14,
  },
  title: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
    maxWidth: 180,
    textAlign: 'center',
  },
  doneText: {
    color: ACCENT_RED,
    fontSize: 14,
    fontWeight: '600',
  },
  summaryBlock: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  subtitle: {
    color: '#aaa',
    fontSize: 13,
  },
  summaryChipsRow: {
    flexDirection: 'row',
    marginTop: 6,
    columnGap: 8,
    flexWrap: 'wrap',
  },
  summaryChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#15161a',
  },
  summaryChipText: {
    color: '#ddd',
    fontSize: 11,
    fontWeight: '500',
  },
  statsCard: {
    marginTop: 10,
    borderRadius: 16,
    backgroundColor: '#0B0B10',
    borderWidth: 1,
    borderColor: '#262832',
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  statsColumn: {
    flex: 1,
  },
  statsLabel: {
    color: '#777',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  statsValue: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginTop: 4,
  },
  statsDivider: {
    width: 1,
    backgroundColor: '#22252F',
    marginHorizontal: 12,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  sectionLabel: {
    color: '#888',
    fontSize: 13,
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  exerciseCard: {
    borderRadius: 18,
    backgroundColor: '#0B0B10',
    borderWidth: 1,
    borderColor: '#262832',
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  exerciseRow: {
    paddingVertical: 10,
    borderBottomColor: '#22252F',
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    alignItems: 'center',
  },
  exerciseTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  exerciseName: {
    color: 'white',
    fontSize: 15,
    fontWeight: '500',
    flex: 1,
  },
  exerciseMeta: {
    color: '#777',
    fontSize: 12,
    marginTop: 2,
  },
  exerciseGoal: {
    color: '#999',
    fontSize: 11,
    marginTop: 4,
  },
  setsPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: '#15161a',
    borderWidth: 1,
    borderColor: '#333',
    marginLeft: 8,
  },
  setsPillText: {
    color: '#ddd',
    fontSize: 11,
    fontWeight: '500',
  },
  emptyText: {
    color: '#777',
    fontSize: 13,
    paddingVertical: 8,
  },
  startButton: {
    margin: 16,
    backgroundColor: ACCENT_RED,
    paddingVertical: 12,
    borderRadius: 999,
    alignItems: 'center',
  },
  startButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
