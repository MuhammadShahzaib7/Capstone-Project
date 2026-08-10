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
    const { code, analysis, customRules } = req.body

    const changeSchema = {
      type: Type.OBJECT,
      properties: {
        category: { type: Type.STRING },
        description: { type: Type.STRING },
        reason: { type: Type.STRING }
      },
      required: ["category", "description", "reason"]
    }

    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        improvedCode: { type: Type.STRING },
        changes: {
          type: Type.ARRAY,
          items: changeSchema
        },
        preservedFunctionality: { type: Type.ARRAY, items: { type: Type.STRING } },
        remainingConcerns: { type: Type.ARRAY, items: { type: Type.STRING } }
      },
      required: ["improvedCode", "changes", "preservedFunctionality", "remainingConcerns"]
    }

    const systemPrompt = `You are an expert Frontend UX Architect and Accessibility Specialist.
Your goal is to take a piece of frontend code and its UX analysis, and rewrite the code to fix the identified issues.

RULES:
1. Preserve existing functionality and business logic.
2. Preserve the intended UI visual design and behavior.
3. Improve accessibility, semantic structure, responsiveness, UX, and code quality based on the provided analysis.
4. Do NOT introduce unrelated features or external libraries.
5. Return the full, complete improved code without any markdown wrapping (the JSON schema handles it).
6. Provide a detailed changelog of what you improved and why.
${customRules && customRules.length > 0 ? `\nCUSTOM COMPANY GUIDELINES:\n${customRules.map((r: string) => "- " + r).join('\n')}\n(You MUST follow these custom rules in your improved code).` : ''}`

    const prompt = `
ORIGINAL CODE:
${code}

ORIGINAL ANALYSIS:
${JSON.stringify(analysis, null, 2)}
`

    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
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
    
    const data = JSON.parse(text)
    return res.status(200).json(data)
  } catch (error: any) {
    console.error("Gemini Improve API Error:", error)
    
    if (error?.status === 429) {
      return res.status(429).json({ error: "GEMINI_RATE_LIMITED", message: "Too many requests. Please try again later." })
    }
    if (error?.name === "SyntaxError") {
      return res.status(500).json({ error: "GEMINI_INVALID_RESPONSE", message: "AI returned malformed output." })
    }
    
    return res.status(500).json({ error: "GEMINI_PROVIDER_ERROR", message: "Failed to communicate with AI provider." })
  }
}
