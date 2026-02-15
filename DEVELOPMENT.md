# Development Guide

## Prerequisites

- Node.js 18+ and npm
- Code editor (VS Code recommended)
- Git

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Open browser**:
   Navigate to http://localhost:3000

## Project Structure

```
progressive-overload-app/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # Root layout with PWA setup
│   ├── page.tsx             # Home page (Today's Workout)
│   ├── globals.css          # Global styles
│   ├── history/             # Workout history page
│   ├── progress/            # Progress tracking page
│   └── exercises/           # Exercise management page
├── components/              # Reusable React components
│   ├── Navigation.tsx       # Bottom navigation bar
│   ├── WorkoutCard.tsx      # Exercise card component
│   ├── LogWorkoutModal.tsx  # Modal for logging workouts
│   ├── PWAInstaller.tsx     # PWA install prompt
│   └── __tests__/           # Component tests
├── lib/                     # Business logic and utilities
│   ├── types.ts            # TypeScript types
│   ├── storage.ts          # localStorage utilities
│   ├── progression.ts      # Progressive overload logic
│   ├── defaultExercises.ts # Default exercise library
│   └── __tests__/          # Unit tests
├── public/                  # Static assets
│   ├── manifest.json       # PWA manifest
│   ├── sw.js              # Service worker
│   └── icons/             # App icons
└── Configuration files
    ├── next.config.js      # Next.js config
    ├── tailwind.config.js  # Tailwind CSS config
    ├── tsconfig.json       # TypeScript config
    ├── jest.config.js      # Jest config
    └── package.json        # Dependencies
```

## Key Technologies

### Next.js 14
- **App Router**: Modern React routing
- **Server Components**: Default components are server-rendered
- **Client Components**: Use `'use client'` directive for interactive components

### TypeScript
- Strict type checking enabled
- All types defined in `lib/types.ts`
- Use interfaces for object types

### Tailwind CSS
- Utility-first CSS framework
- Custom theme in `tailwind.config.js`
- Global styles in `app/globals.css`

### Local Storage
- Client-side data persistence
- All data stored in browser
- No backend required

## Development Workflow

### 1. Feature Development (TDD)

Follow Test-Driven Development:

```bash
# 1. Write test first
# Create test in appropriate __tests__/ directory

# 2. Run test (should fail)
npm test

# 3. Write minimal code to pass test

# 4. Run test again (should pass)
npm test

# 5. Refactor if needed
```

### 2. Component Development

```typescript
// 1. Create component in components/
// components/MyComponent.tsx
'use client'; // if interactive

export function MyComponent() {
  return <div>Hello</div>;
}

// 2. Create test
// components/__tests__/MyComponent.test.tsx
import { render } from '@testing-library/react';
import { MyComponent } from '../MyComponent';

describe('MyComponent', () => {
  it('renders hello', () => {
    const { getByText } = render(<MyComponent />);
    expect(getByText('Hello')).toBeInTheDocument();
  });
});

// 3. Use in page
import { MyComponent } from '@/components/MyComponent';
```

### 3. Adding New Pages

```bash
# Create directory in app/
mkdir app/my-page

# Create page component
touch app/my-page/page.tsx
```

```typescript
// app/my-page/page.tsx
export default function MyPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <h1>My Page</h1>
    </main>
  );
}
```

### 4. Working with Data

All data operations go through `lib/storage.ts`:

```typescript
import { saveWorkoutLog, getWorkoutLogs } from '@/lib/storage';

// Save data
const log = { /* ... */ };
saveWorkoutLog(log);

// Retrieve data
const logs = getWorkoutLogs();
```

## Common Tasks

### Adding a New Exercise Type

1. Update `lib/types.ts`:
   ```typescript
   export interface Exercise {
     type: 'weighted' | 'bodyweight' | 'timed'; // Add new type
   }
   ```

2. Update UI components to handle new type
3. Add tests for new type

### Modifying Progressive Overload Logic

Edit `lib/progression.ts`:
```typescript
export const getProgressionSuggestion = (
  currentLog: WorkoutLog,
  previousLog?: WorkoutLog
): ProgressionSuggestion => {
  // Your custom logic
}
```

Don't forget to update tests in `lib/__tests__/progression.test.ts`!

