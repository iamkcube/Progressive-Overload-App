import { Exercise } from './types';

export const defaultExercises: Exercise[] = [
  {
    id: 'default-1',
    name: 'Dumbbell Curl',
    type: 'weighted',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'default-2',
    name: 'Shoulder Press',
    type: 'weighted',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'default-3',
    name: 'Pushups',
    type: 'bodyweight',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'default-4',
    name: 'Squats',
    type: 'bodyweight',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'default-5',
    name: 'Lunges',
    type: 'bodyweight',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'default-6',
    name: 'Bench Press',
    type: 'weighted',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'default-7',
    name: 'Deadlift',
    type: 'weighted',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'default-8',
    name: 'Pull-ups',
    type: 'bodyweight',
    createdAt: new Date().toISOString(),
  },
];

export const initializeDefaultExercises = (): void => {
  const stored = localStorage.getItem('exercises');
  if (!stored) {
    localStorage.setItem('exercises', JSON.stringify(defaultExercises));
  }
};
