// src/data/routines.ts
import { Weekday, Routine } from '../types/training';
import { SKILLS } from './skillsData';

// Extend Routine with template info
export type RoutineTemplate = Routine & {
  days: Weekday[];
  skillIds: string[];
  isActive: boolean;
};

export const ROUTINES: RoutineTemplate[] = [
  {
    id: 'front_lever_template',
    name: 'Front Lever',
    color: '#2D9CDB',
    days: ['Mon', 'Thu'],
    isActive: true,
    skillIds: [
      'front_lever_hold',
      'front_lever_assisted',
      'front_lever_negative',
      'advanced_tuck_pulls',
      'straight_arm_pulldown',
      'pullups',
    ].filter(id => SKILLS.some(s => s.id === id)),
  },
  {
    id: 'planche_template',
    name: 'Planche Push',
    color: '#F2994A',
    days: ['Tue', 'Sat'],
    isActive: true,
    skillIds: [
      'planche_tuck',
      'planche_lean',
      'pseudo_pushups',
      'handstand_hold',
      'dips',
    ].filter(id => SKILLS.some(s => s.id === id)),
  },
];