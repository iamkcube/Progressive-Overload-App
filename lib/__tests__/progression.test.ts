import { calculateProgression, shouldIncreaseLoad, getProgressionSuggestion } from '../progression';
import { WorkoutLog } from '../types';

describe('Progression Calculator', () => {
  describe('shouldIncreaseLoad', () => {
    it('should suggest increase when all sets completed successfully', () => {
      const currentLog: WorkoutLog = {
        id: '1',
        exerciseId: 'ex1',
        exerciseName: 'Dumbbell Curl',
        reps: 10,
        sets: 3,
        weight: 15,
        date: new Date().toISOString(),
        completed: true,
      };

      const result = shouldIncreaseLoad(currentLog, currentLog);

      expect(result).toBe(true);
    });

    it('should not suggest increase when workout not completed', () => {
      const currentLog: WorkoutLog = {
        id: '1',
        exerciseId: 'ex1',
        exerciseName: 'Dumbbell Curl',
        reps: 10,
        sets: 3,
        weight: 15,
        date: new Date().toISOString(),
        completed: false,
      };

      const result = shouldIncreaseLoad(currentLog, currentLog);

      expect(result).toBe(false);
    });

    it('should suggest increase when reps increased from last workout', () => {
      const lastLog: WorkoutLog = {
        id: '1',
        exerciseId: 'ex1',
        exerciseName: 'Dumbbell Curl',
        reps: 8,
        sets: 3,
        weight: 15,
        date: new Date(Date.now() - 86400000).toISOString(),
        completed: true,
      };

      const currentLog: WorkoutLog = {
        id: '2',
        exerciseId: 'ex1',
        exerciseName: 'Dumbbell Curl',
        reps: 10,
        sets: 3,
        weight: 15,
        date: new Date().toISOString(),
        completed: true,
      };

      const result = shouldIncreaseLoad(currentLog, lastLog);

      expect(result).toBe(true);
    });
  });

  describe('getProgressionSuggestion', () => {
    it('should suggest increasing reps when possible', () => {
      const currentLog: WorkoutLog = {
        id: '1',
        exerciseId: 'ex1',
        exerciseName: 'Dumbbell Curl',
        reps: 8,
        sets: 3,
        weight: 15,
        date: new Date().toISOString(),
        completed: true,
      };

      const suggestion = getProgressionSuggestion(currentLog);

      expect(suggestion.type).toBe('reps');
      expect(suggestion.suggestedReps).toBe(9);
      expect(suggestion.description).toContain('9 reps');
    });

    it('should suggest increasing sets when reps are high', () => {
      const currentLog: WorkoutLog = {
        id: '1',
        exerciseId: 'ex1',
        exerciseName: 'Dumbbell Curl',
        reps: 12,
        sets: 3,
        weight: 15,
        date: new Date().toISOString(),
        completed: true,
      };

      const suggestion = getProgressionSuggestion(currentLog);

      expect(suggestion.type).toBe('sets');
      expect(suggestion.suggestedSets).toBe(4);
    });

    it('should suggest increasing weight when reps and sets are high', () => {
      const currentLog: WorkoutLog = {
        id: '1',
        exerciseId: 'ex1',
        exerciseName: 'Dumbbell Curl',
        reps: 12,
        sets: 4,
        weight: 15,
        date: new Date().toISOString(),
        completed: true,
      };

      const suggestion = getProgressionSuggestion(currentLog);

      expect(suggestion.type).toBe('weight');
      expect(suggestion.suggestedWeight).toBeGreaterThan(15);
    });

    it('should suggest maintaining when workout not completed', () => {
      const currentLog: WorkoutLog = {
        id: '1',
        exerciseId: 'ex1',
        exerciseName: 'Dumbbell Curl',
        reps: 8,
        sets: 3,
        weight: 15,
        date: new Date().toISOString(),
        completed: false,
      };

      const suggestion = getProgressionSuggestion(currentLog);

      expect(suggestion.type).toBe('maintain');
    });

    it('should handle bodyweight exercises without weight', () => {
      const currentLog: WorkoutLog = {
        id: '1',
        exerciseId: 'ex1',
        exerciseName: 'Pushups',
        reps: 15,
        sets: 3,
        date: new Date().toISOString(),
        completed: true,
      };

      const suggestion = getProgressionSuggestion(currentLog);

      expect(suggestion.type).toBe('reps');
      expect(suggestion.suggestedWeight).toBeUndefined();
    });
  });

  describe('calculateProgression', () => {
    it('should calculate total volume correctly', () => {
      const logs: WorkoutLog[] = [
        {
          id: '1',
          exerciseId: 'ex1',
          exerciseName: 'Dumbbell Curl',
          reps: 10,
          sets: 3,
          weight: 15,
          date: new Date().toISOString(),
          completed: true,
        },
      ];

      const progression = calculateProgression(logs);

      expect(progression.totalVolume).toBe(450); // 10 * 3 * 15
    });

    it('should calculate bodyweight volume correctly', () => {
      const logs: WorkoutLog[] = [
        {
          id: '1',
          exerciseId: 'ex1',
          exerciseName: 'Pushups',
          reps: 20,
          sets: 3,
          date: new Date().toISOString(),
          completed: true,
        },
      ];

      const progression = calculateProgression(logs);

      expect(progression.totalVolume).toBe(60); // 20 * 3
    });
  });
});
