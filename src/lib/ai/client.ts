import { z } from "zod"
import type { AnalysisResultParsed } from "./schemas"
import { getSystemPrompt } from "./prompts"
import { analysisResultSchema, codeImprovementSchema } from "./schemas"
import type { CodeImprovementParsed } from "./schemas"
import type { AnalysisType, DeviceType, AnalysisResult } from "../storage"
import { demoAnalyses } from "../demo-data"

export interface AnalysisRequest {
  projectName: string
  analysisType: AnalysisType
  device: DeviceType
  audience: string
  context: string
  input: string
  demoMode?: boolean
}

export class APIError extends Error {
  code: string
  constructor(message: string, code: string) {
    super(message)
    this.code = code
  }
}

export const analyzeInterface = async (request: AnalysisRequest): Promise<AnalysisResultParsed> => {
  // Demo mode mock
  if (request.demoMode) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(demoAnalyses[2].result) // return latest v3 as demo
      }, 3000)
    })
  }

  const systemPrompt = getSystemPrompt(request.context)
  const fullInput = `
Project Name: ${request.projectName}
Analysis Type: ${request.analysisType}
Target Device: ${request.device}
Target Audience: ${request.audience}

INTERFACE INPUT:
${request.input}
`

  try {
    const response = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        input: fullInput,
        systemPrompt,
      })
    })

    const data = await response.json()

    if (!response.ok) {
      throw new APIError(data.message || "Unknown error", data.error || "UNKNOWN")
    }

    // Validate structured output
    const validated = analysisResultSchema.parse(data)
    return validated

  } catch (error: any) {
    if (error instanceof z.ZodError) {
      console.error("Zod Validation Error:", error)
      throw new APIError("AI returned an unexpected analysis format.", "VALIDATION_ERROR")
    }
    if (error instanceof APIError) {
      throw error
    }
    throw new APIError(error.message || "Network error", "NETWORK_ERROR")
  }
}

export interface ImproveRequest {
  code: string
  analysis: AnalysisResult
  customRules?: string[]
  demoMode?: boolean
}

export const improveCode = async (request: ImproveRequest): Promise<CodeImprovementParsed> => {
  if (request.demoMode) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          improvedCode: `// Improved Code
import React from 'react';

const ContactForm = () => {
  return (
    <div className="p-4 bg-white rounded shadow max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Contact Us</h2>
      <form className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium">Name</label>
          <input id="name" type="text" className="border rounded px-3 py-2 w-full" placeholder="Enter name" />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium">Email</label>
          <input id="email" type="email" className="border rounded px-3 py-2 w-full" placeholder="you@example.com" />
        </div>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full">
          Submit
        </button>
      </form>
    </div>
  );
};
export default ContactForm;`,
          changes: [
            { category: "Accessibility", description: "Added semantic labels and explicit htmlFor bindings", reason: "Required for screen readers" },
            { category: "UX", description: "Replaced clickable div with semantic button", reason: "Enables keyboard submission" }
          ],
          preservedFunctionality: ["Form submission capability", "Contact fields"],
          remainingConcerns: ["Form needs actual submission handler logic"]
        })
      }, 3000)
    })
  }

  try {
    const response = await fetch("/api/improve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        code: request.code,
        analysis: request.analysis,
        customRules: request.customRules || []
      })
    })

    const data = await response.json()

    if (!response.ok) {
      throw new APIError(data.message || "Unknown error", data.error || "UNKNOWN")
    }

    const validated = codeImprovementSchema.parse(data)
    return validated

  } catch (error: any) {
    if (error instanceof z.ZodError) {
      console.error("Zod Validation Error:", error)
      throw new APIError("AI returned an unexpected improvement format.", "VALIDATION_ERROR")
    }
    if (error instanceof APIError) {
      throw error
    }
    throw new APIError(error.message || "Network error", "NETWORK_ERROR")
  }
}
