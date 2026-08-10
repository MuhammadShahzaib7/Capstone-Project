import { z } from "zod"

export const recommendationSchema = z.object({
  title: z.string().catch("Recommendation"),
  description: z.string().catch("Description missing"),
  effort: z.string().catch("medium"),
  impact: z.string().catch("medium")
})

export const issueSchema = z.object({
  id: z.string().catch("1"),
  title: z.string().catch("Issue"),
  category: z.string().catch("General"),
  severity: z.string().catch("medium"),
  description: z.string().catch(""),
  evidence: z.string().catch(""),
  impact: z.string().catch(""),
  recommendation: z.string().catch(""),
  estimatedEffort: z.string().catch("medium"),
  confidence: z.coerce.number().catch(0.8)
})

export const analysisResultSchema = z.object({
  summary: z.string().catch("AI provided no summary."),
  overallScore: z.coerce.number().catch(50),
  categoryScores: z.object({
    uxClarity: z.coerce.number().catch(50),
    accessibility: z.coerce.number().catch(50),
    responsiveDesign: z.coerce.number().catch(50),
    visualHierarchy: z.coerce.number().catch(50),
    interactionDesign: z.coerce.number().catch(50),
    contentClarity: z.coerce.number().catch(50)
  }).catch({
    uxClarity: 50, accessibility: 50, responsiveDesign: 50, visualHierarchy: 50, interactionDesign: 50, contentClarity: 50
  }),
  issues: z.array(issueSchema).catch([]),
  quickWins: z.array(recommendationSchema).catch([]),
  priorityPlan: z.object({
    now: z.array(recommendationSchema).catch([]),
    next: z.array(recommendationSchema).catch([]),
    later: z.array(recommendationSchema).catch([])
  }).catch({ now: [], next: [], later: [] }),
  positiveFindings: z.array(z.string()).catch([]),
  confidence: z.coerce.number().catch(0.8),
  limitations: z.array(z.string()).catch([])
})

export type AnalysisResultParsed = z.infer<typeof analysisResultSchema>
export type IssueParsed = z.infer<typeof issueSchema>
export type RecommendationParsed = z.infer<typeof recommendationSchema>

export const improvementChangeSchema = z.object({
  category: z.string().catch("General"),
  description: z.string().catch("Description missing"),
  reason: z.string().catch("")
})

export const codeImprovementSchema = z.object({
  improvedCode: z.string().catch(""),
  changes: z.array(improvementChangeSchema).catch([]),
  preservedFunctionality: z.array(z.string()).catch([]),
  remainingConcerns: z.array(z.string()).catch([])
})

export type CodeImprovementParsed = z.infer<typeof codeImprovementSchema>
