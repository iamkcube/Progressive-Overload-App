'use client';

import { useState, useEffect } from 'react';
import { Exercise, WorkoutLog } from '@/lib/types';
import { getWorkoutLogsByExercise } from '@/lib/storage';
import { getProgressionSuggestion } from '@/lib/progression';

interface LogWorkoutModalProps {
  exercise: Exercise;
  onSave: (log: WorkoutLog) => void;
  onClose: () => void;
}

export function LogWorkoutModal({ exercise, onSave, onClose }: LogWorkoutModalProps) {
  const [reps, setReps] = useState<number>(10);
  const [sets, setSets] = useState<number>(3);
  const [weight, setWeight] = useState<number | undefined>(undefined);

  useEffect(() => {
    // Pre-fill with suggestion from last workout
    const logs = getWorkoutLogsByExercise(exercise.id);
    if (logs.length > 0) {
      const suggestion = getProgressionSuggestion(logs[0]);
      if (suggestion.suggestedReps) setReps(suggestion.suggestedReps);
      if (suggestion.suggestedSets) setSets(suggestion.suggestedSets);
      if (suggestion.suggestedWeight) setWeight(suggestion.suggestedWeight);
    } else if (exercise.type === 'weighted') {
      setWeight(10); // Default weight for new weighted exercises
    }
  }, [exercise]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const log: WorkoutLog = {
      id: `log-${Date.now()}`,
      exerciseId: exercise.id,
      exerciseName: exercise.name,
      reps,
      sets,
      weight: exercise.type === 'weighted' ? weight : undefined,
      date: new Date().toISOString(),
      completed: true,
    };

    onSave(log);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="card p-6 max-w-md w-full animate-scale-in">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-800" style={{ fontFamily: 'var(--font-outfit)' }}>
            Log Workout
          </h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-2xl transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="mb-4">
          <h3 className="text-lg font-semibold text-slate-700 mb-2">{exercise.name}</h3>
          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full capitalize">
            {exercise.type}
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Reps per set
            </label>
            <input
              type="number"
              min="1"
              max="100"
              value={reps}
              onChange={(e) => setReps(parseInt(e.target.value) || 1)}
              className="input-field"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Number of sets
            </label>
            <input
              type="number"
              min="1"
              max="20"
              value={sets}
              onChange={(e) => setSets(parseInt(e.target.value) || 1)}
              className="input-field"
              required
            />
          </div>

          {exercise.type === 'weighted' && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Weight (kg)
              </label>
              <input
                type="number"
                min="0"
                step="0.5"
                value={weight || ''}
                onChange={(e) => setWeight(parseFloat(e.target.value) || undefined)}
                className="input-field"
                placeholder="Enter weight"
              />
            </div>
          )}

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
            <p className="text-sm text-slate-700">
              <span className="font-semibold">Total volume: </span>
              {reps} × {sets} = {reps * sets} reps
              {weight && ` (${reps * sets * weight} kg total)`}
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary flex-1"
            >
              Save Workout
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
