'use client';

import { useEffect, useState } from 'react';
import { Exercise, WorkoutLog } from '@/lib/types';
import { getExercises, getTodayWorkouts, saveWorkoutLog } from '@/lib/storage';
import { getProgressionSuggestion, getPersonalBest } from '@/lib/progression';
import { getWorkoutLogsByExercise } from '@/lib/storage';
import { initializeDefaultExercises } from '@/lib/defaultExercises';
import { WorkoutCard } from '@/components/WorkoutCard';
import { LogWorkoutModal } from '@/components/LogWorkoutModal';

export default function Home() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [todayWorkouts, setTodayWorkouts] = useState<WorkoutLog[]>([]);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [showLogModal, setShowLogModal] = useState(false);

  useEffect(() => {
    initializeDefaultExercises();
    loadData();
  }, []);

  const loadData = () => {
    setExercises(getExercises());
    setTodayWorkouts(getTodayWorkouts());
  };

  const handleLogWorkout = (log: WorkoutLog) => {
    saveWorkoutLog(log);
    loadData();
    setShowLogModal(false);
    setSelectedExercise(null);
  };

  const handleExerciseSelect = (exercise: Exercise) => {
    setSelectedExercise(exercise);
    setShowLogModal(true);
  };

  const getSuggestionForExercise = (exercise: Exercise) => {
    const logs = getWorkoutLogsByExercise(exercise.id);
    if (logs.length === 0) return null;
    
    const lastLog = logs[0];
    return getProgressionSuggestion(lastLog);
  };

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8 animate-fade-in">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 mb-2" style={{ fontFamily: 'var(--font-outfit)' }}>
          Today&apos;s Workout
        </h1>
        <p className="text-slate-600 text-lg">
          {todayWorkouts.length > 0 
            ? `${todayWorkouts.length} exercise${todayWorkouts.length !== 1 ? 's' : ''} logged today` 
            : 'Start logging your workout'}
        </p>
      </div>

      {todayWorkouts.length > 0 && (
        <div className="mb-8 animate-slide-in">
          <h2 className="text-2xl font-semibold text-slate-800 mb-4">Completed Today</h2>
          <div className="space-y-3">
            {todayWorkouts.map((workout) => (
              <div key={workout.id} className="card p-4 animate-scale-in">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold text-slate-800">{workout.exerciseName}</h3>
                    <p className="text-sm text-slate-600">
                      {workout.reps} reps × {workout.sets} sets
                      {workout.weight && ` @ ${workout.weight} kg`}
                    </p>
                  </div>
                  <div className="text-2xl">✅</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="animate-slide-in" style={{ animationDelay: '0.1s' }}>
        <h2 className="text-2xl font-semibold text-slate-800 mb-4">Quick Log</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {exercises.slice(0, 8).map((exercise) => {
            const suggestion = getSuggestionForExercise(exercise);
            const logs = getWorkoutLogsByExercise(exercise.id);
            const lastLog = logs[0];
            
            return (
              <WorkoutCard
                key={exercise.id}
                exercise={exercise}
                lastLog={lastLog}
                suggestion={suggestion}
                onLog={() => handleExerciseSelect(exercise)}
              />
            );
          })}
        </div>
      </div>

      {showLogModal && selectedExercise && (
        <LogWorkoutModal
          exercise={selectedExercise}
          onSave={handleLogWorkout}
          onClose={() => {
            setShowLogModal(false);
            setSelectedExercise(null);
          }}
        />
      )}
    </main>
  );
}
