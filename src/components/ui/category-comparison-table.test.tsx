import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { CategoryComparisonTable } from "./category-comparison-table"
import type { AnalysisResult } from "@/lib/storage"

const mockBefore: AnalysisResult = {
  summary: "Needs work",
  overallScore: 60,
  categoryScores: {
    accessibility: 50,
    responsiveDesign: 60,
    visualHierarchy: 70,
    interactionDesign: 60,
    contentClarity: 80,
    uxClarity: 50 // Note: in real API uxClarity might map to codeQuality or similar
  },
  issues: [],
  quickWins: [],
  priorityPlan: { now: [], next: [], later: [] },
  positiveFindings: [],
  confidence: 0.9,
  limitations: []
}

const mockAfter: AnalysisResult = {
  ...mockBefore,
  overallScore: 90,
  categoryScores: {
    accessibility: 90,
    responsiveDesign: 85,
    visualHierarchy: 95,
    interactionDesign: 90,
    contentClarity: 90,
    uxClarity: 85
  }
}

describe("CategoryComparisonTable", () => {
  it("renders correctly with before and after scores", () => {
    render(<CategoryComparisonTable beforeAnalysis={mockBefore} afterAnalysis={mockAfter} />)
    
    // Check headers
    expect(screen.getByText("Category")).toBeDefined()
    expect(screen.getByText("Before")).toBeDefined()
    expect(screen.getByText("After")).toBeDefined()
    expect(screen.getByText("Change")).toBeDefined()
    
    // Check specific categories and their scores
    expect(screen.getByText("Accessibility")).toBeDefined()
    
    // The accessibility diff should be +40
    expect(screen.getByText("+40")).toBeDefined()
    
    // Check visual hierarchy
    expect(screen.getByText("Visual Hierarchy")).toBeDefined()
    
    // Visual hierarchy diff +25 (two elements have +25)
    expect(screen.getAllByText("+25").length).toBe(2)
  })
})
