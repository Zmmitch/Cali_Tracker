// // data/routinesData.ts
// import { Routine, RoutineExercise, Weekday } from '../types/training';

// // Helper to make IDs a bit nicer
// const makeId = (prefix: string) =>
//   `${prefix}_${Math.random().toString(36).slice(2, 8)}`;

// // In a real app these will come from Firestore or an API.
// // For now, they're just in-memory examples based on your sheet vibe.

// export const ALL_DAYS: Weekday[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// // Example routines
// export const routines: Routine[] = [
//   {
//     id: 'routine_skills_type_a',
//     name: 'Skills Routine Type A',
//     color: '#F4A623', // orange-ish like your sheet header
//     days: ['Mon', 'Thu'],
//     isActive: true,
//   },
//   {
//     id: 'routine_skills_type_b',
//     name: 'Skills Routine Type B',
//     color: '#4AA3FF', // blue
//     days: ['Tue', 'Fri'],
//     isActive: true,
//   },
//   {
//     id: 'routine_conditioning_elements',
//     name: 'Conditioning for Elements',
//     color: '#24C1A0', // teal
//     days: ['Sat'],
//     isActive: true,
//   },
// ];

// // Example routine exercises
// // NOTE: skillId values need to match Skill IDs you define (we'll wire that next)
// export const routineExercises: RoutineExercise[] = [
//   // --- Skills Routine Type A ---
//   {
//     id: makeId('re'),
//     routineId: 'routine_skills_type_a',
//     skillId: 'straddle_planche_hold',
//     order: 1,
//     setsPlanned: '2 / 4',
//     goalText: '2–3 seconds better form each week',
//     coachNotes: 'Focus on protraction and lean, not ego.',
//   },
//   {
//     id: makeId('re'),
//     routineId: 'routine_skills_type_a',
//     skillId: 'hs_to_straddle_negative',
//     order: 2,
//     setsPlanned: '2',
//     goalText: 'Control descent + clean straddle entry.',
//   },
//   {
//     id: makeId('re'),
//     routineId: 'routine_skills_type_a',
//     skillId: 'front_lever_hold',
//     order: 3,
//     setsPlanned: '2 / 3',
//     goalText: 'Increase time while maintaining hollow.',
//   },

//   // --- Skills Routine Type B ---
//   {
//     id: makeId('re'),
//     routineId: 'routine_skills_type_b',
//     skillId: 'tuck_planche_hold',
//     order: 1,
//     setsPlanned: '3',
//     goalText: 'Accumulate quality time under tension.',
//   },
//   {
//     id: makeId('re'),
//     routineId: 'routine_skills_type_b',
//     skillId: 'front_lever_pulls',
//     order: 2,
//     setsPlanned: '3–4',
//     goalText: 'Smooth pulls, no jerks.',
//   },

//   // --- Conditioning for Elements ---
//   {
//     id: makeId('re'),
//     routineId: 'routine_conditioning_elements',
//     skillId: 'pullups',
//     order: 1,
//     setsPlanned: '4 x 6–10',
//     goalText: 'Even tempo, full ROM.',
//   },
//   {
//     id: makeId('re'),
//     routineId: 'routine_conditioning_elements',
//     skillId: 'dips',
//     order: 2,
//     setsPlanned: '4 x 8–12',
//     goalText: 'Lockout + stable shoulders.',
//   },
//   {
//     id: makeId('re'),
//     routineId: 'routine_conditioning_elements',
//     skillId: 'pike_leg_raises',
//     order: 3,
//     setsPlanned: '3 x 10–15',
//     goalText: 'Compression + no swinging.',
//   },
// ];
