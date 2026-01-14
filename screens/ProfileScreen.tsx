// src/screens/ProfileScreen.tsx
import React, { useMemo } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
  Alert,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { CommonActions, useNavigation } from '@react-navigation/native';

const ACCENT_RED = '#E2493D';

type ProfileData = {
  name: string;
  city?: string;
  level: string;
  focus: string;
  weeklyGoal: string;
  streakDays: number;
  sessionsThisWeek: number;
  totalSessions: number;
  skillsTracked: number;
  avatarUrl?: string; // optional for now
};

// TODO: replace with real data from storage / backend later
const MOCK_PROFILE: ProfileData = {
  name: 'Zachary',
  city: 'Atlanta, GA',
  level: 'Intermediate',
  focus: 'Static skills (planche, front lever)',
  weeklyGoal: '4–5 focused skill sessions',
  streakDays: 4,
  sessionsThisWeek: 3,
  totalSessions: 27,
  skillsTracked: 9,
  avatarUrl: undefined,
};

const ProfileScreen: React.FC = () => {
  const profile = useMemo(() => MOCK_PROFILE, []);

  const initials = useMemo(() => {
    const parts = profile.name.split(' ');
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return `${parts[0].charAt(0)}${parts[1].charAt(0)}`.toUpperCase();
  }, [profile.name]);

  const navigation = useNavigation();

const handleRestartApp = () => {
  Alert.alert(
    'Restart app?',
    'This will restart the app flow (data is kept).',
    [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Restart',
        onPress: () => {
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [{ name: 'LogHome' }],
            }),
          );
        },
      },
    ],
  );
};

