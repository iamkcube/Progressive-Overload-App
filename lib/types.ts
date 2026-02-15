export interface Exercise {
  id: string;
  name: string;
  type: 'weighted' | 'bodyweight';
  createdAt: string;
}

export interface WorkoutLog {
  id: string;
  exerciseId: string;
  exerciseName: string;
  reps: number;
  sets: number;
  weight?: number;
  date: string;
  completed: boolean;
}

export interface ProgressRecord {
  exerciseId: string;
  personalBest: {
    reps: number;
    sets: number;
    weight?: number;
    date: string;
  };
  lastPerformance: {
    reps: number;
    sets: number;
    weight?: number;
    date: string;
  };
}

export interface ProgressionSuggestion {
  type: 'reps' | 'sets' | 'weight' | 'maintain';
  description: string;
  suggestedReps?: number;
  suggestedSets?: number;
  suggestedWeight?: number;
}
