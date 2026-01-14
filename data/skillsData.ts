// src/data/skillsData.ts
import type { Skill } from '../types/training';

export const SKILLS: Skill[] = [
  // =============================
  // FRONT LEVER — HOLDS
  // =============================
  {
    id: 'fl_tuck_hold',
    name: 'Tuck Front Lever Hold',
    type: 'hold',
    family: 'Front Lever',
    variant: 'hold',
    order: 1,
    description:
      'The foundational front lever position. Knees tucked tightly to reduce lever arm.',
    primaryMuscles: ['Lats', 'Upper Back', 'Core', 'Glutes'],
    secondaryMuscles: ['Biceps', 'Forearms', 'Rear Delts'],
    imageUri: '',
    variations: ['fl_adv_tuck_hold', 'fl_straddle_hold', 'fl_full_hold'],
  },
  {
    id: 'fl_adv_tuck_hold',
    name: 'Advanced Tuck Front Lever Hold',
    type: 'hold',
    family: 'Front Lever',
    variant: 'hold',
    order: 2,
    description:
      'Harder variation with knees slightly opened to increase difficulty.',
    primaryMuscles: ['Lats', 'Upper Back', 'Core'],
    secondaryMuscles: ['Biceps', 'Rear Delts'],
    imageUri: '',
    variations: ['fl_tuck_hold', 'fl_straddle_hold', 'fl_full_hold'],
  },
  {
    id: 'fl_straddle_hold',
    name: 'Straddle Front Lever Hold',
    type: 'hold',
    family: 'Front Lever',
    variant: 'hold',
    order: 3,
    description:
      'Legs spread to reduce load while still demanding strong straight-arm tension.',
    primaryMuscles: ['Lats', 'Lower Back', 'Core'],
    secondaryMuscles: ['Rear Delts', 'Glutes'],
    imageUri: '',
    variations: ['fl_tuck_hold', 'fl_adv_tuck_hold', 'fl_full_hold'],
  },
  {
    id: 'fl_full_hold',
    name: 'Full Front Lever Hold',
    type: 'hold',
    family: 'Front Lever',
    variant: 'hold',
    order: 4,
    description:
      'The full expression of the movement with legs fully extended.',
    primaryMuscles: ['Lats', 'Core', 'Glutes', 'Lower Back'],
    secondaryMuscles: ['Rear Delts', 'Biceps'],
    imageUri: '',
    variations: ['fl_tuck_hold', 'fl_adv_tuck_hold', 'fl_straddle_hold'],
  },

  // =============================
  // FRONT LEVER — RAISES
  // =============================
  {
    id: 'fl_raise_tuck',
    name: 'Tuck Front Lever Raises',
    type: 'reps',
    family: 'Front Lever',
    variant: 'raise',
    order: 1,
    description:
      'Dynamic tuck raises to build front lever strength and scapular control.',
    primaryMuscles: ['Lats', 'Core'],
    secondaryMuscles: ['Rear Delts', 'Forearms'],
    imageUri: '',
    variations: ['fl_raise_adv_tuck', 'fl_raise_straddle', 'fl_raise_full'],
  },
  {
    id: 'fl_raise_adv_tuck',
    name: 'Advanced Tuck Front Lever Raises',
    type: 'reps',
    family: 'Front Lever',
    variant: 'raise',
    order: 2,
    description:
      'Increased difficulty raise to strengthen the advanced tuck lever position.',
    primaryMuscles: ['Lats', 'Core'],
    secondaryMuscles: ['Biceps', 'Forearms'],
    imageUri: '',
    variations: ['fl_raise_tuck', 'fl_raise_straddle', 'fl_raise_full'],
  },
  {
    id: 'fl_raise_straddle',
    name: 'Straddle Front Lever Raises',
    type: 'reps',
    family: 'Front Lever',
    variant: 'raise',
    order: 3,
    description: 'Straddle raises to prepare for full front lever dynamics.',
    primaryMuscles: ['Lats', 'Core', 'Lower Back'],
    secondaryMuscles: ['Glutes'],
    imageUri: '',
    variations: ['fl_raise_tuck', 'fl_raise_adv_tuck', 'fl_raise_full'],
  },
  {
    id: 'fl_raise_full',
    name: 'Full Front Lever Raises',
    type: 'reps',
    family: 'Front Lever',
    variant: 'raise',
    order: 4,
    description: 'Full-body lever raises for advanced athletes.',
    primaryMuscles: ['Lats', 'Lower Back', 'Core'],
    secondaryMuscles: ['Rear Delts', 'Forearms'],
    imageUri: '',
    variations: ['fl_raise_tuck', 'fl_raise_adv_tuck', 'fl_raise_straddle'],
  },

    // =============================
  // FRONT LEVER — NEGATIVES
  // =============================
  {
    id: 'fl_negative_tuck',
    name: 'Tuck Front Lever Negatives',
    type: 'reps',
    family: 'Front Lever',
    variant: 'negative',
    order: 1,
    description:
      'Controlled eccentric lowering from inverted hang or tuck front lever position.',
    primaryMuscles: ['Lats', 'Upper Back', 'Core'],
    secondaryMuscles: ['Biceps', 'Forearms', 'Rear Delts'],
    imageUri: '',
    variations: [
      'fl_negative_adv_tuck',
      'fl_negative_straddle',
      'fl_negative_full',
    ],
  },
  {
    id: 'fl_negative_adv_tuck',
    name: 'Advanced Tuck Front Lever Negatives',
    type: 'reps',
    family: 'Front Lever',
    variant: 'negative',
    order: 2,
    description:
      'Harder eccentric with knees opened, increasing lever arm and tension demands.',
    primaryMuscles: ['Lats', 'Upper Back', 'Core'],
    secondaryMuscles: ['Biceps', 'Rear Delts'],
    imageUri: '',
    variations: [
      'fl_negative_tuck',
      'fl_negative_straddle',
      'fl_negative_full',
    ],
  },
  {
    id: 'fl_negative_straddle',
    name: 'Straddle Front Lever Negatives',
    type: 'reps',
    family: 'Front Lever',
    variant: 'negative',
    order: 3,
    description:
      'Straddle eccentric lowers emphasizing straight-arm control and core tension.',
    primaryMuscles: ['Lats', 'Lower Back', 'Core'],
    secondaryMuscles: ['Rear Delts', 'Glutes'],
    imageUri: '',
    variations: [
      'fl_negative_tuck',
      'fl_negative_adv_tuck',
      'fl_negative_full',
    ],
  },
  {
    id: 'fl_negative_full',
    name: 'Full Front Lever Negatives',
    type: 'reps',
    family: 'Front Lever',
    variant: 'negative',
    order: 4,
    description:
      'Elite eccentric lowering from full front lever position requiring maximal control.',
    primaryMuscles: ['Lats', 'Core', 'Lower Back', 'Glutes'],
    secondaryMuscles: ['Rear Delts', 'Biceps'],
    imageUri: '',
    variations: [
      'fl_negative_tuck',
      'fl_negative_adv_tuck',
      'fl_negative_straddle',
    ],
  },


  // =============================
  // PLANCHE — HOLDS
  // =============================
  {
    id: 'pl_tuck_hold',
    name: 'Tuck Planche Hold',
    type: 'hold',
    family: 'Planche',
    variant: 'hold',
    order: 1,
    description:
      'A foundational static skill emphasizing straight-arm strength and protraction.',
    primaryMuscles: ['Shoulders', 'Chest', 'Core'],
    secondaryMuscles: ['Triceps', 'Forearms'],
    imageUri: '',
    variations: ['pl_adv_tuck_hold', 'pl_straddle_hold', 'pl_full_hold'],
  },
  {
    id: 'pl_adv_tuck_hold',
    name: 'Advanced Tuck Planche Hold',
    type: 'hold',
    family: 'Planche',
    variant: 'hold',
    order: 2,
    description:
      'A harder tuck planche progression with hips elevated behind the hands.',
    primaryMuscles: ['Shoulders', 'Chest', 'Core'],
    secondaryMuscles: ['Triceps'],
    imageUri: '',
    variations: ['pl_tuck_hold', 'pl_straddle_hold', 'pl_full_hold'],
  },
  {
    id: 'pl_straddle_hold',
    name: 'Straddle Planche Hold',
    type: 'hold',
    family: 'Planche',
    variant: 'hold',
    order: 3,
    description:
      'Straddle position reduces leverage but demands intense straight-arm strength.',
    primaryMuscles: ['Shoulders', 'Core', 'Chest'],
    secondaryMuscles: ['Triceps', 'Glutes'],
    imageUri: '',
    variations: ['pl_tuck_hold', 'pl_adv_tuck_hold', 'pl_full_hold'],
  },
  {
    id: 'pl_full_hold',
    name: 'Full Planche Hold',
    type: 'hold',
    family: 'Planche',
    variant: 'hold',
    order: 4,
    description:
      'The elite-level planche with legs fully together and horizontal.',
    primaryMuscles: ['Shoulders', 'Chest', 'Core', 'Glutes'],
    secondaryMuscles: ['Triceps', 'Forearms'],
    imageUri: '',
    variations: ['pl_tuck_hold', 'pl_adv_tuck_hold', 'pl_straddle_hold'],
  },

  // =============================
  // PLANCHE — RAISES
  // =============================
  {
    id: 'pl_raise_tuck',
    name: 'Tuck Planche Raises',
    type: 'reps',
    family: 'Planche',
    variant: 'raise',
    order: 1,
    description:
      'Dynamic tuck raises to build planche pressing and straight-arm power.',
    primaryMuscles: ['Shoulders', 'Chest', 'Core'],
    secondaryMuscles: ['Triceps'],
    imageUri: '',
    variations: ['pl_raise_adv_tuck', 'pl_raise_straddle', 'pl_raise_full'],
  },
  {
    id: 'pl_raise_adv_tuck',
    name: 'Advanced Tuck Planche Raises',
    type: 'reps',
    family: 'Planche',
    variant: 'raise',
    order: 2,
    description:
      'Harder raise variation focusing on protraction and scapular stability.',
    primaryMuscles: ['Shoulders', 'Chest', 'Core'],
    secondaryMuscles: ['Triceps'],
    imageUri: '',
    variations: ['pl_raise_tuck', 'pl_raise_straddle', 'pl_raise_full'],
  },
  {
    id: 'pl_raise_straddle',
    name: 'Straddle Planche Raises',
    type: 'reps',
    family: 'Planche',
    variant: 'raise',
    order: 3,
    description: 'Straddle dynamic raises for advanced planche development.',
    primaryMuscles: ['Shoulders', 'Chest'],
    secondaryMuscles: ['Core', 'Triceps'],
    imageUri: '',
    variations: ['pl_raise_tuck', 'pl_raise_adv_tuck', 'pl_raise_full'],
  },
  {
    id: 'pl_raise_full',
    name: 'Full Planche Raises',
    type: 'reps',
    family: 'Planche',
    variant: 'raise',
    order: 4,
    description: 'Elite dynamic planche movement requiring full-body tension.',
    primaryMuscles: ['Shoulders', 'Chest', 'Core'],
    secondaryMuscles: ['Triceps'],
    imageUri: '',
    variations: ['pl_raise_tuck', 'pl_raise_adv_tuck', 'pl_raise_straddle'],
  },

  // =============================
  // PLANCHE — NEGATIVES
  // =============================
  {
    id: 'pl_negative_tuck',
    name: 'Tuck Planche Negatives',
    type: 'reps',
    family: 'Planche',
    variant: 'negative',
    order: 1,
    description:
      'Controlled lowering through the planche to build full-body bracing strength.',
    primaryMuscles: ['Shoulders', 'Chest', 'Core'],
    secondaryMuscles: ['Triceps'],
    imageUri: '',
    variations: ['pl_negative_adv_tuck', 'pl_negative_straddle', 'pl_negative_full'],
  },
  {
    id: 'pl_negative_adv_tuck',
    name: 'Advanced Tuck Planche Negatives',
    type: 'reps',
    family: 'Planche',
    variant: 'negative',
    order: 2,
    description:
      'Harder variant for building advanced planche eccentric control.',
    primaryMuscles: ['Shoulders', 'Chest'],
    secondaryMuscles: ['Core'],
    imageUri: '',
    variations: ['pl_negative_tuck', 'pl_negative_straddle', 'pl_negative_full'],
  },
  {
    id: 'pl_negative_straddle',
    name: 'Straddle Planche Negatives',
    type: 'reps',
    family: 'Planche',
    variant: 'negative',
    order: 3,
    description:
      'Straddle version of the planche negative for elite progressions.',
    primaryMuscles: ['Shoulders', 'Core'],
    secondaryMuscles: ['Chest', 'Triceps'],
    imageUri: '',
    variations: ['pl_negative_tuck', 'pl_negative_adv_tuck', 'pl_negative_full'],
  },
  {
    id: 'pl_negative_full',
    name: 'Full Planche Negatives',
    type: 'reps',
    family: 'Planche',
    variant: 'negative',
    order: 4,
    description:
      'Ultimate eccentric movement for mastering full planche strength.',
    primaryMuscles: ['Shoulders', 'Chest', 'Core'],
    secondaryMuscles: ['Triceps', 'Glutes'],
    imageUri: '',
    variations: ['pl_negative_tuck', 'pl_negative_adv_tuck', 'pl_negative_straddle'],
  },

  // =============================
  // PULL-UPS (BASE)
  // =============================
  {
    id: 'pullups_normal',
    name: 'Pull-ups',
    type: 'reps',
    family: 'Pull-ups',
    variant: 'other',
    order: 1,
    description: 'Standard overhand pull-up for upper-body pulling strength.',
    primaryMuscles: ['Lats', 'Biceps'],
    secondaryMuscles: ['Rear Delts', 'Forearms'],
    imageUri: '',
    variations: ['pullups_weighted'],
  },
  {
    id: 'pullups_weighted',
    name: 'Weighted Pull-ups',
    type: 'reps',
    family: 'Pull-ups',
    variant: 'other',
    order: 2,
    description: 'Weighted version to build max pulling strength.',
    primaryMuscles: ['Lats', 'Biceps'],
    secondaryMuscles: ['Forearms', 'Upper Back'],
    imageUri: '',
    variations: ['pullups_normal'],
  },

  // =============================
  // MALTESE — HOLDS
  // =============================
  {
    id: 'mal_lean_hold',
    name: 'Maltese Lean Hold',
    type: 'hold',
    family: 'Maltese',
    variant: 'hold',
    order: 1,
    description:
      'Leaning support position with hands wide to build early maltese straight-arm strength.',
    primaryMuscles: ['Chest', 'Shoulders', 'Biceps'],
    secondaryMuscles: ['Forearms', 'Core'],
    imageUri: '',
    variations: ['mal_tuck_hold', 'mal_adv_tuck_hold'],
  },
  {
    id: 'mal_straddle_hold',
    name: 'Straddle Maltese Hold',
    type: 'hold',
    family: 'Maltese',
    variant: 'hold',
    order: 4,
    description:
      'Straddle maltese on p-bars or rings, demanding heavy anterior shoulder and biceps strength.',
    primaryMuscles: ['Chest', 'Shoulders', 'Biceps'],
    secondaryMuscles: ['Core', 'Forearms'],
    imageUri: '',
    variations: ['mal_adv_tuck_hold', 'mal_full_hold'],
  },
  {
    id: 'mal_full_hold',
    name: 'Full Maltese Hold',
    type: 'hold',
    family: 'Maltese',
    variant: 'hold',
    order: 5,
    description:
      'Elite static with body fully extended and hands at waist level, parallel to the floor.',
    primaryMuscles: ['Chest', 'Shoulders', 'Biceps'],
    secondaryMuscles: ['Core', 'Forearms'],
    imageUri: '',
    variations: ['mal_straddle_hold'],
  },

  // =============================
  // STRAIGHT ARM TOUCH / SUPPORT — HOLDS
  // =============================
  {
    id: 'sat_tuck_support',
    name: 'Tuck Straight-Arm Support',
    type: 'hold',
    family: 'Straight Arm Support',
    variant: 'hold',
    order: 1,
    description:
      'Tuck support with locked elbows, focusing on scapular protraction and straight-arm strength.',
    primaryMuscles: ['Shoulders', 'Chest', 'Triceps'],
    secondaryMuscles: ['Core', 'Forearms'],
    imageUri: '',
    variations: ['sat_adv_tuck_support', 'sat_straight_body_support'],
  },
  {
    id: 'sat_straight_body_support',
    name: 'Straight-Arm Touch Support',
    type: 'hold',
    family: 'Straight Arm Support',
    variant: 'hold',
    order: 3,
    description:
      'Feet on floor or low support while shoulders lean forward; used as prep for planche/maltese.',
    primaryMuscles: ['Shoulders', 'Chest'],
    secondaryMuscles: ['Core', 'Triceps'],
    imageUri: '',
    variations: ['sat_tuck_support', 'sat_adv_tuck_support'],
  },

  // =============================
  // P-BAR VICTORIAN — HOLDS
  // =============================
  {
    id: 'vic_tuck_hold',
    name: 'Tuck Victorian Hold (P-bars)',
    type: 'hold',
    family: 'Victorian',
    variant: 'hold',
    order: 1,
    description:
      'Supinated tuck hold on p-bars with hips at bar height, building foundational victorian strength.',
    primaryMuscles: ['Lats', 'Biceps', 'Rear Delts'],
    secondaryMuscles: ['Forearms', 'Core'],
    imageUri: '',
    variations: ['vic_adv_tuck_hold', 'vic_straddle_hold'],
  },
  {
    id: 'vic_adv_tuck_hold',
    name: 'Advanced Tuck Victorian Hold (P-bars)',
    type: 'hold',
    family: 'Victorian',
    variant: 'hold',
    order: 2,
    description:
      'Longer lever tuck victorian with more open hip angle and increased shoulder extension.',
    primaryMuscles: ['Lats', 'Biceps', 'Rear Delts'],
    secondaryMuscles: ['Core', 'Forearms'],
    imageUri: '',
    variations: ['vic_tuck_hold', 'vic_straddle_hold', 'vic_full_hold'],
  },
  {
    id: 'vic_straddle_hold',
    name: 'Straddle Victorian Hold (P-bars)',
    type: 'hold',
    family: 'Victorian',
    variant: 'hold',
    order: 3,
    description:
      'Straddle victorian with body facing up and hips low, demanding huge posterior chain strength.',
    primaryMuscles: ['Lats', 'Rear Delts', 'Lower Back'],
    secondaryMuscles: ['Biceps', 'Core'],
    imageUri: '',
    variations: ['vic_adv_tuck_hold', 'vic_full_hold'],
  },
  {
    id: 'vic_full_hold',
    name: 'Full Victorian Hold (P-bars)',
    type: 'hold',
    family: 'Victorian',
    variant: 'hold',
    order: 4,
    description:
      'Full-body victorian with legs together, parallel to the bars — one of the heaviest statics.',
    primaryMuscles: ['Lats', 'Rear Delts', 'Lower Back'],
    secondaryMuscles: ['Biceps', 'Core', 'Glutes'],
    imageUri: '',
    variations: ['vic_straddle_hold'],
  },

    // =============================
  // MALTESE — PRESSES
  // =============================
  {
    id: 'maltese_press_straddle',
    name: 'Straddle Maltese Press',
    type: 'reps',
    family: 'Maltese',
    variant: 'raise',
    order: 1,
    description:
      'Press from support down into a straddle maltese position on rings or p-bars, focusing on straight-arm strength.',
    primaryMuscles: ['Chest', 'Shoulders', 'Biceps', 'Core'],
    secondaryMuscles: ['Forearms', 'Lats'],
    imageUri: '',
    variations: ['maltese_press_full'],
  },
  {
    id: 'maltese_press_full',
    name: 'Full Maltese Press',
    type: 'reps',
    family: 'Maltese',
    variant: 'raise',
    order: 2,
    description:
      'Full maltese press with legs together, demanding maximal straight-arm and chest strength.',
    primaryMuscles: ['Chest', 'Shoulders', 'Core'],
    secondaryMuscles: ['Biceps', 'Forearms', 'Lats'],
    imageUri: '',
    variations: ['maltese_press_straddle'],
  },

    // =============================
  // MALTESE — NEGATIVES
  // =============================
  {
    id: 'mal_negative_straddle',
    name: 'Straddle Maltese Negatives',
    type: 'reps',
    family: 'Maltese',
    variant: 'negative',
    order: 3,
    description:
      'Controlled eccentric lowering into a straddle maltese position, emphasizing extreme straight-arm strength and shoulder extension.',
    primaryMuscles: ['Chest', 'Shoulders', 'Biceps', 'Core'],
    secondaryMuscles: ['Forearms', 'Lats'],
    imageUri: '',
    variations: [
      'mal_negative_full',
    ],
  },
  {
    id: 'mal_negative_full',
    name: 'Full Maltese Negatives',
    type: 'reps',
    family: 'Maltese',
    variant: 'negative',
    order: 4,
    description:
      'Elite-level eccentric lowering into full maltese with maximal shoulder stress and straight-arm loading.',
    primaryMuscles: ['Chest', 'Shoulders', 'Biceps', 'Core'],
    secondaryMuscles: ['Forearms', 'Lats'],
    imageUri: '',
    variations: [
      'mal_negative_straddle',
    ],
  },


  // =============================
  // STRAIGHT ARM TOUCH (SAT) — FULL
  // =============================
  {
    id: 'sat_press_full',
    name: 'Full SAT Press',
    type: 'reps',
    family: 'Straight Arm Touch',
    variant: 'raise',
    order: 1,
    description:
      'Straight-arm touch press from support into full SAT position, emphasizing scapular control and hollow body.',
    primaryMuscles: ['Shoulders', 'Chest', 'Core'],
    secondaryMuscles: ['Triceps', 'Lats'],
    imageUri: '',
    variations: ['sat_negative_full'],
  },
  {
    id: 'sat_negative_full',
    name: 'Full SAT Negative',
    type: 'reps',
    family: 'Straight Arm Touch',
    variant: 'negative',
    order: 2,
    description:
      'Slow eccentric from full SAT back to support to build control and time under tension.',
    primaryMuscles: ['Shoulders', 'Chest', 'Core'],
    secondaryMuscles: ['Triceps', 'Lats'],
    imageUri: '',
    variations: ['sat_press_full'],
  },

  // =============================
  // VICTORIAN — FULL
  // =============================
  {
    id: 'victorian_raise_full',
    name: 'Full Victorian Raise',
    type: 'reps',
    family: 'Victorian',
    variant: 'raise',
    order: 1,
    description:
      'Dynamic raise from hang or low position up into full victorian on p-bars or rings.',
    primaryMuscles: ['Chest', 'Shoulders', 'Lats', 'Core'],
    secondaryMuscles: ['Biceps', 'Forearms'],
    imageUri: '',
    variations: ['victorian_negative_full'],
  },
  {
    id: 'victorian_negative_full',
    name: 'Full Victorian Negative',
    type: 'reps',
    family: 'Victorian',
    variant: 'negative',
    order: 2,
    description:
      'Controlled eccentric lowering from full victorian to build extreme straight-arm posterior chain strength.',
    primaryMuscles: ['Chest', 'Shoulders', 'Lats', 'Core'],
    secondaryMuscles: ['Biceps', 'Forearms'],
    imageUri: '',
    variations: ['victorian_raise_full'],
  },
    // =============================
  // PUSH-UPS — BEGINNER
  // =============================
  {
    id: 'pushup_knee',
    name: 'Knee Push-ups',
    type: 'reps',
    family: 'Push-ups',
    variant: 'other',
    order: 1,
    description: 'Beginner push-up variation to build pressing strength.',
    primaryMuscles: ['Chest', 'Triceps', 'Shoulders'],
    secondaryMuscles: ['Core'],
    imageUri: '',
    variations: ['pushup_standard'],
  },
  {
    id: 'pushup_standard',
    name: 'Push-ups',
    type: 'reps',
    family: 'Push-ups',
    variant: 'other',
    order: 2,
    description: 'Standard push-up with full body tension.',
    primaryMuscles: ['Chest', 'Triceps', 'Shoulders'],
    secondaryMuscles: ['Core'],
    imageUri: '',
    variations: ['pushup_knee', 'pushup_decline'],
  },
  {
    id: 'pushup_decline',
    name: 'Decline Push-ups',
    type: 'reps',
    family: 'Push-ups',
    variant: 'other',
    order: 3,
    description: 'Feet elevated push-ups increasing shoulder load.',
    primaryMuscles: ['Shoulders', 'Chest'],
    secondaryMuscles: ['Triceps', 'Core'],
    imageUri: '',
    variations: ['pushup_standard'],
  },

    // =============================
  // PULLING — BEGINNER
  // =============================
  {
    id: 'dead_hang',
    name: 'Dead Hang',
    type: 'hold',
    family: 'Pull-ups',
    variant: 'other',
    order: 0,
    description: 'Grip and scapular conditioning for pull-ups.',
    primaryMuscles: ['Forearms', 'Shoulders'],
    secondaryMuscles: ['Lats'],
    imageUri: '',
    variations: ['scap_pullups'],
  },
  {
    id: 'scap_pullups',
    name: 'Scapular Pull-ups',
    type: 'reps',
    family: 'Pull-ups',
    variant: 'other',
    order: 1,
    description: 'Shoulder blade retraction without elbow bend.',
    primaryMuscles: ['Lats', 'Upper Back'],
    secondaryMuscles: ['Forearms'],
    imageUri: '',
    variations: ['dead_hang', 'assisted_pullups'],
  },
  {
    id: 'assisted_pullups',
    name: 'Assisted Pull-ups',
    type: 'reps',
    family: 'Pull-ups',
    variant: 'other',
    order: 2,
    description: 'Band-assisted pull-ups to build base pulling strength.',
    primaryMuscles: ['Lats', 'Biceps'],
    secondaryMuscles: ['Forearms'],
    imageUri: '',
    variations: ['scap_pullups', 'pullups_normal'],
  },
  // =============================
  // DIPS — BEGINNER
  // =============================
  {
    id: 'bench_dips',
    name: 'Bench Dips',
    type: 'reps',
    family: 'Dips',
    variant: 'other',
    order: 1,
    description: 'Beginner dip variation using feet support.',
    primaryMuscles: ['Triceps', 'Chest'],
    secondaryMuscles: ['Shoulders'],
    imageUri: '',
    variations: ['assisted_dips'],
  },
  {
    id: 'assisted_dips',
    name: 'Assisted Dips',
    type: 'reps',
    family: 'Dips',
    variant: 'other',
    order: 2,
    description: 'Band-assisted dips to build pressing depth strength.',
    primaryMuscles: ['Chest', 'Triceps'],
    secondaryMuscles: ['Shoulders'],
    imageUri: '',
    variations: ['bench_dips', 'dips_full'],
  },
  {
    id: 'dips_full',
    name: 'Dips',
    type: 'reps',
    family: 'Dips',
    variant: 'other',
    order: 3,
    description: 'Full range bar/ring dips.',
    primaryMuscles: ['Chest', 'Triceps', 'Shoulders'],
    secondaryMuscles: ['Core'],
    imageUri: '',
    variations: ['assisted_dips'],
  },
  // =============================
  // CORE — BEGINNER
  // =============================
  {
    id: 'hollow_hold',
    name: 'Hollow Body Hold',
    type: 'hold',
    family: 'Core',
    variant: 'other',
    order: 1,
    description: 'Foundational body tension drill for all statics.',
    primaryMuscles: ['Core'],
    secondaryMuscles: ['Hip Flexors'],
    imageUri: '',
    variations: ['hollow_rocks'],
  },
  {
    id: 'hollow_rocks',
    name: 'Hollow Rocks',
    type: 'reps',
    family: 'Core',
    variant: 'other',
    order: 2,
    description: 'Dynamic hollow body tension drill.',
    primaryMuscles: ['Core'],
    secondaryMuscles: ['Hip Flexors'],
    imageUri: '',
    variations: ['hollow_hold'],
  },
    // =============================
  // PLANCHE — BEGINNER SUPPORT
  // =============================
  // {
  //   id: 'planche_lean',
  //   name: 'Planche Leans',
  //   type: 'hold',
  //   family: 'Planche',
  //   variant: 'support',
  //   order: 0,
  //   description: 'Body lean to build shoulder strength for planche.',
  //   primaryMuscles: ['Shoulders', 'Chest', 'Core'],
  //   secondaryMuscles: ['Triceps'],
  //   imageUri: '',
  //   variations: ['pl_tuck_hold'],
  // },
  // {
  //   id: 'pseudo_pushups',
  //   name: 'Pseudo Push-ups',
  //   type: 'reps',
  //   family: 'Planche',
  //   variant: 'support',
  //   order: 1,
  //   description: 'Forward-leaning push-ups emphasizing shoulder load.',
  //   primaryMuscles: ['Shoulders', 'Chest'],
  //   secondaryMuscles: ['Triceps', 'Core'],
  //   imageUri: '',
  //   variations: ['planche_lean'],
  // },



];


