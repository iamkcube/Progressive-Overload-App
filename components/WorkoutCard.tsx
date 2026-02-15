'use client';

import { Exercise, WorkoutLog, ProgressionSuggestion } from '@/lib/types';

interface WorkoutCardProps {
  exercise: Exercise;
  lastLog?: WorkoutLog;
  suggestion?: ProgressionSuggestion | null;
  onLog: () => void;
}

export function WorkoutCard({ exercise, lastLog, suggestion, onLog }: WorkoutCardProps) {
  return (
    <div className="card p-5 hover:shadow-xl transition-all duration-200 cursor-pointer group" onClick={onLog}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-slate-800 text-lg group-hover:text-blue-600 transition-colors">
            {exercise.name}
          </h3>
          <p className="text-xs text-slate-500 capitalize">{exercise.type}</p>
        </div>
        <span className="text-2xl group-hover:scale-110 transition-transform">
          {exercise.type === 'weighted' ? '🏋️' : '💪'}
        </span>
      </div>

      {lastLog && (
        <div className="bg-slate-50 rounded-lg p-3 mb-3">
          <p className="text-xs text-slate-500 mb-1">Last workout:</p>
          <p className="text-sm font-medium text-slate-700">
            {lastLog.reps} reps × {lastLog.sets} sets
            {lastLog.weight && ` @ ${lastLog.weight} kg`}
          </p>
        </div>
      )}

      {suggestion && suggestion.type !== 'maintain' && (
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-lg p-3">
          <p className="text-xs text-blue-600 font-semibold mb-1">💡 Next Goal</p>
          <p className="text-sm text-slate-700">{suggestion.description}</p>
        </div>
      )}

      {!lastLog && (
        <div className="text-center py-3">
          <p className="text-sm text-slate-500">Tap to log first workout</p>
        </div>
      )}
    </div>
  );
}
