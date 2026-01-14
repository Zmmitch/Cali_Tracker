import type { Weekday, TrainingCategory } from '../types/training';

export type TimeOfDay = 'morning' | 'midday' | 'evening' | 'night';

export type ScheduledItem = {
  id: string;
  weekday: Weekday;

  // either template-based or freestyle
  templateId?: string;

  // category is required (templates can provide default)
  category: TrainingCategory;

  // used for multiple sessions/day + future AI
  timeOfDay: TimeOfDay;

  // optional user label override (ex: “Handstand GTG”)
  title?: string;
};

// in-memory store for now
export const SCHEDULE: ScheduledItem[] = [];
