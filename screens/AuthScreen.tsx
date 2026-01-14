// src/screens/AuthScreen.tsx
import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';

const ACCENT_RED = '#E2493D';

type AuthMode = 'login' | 'signup';

type AuthScreenProps = {
  onContinue: () => void;
};

const AuthScreen: React.FC<AuthScreenProps> = ({ onContinue }) => {
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handlePrimaryPress = () => {
    // later: wire up real auth here
    onContinue();
  };

  const titleText = mode === 'login' ? 'Welcome Back' : 'Create Account';
  const subtitleText =
    mode === 'login'
      ? 'Log in to see your training data and analytics.'
      : 'Sign up to start tracking your calisthenics progress.';

  const primaryButtonLabel = mode === 'login' ? 'Log In' : 'Sign Up';

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* App title */}
          <Text style={styles.appTitle}>CaliTracker</Text>

          {/* Card */}
          <View style={styles.card}>
            {/* Mode toggle */}
            <View style={styles.toggleRow}>
              <TouchableOpacity
                style={[
                  styles.toggleChip,
                  mode === 'login' && styles.toggleChipActive,
                ]}
                onPress={() => setMode('login')}
              >
                <Text
                  style={[
                    styles.toggleChipText,
                    mode === 'login' && styles.toggleChipTextActive,
                  ]}
                >
                  Log In
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.toggleChip,
                  mode === 'signup' && styles.toggleChipActive,
                ]}
                onPress={() => setMode('signup')}
              >
                <Text
                  style={[
                    styles.toggleChipText,
                    mode === 'signup' && styles.toggleChipTextActive,
                  ]}
                >
                  Sign Up
                </Text>
              </TouchableOpacity>
            </View>

            {/* Heading */}
            <Text style={styles.heading}>{titleText}</Text>
            <Text style={styles.subheading}>{subtitleText}</Text>

            {/* Email */}
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              placeholderTextColor="#555"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />

            {/* Password */}
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              placeholder="••••••••"
              placeholderTextColor="#555"
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
            />

            {/* Primary button */}
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handlePrimaryPress}
            >
              <Text style={styles.primaryButtonText}>{primaryButtonLabel}</Text>
            </TouchableOpacity>

            <Text style={styles.footerText}>
              Authentication is not wired up yet. This screen is just UI for
              now.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default AuthScreen;

// ---------------- styles ----------------
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#050509',
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 40,
  },
  appTitle: {
    color: 'white',
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 24,
  },
  card: {
    borderRadius: 24,
    backgroundColor: '#0A0A12',
    borderWidth: 1,
    borderColor: '#262832',
    paddingHorizontal: 18,
    paddingVertical: 20,
  },
  toggleRow: {
    flexDirection: 'row',
    marginBottom: 16,
    backgroundColor: '#050509',
    borderRadius: 999,
    padding: 4,
  },
  toggleChip: {
    flex: 1,
    borderRadius: 999,
    paddingVertical: 8,
    alignItems: 'center',
  },
  toggleChipActive: {
    backgroundColor: ACCENT_RED,
  },
  toggleChipText: {
    color: '#888',
    fontSize: 13,
    fontWeight: '500',
  },
  toggleChipTextActive: {
    color: 'white',
  },
  heading: {
    color: 'white',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 4,
  },
  subheading: {
    color: '#888',
    fontSize: 13,
    marginBottom: 18,
  },
  label: {
    color: '#ccc',
    fontSize: 13,
    marginTop: 10,
    marginBottom: 4,
  },
  input: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333',
    backgroundColor: '#111217',
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: 'white',
    fontSize: 14,
  },
  primaryButton: {
    marginTop: 20,
    borderRadius: 999,
    backgroundColor: ACCENT_RED,
    alignItems: 'center',
    paddingVertical: 12,
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  footerText: {
    color: '#777',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 16,
  },
});
