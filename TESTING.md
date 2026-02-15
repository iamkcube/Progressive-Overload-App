# Testing Documentation

## Test-Driven Development Approach

This project was built following TDD principles. Tests were written first, then implementation code was created to make them pass.

## Test Coverage

### Unit Tests (lib/)

#### Storage Tests (`lib/__tests__/storage.test.ts`)
- ✅ Save exercise to localStorage
- ✅ Retrieve all exercises from localStorage
- ✅ Return empty array when no exercises exist
- ✅ Save workout log
- ✅ Retrieve all workout logs
- ✅ Filter workout logs by exercise
- ✅ Delete workout log

#### Progression Calculator Tests (`lib/__tests__/progression.test.ts`)
- ✅ Suggest increase when all sets completed successfully
- ✅ Not suggest increase when workout not completed
- ✅ Suggest increase when reps increased from last workout
- ✅ Suggest increasing reps when possible
- ✅ Suggest increasing sets when reps are high
- ✅ Suggest increasing weight when reps and sets are high
- ✅ Suggest maintaining when workout not completed
- ✅ Handle bodyweight exercises without weight
- ✅ Calculate total volume correctly
- ✅ Calculate bodyweight volume correctly

### Component Tests (components/)

#### WorkoutCard Tests (`components/__tests__/WorkoutCard.test.tsx`)
- ✅ Render exercise name and type
- ✅ Display last workout information when provided
- ✅ Display progression suggestion when provided
- ✅ Show prompt to log first workout when no last log
- ✅ Call onLog when card is clicked
- ✅ Render bodyweight exercise icon correctly
- ✅ Render weighted exercise icon correctly

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode (for development)
npm run test:watch

# Run tests with coverage report
npm run test:coverage
```

## Test Structure

Each test file follows this structure:

1. **Arrange**: Set up test data and mocks
2. **Act**: Execute the function or component
3. **Assert**: Verify the expected outcome

Example:
```typescript
it('should save an exercise to localStorage', () => {
  // Arrange
  const exercise: Exercise = {
    id: '1',
    name: 'Dumbbell Curl',
    type: 'weighted',
    createdAt: new Date().toISOString(),
  };

  // Act
  saveExercise(exercise);

  // Assert
  expect(localStorage.setItem).toHaveBeenCalled();
  const savedData = JSON.parse((localStorage.setItem as jest.Mock).mock.calls[0][1]);
  expect(savedData).toContainEqual(exercise);
});
```

## Mock Strategy

### LocalStorage Mock
All tests that interact with localStorage use a mock implementation:
```typescript
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
}
global.localStorage = localStorageMock as Storage
```

This ensures:
- Tests run in isolation
- No side effects between tests
- Consistent behavior across environments

## Adding New Tests

When adding new features, follow TDD:

1. Write the test first
2. Run test (it should fail)
3. Write minimal code to pass the test
4. Refactor if needed
5. Ensure test passes

Example workflow:
```bash
# 1. Write test in appropriate __tests__ directory
# 2. Run test
npm test

# 3. Implement feature
# 4. Verify test passes
npm test

# 5. Check coverage
npm run test:coverage
```

## Coverage Goals

Target coverage levels:
- **Statements**: > 80%
- **Branches**: > 75%
- **Functions**: > 80%
- **Lines**: > 80%

View coverage report:
```bash
npm run test:coverage
# Open coverage/lcov-report/index.html in browser
```

## Testing Best Practices

1. **Test behavior, not implementation**: Focus on what the code does, not how
2. **Keep tests simple**: One assertion per test when possible
3. **Use descriptive test names**: Should read like documentation
4. **Avoid testing React internals**: Test user interactions instead
5. **Mock external dependencies**: Keep tests fast and reliable

## Continuous Integration

These tests should be run:
- Before every commit
- In CI/CD pipeline
- Before deployment

Add to your CI workflow:
```yaml
- name: Run tests
  run: npm test -- --coverage --watchAll=false
```

## Future Testing Improvements

- [ ] Add E2E tests with Playwright/Cypress
- [ ] Add visual regression tests
- [ ] Add performance tests
- [ ] Increase coverage to 90%+
- [ ] Add integration tests for full user flows
