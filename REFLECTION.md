# Reflection

Building UI Evolution was an incredible journey that bridges the gap between raw AI capabilities and practical, day-to-day frontend engineering workflows. 

## What Went Well
- **Architecture**: Separating the AI logic into a Vercel serverless function (`api/analyze.ts`) while mocking it locally via Vite's `configureServer` proved to be an elegant solution for keeping the client secure without needing a complex backend setup.
- **Structured Data**: Relying on Gemini's JSON mode and Zod validation completely eliminated the unpredictable nature of LLM responses. The UI never breaks because the data is guaranteed to match the expected schema.
- **Evolution Feature**: Plotting the delta between two analyses provides immense value and turns a simple "chatbot" into a true analytical tool.

## Challenges
- Ensuring the AI didn't hallucinate accessibility issues was tricky. The prompt had to be heavily constrained to focus ONLY on the provided JSX/HTML input, rather than making assumptions about global CSS that wasn't provided.
- Tailwind CSS v4 is very new, and integrating it cleanly with Vite required careful attention to the `@tailwindcss/vite` plugin and `@import "tailwindcss"` conventions.

## Future Improvements
- Implement a screenshot upload feature that pipes image data to Gemini 1.5 Pro to catch layout-level visual hierarchy issues that JSX alone cannot reveal.
- Integrate a real database (PostgreSQL/Supabase) instead of `localStorage` to allow teams to share analyses across workspaces.
