# AI Integration

## Architecture
UI Evolution integrates with the Google Gemini API using a secure serverless route pattern.
The React client never communicates directly with the Gemini endpoint. Instead, the workflow is:
\`React Client -> Vercel Serverless Function (/api/analyze) -> Google Gemini API\`

## Structured Output
To ensure reliable rendering on the frontend, Gemini is instructed to respond strictly in JSON format matching our Zod schemas (`src/lib/ai/schemas.ts`). The API route requests `application/json` mime type.
Once the client receives the payload, it uses Zod to parse and validate the structure, preventing malformed UI rendering.

## Prompt Strategy
The system prompt places the AI into the persona of an expert Frontend UX Architect and Accessibility Specialist. It provides rigid instructions on the 6 scoring categories and mandates strict adherence to the JSON schema. It explicitly tells the AI to distinguish facts from assumptions based on the provided JSX/HTML input.

## Error Handling
The serverless function handles various failure states (401, 429, 500) and normalizes them into safe internal error codes (e.g., `GEMINI_RATE_LIMITED`). The frontend uses these to show user-friendly error messages (e.g., Toast notifications or inline alerts) while preserving user input so they can retry.
