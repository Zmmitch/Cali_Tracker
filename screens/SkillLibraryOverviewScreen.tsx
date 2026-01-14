// src/screens/SkillLibraryOverviewScreen.tsx
import React, { useMemo } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  SectionList,
  TouchableOpacity,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { SKILLS } from '../data/skillsData';
import type {
  SkillLibraryStackParamList,
} from '../navigation/SkillLibraryNavigator';
import type { SkillVariant } from '../types/training';

type Props = NativeStackScreenProps<
  SkillLibraryStackParamList,
  'SkillLibraryOverview'
>;

const ACCENT_RED = '#E2493D';

type VariantRow = {
  id: string;
  label: string;        // e.g. "Holds", "Raises"
  variant: SkillVariant;
};

type FamilySection = {
  title: string;        // family name, e.g. "Front Lever"
  data: VariantRow[];
};

const SkillLibraryOverviewScreen: React.FC<Props> = ({ navigation }) => {
  const sections: FamilySection[] = useMemo(() => {
    // Build a map of family -> which variants exist
    const familyMap = new Map<
      string,
      { hold?: boolean; raise?: boolean; negative?: boolean; combo?: boolean; other?: boolean }
    >();

    SKILLS.forEach(s => {
      const family = s.family ?? 'Other';
      const v = s.variant ?? 'other';

      if (!familyMap.has(family)) {
        familyMap.set(family, {});
      }
      const record = familyMap.get(family)!;
      record[v] = true;
    });

    // Convert to SectionList format
    const result: FamilySection[] = [];
    for (const [family, variants] of familyMap.entries()) {
      const rows: VariantRow[] = [];

      if (variants.hold) {
        rows.push({
          id: `${family}_hold`,
          label: 'Holds',
          variant: 'hold',
        });
      }
      if (variants.raise) {
        rows.push({
          id: `${family}_raise`,
          label: 'Raises',
          variant: 'raise',
        });
      }
      if (variants.negative) {
        rows.push({
          id: `${family}_negative`,
          label: 'Negatives',
          variant: 'negative',
        });
      }
      if (variants.combo) {
        rows.push({
          id: `${family}_combo`,
          label: 'Combos',
          variant: 'combo',
        });
      }
      if (variants.other) {
        rows.push({
          id: `${family}_other`,
          label: 'Other variations',
          variant: 'other',
        });
      }

      if (rows.length > 0) {
        result.push({ title: family, data: rows });
      }
    }

    // sort families alphabetically (optional)
    result.sort((a, b) => a.title.localeCompare(b.title));

    return result;
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <SectionList
        sections={sections}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionTitle}>{section.title}</Text>
        )}
        renderItem={({ item, section }) => (
          <TouchableOpacity
            style={styles.row}
            onPress={() =>
              navigation.navigate('SkillVariantDetail', {
                family: section.title,
                variant: item.variant,
                displayTitle: `${section.title} ${item.label}`,
              })
            }
          >
            <Text style={styles.skillName}>{item.label}</Text>
            <Text style={styles.skillMeta}>Tap to view progressions</Text>
          </TouchableOpacity>
        )}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Skill Library</Text>
            <Text style={styles.headerSubtitle}>
              Explore movements and their progressions.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default SkillLibraryOverviewScreen;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#050509',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 8,
  },
  headerTitle: {
    color: 'white',
    fontSize: 22,
    fontWeight: '700',
  },
  headerSubtitle: {
    color: '#888',
    fontSize: 13,
    marginTop: 4,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  sectionTitle: {
    color: '#aaa',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.7,
  },
  row: {
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#22252F',
  },
  skillName: {
    color: 'white',
    fontSize: 15,
    fontWeight: '500',
  },
  skillMeta: {
    color: '#777',
    fontSize: 12,
    marginTop: 2,
  },
});