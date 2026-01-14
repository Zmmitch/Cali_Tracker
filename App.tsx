// App.tsx
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import OnboardingScreen from './/screens/OnboardingScreen';
import MainTabs from './/navigation/MainTabs';

type Stage = 'loading' | 'onboarding' | 'main';

const App: React.FC = () => {
  const [stage, setStage] = useState<Stage>('loading');

  useEffect(() => {
    const load = async () => {
      try {
        const value = await AsyncStorage.getItem('hasSeenOnboarding');
        setStage(value === 'true' ? 'main' : 'onboarding');
      } catch {
        setStage('onboarding');
      }
    };
    load();
  }, []);

  const handleOnboardingDone = async () => {
    await AsyncStorage.setItem('hasSeenOnboarding', 'true');
    setStage('main');
  };

  if (stage === 'loading') return null;

  return (
    <NavigationContainer>
      {stage === 'onboarding' ? (
        <OnboardingScreen onDone={handleOnboardingDone} />
      ) : (
        <MainTabs />
      )}
    </NavigationContainer>
  );
};

export default App;