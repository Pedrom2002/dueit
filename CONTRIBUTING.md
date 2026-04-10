# Contributing to Dueit

## Getting Started

### Prerequisites
- Node.js >= 18
- npm >= 9
- Expo CLI: `npx expo`
- Firebase project configured (see `.env.example`)

### Setup

```bash
# Install dependencies
npm install --legacy-peer-deps

# Copy environment variables
cp .env.example .env
# Fill in Firebase credentials from Firebase Console

# Start development server
npx expo start
```

### Running on devices
- **iOS Simulator**: Press `i` in the Expo CLI
- **Android Emulator**: Press `a` in the Expo CLI
- **Physical device**: Scan QR code with Expo Go

## Development Workflow

### Code Quality

```bash
# Type check
npm run typecheck

# Lint
npm run lint

# Format
npm run format

# Run all checks
npm run validate
```

### Testing

```bash
# Run tests
npm test

# Run with coverage
npm run test:coverage

# Run specific test file
npx jest __tests__/utils/recurrence.test.ts
```

Coverage thresholds are enforced: 70% lines/functions/statements, 60% branches.

### Project Structure

See [ARCHITECTURE.md](./ARCHITECTURE.md) for full architecture documentation.

Key conventions:
- **Services** (`src/services/`) — Firestore CRUD operations, one file per collection
- **Hooks** (`src/hooks/`) — TanStack Query hooks wrapping services, one per entity
- **Stores** (`src/stores/`) — Zustand stores for client-only state
- **Validation** (`src/validation/`) — Zod schemas, shared between forms and services
- **Components** (`src/components/`) — Reusable UI components with `React.memo` where needed

### Coding Standards

1. **State management**: Server state in TanStack Query, client state in Zustand
2. **Forms**: React Hook Form + Zod resolver for all forms
3. **i18n**: All user-facing strings must use `t()` keys from `src/i18n/`
4. **Validation errors**: Use i18n keys as Zod error messages (e.g., `{ message: 'validation.titleRequired' }`)
5. **Error handling**: Use `logger.error()` for logging, `useToastStore` for user-facing messages
6. **Performance**: `React.memo` on list items, `useCallback` on handlers, `useMemo` on computed data
7. **Accessibility**: All interactive elements need `accessibilityRole` and `accessibilityLabel`

### Commit Messages

Use conventional commit format:
- `feat: add task editing`
- `fix: prevent duplicate task creation`
- `refactor: extract date formatting to utility`
- `test: add category service tests`
- `docs: update architecture diagram`

### Pull Requests

1. Create a feature branch from `main`
2. Ensure `npm run validate` passes
3. Add tests for new functionality
4. Update i18n files (both `pt.ts` and `en.ts`) for new strings
5. Open PR with description of changes and test plan
