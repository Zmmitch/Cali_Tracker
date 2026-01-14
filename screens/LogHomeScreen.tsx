// src/screens/LogHomeScreen.tsx
import React, { useMemo } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useIsFocused } from '@react-navigation/native'; // ✅ NEW

import type { LogStackParamList } from '../navigation/LogStackNavigator';
import {
  SESSION_TEMPLATES,
  type SessionTemplate,
  formatScheduleLabel, // ✅ NEW
} from '../data/templatesData';

const ACCENT_RED = '#E2493D';

type Props = NativeStackScreenProps<LogStackParamList, 'LogHome'>;

const LogHomeScreen: React.FC<Props> = ({ navigation }) => {
  const isFocused = useIsFocused(); // ✅ NEW

  // ✅ Scheduled templates (any kind) that have days
  const scheduledTemplates = useMemo(() => {
    if (!isFocused) return [];
    return SESSION_TEMPLATES.filter(t => t.days && t.days.length > 0);
  }, [isFocused]);

  // ✅ Optional: avoid duplicates by excluding scheduled templates from the other sections
  const scheduledIds = useMemo(() => {
    if (!isFocused) return new Set<string>();
    return new Set(scheduledTemplates.map(t => t.id));
  }, [isFocused, scheduledTemplates]);

  const myTemplates = useMemo(() => {
    if (!isFocused) return [];
    return SESSION_TEMPLATES.filter(
      t => t.kind === 'user' && !scheduledIds.has(t.id),
    );
  }, [isFocused, scheduledIds]);

  const exampleTemplates = useMemo(() => {
    if (!isFocused) return [];
    return SESSION_TEMPLATES.filter(
      t => t.kind === 'example' && !scheduledIds.has(t.id),
    );
  }, [isFocused, scheduledIds]);

  const renderTemplateCard = (template: SessionTemplate, label: string) => {
    const scheduleLabel = formatScheduleLabel({
      days: template.days,
      timeOfDay: template.timeOfDay,
    });

    return (
      <TouchableOpacity
        key={template.id}
        style={styles.card}
        onPress={() =>
          navigation.navigate('TemplatePreview', { templateId: template.id })
        }
        activeOpacity={0.8}
      >
        <View style={styles.cardHeaderRow}>
          <Text style={styles.cardTitle}>{template.name}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{label}</Text>
          </View>
        </View>

        <Text style={styles.cardDescription}>{template.description}</Text>

        {/* ✅ Show schedule label if it exists */}
        {scheduleLabel !== 'Not scheduled' && (
          <Text style={styles.scheduleText}>{scheduleLabel}</Text>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Title + History */}
        <View style={styles.titleRow}>
          <Text style={styles.screenTitle}>Start Workout</Text>

          <TouchableOpacity
            onPress={() => navigation.navigate('LogHistory')}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={styles.historyText}>History</Text>
          </TouchableOpacity>
        </View>

        {/* Quick Start */}
        <Text style={styles.sectionLabel}>Quick Start</Text>
        <TouchableOpacity
          style={styles.quickButton}
          onPress={() => navigation.navigate('EmptySession')}
          activeOpacity={0.9}
        >
          <Text style={styles.quickButtonText}>Start Empty Session</Text>
        </TouchableOpacity>

        {/* Templates header row */}
        <View style={styles.templatesHeaderRow}>
          <Text style={styles.sectionLabel}>Templates</Text>
          <TouchableOpacity onPress={() => navigation.navigate('TemplateBuilder')}>
            <Text style={styles.addTemplateText}>+ Template</Text>
          </TouchableOpacity>
        </View>

        {/* ✅ Scheduled section */}
        {scheduledTemplates.length > 0 && (
          <View style={{ marginTop: 10 }}>
            <Text style={styles.subSectionLabel}>Scheduled</Text>
            {scheduledTemplates.map(t =>
              renderTemplateCard(t, t.kind === 'user' ? 'Skills' : 'Example'),
            )}
          </View>
        )}

        {/* My Templates */}
        {myTemplates.length > 0 && (
          <View style={{ marginTop: 16 }}>
            <Text style={styles.subSectionLabel}>My Templates</Text>
            {myTemplates.map(t => renderTemplateCard(t, 'Skills'))}
          </View>
        )}

        {/* Example Templates */}
        {exampleTemplates.length > 0 && (
          <View style={{ marginTop: 16 }}>
            <Text style={styles.subSectionLabel}>Example Templates</Text>
            {exampleTemplates.map(t => renderTemplateCard(t, 'Example'))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default LogHomeScreen;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#050509' },
  content: { paddingHorizontal: 16, paddingBottom: 24 },

  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 12,
  },
  screenTitle: { color: '#fff', fontSize: 24, fontWeight: '700' },
  historyText: { color: '#888', fontSize: 13, fontWeight: '500' },

  sectionLabel: {
    color: '#888',
    fontSize: 13,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  subSectionLabel: {
    color: '#aaa',
    fontSize: 13,
    marginBottom: 6,
    fontWeight: '600',
  },

  quickButton: {
    backgroundColor: ACCENT_RED,
    paddingVertical: 12,
    borderRadius: 999,
    alignItems: 'center',
    marginBottom: 18,
  },
  quickButtonText: { color: 'white', fontSize: 16, fontWeight: '600' },

  templatesHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginTop: 4,
  },
  addTemplateText: { color: ACCENT_RED, fontSize: 13, fontWeight: '600' },

  card: {
    marginTop: 8,
    padding: 12,
    borderRadius: 18,
    backgroundColor: '#0B0B10',
    borderWidth: 1,
    borderColor: '#262832',
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  cardTitle: { color: '#fff', fontSize: 15, fontWeight: '600' },
  cardDescription: { color: '#aaa', fontSize: 13, marginTop: 2 },

  scheduleText: {
    color: '#888',
    fontSize: 12,
    marginTop: 8,
  },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#262832',
  },
  badgeText: { color: '#ddd', fontSize: 11, fontWeight: '500' },
});