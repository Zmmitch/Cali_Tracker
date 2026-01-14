// src/screens/SkillVariantDetailScreen.tsx
import React, { useMemo } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { SKILLS } from '../data/skillsData';
import type { Skill } from '../types/training';
import type { SkillLibraryStackParamList } from '../navigation/SkillLibraryNavigator';

type Props = NativeStackScreenProps<
  SkillLibraryStackParamList,
  'SkillVariantDetail'
>;

const ACCENT_RED = '#E2493D';

const SkillVariantDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { family, variant, displayTitle } = route.params;

  // All skills in this family + variant (e.g. Front Lever + hold)
  const orderedSkills: Skill[] = useMemo(() => {
    const list = SKILLS.filter(
      s =>
        (s.family || 'Other') === family &&
        (s.variant ?? 'other') === variant
    );

    return [...list].sort((a, b) => {
      const ao = a.order ?? 999;
      const bo = b.order ?? 999;
      if (ao !== bo) return ao - bo;
      return a.name.localeCompare(b.name);
    });
  }, [family, variant]);

  // Use the first skill as the "base" one to show in the info card
  const baseSkill: Skill | undefined = orderedSkills[0];

  return (
    <SafeAreaView style={styles.safe}>
      <FlatList
        data={orderedSkills}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text style={styles.backText}>{'‹ Back'}</Text>
            </TouchableOpacity>

            <Text style={styles.title}>{displayTitle}</Text>
            <Text style={styles.subtitle}>
              Progressions you can use for this movement.
            </Text>

            {baseSkill && (
              <View style={styles.infoCard}>
                {/* Image / placeholder */}
                <View style={styles.infoRow}>
                  {baseSkill.imageUri ? (
                    <Image
                      source={{ uri: baseSkill.imageUri }}
                      style={styles.image}
                    />
                  ) : (
                    <View style={styles.imagePlaceholder}>
                      <Text style={styles.imagePlaceholderText}>
                        {baseSkill.name.charAt(0)}
                      </Text>
                    </View>
                  )}

                  <View style={{ flex: 1 }}>
                    <Text style={styles.infoName}>{baseSkill.name}</Text>
                    {baseSkill.description && (
                      <Text style={styles.infoDescription}>
                        {baseSkill.description}
                      </Text>
                    )}
                  </View>
                </View>

                {/* Muscles worked */}
                {(baseSkill.primaryMuscles?.length ||
                  baseSkill.secondaryMuscles?.length) && (
                  <View style={{ marginTop: 10 }}>
                    <Text style={styles.sectionLabel}>Muscles worked</Text>
                    <View style={styles.chipRow}>
                      {baseSkill.primaryMuscles?.map(m => (
                        <View key={m} style={styles.chipPrimary}>
                          <Text style={styles.chipText}>{m}</Text>
                        </View>
                      ))}
                      {baseSkill.secondaryMuscles?.map(m => (
                        <View key={m} style={styles.chipSecondary}>
                          <Text style={styles.chipText}>{m}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                )}

                {/* Variations list */}
                {baseSkill.variations && baseSkill.variations.length > 0 && (
                  <View style={{ marginTop: 10 }}>
                    <Text style={styles.sectionLabel}>Common variations</Text>
                    {baseSkill.variations.map(v => (
                      <Text key={v} style={styles.variationText}>
                        • {v}
                      </Text>
                    ))}
                  </View>
                )}
              </View>
            )}

            <Text style={styles.progressionsTitle}>Progressions</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.skillName}>{item.name}</Text>
            <Text style={styles.skillMeta}>
              {item.type === 'hold' ? 'Hold-based' : 'Rep-based'}
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

export default SkillVariantDetailScreen;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#050509',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  header: {
    paddingTop: 10,
    paddingBottom: 8,
  },
  backText: {
    color: '#888',
    fontSize: 13,
    marginBottom: 4,
  },
  title: {
    color: 'white',
    fontSize: 22,
    fontWeight: '700',
  },
  subtitle: {
    color: '#888',
    fontSize: 13,
    marginTop: 4,
  },
  infoCard: {
    marginTop: 14,
    borderRadius: 18,
    padding: 12,
    backgroundColor: '#0B0B10',
    borderWidth: 1,
    borderColor: '#262832',
  },
  infoRow: {
    flexDirection: 'row',
    columnGap: 12,
  },
  image: {
    width: 72,
    height: 72,
    borderRadius: 14,
    backgroundColor: '#15161a',
  },
  imagePlaceholder: {
    width: 72,
    height: 72,
    borderRadius: 14,
    backgroundColor: '#15161a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagePlaceholderText: {
    color: '#555',
    fontSize: 32,
    fontWeight: '700',
  },
  infoName: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  infoDescription: {
    color: '#aaa',
    fontSize: 13,
    marginTop: 4,
  },
  sectionLabel: {
    color: '#777',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 4,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  chipPrimary: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: ACCENT_RED,
  },
  chipSecondary: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#262832',
  },
  chipText: {
    color: 'white',
    fontSize: 11,
  },
  variationText: {
    color: '#bbb',
    fontSize: 13,
    marginTop: 2,
  },
  progressionsTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
    marginTop: 18,
    marginBottom: 4,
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