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
