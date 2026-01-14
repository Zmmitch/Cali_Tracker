// src/screens/LogHomeScreen.tsx
import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { LogStackParamList } from '../navigation/LogStackNavigator';
import {
  SESSION_TEMPLATES,
  SessionTemplate,
} from '../data/templatesData';

type Props = NativeStackScreenProps<LogStackParamList, 'LogHome'>;

const ACCENT_RED = '#E2493D';

const LogHomeScreen: React.FC<Props> = ({ navigation }) => {
  // Split all templates into "user" and "example" buckets
  const userTemplates = SESSION_TEMPLATES.filter(
    tpl => tpl.kind === 'user'
  );
  const exampleTemplates = SESSION_TEMPLATES.filter(
    tpl => tpl.kind === 'example'
  );

  const renderTemplateCard = (tpl: SessionTemplate) => (
    <TouchableOpacity
      key={tpl.id}
      style={styles.templateCard}
      onPress={() =>
        navigation.navigate('TemplatePreview', { templateId: tpl.id })
      }
    >
      <View style={{ flex: 1 }}>
        <Text style={styles.templateName}>{tpl.name}</Text>
        <Text style={styles.templateDescription}>{tpl.description}</Text>
      </View>

      <View
        style={[
          styles.badge,
          tpl.tag === 'Example' && styles.badgeExampleBackground,
        ]}
      >
        <Text style={styles.badgeText}>{tpl.tag}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.contentContainer}
      >
        {/* Title ----------------------------------------------------------- */}
        <Text style={styles.title}>Start Workout</Text>

        {/* QUICK START ---------------------------------------------------- */}
        <Text style={styles.sectionLabel}>Quick Start</Text>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate('EmptySession')}
        >
          <Text style={styles.primaryButtonText}>Start Empty Session</Text>
        </TouchableOpacity>

        {/* TEMPLATES HEADER ROW ------------------------------------------- */}
        <View style={styles.templatesHeaderRow}>
          <Text style={styles.sectionLabel}>Templates</Text>
          <TouchableOpacity
            onPress={() => {
              // TODO: hook to "Create Template" flow
              // navigation.navigate('TemplateBuilder');
            }}
          >
            <Text style={styles.addTemplateText}>+ Template</Text>
          </TouchableOpacity>
        </View>

        {/* MY TEMPLATES --------------------------------------------------- */}
        <Text style={styles.subSectionLabel}>My Templates</Text>
        {userTemplates.length === 0 ? (
          <Text style={styles.emptyText}>
            You don&apos;t have any templates yet. Tap + Template to create
            one.
          </Text>
        ) : (
          userTemplates.map(renderTemplateCard)
        )}

        {/* EXAMPLE TEMPLATES --------------------------------------------- */}
        <Text style={[styles.subSectionLabel, { marginTop: 20 }]}>
          Example Templates
        </Text>
        {exampleTemplates.map(renderTemplateCard)}
      </ScrollView>
    </SafeAreaView>
  );
};

export default LogHomeScreen;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#050509',
  },
  scroll: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },
  title: {
    color: 'white',
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 16,
  },
  sectionLabel: {
    color: '#aaa',
    fontSize: 13,
    marginBottom: 8,
  },
  primaryButton: {
    backgroundColor: ACCENT_RED,
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 24,
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  templatesHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  addTemplateText: {
    color: ACCENT_RED,
    fontSize: 13,
    fontWeight: '600',
  },
  subSectionLabel: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
  },
  emptyText: {
    color: '#777',
    fontSize: 13,
    marginBottom: 12,
  },
  templateCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 18,
    backgroundColor: '#0B0B10',
    borderWidth: 1,
    borderColor: '#262832',
    marginBottom: 10,
  },
  templateName: {
    color: 'white',
    fontSize: 15,
    fontWeight: '600',
  },
  templateDescription: {
    color: '#bbb',
    fontSize: 13,
    marginTop: 2,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#444',
    marginLeft: 12,
  },
  badgeExampleBackground: {
    borderColor: ACCENT_RED,
  },
  badgeText: {
    color: 'white',
    fontSize: 11,
    fontWeight: '500',
  },
});