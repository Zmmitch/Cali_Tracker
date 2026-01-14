// src/screens/SkillLibraryScreen.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import SkillLibraryNavigator from '../navigation/SkillLibraryNavigator';

const SkillLibraryScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <SkillLibraryNavigator />
    </View>
  );
};

export default SkillLibraryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050509',
  },
});