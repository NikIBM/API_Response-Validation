# API Response Validation

A Playwright-based framework to validate Mock API responses.

## What it validates

Given a user response like:

```json
{
  "id": 101,
  "name": "Test",
  "email": "test@example.com",
  "roles": ["ADMIN", "USER"]
}
```

It checks:
- `id` exists and is numeric
- `name` exists and is not empty
- `email` exists and has a valid format
- `roles` exists and contains at least one role

## Project Structure

```
src/
├── types/       → TypeScript interfaces
├── utils/       → Response validator function
├── fixtures/    → Mock user data
└── api/         → API client + mock route helpers

tests/
└── api/         → Playwright test specs
```

## Setup

```bash
npm ci
npx playwright install --with-deps chromium
```

## Run Tests

```bash
npm run test:api      # API tests only
npm test              # All tests
npm run test:report   # Open HTML report
```
