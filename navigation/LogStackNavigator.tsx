// src/navigation/LogStackNavigator.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LogHomeScreen from '../screens/LogHomeScreen';
import EmptySessionScreen from '../screens/EmptySessionScreen';
import TemplatePreviewScreen from '../screens/TemplatePreviewScreen';
import TemplateBuilderScreen from '../screens/TemplateBuilderScreen';
import HistoryScreen from '../screens/HistoryScreen';
import SkillPickerScreen from '../screens/SkillPickerScreen';
import HistoryDetailScreen from '../screens/HistoryDetailScreen';

// Your template editor (full template editing)
import TemplateEditorScreen from '../screens/TemplateEditorScreen';

// Your new schedule-only editor
import ScheduleEditorScreen from '../screens/ScheduleEditorScreen';

// src/navigation/LogStackNavigator.tsx

// src/navigation/LogStackNavigator.tsx

export type LogStackParamList = {
  LogHome: undefined;

  EmptySession:
    | { fromTemplateId?: string; resumeSessionId?: string; pickedSkillId?: string }
    | undefined;

  TemplatePreview: { templateId: string };

  TemplateBuilder: { pickedSkillId?: string } | undefined;

  TemplateEditor: { templateId: string; pickedSkillId?: string };

  LogHistory: undefined;
  HistoryDetail: { sessionId: string };

  // ✅ SkillPicker returns to one of these.
  // ✅ TemplateEditor REQUIRES templateId, others do not.
  SkillPicker: { returnTo: 'EmptySession' | 'TemplateBuilder' | 'TemplateEditor' };

  ScheduleEditor: undefined;
};





const Stack = createNativeStackNavigator<LogStackParamList>();

const LogStackNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="LogHome" component={LogHomeScreen} />
      <Stack.Screen name="EmptySession" component={EmptySessionScreen} />
      <Stack.Screen name="TemplatePreview" component={TemplatePreviewScreen} />
      <Stack.Screen name="TemplateBuilder" component={TemplateBuilderScreen} />
      <Stack.Screen name="LogHistory" component={HistoryScreen} />
      <Stack.Screen name="SkillPicker" component={SkillPickerScreen} />
      <Stack.Screen name="HistoryDetail" component={HistoryDetailScreen} />
      <Stack.Screen name="TemplateEditor" component={TemplateEditorScreen} />
      <Stack.Screen name="ScheduleEditor" component={ScheduleEditorScreen} />
    </Stack.Navigator>
  );
};

export default LogStackNavigator;
