import { render, screen, fireEvent } from '@testing-library/react';
import { WorkoutCard } from '../WorkoutCard';
import { Exercise, WorkoutLog, ProgressionSuggestion } from '@/lib/types';

describe('WorkoutCard', () => {
  const mockExercise: Exercise = {
    id: '1',
    name: 'Dumbbell Curl',
    type: 'weighted',
    createdAt: new Date().toISOString(),
  };

  const mockOnLog = jest.fn();

  beforeEach(() => {
    mockOnLog.mockClear();
  });

  it('renders exercise name and type', () => {
    render(<WorkoutCard exercise={mockExercise} onLog={mockOnLog} />);

    expect(screen.getByText('Dumbbell Curl')).toBeInTheDocument();
    expect(screen.getByText('weighted')).toBeInTheDocument();
  });

  it('displays last workout information when provided', () => {
    const lastLog: WorkoutLog = {
      id: '1',
      exerciseId: '1',
      exerciseName: 'Dumbbell Curl',
      reps: 10,
      sets: 3,
      weight: 15,
      date: new Date().toISOString(),
      completed: true,
    };

    render(
      <WorkoutCard exercise={mockExercise} lastLog={lastLog} onLog={mockOnLog} />
    );

    expect(screen.getByText(/Last workout:/)).toBeInTheDocument();
    expect(screen.getByText(/10 reps × 3 sets @ 15 kg/)).toBeInTheDocument();
  });

  it('displays progression suggestion when provided', () => {
    const suggestion: ProgressionSuggestion = {
      type: 'reps',
      description: 'Try 11 reps × 3 sets at 15 kg',
      suggestedReps: 11,
      suggestedSets: 3,
      suggestedWeight: 15,
    };

    render(
      <WorkoutCard
        exercise={mockExercise}
        suggestion={suggestion}
        onLog={mockOnLog}
      />
    );

    expect(screen.getByText(/Next Goal/)).toBeInTheDocument();
    expect(screen.getByText(/Try 11 reps × 3 sets at 15 kg/)).toBeInTheDocument();
  });

  it('shows prompt to log first workout when no last log', () => {
    render(<WorkoutCard exercise={mockExercise} onLog={mockOnLog} />);

    expect(screen.getByText(/Tap to log first workout/)).toBeInTheDocument();
  });

  it('calls onLog when card is clicked', () => {
    render(<WorkoutCard exercise={mockExercise} onLog={mockOnLog} />);

    const card = screen.getByText('Dumbbell Curl').closest('div')?.parentElement;
    if (card) {
      fireEvent.click(card);
    }

    expect(mockOnLog).toHaveBeenCalledTimes(1);
  });

  it('renders bodyweight exercise icon correctly', () => {
    const bodyweightExercise: Exercise = {
      ...mockExercise,
      type: 'bodyweight',
    };

    const { container } = render(
      <WorkoutCard exercise={bodyweightExercise} onLog={mockOnLog} />
    );

    expect(container.textContent).toContain('💪');
  });

  it('renders weighted exercise icon correctly', () => {
    const { container } = render(
      <WorkoutCard exercise={mockExercise} onLog={mockOnLog} />
    );

    expect(container.textContent).toContain('🏋️');
  });
});
