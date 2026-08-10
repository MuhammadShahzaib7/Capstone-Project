import type { SavedAnalysis } from "./storage"

export const demoAnalyses: SavedAnalysis[] = [
  {
    id: "demo-v1",
    projectId: "orbit-workspace",
    projectName: "Orbit Workspace Dashboard",
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 14).toISOString(), // 14 days ago
    analysisType: "UI/UX Review",
    device: "Desktop",
    result: {
      summary: "Initial analysis of Orbit Workspace Dashboard. Significant accessibility and visual hierarchy issues were found.",
      overallScore: 64,
      categoryScores: {
        uxClarity: 60,
        accessibility: 55,
        responsiveDesign: 70,
        visualHierarchy: 62,
        interactionDesign: 68,
        contentClarity: 72
      },
      issues: [
        {
          id: "issue-1",
          title: "Low contrast text in secondary navigation",
          category: "accessibility",
          severity: "critical",
          description: "The contrast ratio of secondary navigation items falls below the WCAG AA minimum of 4.5:1.",
          evidence: "Observed in sidebar component, hex #888888 on #FFFFFF.",
          impact: "Users with visual impairments cannot read the navigation.",
          recommendation: "Increase text contrast to at least #595959.",
          estimatedEffort: "small",
          confidence: 0.95
        },
        {
          id: "issue-2",
          title: "Missing focus indicators on interactive elements",
          category: "accessibility",
          severity: "high",
          description: "Primary action buttons do not have a visible focus state when navigating via keyboard.",
          evidence: "Buttons use 'outline-none' without a focus-visible alternative.",
          impact: "Keyboard users cannot determine which element has focus.",
          recommendation: "Add focus-visible classes such as 'focus-visible:ring-2 focus-visible:ring-primary'.",
          estimatedEffort: "small",
          confidence: 0.98
        },
        {
          id: "issue-3",
          title: "Primary Call to Action lacks visual weight",
          category: "visualHierarchy",
          severity: "medium",
          description: "The 'Create Project' button blends in with secondary actions.",
          evidence: "Button uses the same background color and size as cancel actions.",
          impact: "Users take longer to identify the primary next step.",
          recommendation: "Use a distinct primary color for the main CTA and keep secondary actions as outlines.",
          estimatedEffort: "small",
          confidence: 0.88
        },
        {
          id: "issue-4",
          title: "Insufficient spacing in data tables",
          category: "uxClarity",
          severity: "medium",
          description: "Table rows are too dense, making it difficult to scan across columns.",
          evidence: "Row padding is set to py-1.",
          impact: "Increases cognitive load and reading errors.",
          recommendation: "Increase row padding to py-3 and add subtle row borders.",
          estimatedEffort: "small",
          confidence: 0.90
        },
        {
          id: "issue-5",
          title: "Form fields missing visible labels",
          category: "accessibility",
          severity: "high",
          description: "Search inputs rely entirely on placeholder text.",
          evidence: "No <label> or aria-label present.",
          impact: "Screen readers announce input incorrectly, and users lose context when typing.",
          recommendation: "Add visually hidden labels for screen readers or visible labels.",
          estimatedEffort: "medium",
          confidence: 0.96
        }
      ],
      quickWins: [
        { title: "Fix button contrast", description: "Update secondary button text color", effort: "small", impact: "high" },
        { title: "Add focus states", description: "Implement focus-visible outline on all buttons", effort: "small", impact: "high" },
        { title: "Increase table spacing", description: "Change table cell padding from py-1 to py-3", effort: "small", impact: "medium" }
      ],
      priorityPlan: {
        now: [
          { title: "Address all contrast issues", description: "Update color palette to meet WCAG AA", effort: "small", impact: "high" },
          { title: "Add focus indicators", description: "Ensure keyboard accessibility", effort: "small", impact: "high" }
        ],
        next: [
          { title: "Redesign primary CTA", description: "Make primary actions stand out", effort: "small", impact: "medium" },
          { title: "Add form labels", description: "Update all inputs to use proper labels", effort: "medium", impact: "high" }
        ],
        later: [
          { title: "Revamp table layout", description: "Implement better spacing and responsive behavior", effort: "large", impact: "medium" }
        ]
      },
      positiveFindings: [
        "Clear and concise heading structure",
        "Consistent typography throughout the dashboard",
        "Fast loading performance indicated by DOM structure"
      ],
      confidence: 0.92,
      limitations: ["Cannot test dynamic state interactions without a running application"]
    }
  },
  {
    id: "demo-v2",
    projectId: "orbit-workspace",
    projectName: "Orbit Workspace Dashboard",
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(), // 7 days ago
    analysisType: "UI/UX Review",
    device: "Desktop",
    result: {
      summary: "Second iteration of Orbit Workspace Dashboard. Accessibility has improved significantly, but responsive issues remain.",
      overallScore: 78,
      categoryScores: {
        uxClarity: 75,
        accessibility: 88,
        responsiveDesign: 70,
        visualHierarchy: 78,
        interactionDesign: 76,
        contentClarity: 79
      },
      issues: [
        {
          id: "issue-2-1",
          title: "Horizontal scrolling on smaller viewports",
          category: "responsiveDesign",
          severity: "high",
          description: "Data table overflows horizontally below 1024px without a scrollable container.",
          evidence: "Table lacks overflow-x-auto wrapper.",
          impact: "Breaks layout and usability on tablets.",
          recommendation: "Wrap the table in a container with overflow-x-auto.",
          estimatedEffort: "small",
          confidence: 0.95
        },
        {
          id: "issue-2-2",
          title: "Modals lack focus trapping",
          category: "accessibility",
          severity: "medium",
          description: "When the 'Create Project' modal is open, focus can still escape to the background.",
          evidence: "Keyboard testing simulates focus moving outside dialog.",
          impact: "Keyboard users may interact with hidden elements.",
          recommendation: "Use a robust dialog primitive or implement focus trapping.",
          estimatedEffort: "medium",
          confidence: 0.89
        }
      ],
      quickWins: [
        { title: "Add table overflow", description: "Add overflow-x-auto to table wrapper", effort: "small", impact: "high" }
      ],
      priorityPlan: {
        now: [
          { title: "Fix responsive table", description: "Ensure table scrolls horizontally", effort: "small", impact: "high" }
        ],
        next: [
          { title: "Implement Focus Trap", description: "Add focus trapping to all modals", effort: "medium", impact: "medium" }
        ],
        later: []
      },
      positiveFindings: [
        "Contrast issues from previous analysis have been fully resolved.",
        "Primary CTAs are now clearly identifiable.",
        "Focus indicators are visible and consistent."
      ],
      confidence: 0.94,
      limitations: []
    }
  },
  {
    id: "demo-v3",
    projectId: "orbit-workspace",
    projectName: "Orbit Workspace Dashboard",
    date: new Date().toISOString(),
    analysisType: "UI/UX Review",
    device: "Desktop",
    result: {
      summary: "Latest analysis of Orbit Workspace Dashboard. Excellent accessibility, visual hierarchy, and responsive behavior.",
      overallScore: 91,
      categoryScores: {
        uxClarity: 92,
        accessibility: 96,
        responsiveDesign: 90,
        visualHierarchy: 94,
        interactionDesign: 88,
        contentClarity: 85
      },
      issues: [
        {
          id: "issue-3-1",
          title: "Minor tooltip delay",
          category: "interactionDesign",
          severity: "low",
          description: "Tooltips appear instantly, which can cause flickering during mouse traversal.",
          evidence: "No delay defined in tooltip component.",
          impact: "Slight annoyance for fast mouse users.",
          recommendation: "Add a 200ms delay to tooltip appearance.",
          estimatedEffort: "small",
          confidence: 0.85
        }
      ],
      quickWins: [
        { title: "Add tooltip delay", description: "Set delay to 200ms", effort: "small", impact: "low" }
      ],
      priorityPlan: {
        now: [],
        next: [
          { title: "Polish interactions", description: "Add subtle delays to tooltips", effort: "small", impact: "low" }
        ],
        later: []
      },
      positiveFindings: [
        "Modals now trap focus correctly.",
        "Data tables are fully responsive and scroll horizontally on small screens.",
        "Exceptional adherence to WCAG AA guidelines."
      ],
      confidence: 0.95,
      limitations: []
    }
  }
]

export const loadDemoData = () => {
  const existing = localStorage.getItem("ui-evolution-analyses")
  if (!existing || JSON.parse(existing).length === 0) {
    localStorage.setItem("ui-evolution-analyses", JSON.stringify(demoAnalyses))
  }
}
