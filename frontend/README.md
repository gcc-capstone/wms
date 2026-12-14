# WMS Mobile Frontend

React Native application built with Expo and TypeScript for Android.

This initial scaffold includes placeholder login, task list, and task detail screens. Authentication and backend integration are not implemented yet.

## Getting started

Install Node.js LTS and npm. From the `frontend/` directory, install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm start
```

To open the app on a running Android emulator or configured Android device:

```bash
npm run android
```

For a browser preview without an Android device:

```bash
npx expo start --web
```

## Project structure

```text
src/
  app/          Screens and navigation using Expo Router
  components/   Reusable interface components
  hooks/        React state and behavior
  services/     Backend API requests
  types/        Shared TypeScript types
  theme/        Shared colors, spacing, and typography
assets/         Images and other static assets
```

The initial screen flow is:

Login → Assigned Tasks → Task Details

Preview controls temporarily allow navigation without authentication.

## Task submission (session-only)

Task data and checklist answers are shared through `src/hooks/use-tasks.tsx`.
Answers survive navigation, but reloading resets everything to the mock data.
`src/services/task-state.ts` validates required answers and guards completion:
`CompletedDate` drives both the existing Completed tab and read-only behavior.
No API call, persistent storage, pending status, or unsubmit action is implemented yet.

Submit task opens an anchored overlay containing a final Submit button. Clicking
outside dismisses it; confirming completes the task without leaving the detail page.

Checks (Node.js 22.18+ for the TypeScript state tests):

```bash
npm test
npm run typecheck
npm run lint
```

Manual checks on web and Android:

1. Answer some questions, navigate back, and reopen the task: answers remain.
2. Leave a required answer blank: submission stays disabled. Existing choices,
   including N/A, count as answers; optional questions can remain blank.
3. Answer required questions and press Submit task: a Submit overlay appears above
   the button without moving the checklist. Click outside: nothing is submitted.
4. Open it again and confirm: answers become read-only and submission disappears.
5. Open the task from Completed: answers remain visible and cannot be changed.
6. Reload: task status and answers reset to the mock data.
