import { GoogleGenAI, Type } from "@google/genai"

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  const apiKey = process.env.GEMINI_API_KEY
  const modelName = process.env.GEMINI_MODEL || "gemini-3.5-flash"

  if (!apiKey) {
    return res.status(500).json({ error: "GEMINI_AUTH_ERROR", message: "API key is not configured on the server." })
  }

  try {
    const ai = new GoogleGenAI({ apiKey })
    const { input, systemPrompt } = req.body

    const recommendationSchema = {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        description: { type: Type.STRING },
        effort: { type: Type.STRING },
        impact: { type: Type.STRING }
      },
      required: ["title", "description", "effort", "impact"]
    }

    const issueSchema = {
      type: Type.OBJECT,
      properties: {
        id: { type: Type.STRING },
        title: { type: Type.STRING },
        category: { type: Type.STRING },
        severity: { type: Type.STRING },
        description: { type: Type.STRING },
        evidence: { type: Type.STRING },
        impact: { type: Type.STRING },
        recommendation: { type: Type.STRING },
        estimatedEffort: { type: Type.STRING },
        confidence: { type: Type.NUMBER }
      },
      required: ["id", "title", "category", "severity", "description", "evidence", "impact", "recommendation", "estimatedEffort", "confidence"]
    }

    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        summary: { type: Type.STRING },
        overallScore: { type: Type.INTEGER },
        categoryScores: {
          type: Type.OBJECT,
          properties: {
            uxClarity: { type: Type.INTEGER },
            accessibility: { type: Type.INTEGER },
            responsiveDesign: { type: Type.INTEGER },
            visualHierarchy: { type: Type.INTEGER },
            interactionDesign: { type: Type.INTEGER },
            contentClarity: { type: Type.INTEGER }
          },
          required: ["uxClarity", "accessibility", "responsiveDesign", "visualHierarchy", "interactionDesign", "contentClarity"]
        },
        issues: {
          type: Type.ARRAY,
          items: issueSchema
        },
        quickWins: {
          type: Type.ARRAY,
          items: recommendationSchema
        },
        priorityPlan: {
          type: Type.OBJECT,
          properties: {
            now: { type: Type.ARRAY, items: recommendationSchema },
            next: { type: Type.ARRAY, items: recommendationSchema },
            later: { type: Type.ARRAY, items: recommendationSchema }
          },
          required: ["now", "next", "later"]
        },
        positiveFindings: { type: Type.ARRAY, items: { type: Type.STRING } },
        confidence: { type: Type.NUMBER },
        limitations: { type: Type.ARRAY, items: { type: Type.STRING } }
      },
      required: ["summary", "overallScore", "categoryScores", "issues", "quickWins", "priorityPlan", "positiveFindings", "confidence", "limitations"]
    }

    const response = await ai.models.generateContent({
      model: modelName,
      contents: input,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: responseSchema
      }
    })

    const text = response.text
    if (!text) {
      throw new Error("Empty response from Gemini")
    }
    
    // Parse to ensure it's valid JSON before sending
    const data = JSON.parse(text)
    return res.status(200).json(data)
  } catch (error: any) {
    console.error("Gemini API Error:", error)
    
    // Map errors safely
    if (error?.status === 429) {
      return res.status(429).json({ error: "GEMINI_RATE_LIMITED", message: "Too many requests. Please try again later." })
    }
    if (error?.name === "SyntaxError") {
      return res.status(500).json({ error: "GEMINI_INVALID_RESPONSE", message: "AI returned malformed output." })
    }
    
    return res.status(500).json({ error: "GEMINI_PROVIDER_ERROR", message: "Failed to communicate with AI provider." })
  }
}
