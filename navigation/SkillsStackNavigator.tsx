// src/navigation/SkillsStackNavigator.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SkillsScreen from '../screens/MainScreen';
import SkillLibraryScreen from '../screens/SkillLibraryScreen';

export type SkillsStackParamList = {
  SkillsMain: undefined;
  SkillLibrary: undefined;
};

const Stack = createNativeStackNavigator<SkillsStackParamList>();

const SkillsStackNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="SkillsMain"
        // cast to avoid type clash with whatever props MainScreen currently uses
        component={SkillsScreen as React.ComponentType<any>}
      />
      <Stack.Screen
        name="SkillLibrary"
        component={SkillLibraryScreen as React.ComponentType<any>}
      />
    </Stack.Navigator>
  );
};

export default SkillsStackNavigator;