### Styling Components

Use Tailwind utility classes:
```tsx
<div className="bg-blue-500 text-white p-4 rounded-lg">
  Hello
</div>
```

For custom styles, use `globals.css`:
```css
@layer components {
  .my-custom-class {
    @apply bg-gradient-to-r from-blue-500 to-cyan-500;
  }
}
```

## Debugging

### React DevTools
- Install React DevTools browser extension
- Inspect component props and state

### Console Logging
```typescript
console.log('Debug:', { data });
```

### TypeScript Errors
```bash
# Check TypeScript errors
npx tsc --noEmit
```

### Linting
```bash
# Run ESLint
npm run lint
```

## Testing

### Run All Tests
```bash
npm test
```

### Run Specific Test File
```bash
npm test -- storage.test.ts
```

### Watch Mode (for development)
```bash
npm run test:watch
```

### Coverage Report
```bash
npm run test:coverage
open coverage/lcov-report/index.html
```

## Performance Tips

### 1. Component Optimization
```typescript
import { memo } from 'react';

export const MyComponent = memo(function MyComponent() {
  // Component code
});
```

### 2. Code Splitting
Next.js automatically code-splits by route. For manual splitting:
```typescript
import dynamic from 'next/dynamic';

const DynamicComponent = dynamic(() => import('@/components/Heavy'));
```

### 3. Image Optimization
Use Next.js Image component:
```typescript
import Image from 'next/image';

<Image src="/icon.png" width={192} height={192} alt="Icon" />
```

## PWA Development

### Testing PWA Features

1. **Build production version**:
   ```bash
   npm run build
   npm run start
   ```

2. **Test on localhost**: PWA features work on localhost

3. **Test service worker**:
   - Open DevTools → Application → Service Workers
   - Verify registration

4. **Test offline**:
   - DevTools → Network → Offline
   - Reload page

### Updating Service Worker

Edit `public/sw.js`:
```javascript
const CACHE_NAME = 'progressive-overload-v2'; // Increment version
```

## Git Workflow

```bash
# Create feature branch
git checkout -b feature/my-feature

# Make changes and test
npm test

# Commit
git add .
git commit -m "Add my feature"

# Push
git push origin feature/my-feature

# Create pull request
```

## Code Style

### TypeScript
- Use interfaces for objects
- Use types for unions/primitives
- Avoid `any` type
- Use optional chaining: `object?.property`

### React
- Use functional components
- Use hooks (useState, useEffect)
- Destructure props
- Use meaningful names

### Naming Conventions
- Components: PascalCase (`MyComponent.tsx`)
- Files: camelCase or PascalCase
- Functions: camelCase (`myFunction`)
- Constants: UPPER_SNAKE_CASE (`MAX_VALUE`)

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000

# Or use different port
PORT=3001 npm run dev
```

### Module Not Found
```bash
rm -rf node_modules package-lock.json
npm install
```

### Type Errors
```bash
# Check all TypeScript errors
npx tsc --noEmit
```

### Test Failures
```bash
# Clear Jest cache
npm test -- --clearCache

# Update snapshots if needed
npm test -- -u
```

## VS Code Extensions (Recommended)

- ESLint
- Prettier
- Tailwind CSS IntelliSense
- TypeScript and JavaScript Language Features
- Jest Runner

## Useful Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server

# Testing
npm test            # Run tests
npm run test:watch  # Watch mode
npm run test:coverage # Coverage report

# Linting
npm run lint        # Check code style

# Type checking
npx tsc --noEmit   # Check types
```

## Adding Dependencies

```bash
# Install package
npm install package-name

# Install dev dependency
npm install -D package-name

# Update package
npm update package-name
```

## Environment Setup

### Recommended `.vscode/settings.json`
```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "typescript.tsdk": "node_modules/typescript/lib"
}
```

## Learning Resources

- **Next.js**: https://nextjs.org/docs
- **React**: https://react.dev
- **TypeScript**: https://www.typescriptlang.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Testing Library**: https://testing-library.com/docs

## Getting Help

1. Check documentation in `/docs` folder
2. Search existing issues
3. Ask in project discussions
4. Stack Overflow with tags: nextjs, react, typescript

---

Happy coding! 🚀
