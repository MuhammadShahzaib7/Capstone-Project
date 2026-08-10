// Types
export type Severity = "critical" | "high" | "medium" | "low"
export type Effort = "small" | "medium" | "large"
export type DeviceType = "Mobile" | "Tablet" | "Desktop" | "All"
export type AnalysisType = "UI/UX Review" | "Accessibility Review" | "Responsive Design Review" | "Frontend Component Review"

export interface CategoryScores {
  uxClarity: number
  accessibility: number
  responsiveDesign: number
  visualHierarchy: number
  interactionDesign: number
  contentClarity: number
}

export interface Issue {
  id: string
  title: string
  category: string
  severity: Severity
  description: string
  evidence: string
  impact: string
  recommendation: string
  estimatedEffort: Effort
  confidence: number
}

export interface Recommendation {
  title: string
  description: string
  effort: Effort
  impact: "high" | "medium" | "low"
}

export interface AnalysisResult {
  summary: string
  overallScore: number
  categoryScores: CategoryScores
  issues: Issue[]
  quickWins: Recommendation[]
  priorityPlan: {
    now: Recommendation[]
    next: Recommendation[]
    later: Recommendation[]
  }
  positiveFindings: string[]
  confidence: number
  limitations: string[]
}

export interface ImprovementChange {
  category: string
  description: string
  reason: string
}

export interface CodeImprovement {
  originalCode: string
  improvedCode: string
  changes: ImprovementChange[]
  preservedFunctionality: string[]
  remainingConcerns: string[]
  improvedAnalysis: AnalysisResult
}

export interface SavedAnalysis {
  id: string
  projectId: string
  projectName: string
  date: string
  analysisType: AnalysisType
  device: DeviceType
  result: AnalysisResult
  originalInput?: string
  improvement?: CodeImprovement
}

const STORAGE_KEY = "ui-evolution-analyses"
const RULES_STORAGE_KEY = "ui-evolution-rules"

export const storage = {
  getAnalyses: (): SavedAnalysis[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEY)
      return data ? JSON.parse(data) : []
    } catch (error) {
      console.error("Failed to parse local storage data:", error)
      return []
    }
  },
  
  getAnalysis: (id: string): SavedAnalysis | undefined => {
    return storage.getAnalyses().find(a => a.id === id)
  },

  saveAnalysis: (analysis: SavedAnalysis) => {
    try {
      const analyses = storage.getAnalyses()
      const index = analyses.findIndex(a => a.id === analysis.id)
      if (index >= 0) {
        analyses[index] = analysis
      } else {
        analyses.push(analysis)
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(analyses))
    } catch (error) {
      console.error("Failed to save to local storage:", error)
    }
  },

  deleteAnalysis: (id: string) => {
    try {
      const analyses = storage.getAnalyses().filter(a => a.id !== id)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(analyses))
    } catch (error) {
      console.error("Failed to delete from local storage:", error)
    }
  },
  
  clearAll: () => {
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch (error) {
      console.error("Failed to clear local storage:", error)
    }
  },

  getCustomRules: (): string[] => {
    try {
      const data = localStorage.getItem(RULES_STORAGE_KEY)
      return data ? JSON.parse(data) : []
    } catch (error) {
      console.error("Failed to parse custom rules:", error)
      return []
    }
  },

  saveCustomRules: (rules: string[]) => {
    try {
      localStorage.setItem(RULES_STORAGE_KEY, JSON.stringify(rules))
    } catch (error) {
      console.error("Failed to save custom rules:", error)
    }
  }
}
