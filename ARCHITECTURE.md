# Architecture

UI Evolution uses a clean, separation-of-concerns architecture appropriate for a modern React frontend application.

## Directory Structure
- `api/` - Vercel Serverless Functions. Contains the secure backend route for the Gemini API.
- `src/components/ui/` - Reusable, accessible, unstyled UI components (inspired by Radix UI/shadcn).
- `src/components/layout/` - Global layout components (Sidebar, Topbar).
- `src/pages/` - Page-level components mapped directly to react-router routes.
- `src/lib/` - Business logic and services.
  - `storage.ts` - LocalStorage abstraction.
  - `ai/` - AI service, Zod schemas, prompt generation, and API client.
- `src/test/` - Setup files for Vitest and RTL.

## State Management
Global state is minimized. Theme is managed via Context (`ThemeProvider`). The primary state (analyses history) is pushed to `localStorage` and retrieved at the page level.

## Routing
Client-side routing is handled via React Router v7 (`BrowserRouter`).

## Styling
Tailwind CSS v4 is used for all styling. We utilize semantic CSS variables (e.g., `--color-primary`, `--color-background`) defined in `index.css` to effortlessly toggle between dark and light themes without polluting the markup with `dark:` classes everywhere.
