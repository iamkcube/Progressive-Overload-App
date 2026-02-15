import { Exercise, WorkoutLog } from './types';

const EXERCISES_KEY = 'exercises';
const WORKOUT_LOGS_KEY = 'workoutLogs';

export const saveExercise = (exercise: Exercise): void => {
  const exercises = getExercises();
  const existingIndex = exercises.findIndex(e => e.id === exercise.id);
  
  if (existingIndex >= 0) {
    exercises[existingIndex] = exercise;
  } else {
    exercises.push(exercise);
  }
  
  localStorage.setItem(EXERCISES_KEY, JSON.stringify(exercises));
};

export const getExercises = (): Exercise[] => {
  const data = localStorage.getItem(EXERCISES_KEY);
  return data ? JSON.parse(data) : [];
};

export const deleteExercise = (id: string): void => {
  const exercises = getExercises().filter(e => e.id !== id);
  localStorage.setItem(EXERCISES_KEY, JSON.stringify(exercises));
};

export const saveWorkoutLog = (log: WorkoutLog): void => {
  const logs = getWorkoutLogs();
  const existingIndex = logs.findIndex(l => l.id === log.id);
  
  if (existingIndex >= 0) {
    logs[existingIndex] = log;
  } else {
    logs.push(log);
  }
  
  localStorage.setItem(WORKOUT_LOGS_KEY, JSON.stringify(logs));
};

export const getWorkoutLogs = (): WorkoutLog[] => {
  const data = localStorage.getItem(WORKOUT_LOGS_KEY);
  return data ? JSON.parse(data) : [];
};

export const getWorkoutLogsByExercise = (exerciseId: string): WorkoutLog[] => {
  return getWorkoutLogs()
    .filter(log => log.exerciseId === exerciseId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const getRecentWorkoutLogs = (days: number = 7): WorkoutLog[] => {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - days);
  
  return getWorkoutLogs()
    .filter(log => new Date(log.date) >= cutoffDate)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const deleteWorkoutLog = (id: string): void => {
  const logs = getWorkoutLogs().filter(l => l.id !== id);
  localStorage.setItem(WORKOUT_LOGS_KEY, JSON.stringify(logs));
};

export const getTodayWorkouts = (): WorkoutLog[] => {
  const today = new Date().toISOString().split('T')[0];
  return getWorkoutLogs().filter(log => log.date.startsWith(today));
};
