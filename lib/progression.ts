import { WorkoutLog, ProgressionSuggestion } from './types';

export const shouldIncreaseLoad = (
  currentLog: WorkoutLog,
  lastLog: WorkoutLog
): boolean => {
  if (!currentLog.completed) {
    return false;
  }

  // Check if performance improved or maintained at high level
  const repsImproved = currentLog.reps > lastLog.reps;
  const setsImproved = currentLog.sets > lastLog.sets;
  const sameWeight = currentLog.weight === lastLog.weight;

  return currentLog.completed && (repsImproved || setsImproved || sameWeight);
};

export const getProgressionSuggestion = (
  currentLog: WorkoutLog,
  previousLog?: WorkoutLog
): ProgressionSuggestion => {
  // If workout wasn't completed, suggest maintaining
  if (!currentLog.completed) {
    return {
      type: 'maintain',
      description: 'Focus on completing all sets before increasing difficulty',
    };
  }

  const { reps, sets, weight } = currentLog;

  // Progressive overload logic
  // 1. If reps < 12, increase reps
  if (reps < 12) {
    return {
      type: 'reps',
      suggestedReps: reps + 1,
      suggestedSets: sets,
      suggestedWeight: weight,
      description: `Try ${reps + 1} reps × ${sets} sets${weight ? ` at ${weight} kg` : ''}`,
    };
  }

  // 2. If reps >= 12 and sets < 4, increase sets
  if (reps >= 12 && sets < 4) {
    return {
      type: 'sets',
      suggestedReps: reps,
      suggestedSets: sets + 1,
      suggestedWeight: weight,
      description: `Try ${reps} reps × ${sets + 1} sets${weight ? ` at ${weight} kg` : ''}`,
    };
  }

  // 3. If reps >= 12 and sets >= 4, increase weight (if applicable) or reset to lower reps
  if (weight !== undefined) {
    const weightIncrease = weight < 20 ? 2.5 : 5; // Smaller increments for lighter weights
    return {
      type: 'weight',
      suggestedReps: 8, // Reset reps when increasing weight
      suggestedSets: sets,
      suggestedWeight: weight + weightIncrease,
      description: `Increase weight to ${weight + weightIncrease} kg and do 8 reps × ${sets} sets`,
    };
  }

  // For bodyweight exercises at high volume, suggest maintaining or adding difficulty
  return {
    type: 'maintain',
    suggestedReps: reps,
    suggestedSets: sets,
    description: 'Great work! Consider adding weight or trying a harder variation',
  };
};

export const calculateProgression = (logs: WorkoutLog[]): {
  totalVolume: number;
  averageReps: number;
  averageSets: number;
  totalWorkouts: number;
} => {
  if (logs.length === 0) {
    return {
      totalVolume: 0,
      averageReps: 0,
      averageSets: 0,
      totalWorkouts: 0,
    };
  }

  const totalVolume = logs.reduce((sum, log) => {
    const volume = log.reps * log.sets * (log.weight || 1);
    return sum + volume;
  }, 0);

  const totalReps = logs.reduce((sum, log) => sum + log.reps, 0);
  const totalSets = logs.reduce((sum, log) => sum + log.sets, 0);

  return {
    totalVolume,
    averageReps: totalReps / logs.length,
    averageSets: totalSets / logs.length,
    totalWorkouts: logs.length,
  };
};

export const getPersonalBest = (logs: WorkoutLog[]): WorkoutLog | null => {
  if (logs.length === 0) return null;

  return logs.reduce((best, current) => {
    const currentVolume = current.reps * current.sets * (current.weight || 1);
    const bestVolume = best.reps * best.sets * (best.weight || 1);

    return currentVolume > bestVolume ? current : best;
  });
};
