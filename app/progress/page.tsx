'use client';

import { useEffect, useState } from 'react';
import { WorkoutLog, Exercise } from '@/lib/types';
import { getWorkoutLogs, getExercises, getWorkoutLogsByExercise } from '@/lib/storage';
import { calculateProgression, getPersonalBest } from '@/lib/progression';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { format, parseISO } from 'date-fns';

export default function Progress() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [chartData, setChartData] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    const allExercises = getExercises();
    setExercises(allExercises);
    
    if (allExercises.length > 0) {
      setSelectedExercise(allExercises[0]);
    }
  }, []);

  useEffect(() => {
    if (selectedExercise) {
      loadProgressData();
    }
  }, [selectedExercise]);

  const loadProgressData = () => {
    if (!selectedExercise) return;

    const logs = getWorkoutLogsByExercise(selectedExercise.id);
    const progression = calculateProgression(logs);
    const personalBest = getPersonalBest(logs);

    setStats({
      ...progression,
      personalBest,
    });

    // Prepare chart data
    const data = logs
      .slice()
      .reverse()
      .map((log) => ({
        date: format(parseISO(log.date), 'MMM d'),
        volume: log.reps * log.sets * (log.weight || 1),
        reps: log.reps,
        sets: log.sets,
        weight: log.weight || 0,
      }));

    setChartData(data);
  };

  if (exercises.length === 0) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 mb-8" style={{ fontFamily: 'var(--font-outfit)' }}>
          Progress
        </h1>
        <div className="card p-12 text-center">
          <div className="text-6xl mb-4">📈</div>
          <h2 className="text-2xl font-semibold text-slate-800 mb-2">No progress data yet</h2>
          <p className="text-slate-600">Start logging workouts to track your progress</p>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8 animate-fade-in">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 mb-2" style={{ fontFamily: 'var(--font-outfit)' }}>
          Progress
        </h1>
        <p className="text-slate-600 text-lg">Track your strength gains over time</p>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Select Exercise
        </label>
        <select
          value={selectedExercise?.id || ''}
          onChange={(e) => {
            const exercise = exercises.find((ex) => ex.id === e.target.value);
            setSelectedExercise(exercise || null);
          }}
          className="input-field"
        >
          {exercises.map((exercise) => (
            <option key={exercise.id} value={exercise.id}>
              {exercise.name}
            </option>
          ))}
        </select>
      </div>

      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 animate-slide-in">
          <div className="card p-4">
            <p className="text-xs text-slate-500 mb-1">Total Workouts</p>
            <p className="text-2xl font-bold text-slate-800">{stats.totalWorkouts}</p>
          </div>
          <div className="card p-4">
            <p className="text-xs text-slate-500 mb-1">Avg Reps</p>
            <p className="text-2xl font-bold text-slate-800">
              {stats.averageReps.toFixed(1)}
            </p>
          </div>
          <div className="card p-4">
            <p className="text-xs text-slate-500 mb-1">Avg Sets</p>
            <p className="text-2xl font-bold text-slate-800">
              {stats.averageSets.toFixed(1)}
            </p>
          </div>
          <div className="card p-4">
            <p className="text-xs text-slate-500 mb-1">Total Volume</p>
            <p className="text-2xl font-bold text-slate-800">
              {stats.totalVolume.toLocaleString()}
            </p>
          </div>
        </div>
      )}

      {chartData.length > 0 && (
        <div className="space-y-6">
          <div className="card p-6 animate-slide-in" style={{ animationDelay: '0.1s' }}>
            <h2 className="text-xl font-semibold text-slate-800 mb-4">Volume Over Time</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="date" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="volume"
                  stroke="#0ea5e9"
                  strokeWidth={3}
                  dot={{ fill: '#0ea5e9', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="card p-6 animate-slide-in" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-xl font-semibold text-slate-800 mb-4">Reps & Sets Progress</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="date" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="reps" fill="#0ea5e9" />
                <Bar dataKey="sets" fill="#06b6d4" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {stats.personalBest && (
            <div className="card p-6 bg-gradient-to-r from-blue-600 to-cyan-600 text-white animate-slide-in" style={{ animationDelay: '0.3s' }}>
              <h2 className="text-xl font-semibold mb-3">🏆 Personal Best</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-blue-100 text-sm mb-1">Reps</p>
                  <p className="text-3xl font-bold">{stats.personalBest.reps}</p>
                </div>
                <div>
                  <p className="text-blue-100 text-sm mb-1">Sets</p>
                  <p className="text-3xl font-bold">{stats.personalBest.sets}</p>
                </div>
                {stats.personalBest.weight && (
                  <div>
                    <p className="text-blue-100 text-sm mb-1">Weight</p>
                    <p className="text-3xl font-bold">{stats.personalBest.weight} kg</p>
                  </div>
                )}
                <div>
                  <p className="text-blue-100 text-sm mb-1">Date</p>
                  <p className="text-lg font-semibold">
                    {format(parseISO(stats.personalBest.date), 'MMM d')}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {chartData.length === 0 && selectedExercise && (
        <div className="card p-12 text-center">
          <div className="text-6xl mb-4">💪</div>
          <h2 className="text-2xl font-semibold text-slate-800 mb-2">
            No data for {selectedExercise.name}
          </h2>
          <p className="text-slate-600">Log some workouts to see your progress</p>
        </div>
      )}
    </main>
  );
}