const handleResetAndRestart = () => {
  Alert.alert(
    'Reset app data?',
    'This will clear all local data and restart the app.',
    [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Reset',
        style: 'destructive',
        onPress: async () => {
          await AsyncStorage.clear();

          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [{ name: 'LogHome' }],
            }),
          );
        },
      },
    ],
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
        <Text style={styles.screenTitle}>Profile</Text>
        <Text style={styles.screenSubtitle}>
          Review your calisthenics identity, training focus, and progress.
        </Text>

        {/* Avatar + name */}
        <View style={styles.avatarSection}>
          {profile.avatarUrl ? (
            <Image source={{ uri: profile.avatarUrl }} style={styles.avatarImg} />
          ) : (
            <View style={styles.avatarFallback}>
              <Text style={styles.avatarInitials}>{initials}</Text>
            </View>
          )}

          <Text style={styles.nameText}>{profile.name}</Text>
          {profile.city && <Text style={styles.cityText}>{profile.city}</Text>}

          <TouchableOpacity
            style={styles.editPhotoBtn}
            onPress={() => {
              // TODO: hook up to image picker later
              console.log('Change profile photo');
            }}
          >
            <Text style={styles.editPhotoText}>Change photo</Text>
          </TouchableOpacity>
        </View>

        {/* Training profile */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Training Profile</Text>
          <View style={styles.rowBetween}>
            <View style={styles.infoBlock}>
              <Text style={styles.infoLabel}>Level</Text>
              <Text style={styles.infoValue}>{profile.level}</Text>
            </View>
            <View style={styles.infoBlock}>
              <Text style={styles.infoLabel}>Weekly goal</Text>
              <Text style={styles.infoValue}>{profile.weeklyGoal}</Text>
            </View>
          </View>

          <View style={[styles.infoBlock, { marginTop: 10 }]}>
            <Text style={styles.infoLabel}>Current focus</Text>
            <Text style={styles.infoValue}>{profile.focus}</Text>
          </View>

          <TouchableOpacity
            style={styles.editCardButton}
            onPress={() => {
              // TODO: navigate to an EditProfile / Goals screen later
              console.log('Edit training profile');
            }}
          >
            <Text style={styles.editCardButtonText}>Edit training profile</Text>
          </TouchableOpacity>
        </View>

        {/* Quick stats */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Stats snapshot</Text>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Streak</Text>
              <Text style={styles.statValue}>{profile.streakDays} days</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>This week</Text>
              <Text style={styles.statValue}>{profile.sessionsThisWeek} sessions</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Total sessions</Text>
              <Text style={styles.statValue}>{profile.totalSessions}</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Skills tracked</Text>
              <Text style={styles.statValue}>{profile.skillsTracked}</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.secondaryLinkBtn}
            onPress={() => {
              // TODO: navigate to Analytics tab
              console.log('Go to full analytics');
            }}
          >
            <Text style={styles.secondaryLinkText}>View detailed analytics</Text>
          </TouchableOpacity>
        </View>

        {/* Account / app actions */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Account & App</Text>

          <TouchableOpacity style={styles.rowItem} onPress={() => console.log('Edit basic info')}>
            <Text style={styles.rowLabel}>Edit basic info</Text>
            <Text style={styles.rowChevron}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.rowItem} onPress={() => console.log('Manage goals')}>
            <Text style={styles.rowLabel}>Manage goals</Text>
            <Text style={styles.rowChevron}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.rowItem} onPress={() => console.log('App settings')}>
            <Text style={styles.rowLabel}>App settings</Text>
            <Text style={styles.rowChevron}>›</Text>
          </TouchableOpacity>

          {/* ✅ NEW: Restart app */}
          <TouchableOpacity style={styles.rowItem} onPress={handleRestartApp}>
            <Text style={styles.rowLabel}>Restart app</Text>
            <Text style={styles.rowChevron}>›</Text>
          </TouchableOpacity>

          {/* ✅ NEW: Reset data + restart (dev / testing) */}
          <TouchableOpacity style={styles.rowItem} onPress={handleResetAndRestart}>
            <Text style={[styles.rowLabel, { color: '#ff7777' }]}>Reset app data</Text>
            <Text style={[styles.rowChevron, { color: '#ff7777' }]}>›</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;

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
  screenTitle: {
    color: 'white',
    fontSize: 26,
    fontWeight: '700',
    marginTop: 4,
  },
  screenSubtitle: {
    color: '#888',
    fontSize: 13,
    marginTop: 4,
  },
  avatarSection: {
    alignItems: 'center',
    marginTop: 18,
    marginBottom: 6,
  },
  avatarImg: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 2,
    borderColor: ACCENT_RED,
  },
  avatarFallback: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 2,
    borderColor: ACCENT_RED,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#111217',
  },
  avatarInitials: {
    color: 'white',
    fontSize: 32,
    fontWeight: '700',
  },
  nameText: {
    color: 'white',
    fontSize: 20,
    fontWeight: '700',
    marginTop: 10,
  },
  cityText: {
    color: '#777',
    fontSize: 13,
    marginTop: 2,
  },
  editPhotoBtn: {
    marginTop: 8,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#333',
  },
  editPhotoText: {
    color: '#bbb',
    fontSize: 12,
    fontWeight: '500',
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
  cardTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  rowBetween: {
    flexDirection: 'row',
    columnGap: 12,
  },
  infoBlock: {
    flex: 1,
  },
  infoLabel: {
    color: '#777',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  infoValue: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '500',
    marginTop: 2,
  },
  editCardButton: {
    marginTop: 12,
    borderRadius: 999,
    paddingVertical: 8,
    alignItems: 'center',
    backgroundColor: '#151018',
    borderWidth: 1,
    borderColor: '#333',
  },
  editCardButtonText: {
    color: ACCENT_RED,
    fontSize: 13,
    fontWeight: '600',
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: 6,
    columnGap: 12,
  },
  statItem: {
    flex: 1,
    paddingVertical: 4,
  },
  statLabel: {
    color: '#777',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  statValue: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 2,
  },
  secondaryLinkBtn: {
    marginTop: 10,
  },
  secondaryLinkText: {
    color: '#bbb',
    fontSize: 12,
    textDecorationLine: 'underline',
  },
  rowItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#20222B',
  },
  rowLabel: {
    flex: 1,
    color: '#ddd',
    fontSize: 14,
  },
  rowChevron: {
    color: '#666',
    fontSize: 18,
    paddingLeft: 4,
  },
});