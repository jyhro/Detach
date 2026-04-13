# Detach

Detach is a React Native app built with Expo Router to track "fucks given" events over time.

## Inspiration

This project is a reinvention/inspired take on:

- [Fucks Given](https://github.com/Crazy-Marvin/FucksGiven) by Crazy-Marvin

Detach is not an official fork and is not affiliated with the original author.

## Features

- Home feed grouped by day
- Swipe actions on items:
  - Swipe right: duplicate item (`+1`)
  - Swipe left: delete with toast + Undo
- Create and edit items with date picker
- Stats screen with filters:
  - Weekly
  - Monthly
  - Yearly
- Line chart with points and x-axis labels
- Settings screen with sections:
  - General (Appearance)
  - Data (Backup / Restore)
  - About
- Appearance modal with selectable themes:
  - Core quick options: System, Dark, Light
  - Additional light and dark theme variants
- Theming propagated across the app, including native tabs and toast styling

## Tech Stack

- Expo 55
- Expo Router (file-based routing)
- React Native 0.83
- TypeScript
- react-native-gesture-handler + Reanimated
- react-native-svg (charts)
- sonner-native (toast/undo)
- lucide-react-native (icons)

## Project Structure

- `src/app`: routes and screens
- `src/components`: reusable UI + feature components
- `src/components/home`: home feature modules (list rows, modal, context)
- `src/constants`: theme constants and spacing
- `src/hooks`: app hooks

## Getting Started

1. Install dependencies

```bash
pnpm install
```

1. Start the app

```bash
pnpm start
```

1. Run on a platform

```bash
pnpm ios
pnpm android
pnpm web
```

## Scripts

- `pnpm start`: start Expo dev server
- `pnpm ios`: run iOS target
- `pnpm android`: run Android target
- `pnpm web`: run web target
- `pnpm lint`: run linting via Expo

## Notes

- Item data is currently stored in memory via React context.
- If you want persistence, add local storage (for example with `expo-secure-store` or AsyncStorage).
