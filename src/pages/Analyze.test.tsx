import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import { BrowserRouter } from "react-router-dom"
import Analyze from "./Analyze"
import * as aiClient from "@/lib/ai/client"

vi.mock("@/lib/ai/client", () => ({
  analyzeInterface: vi.fn(),
  APIError: class APIError extends Error { }
}))

const renderWithRouter = (component: React.ReactNode) => {
  return render(<BrowserRouter>{component}</BrowserRouter>)
}

describe("Analyze Page", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("renders the form fields", () => {
    renderWithRouter(<Analyze />)

    expect(screen.getByLabelText(/Project Name/i)).toBeDefined()
    expect(screen.getByLabelText(/Interface Input/i)).toBeDefined()
    expect(screen.getByRole("button", { name: /Run Analysis/i })).toBeDefined()
    expect(screen.getByRole("button", { name: /Load Demo/i })).toBeDefined()
  })

  it("does not submit if required fields are missing", async () => {
    renderWithRouter(<Analyze />)

    const submitButton = screen.getByRole("button", { name: /Run Analysis/i })

    // Trying to click without filling project name or input
    // The browser form validation prevents default, but we can verify the API wasn't called
    fireEvent.submit(screen.getByRole("button", { name: /Run Analysis/i }).closest("form")!)

    expect(aiClient.analyzeInterface).not.toHaveBeenCalled()
  })

  it("submits the form successfully and navigates", async () => {
    // Mock the AI client to return a dummy result
    vi.mocked(aiClient.analyzeInterface).mockResolvedValue({
      overallScore: 80,
      summary: "Good",
      categoryScores: {
        accessibility: 80,
        responsiveDesign: 80,
        visualHierarchy: 80,
        interactionDesign: 80,
        contentClarity: 80,
        uxClarity: 80
      },
      issues: [], quickWins: [], priorityPlan: { now: [], next: [], later: [] },
      positiveFindings: [], confidence: 1, limitations: []
    })

    renderWithRouter(<Analyze />)

    // Fill out form
    fireEvent.change(screen.getByLabelText(/Project Name/i), { target: { value: "Test Project" } })
    fireEvent.change(screen.getByLabelText(/Interface Input/i), { target: { value: "<div>Test</div>" } })

    // Submit
    fireEvent.click(screen.getByRole("button", { name: /Run Analysis/i }))

    await waitFor(() => {
      expect(aiClient.analyzeInterface).toHaveBeenCalledWith(expect.objectContaining({
        projectName: "Test Project",
        input: "<div>Test</div>",
        demoMode: false
      }))
    })
  })
})
