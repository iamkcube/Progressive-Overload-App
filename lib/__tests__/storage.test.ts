import { 
  saveExercise, 
  getExercises, 
  saveWorkoutLog, 
  getWorkoutLogs,
  getWorkoutLogsByExercise,
  deleteWorkoutLog 
} from '../storage';
import { Exercise, WorkoutLog } from '../types';

describe('Storage Utilities', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });

  describe('Exercise Management', () => {
    it('should save an exercise to localStorage', () => {
      const exercise: Exercise = {
        id: '1',
        name: 'Dumbbell Curl',
        type: 'weighted',
        createdAt: new Date().toISOString(),
      };

      saveExercise(exercise);

      expect(localStorage.setItem).toHaveBeenCalled();
      const savedData = JSON.parse((localStorage.setItem as jest.Mock).mock.calls[0][1]);
      expect(savedData).toContainEqual(exercise);
    });

    it('should retrieve all exercises from localStorage', () => {
      const exercises: Exercise[] = [
        { id: '1', name: 'Dumbbell Curl', type: 'weighted', createdAt: new Date().toISOString() },
        { id: '2', name: 'Pushups', type: 'bodyweight', createdAt: new Date().toISOString() },
      ];

      (localStorage.getItem as jest.Mock).mockReturnValue(JSON.stringify(exercises));

      const result = getExercises();

      expect(result).toEqual(exercises);
    });

    it('should return empty array when no exercises exist', () => {
      (localStorage.getItem as jest.Mock).mockReturnValue(null);

      const result = getExercises();

      expect(result).toEqual([]);
    });
  });

  describe('Workout Log Management', () => {
    it('should save a workout log', () => {
      const log: WorkoutLog = {
        id: '1',
        exerciseId: 'ex1',
        exerciseName: 'Dumbbell Curl',
        reps: 10,
        sets: 3,
        weight: 15,
        date: new Date().toISOString(),
        completed: true,
      };

      saveWorkoutLog(log);

      expect(localStorage.setItem).toHaveBeenCalled();
      const savedData = JSON.parse((localStorage.setItem as jest.Mock).mock.calls[0][1]);
      expect(savedData).toContainEqual(log);
    });

    it('should retrieve all workout logs', () => {
      const logs: WorkoutLog[] = [
        {
          id: '1',
          exerciseId: 'ex1',
          exerciseName: 'Dumbbell Curl',
          reps: 10,
          sets: 3,
          date: new Date().toISOString(),
          completed: true,
        },
      ];

      (localStorage.getItem as jest.Mock).mockReturnValue(JSON.stringify(logs));

      const result = getWorkoutLogs();

      expect(result).toEqual(logs);
    });

    it('should filter workout logs by exercise', () => {
      const logs: WorkoutLog[] = [
        {
          id: '1',
          exerciseId: 'ex1',
          exerciseName: 'Dumbbell Curl',
          reps: 10,
          sets: 3,
          date: new Date().toISOString(),
          completed: true,
        },
        {
          id: '2',
          exerciseId: 'ex2',
          exerciseName: 'Pushups',
          reps: 20,
          sets: 3,
          date: new Date().toISOString(),
          completed: true,
        },
      ];

      (localStorage.getItem as jest.Mock).mockReturnValue(JSON.stringify(logs));

      const result = getWorkoutLogsByExercise('ex1');

      expect(result).toHaveLength(1);
      expect(result[0].exerciseId).toBe('ex1');
    });

    it('should delete a workout log', () => {
      const logs: WorkoutLog[] = [
        {
          id: '1',
          exerciseId: 'ex1',
          exerciseName: 'Dumbbell Curl',
          reps: 10,
          sets: 3,
          date: new Date().toISOString(),
          completed: true,
        },
        {
          id: '2',
          exerciseId: 'ex2',
          exerciseName: 'Pushups',
          reps: 20,
          sets: 3,
          date: new Date().toISOString(),
          completed: true,
        },
      ];

      (localStorage.getItem as jest.Mock).mockReturnValue(JSON.stringify(logs));

      deleteWorkoutLog('1');

      const savedData = JSON.parse((localStorage.setItem as jest.Mock).mock.calls[0][1]);
      expect(savedData).toHaveLength(1);
      expect(savedData[0].id).toBe('2');
    });
  });
});
