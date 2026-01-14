// ============================
// Skill Types
// ============================

export type SkillType = 'reps' | 'hold';

export type SkillVariant =
  | 'hold'
  | 'raise'
  | 'negative'
  | 'combo'
  | 'other';


export type TrainingCategory =
  | 'skills'
  | 'strength'
  | 'mobility'
  | 'grease_the_groove'
  | 'conditioning'
  | 'rehab'
  | 'freestyle';


export const TRAINING_CATEGORY_LABEL: Record<TrainingCategory, string> = {
  skills: 'Skills',
  strength: 'Strength',
  mobility: 'Mobility',
  grease_the_groove: 'Grease the Groove',
  conditioning: 'Conditioning',
  rehab: 'Rehab / Prehab',
  freestyle: 'Freestyle',
};


// This is your master Skill type used everywhere in the app
export type Skill = {
  id: string;
  name: string;

  // hold or reps (rep-based dynamic movements)
  type: SkillType;

  // The main movement family: "Front Lever", "Planche", etc.
  family: string;

  // NEW: exact variation type ("negative", "raise"...)
  variant?: SkillVariant;

  // NEW: progression ordering inside the family
  order?: number;

  // OPTIONAL — we keep these because we will use them for Library info later
  isBase?: boolean;
  description?: string;
  primaryMuscles?: string[];
  secondaryMuscles?: string[];
  imageUri?: string;
  variations?: string[];
};


// ============================
// Routine Types
// ============================

export type Weekday =
  | 'Mon'
  | 'Tue'
  | 'Wed'
  | 'Thu'
  | 'Fri'
  | 'Sat'
  | 'Sun';

export type Routine = {
  id: string;
  name: string;
  color?: string;      // UI color for badges
  days: Weekday[];     // Scheduled days
  isActive: boolean;
};


// ============================
// Exercises inside a Routine
// ============================

export type RoutineExercise = {
  id: string;
  routineId: string;
  skillId: string;
  order: number;          // Display order inside the routine

  // Optional extra data:
  setsPlanned?: string;   // "3×10", "3×20 sec", etc.
  goalText?: string;      // textual goal
  coachNotes?: string;    // notes for user
};


// ============================
// Logging Attempts
// ============================

export type Attempt = {
  id: string;

  skillId: string;
  date: number;               // timestamp

  routineId?: string;         // If part of a routine
  routineExerciseId?: string; // If inside a routine's exercise

  // Goals depending on skill type:
  goalReps?: number;          // for rep skills
  goalHoldSec?: number;       // for static holds

  // Actual performance:
  actualReps?: number;
  actualHoldSec?: number;

  // Ratings 1–10:
  formRating: number;
  difficulty: number;
};