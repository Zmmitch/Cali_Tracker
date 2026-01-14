// src/data/templatesData.ts
import type { Weekday, TrainingCategory } from '../types/training';

export type SessionTemplateKind = 'user' | 'example';

// ✅ NEW
export type TimeOfDay = 'morning' | 'midday' | 'evening' | 'night';

export const TIME_LABELS: Record<TimeOfDay, string> = {
  morning: 'Morning',
  midday: 'Midday',
  evening: 'Evening',
  night: 'Night',
};

export const TIME_ORDER: TimeOfDay[] = ['morning', 'midday', 'evening', 'night'];

// (recommended)
export const formatScheduledDays = (days?: Weekday[]) =>
  days && days.length ? days.join(' • ') : 'Not scheduled';

export const formatScheduleLabel = (args: {
  days?: Weekday[];
  timeOfDay?: TimeOfDay;
}) => {
  const dayPart = formatScheduledDays(args.days);
  if (dayPart === 'Not scheduled') return dayPart;
  return args.timeOfDay ? `${dayPart} • ${TIME_LABELS[args.timeOfDay]}` : dayPart;
};

// Per-exercise prescription for a template
export type TemplateExercise = {
  skillId: string;
  recommendedSets?: string;
  goalText?: string;
};

export type SessionTemplate = {
  id: string;
  name: string;
  description: string;

  skillIds: string[];

  tag: 'Skills' | 'Example';
  kind: SessionTemplateKind;

  category: TrainingCategory;

  // optional schedule
  days?: Weekday[];

  // ✅ NEW (optional)
  timeOfDay?: TimeOfDay;

  color?: string;
  setsPlanned?: string;
  exercises?: TemplateExercise[];
};

// ---------------------------------------------------------------------------
// SEED DATA (in-memory for now)
// ---------------------------------------------------------------------------

export const SESSION_TEMPLATES: SessionTemplate[] = [
  {
    id: 'beg_fl_basics',
    name: 'Beginner Front Lever Basics',
    description:
      'Build your first tuck front lever with holds, raises and pull-ups.',
    skillIds: ['fl_tuck_hold', 'fl_raise_tuck', 'pullups_normal'],
    tag: 'Example',
    kind: 'example',
    category: 'skills',
    days: ['Mon'],
    timeOfDay: 'morning',
    color: '#F2994A',
    exercises: [
      { skillId: 'fl_tuck_hold', recommendedSets: '3 x 8–12s', goalText: 'Solid hollow body, no swinging.' },
      { skillId: 'fl_raise_tuck', recommendedSets: '3 x 6–8', goalText: 'Controlled raises, pause briefly at the top.' },
      { skillId: 'pullups_normal', recommendedSets: '3 x 5–8', goalText: 'Full range of motion, chest as high as comfortable.' },
    ],
  },
  {
    id: 'beg_pl_basics',
    name: 'Beginner Planche Basics',
    description: 'Intro to planche with tuck holds and simple planche raises.',
    skillIds: ['pl_tuck_hold', 'pl_raise_tuck', 'pl_negative_tuck'],
    tag: 'Example',
    kind: 'example',
    category: 'skills',
    days: ['Wed'],
    timeOfDay: 'evening',
    color: '#2D9CDB',
    exercises: [
      { skillId: 'pl_tuck_hold', recommendedSets: '4 x 6–10s', goalText: 'Protracted shoulders, locked elbows.' },
      { skillId: 'pl_raise_tuck', recommendedSets: '3 x 4–6', goalText: 'Slow and controlled, keep hips level.' },
      { skillId: 'pl_negative_tuck', recommendedSets: '3 x 3–5', goalText: 'Smooth negatives, no collapsing at the bottom.' },
    ],
  },
  // ...rest unchanged
];

// ---------------------------------------------------------------------------
// ADD USER TEMPLATE
// ---------------------------------------------------------------------------

export const addUserTemplate = (args: {
  name: string;
  description: string;
  skillIds: string[];
  category: TrainingCategory;

  days?: Weekday[];
  timeOfDay?: TimeOfDay;

  color?: string;
  exercises?: TemplateExercise[];
  setsPlanned?: string;
}) => {
  const id = `tpl_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

  const newTemplate: SessionTemplate = {
    id,
    name: args.name || 'New Template',
    description: args.description || 'Custom routine',
    skillIds: args.skillIds,
    tag: 'Skills',
    kind: 'user',
    category: args.category ?? 'skills',
    days: args.days,
    timeOfDay: args.timeOfDay,
    color: args.color,
    exercises: args.exercises,
    setsPlanned: args.setsPlanned,
  };

  SESSION_TEMPLATES.push(newTemplate);
  return id;
};

// ---------------------------------------------------------------------------
// UPDATE USER TEMPLATE
// ---------------------------------------------------------------------------

export const updateUserTemplate = (args: {
  id: string;
  name?: string;
  description?: string;
  skillIds?: string[];
  category?: TrainingCategory;

  days?: Weekday[];
  timeOfDay?: TimeOfDay;

  color?: string;
  exercises?: TemplateExercise[];
  setsPlanned?: string;
}): boolean => {
  const tpl = SESSION_TEMPLATES.find(t => t.id === args.id);
  if (!tpl) return false;
  if (tpl.kind !== 'user') return false;

  if (args.name !== undefined) tpl.name = args.name;
  if (args.description !== undefined) tpl.description = args.description;
  if (args.skillIds !== undefined) tpl.skillIds = args.skillIds;
  if (args.category !== undefined) tpl.category = args.category;

  if (args.days !== undefined) tpl.days = args.days;
  if (args.timeOfDay !== undefined) tpl.timeOfDay = args.timeOfDay;

  if (args.color !== undefined) tpl.color = args.color;
  if (args.exercises !== undefined) tpl.exercises = args.exercises;
  if (args.setsPlanned !== undefined) tpl.setsPlanned = args.setsPlanned;

  return true;
};