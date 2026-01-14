// src/screens/ScheduleEditorScreen.tsx
import React, { useMemo, useState, useEffect, useCallback } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native'; // ✅ NEW

import type { Weekday } from '../types/training';
import {
  SESSION_TEMPLATES,
  type SessionTemplate,
  type TimeOfDay,
  TIME_LABELS,
  formatScheduledDays,
} from '../data/templatesData';
import type { LogStackParamList } from '../navigation/LogStackNavigator';

const ACCENT_RED = '#E2493D';

type Props = NativeStackScreenProps<LogStackParamList, 'ScheduleEditor'>;

const ALL_DAYS: Weekday[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const ALL_TIMES: { key: TimeOfDay; label: string }[] = [
  { key: 'morning', label: 'Morning' },
  { key: 'midday', label: 'Midday' },
  { key: 'evening', label: 'Evening' },
  { key: 'night', label: 'Night' },
];

type TimeAssignments = Record<TimeOfDay, string | null>;
type ScheduleAssignments = Record<Weekday, TimeAssignments>;

const emptyTimes = (): TimeAssignments => ({
  morning: null,
  midday: null,
  evening: null,
  night: null,
});

const cloneAssignments = (prev: ScheduleAssignments): ScheduleAssignments => ({
  Mon: { ...prev.Mon },
  Tue: { ...prev.Tue },
  Wed: { ...prev.Wed },
  Thu: { ...prev.Thu },
  Fri: { ...prev.Fri },
  Sat: { ...prev.Sat },
  Sun: { ...prev.Sun },
});

// ✅ NEW: build assignments grid from templates schedule
const buildAssignments = (templates: SessionTemplate[]): ScheduleAssignments => {
  const base: ScheduleAssignments = {
    Mon: emptyTimes(),
    Tue: emptyTimes(),
    Wed: emptyTimes(),
    Thu: emptyTimes(),
    Fri: emptyTimes(),
    Sat: emptyTimes(),
    Sun: emptyTimes(),
  };

  templates.forEach(tpl => {
    if (!tpl.days || tpl.days.length === 0) return;
    if (!tpl.timeOfDay) return;

    tpl.days.forEach(day => {
      if (base[day][tpl.timeOfDay!] == null) {
        base[day][tpl.timeOfDay!] = tpl.id;
      }
    });
  });

  return base;
};

const ScheduleEditorScreen: React.FC<Props> = ({ navigation }) => {
  // ✅ CHANGED: templates are state + refreshed on focus (not snapshotted once)
  const [templates, setTemplates] = useState<SessionTemplate[]>([]);

  useFocusEffect(
    useCallback(() => {
      setTemplates([...SESSION_TEMPLATES]);
    }, []),
  );

  const templateById = useMemo(() => {
    const map = new Map<string, SessionTemplate>();
    templates.forEach(t => map.set(t.id, t));
    return map;
  }, [templates]);

  const [selectedDay, setSelectedDay] = useState<Weekday>('Mon');
  const [selectedTime, setSelectedTime] = useState<TimeOfDay>('morning');

  // ✅ CHANGED: initialize from templates (safe even when templates start empty)
  const [assignments, setAssignments] = useState<ScheduleAssignments>(() =>
    buildAssignments([...SESSION_TEMPLATES]),
  );

  // ✅ NEW: keep assignments in sync if templates change (new template created, etc.)
  useEffect(() => {
    setAssignments(buildAssignments(templates));
  }, [templates]);

  const currentTemplateId = assignments[selectedDay][selectedTime];
  const currentTemplateName =
    currentTemplateId && templateById.get(currentTemplateId)
      ? templateById.get(currentTemplateId)!.name
      : 'Rest / freestyle';

  // ✅ Phase B behavior:
  // Template can appear on multiple DAYS if it’s the SAME timeOfDay,
  // but cannot exist in multiple timeOfDay slots.
  const handleSelectTemplateForSlot = (templateId: string | null) => {
    setAssignments(prev => {
      const next = cloneAssignments(prev);

      if (templateId) {
        // Remove this template only from slots with a DIFFERENT timeOfDay.
        ALL_DAYS.forEach(d => {
          (Object.keys(next[d]) as TimeOfDay[]).forEach(t => {
            if (t !== selectedTime && next[d][t] === templateId) {
              next[d][t] = null;
            }
          });
        });
      }

      next[selectedDay][selectedTime] = templateId;
      return next;
    });
  };

  const handleSave = () => {
    // Clear schedule on all templates first
    SESSION_TEMPLATES.forEach(tpl => {
      tpl.days = undefined;
      tpl.timeOfDay = undefined;
    });

    // Rebuild schedule from assignments grid
    SESSION_TEMPLATES.forEach(tpl => {
      const daysForTpl: Weekday[] = [];
      let timeForTpl: TimeOfDay | undefined;

      ALL_DAYS.forEach(day => {
        (Object.keys(assignments[day]) as TimeOfDay[]).forEach(time => {
          if (assignments[day][time] === tpl.id) {
            daysForTpl.push(day);
            timeForTpl = time; // one timeOfDay per template
          }
        });
      });

      tpl.days = daysForTpl.length ? daysForTpl : undefined;
      tpl.timeOfDay = timeForTpl;
    });

    // ✅ Debug log (helps confirm Saturday is truly saved)
    console.log(
      '✅ SAVED SCHEDULE',
      SESSION_TEMPLATES.map(t => ({
        id: t.id,
        name: t.name,
        days: t.days,
        timeOfDay: t.timeOfDay,
      })),
    );

    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Edit Schedule</Text>

          <TouchableOpacity onPress={handleSave}>
            <Text style={styles.saveText}>Save</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.selectorBlock}>
          <Text style={styles.label}>Day</Text>
          <View style={styles.pillsRow}>
            {ALL_DAYS.map(day => {
              const selected = day === selectedDay;
              return (
                <TouchableOpacity
                  key={day}
                  style={[styles.pill, selected && styles.pillSelected]}
                  onPress={() => setSelectedDay(day)}
                >
                  <Text style={[styles.pillText, selected && styles.pillTextSelected]}>
                    {day}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={[styles.label, { marginTop: 14 }]}>Time of day</Text>
          <View style={styles.pillsRow}>
            {ALL_TIMES.map(t => {
              const selected = t.key === selectedTime;
              return (
                <TouchableOpacity
                  key={t.key}
                  style={[styles.pill, selected && styles.pillSelected]}
                  onPress={() => setSelectedTime(t.key)}
                >
                  <Text style={[styles.pillText, selected && styles.pillTextSelected]}>
                    {t.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.currentAssignmentLabel}>
            {selectedDay} • {TIME_LABELS[selectedTime]}:{' '}
            <Text style={styles.currentAssignmentValue}>{currentTemplateName}</Text>
          </Text>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <TouchableOpacity
            style={[
              styles.templateRow,
              currentTemplateId == null && styles.templateRowSelected,
            ]}
            onPress={() => handleSelectTemplateForSlot(null)}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.templateName}>Rest / freestyle</Text>
              <Text style={styles.templateMeta}>
                No planned template — log anything you want.
              </Text>
            </View>
          </TouchableOpacity>

          {templates.map(tpl => {
            const isSelected = tpl.id === currentTemplateId;

            const daysLabel = formatScheduledDays(tpl.days);
            const timeLabel = tpl.timeOfDay ? TIME_LABELS[tpl.timeOfDay] : '—';

            return (
              <TouchableOpacity
                key={tpl.id}
                style={[styles.templateRow, isSelected && styles.templateRowSelected]}
                onPress={() => handleSelectTemplateForSlot(tpl.id)}
              >
                <View style={{ flex: 1 }}>
                  <Text style={styles.templateName}>{tpl.name}</Text>
                  <Text style={styles.templateMeta}>
                    {tpl.tag} • {daysLabel} • {timeLabel}
                  </Text>
                  {!!tpl.setsPlanned && (
                    <Text style={styles.templateSets}>Sets: {tpl.setsPlanned}</Text>
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default ScheduleEditorScreen;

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

  selectorBlock: { paddingHorizontal: 16, paddingBottom: 8 },
  label: { color: '#aaa', fontSize: 13, marginBottom: 6 },

  pillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 6,
    rowGap: 6,
    marginBottom: 8,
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

  currentAssignmentLabel: { color: '#888', fontSize: 12, marginTop: 4 },
  currentAssignmentValue: { color: '#fff', fontWeight: '500' },

  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingBottom: 24 },

  templateRow: {
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#0B0B10',
    borderWidth: 1,
    borderColor: '#262832',
    marginBottom: 8,
  },
  templateRowSelected: { borderColor: ACCENT_RED },

  templateName: { color: '#fff', fontSize: 14, fontWeight: '600' },
  templateMeta: { color: '#777', fontSize: 11, marginTop: 2 },
  templateSets: { color: '#999', fontSize: 11, marginTop: 3 },
});