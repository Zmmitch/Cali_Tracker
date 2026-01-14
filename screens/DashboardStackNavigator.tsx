// src/navigation/DashboardStackNavigator.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import DashboardScreen from '../screens/DashboardScreen';
// add other dashboard-related screens here as you create them

export type DashboardStackParamList = {
  DashboardMain: undefined;
  // add others later, e.g. StatsDetail: { id: string }
};

const Stack = createNativeStackNavigator<DashboardStackParamList>();

const DashboardStackNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="DashboardMain"
        component={DashboardScreen as React.ComponentType<any>}
      />
      {/* extra screens go here */}
    </Stack.Navigator>
  );
};

export default DashboardStackNavigator;