# Calendar

A wall-style interactive calendar built with React, TypeScript, and Vite.

Live demo: [calendar-xi-mocha.vercel.app](https://calendar-xi-mocha.vercel.app/)

## Overview

This project recreates the feel of a modern printed wall calendar inside the browser. It combines month navigation, range selection, local note-taking, holiday markers, hero-image customization, and dynamic theming into a single responsive interface.

The UI is designed to feel tactile and visual rather than looking like a generic date picker. Users can browse months, select date ranges, attach notes to days, and personalize the calendar cover with uploaded or remote images.

## Features

- Wall-calendar inspired layout with a large hero cover and tear-off style presentation
- Month-by-month navigation with animated flip transitions
- Keyboard-friendly calendar grid navigation
- Single-day and multi-day range selection
- Range summary badge with total day count
- Per-day and per-range notes editing
- Event pills rendered directly inside calendar cells
- Multi-day event streak visualization across adjacent days
- Custom hero image support via file upload or direct image URL
- Automatic accent-color extraction from the selected hero image
- Manual theme cycling with `auto`, `ocean`, `forest`, and `terracotta` modes
- Holiday highlighting for selected Indian public holidays
- Weekend emphasis and today highlighting
- Responsive layout for desktop and mobile
- Reduced-motion aware interactions
- Local persistence using `localStorage`

## Technical Specialities

- `React 19` with functional components and hooks throughout the app
- `TypeScript`-first implementation with dedicated domain types for calendar state, day cells, range state, and theme modes
- `Vite 8` for a lightweight modern frontend toolchain
- `CSS Modules` for component-scoped styling
- `useReducer`-driven month/range state management in the main calendar shell
- Custom hooks for feature isolation:
  - `useCalendarDays` generates a fixed 6-row calendar matrix
  - `useRangeSelection` computes range behavior and visual status
  - `useNotes` hydrates, debounces, clamps, and persists notes
  - `useAccentColor` derives theme accents from loaded images
- Canvas-based color sampling in [`src/utils/colorExtractor.ts`](/Users/amandeep/Documents/Code/Calendar-TUF/calendar/src/utils/colorExtractor.ts) to generate an accent color from the hero image
- Date utilities centralized in [`src/utils/dateUtils.ts`](/Users/amandeep/Documents/Code/Calendar-TUF/calendar/src/utils/dateUtils.ts) for normalization, formatting, and range expansion
- Monday-first 42-cell grid generation for consistent month layout
- `Intl.DateTimeFormat('en-IN')` formatting for month and date labels
- Debounced `localStorage` persistence to avoid writing on every keystroke
- Accessibility-minded grid interactions using `role="grid"`, `role="gridcell"`, keyboard arrows, Enter/Space selection, and Escape-to-clear behavior
- Motion handling that respects `prefers-reduced-motion`
- Dynamic CSS custom properties for accent-driven theming
- Memoized day cells to reduce unnecessary re-renders

## How It Works

### 1. Calendar generation

The app creates a 42-day grid for each month so the layout remains stable across all month lengths. Dates outside the active month are still rendered to preserve the wall-calendar structure.

### 2. Range selection

Selecting one date starts a range. Selecting another date completes it. If the second date is earlier than the first, the app automatically normalizes the order. A third selection starts a fresh range.

### 3. Notes as events

Each line inside the notes area is treated as a separate event label. These labels are shown inside the matching day cell, and matching lines on adjacent days visually connect as event streaks.

### 4. Hero image personalization

Users can either upload a local image or paste a direct image URL. When the image loads, the app samples its pixels through a canvas and computes an accent color used across the interface in `auto` theme mode.

## Tech Stack

- React
- TypeScript
- Vite
- CSS Modules
- ESLint

## Project Structure

```text
src/
  components/WallCalendar/   # UI building blocks for the calendar experience
  hooks/                     # Reusable stateful calendar hooks
  utils/                     # Date helpers, holiday data, color extraction
  types/                     # Shared TypeScript types
```

## Key Files

- [`src/components/WallCalendar/index.tsx`](/Users/amandeep/Documents/Code/Calendar-TUF/calendar/src/components/WallCalendar/index.tsx): main calendar container and interaction orchestration
- [`src/components/WallCalendar/CalendarGrid.tsx`](/Users/amandeep/Documents/Code/Calendar-TUF/calendar/src/components/WallCalendar/CalendarGrid.tsx): calendar grid rendering and inline event streak preparation
- [`src/components/WallCalendar/DayCell.tsx`](/Users/amandeep/Documents/Code/Calendar-TUF/calendar/src/components/WallCalendar/DayCell.tsx): individual day cell UI and state styling
- [`src/hooks/useNotes.ts`](/Users/amandeep/Documents/Code/Calendar-TUF/calendar/src/hooks/useNotes.ts): notes persistence and character limiting
- [`src/hooks/useRangeSelection.ts`](/Users/amandeep/Documents/Code/Calendar-TUF/calendar/src/hooks/useRangeSelection.ts): range logic and status computation
- [`src/utils/colorExtractor.ts`](/Users/amandeep/Documents/Code/Calendar-TUF/calendar/src/utils/colorExtractor.ts): canvas-based accent extraction
- [`src/components/WallCalendar/WallCalendar.module.css`](/Users/amandeep/Documents/Code/Calendar-TUF/calendar/src/components/WallCalendar/WallCalendar.module.css): visual styling, animations, and responsive behavior

## Local Development

```bash
npm install
npm run dev
```

Open the local dev server URL shown by Vite in your terminal.

## Available Scripts

- `npm run dev` starts the development server
- `npm run build` creates the production build
- `npm run preview` previews the production build locally
- `npm run lint` runs ESLint

## Notes

- Notes are stored in the browser, so they are device/browser-specific.
- Holiday data is currently hardcoded for selected dates in 2025 and 2026.
- Automatic accent extraction depends on the image being readable by the browser and may fall back to a default accent color when pixel access is unavailable.
