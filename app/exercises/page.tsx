'use client';

import { useEffect, useState } from 'react';
import { Exercise } from '@/lib/types';
import { getExercises, saveExercise, deleteExercise } from '@/lib/storage';

export default function Exercises() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newExerciseName, setNewExerciseName] = useState('');
  const [newExerciseType, setNewExerciseType] = useState<'weighted' | 'bodyweight'>('weighted');

  useEffect(() => {
    loadExercises();
  }, []);

  const loadExercises = () => {
    setExercises(getExercises());
  };

  const handleAddExercise = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newExerciseName.trim()) return;

    const exercise: Exercise = {
      id: `custom-${Date.now()}`,
      name: newExerciseName.trim(),
      type: newExerciseType,
      createdAt: new Date().toISOString(),
    };

    saveExercise(exercise);
    loadExercises();
    setNewExerciseName('');
    setShowAddModal(false);
  };

  const handleDeleteExercise = (id: string) => {
    if (confirm('Are you sure you want to delete this exercise? This will not delete your workout history.')) {
      deleteExercise(id);
      loadExercises();
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8 animate-fade-in">
        <div className="flex justify-between items-center mb-2">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600" style={{ fontFamily: 'var(--font-outfit)' }}>
            Exercises
          </h1>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn-primary text-sm"
          >
            + Add Exercise
          </button>
        </div>
        <p className="text-slate-600 text-lg">
          {exercises.length} exercise{exercises.length !== 1 ? 's' : ''} available
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {exercises.map((exercise) => (
          <div
            key={exercise.id}
            className="card p-5 hover:shadow-xl transition-all duration-200 animate-slide-in"
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-slate-800 mb-1">
                  {exercise.name}
                </h3>
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full capitalize">
                  {exercise.type}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">
                  {exercise.type === 'weighted' ? '🏋️' : '💪'}
                </span>
                {exercise.id.startsWith('custom-') && (
                  <button
                    onClick={() => handleDeleteExercise(exercise.id)}
                    className="text-slate-400 hover:text-red-600 transition-colors"
                  >
                    🗑️
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {exercises.length === 0 && (
        <div className="card p-12 text-center">
          <div className="text-6xl mb-4">💪</div>
          <h2 className="text-2xl font-semibold text-slate-800 mb-2">No exercises yet</h2>
          <p className="text-slate-600 mb-6">Add your first exercise to get started</p>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn-primary"
          >
            Add Exercise
          </button>
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="card p-6 max-w-md w-full animate-scale-in">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800" style={{ fontFamily: 'var(--font-outfit)' }}>
                Add Exercise
              </h2>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setNewExerciseName('');
                }}
                className="text-slate-400 hover:text-slate-600 text-2xl transition-colors"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddExercise} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Exercise Name
                </label>
                <input
                  type="text"
                  value={newExerciseName}
                  onChange={(e) => setNewExerciseName(e.target.value)}
                  className="input-field"
                  placeholder="e.g., Barbell Row"
                  required
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Exercise Type
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setNewExerciseType('weighted')}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      newExerciseType === 'weighted'
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="text-3xl mb-2">🏋️</div>
                    <div className="font-semibold text-sm">Weighted</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewExerciseType('bodyweight')}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      newExerciseType === 'bodyweight'
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="text-3xl mb-2">💪</div>
                    <div className="font-semibold text-sm">Bodyweight</div>
                  </button>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddModal(false);
                    setNewExerciseName('');
                  }}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary flex-1"
                >
                  Add Exercise
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
