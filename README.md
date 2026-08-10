# UI Evolution

> Analyze. Improve. Evolve.

UI Evolution is an AI-powered frontend UX optimization workspace built for frontend developers who want practical feedback on interface quality before shipping. It analyzes UI/component input across usability, accessibility, responsive behavior, hierarchy, interaction, and content clarity, then converts structured Gemini output into prioritized recommendations and measurable before/after comparisons. 

I chose the idea because it combines frontend engineering, responsible AI integration, accessibility, testing, and production deployment into a problem that developers can realistically encounter during product development.

## Features
- **AI-Powered Analysis**: Submits UI code/descriptions to Google Gemini to retrieve structured insights.
- **Detailed Scoring**: Generates scores for UX Clarity, Accessibility, Responsive Design, and more.
- **Actionable Issues & Quick Wins**: Provides a prioritized roadmap of improvements.
- **Evolution Tracking**: Compare Before/After analyses to measure progress.
- **Demo Mode**: Fully functional with mock data even without an API key.
- **Local Persistence**: Saves history and settings using localStorage.
- **Dark Mode Support**: Futuristic interface that respects system preferences.

## Technology Stack
- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS v4, Lucide React icons, Radix-inspired accessible components
- **AI Integration**: Google Gemini API via Vercel Serverless Functions
- **Validation**: Zod (for structured AI output validation)
- **Testing**: Vitest, React Testing Library
- **Deployment**: Vercel

## Environment Setup
Copy `.env.example` to `.env` and fill in your Gemini credentials.
\`\`\`bash
GEMINI_API_KEY=your_key_here
GEMINI_MODEL=gemini-2.5-flash
\`\`\`

## Local Setup
1. \`npm install\`
2. \`npm run dev\`
3. Open http://localhost:5173

## Commands
- \`npm run dev\` - Start development server
- \`npm run build\` - Build for production
- \`npm run test\` - Run Vitest tests
- \`npm run test:coverage\` - Run test coverage
- \`npm run lint\` - Run oxlint

## Documentation
Please refer to the following documents for deep dives into specific areas:
- [ARCHITECTURE.md](./ARCHITECTURE.md)
- [AI.md](./AI.md)
- [ACCESSIBILITY.md](./ACCESSIBILITY.md)
- [TESTING.md](./TESTING.md)
- [DEPLOYMENT.md](./DEPLOYMENT.md)
- [REFLECTION.md](./REFLECTION.md)

## Known Limitations
- The AI cannot visually parse a live website without screenshots, so it relies on the provided DOM/JSX context.
- AI recommendations do not replace manual WCAG compliance testing.
