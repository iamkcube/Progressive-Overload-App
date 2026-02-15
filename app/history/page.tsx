'use client';

import { useEffect, useState } from 'react';
import { WorkoutLog } from '@/lib/types';
import { getWorkoutLogs, deleteWorkoutLog } from '@/lib/storage';
import { format, parseISO } from 'date-fns';

export default function History() {
  const [workoutLogs, setWorkoutLogs] = useState<WorkoutLog[]>([]);
  const [groupedLogs, setGroupedLogs] = useState<Record<string, WorkoutLog[]>>({});

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = () => {
    const logs = getWorkoutLogs();
    setWorkoutLogs(logs);

    // Group by date
    const grouped = logs.reduce((acc, log) => {
      const dateKey = log.date.split('T')[0];
      if (!acc[dateKey]) {
        acc[dateKey] = [];
      }
      acc[dateKey].push(log);
      return acc;
    }, {} as Record<string, WorkoutLog[]>);

    setGroupedLogs(grouped);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this workout log?')) {
      deleteWorkoutLog(id);
      loadLogs();
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return format(parseISO(dateString), 'EEEE, MMMM d, yyyy');
    } catch {
      return dateString;
    }
  };

  if (workoutLogs.length === 0) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 mb-8" style={{ fontFamily: 'var(--font-outfit)' }}>
          History
        </h1>
        <div className="card p-12 text-center">
          <div className="text-6xl mb-4">📊</div>
          <h2 className="text-2xl font-semibold text-slate-800 mb-2">No workouts yet</h2>
          <p className="text-slate-600">Start logging workouts to see your history</p>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8 animate-fade-in">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 mb-2" style={{ fontFamily: 'var(--font-outfit)' }}>
          History
        </h1>
        <p className="text-slate-600 text-lg">
          {workoutLogs.length} total workout{workoutLogs.length !== 1 ? 's' : ''} logged
        </p>
      </div>

      <div className="space-y-6">
        {Object.entries(groupedLogs)
          .sort(([dateA], [dateB]) => dateB.localeCompare(dateA))
          .map(([date, logs]) => (
            <div key={date} className="animate-slide-in">
              <h2 className="text-lg font-semibold text-slate-700 mb-3">
                {formatDate(date)}
              </h2>
              <div className="space-y-3">
                {logs.map((log) => (
                  <div key={log.id} className="card p-4 hover:shadow-lg transition-shadow">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="font-semibold text-slate-800 mb-1">
                          {log.exerciseName}
                        </h3>
                        <p className="text-sm text-slate-600 mb-2">
                          {log.reps} reps × {log.sets} sets
                          {log.weight && ` @ ${log.weight} kg`}
                        </p>
                        <div className="inline-flex items-center gap-2 text-xs">
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                            {log.reps * log.sets} total reps
                          </span>
                          {log.weight && (
                            <span className="px-2 py-1 bg-cyan-100 text-cyan-700 rounded-full">
                              {log.reps * log.sets * log.weight} kg volume
                            </span>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => handleDelete(log.id)}
                        className="text-slate-400 hover:text-red-600 transition-colors ml-4"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
      </div>
    </main>
  );
}
