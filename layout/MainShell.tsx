// layout/MainShell.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import MainTabs from '../navigation/MainTabs';

const MainShell: React.FC = () => {
  return (
    <NavigationContainer>
      <MainTabs />
    </NavigationContainer>
  );
};

export default MainShell;