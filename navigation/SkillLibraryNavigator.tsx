// src/navigation/SkillLibraryNavigator.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { SkillVariant } from '../types/training';

import SkillLibraryOverviewScreen from '../screens/SkillLibraryOverviewScreen';
import SkillVariantDetailScreen from '../screens/SkillVariantDetailScreen';

export type SkillLibraryStackParamList = {
  SkillLibraryOverview: undefined;
  SkillVariantDetail: {
    family: string;
    variant: SkillVariant;
    displayTitle?: string;   // ⬅ make this present (optional is fine)
  };
};

const Stack = createNativeStackNavigator<SkillLibraryStackParamList>();

const SkillLibraryNavigator: React.FC = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen
      name="SkillLibraryOverview"
      component={SkillLibraryOverviewScreen}
    />
    <Stack.Screen
      name="SkillVariantDetail"
      component={SkillVariantDetailScreen}
    />
  </Stack.Navigator>
);

export default SkillLibraryNavigator;