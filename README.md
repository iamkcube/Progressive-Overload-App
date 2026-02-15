# Progressive Overload Tracker

A Progressive Web App (PWA) for tracking strength training workouts with intelligent progressive overload suggestions.

## Features

✅ **Quick Workout Logging** - Log exercises in seconds
✅ **Progressive Overload Suggestions** - Get smart recommendations for increasing reps, sets, or weight
✅ **History Tracking** - Review all your past workouts
✅ **Progress Visualization** - Charts showing your strength gains over time
✅ **Exercise Library** - Pre-loaded exercises with ability to add custom ones
✅ **Offline Support** - Works without internet connection
✅ **PWA Installable** - Install on your device like a native app
✅ **Test-Driven Development** - Built with comprehensive test coverage

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Testing**: Jest + React Testing Library
- **PWA**: Service Worker + Web App Manifest
- **Storage**: Local Storage (client-side)

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Open in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
npm run build
npm run start
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## Project Structure

```
progressive-overload-app/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home/Today's Workout
│   ├── history/           # Workout history
│   ├── progress/          # Progress charts
│   ├── exercises/         # Exercise management
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── Navigation.tsx     # Bottom navigation
│   ├── WorkoutCard.tsx    # Exercise card component
│   ├── LogWorkoutModal.tsx # Workout logging modal
│   └── PWAInstaller.tsx   # PWA install prompt
├── lib/                   # Utilities and business logic
│   ├── types.ts          # TypeScript type definitions
│   ├── storage.ts        # Local storage utilities
│   ├── progression.ts    # Progressive overload logic
│   ├── defaultExercises.ts # Default exercise library
│   └── __tests__/        # Unit tests
├── public/               # Static assets
│   ├── manifest.json     # PWA manifest
│   └── sw.js            # Service worker
└── package.json         # Dependencies

```

## Usage Guide

### 1. Logging a Workout

1. From the home screen, tap on an exercise
2. Enter reps, sets, and weight (if applicable)
3. Tap "Save Workout"

### 2. Progressive Overload Suggestions

After each workout, the app suggests:
- **Increase reps** (if reps < 12)
- **Increase sets** (if reps ≥ 12 and sets < 4)
- **Increase weight** (if reps and sets are high)

### 3. Viewing Progress

Navigate to the "Progress" tab to:
- See total volume over time
- Track reps and sets progression
- View your personal best for each exercise

### 4. Adding Custom Exercises

1. Go to "Exercises" tab
2. Tap "+ Add Exercise"
3. Enter exercise name and select type (weighted/bodyweight)

## Testing Philosophy

This app is built following Test-Driven Development (TDD):

1. **Unit Tests** for business logic (storage, progression calculations)
2. **Component Tests** for UI components
3. **Coverage** of critical paths

Run tests with: `npm test`

## PWA Features

### Installation

- **Desktop**: Click the install button in the address bar
- **Mobile**: Use "Add to Home Screen" from browser menu

### Offline Support

- Service Worker caches app shell for offline use
- All data stored locally in browser

### Updates

- Service Worker automatically updates when new version is deployed
- Clear browser cache to force update

## Progressive Overload Logic

The app uses the following rules:

1. **Reps < 12**: Suggest +1 rep
2. **Reps ≥ 12, Sets < 4**: Suggest +1 set
3. **Reps ≥ 12, Sets ≥ 4**: Suggest weight increase (for weighted exercises)
4. **Incomplete workout**: Suggest maintaining current load

## Browser Compatibility

- ✅ Chrome/Edge (recommended)
- ✅ Safari
- ✅ Firefox
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Data Privacy

- All data is stored locally in your browser
- No data is sent to external servers
- No account or login required

## Future Enhancements

- [ ] Cloud sync across devices
- [ ] Rest timer
- [ ] Workout templates
- [ ] Exercise notes and photos
- [ ] Export/import data
- [ ] Dark mode

## License

MIT License - feel free to use for personal or commercial projects

## Support

For issues or questions, please open an issue on GitHub.

---

Built with ❤️ for strength training enthusiasts
