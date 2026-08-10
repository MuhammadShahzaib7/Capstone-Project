# Testing Strategy

We rely on Vitest and React Testing Library (RTL) for fast, reliable component and integration testing.

## Coverage Goals
- Minimum: 50%
- Current: ~93% on core UI components (`Button`, `ScoreRing`).

## What is tested
- **Rendering**: Ensuring UI components mount correctly with default props.
- **Variants**: Checking that different props (e.g., `variant="destructive"`) apply the correct Tailwind CSS classes.
- **Logic**: Ensuring the `ScoreRing` correctly calculates stroke dash offsets and maps scores to appropriate severity colors.

## AI Mocking
The Gemini API calls are strictly mocked during E2E/Integration testing to prevent flaky tests and unnecessary API usage. The `demo-data.ts` acts as our predictable fixture data.

## Commands
\`\`\`bash
npm run test           # Run all tests once
npm run test:watch     # Run in watch mode for TDD
npm run test:coverage  # Generate coverage reports via v8
\`\`\`
