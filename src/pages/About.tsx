export default function About() {
  return (
    <div className="p-8 max-w-3xl">
      <h1 className="text-3xl font-bold tracking-tight mb-6">About UI Evolution</h1>
      <div className="prose prose-neutral dark:prose-invert">
        <p className="text-lg text-muted-foreground mb-4">
          UI Evolution is an AI-powered frontend UX optimization workspace built for frontend developers who want practical feedback on interface quality before shipping.
        </p>
        <p className="mb-4">
          It analyzes UI/component input across usability, accessibility, responsive behavior, hierarchy, interaction, and content clarity, then converts structured Gemini output into prioritized recommendations and measurable before/after comparisons.
        </p>
        <div className="bg-muted p-4 rounded-lg mt-8">
          <h3 className="font-semibold mb-2">Important Note on AI limitations</h3>
          <p className="text-sm">
            AI recommendations are suggestions, not automated accessibility certification. AI does not guarantee WCAG compliance and cannot replace human usability testing. Developers should validate recommendations with real browser tooling.
          </p>
        </div>
      </div>
    </div>
  )
}
