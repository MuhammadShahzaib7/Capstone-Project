import { useEffect, useState } from "react"
import { storage } from "@/lib/storage"
import type { SavedAnalysis } from "@/lib/storage"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScoreRing } from "@/components/ui/score-ring"
import { ArrowRight, TrendingUp, TrendingDown, Minus } from "lucide-react"

export default function Evolution() {
  const [analyses, setAnalyses] = useState<SavedAnalysis[]>([])
  
  // For the sake of simplicity, we auto-select the oldest and newest analysis of a project if possible.
  const [v1, setV1] = useState<SavedAnalysis | null>(null)
  const [v2, setV2] = useState<SavedAnalysis | null>(null)

  useEffect(() => {
    const data = storage.getAnalyses().sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    setAnalyses(data)
    
    // Auto-select demo data versions if available
    if (data.length >= 2) {
      setV1(data[0]) // oldest
      setV2(data[data.length - 1]) // newest
    }
  }, [])

  if (analyses.length < 2) {
    return (
      <div className="p-8 max-w-4xl mx-auto text-center mt-20">
        <h2 className="text-2xl font-bold mb-4">Not enough data</h2>
        <p className="text-muted-foreground mb-8">You need at least two saved analyses to compare their evolution.</p>
      </div>
    )
  }

  const renderComparison = (label: string, score1: number, score2: number) => {
    const diff = score2 - score1
    return (
      <div className="flex items-center justify-between p-4 border-b last:border-0">
        <span className="font-medium flex-1">{label}</span>
        <div className="flex items-center gap-8 flex-1 justify-end">
          <span className="text-xl font-bold opacity-70 w-8 text-right">{score1}</span>
          <ArrowRight className="w-4 h-4 text-muted-foreground" />
          <span className="text-xl font-bold w-8 text-right">{score2}</span>
          <div className={`flex items-center gap-1 w-16 justify-end font-semibold ${
            diff > 0 ? "text-green-500" : diff < 0 ? "text-red-500" : "text-muted-foreground"
          }`}>
            {diff > 0 ? <TrendingUp className="w-4 h-4" /> : diff < 0 ? <TrendingDown className="w-4 h-4" /> : <Minus className="w-4 h-4" />}
            {diff > 0 ? `+${diff}` : diff}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold tracking-tight mb-2">UI Evolution</h1>
      <p className="text-muted-foreground mb-8">Measure UI evolution and improvements over time.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <Card className="border-dashed">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">BEFORE (Version 1)</CardTitle>
            <select 
              className="mt-2 block w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              value={v1?.id || ""}
              onChange={(e) => setV1(analyses.find(a => a.id === e.target.value) || null)}
            >
              {analyses.map(a => (
                <option key={a.id} value={a.id}>{a.projectName} ({new Date(a.date).toLocaleDateString()})</option>
              ))}
            </select>
          </CardHeader>
          <CardContent className="flex justify-center p-6">
            {v1 && <ScoreRing score={v1.result.overallScore} size={140} />}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">AFTER (Version 2)</CardTitle>
            <select 
              className="mt-2 block w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              value={v2?.id || ""}
              onChange={(e) => setV2(analyses.find(a => a.id === e.target.value) || null)}
            >
              {analyses.map(a => (
                <option key={a.id} value={a.id}>{a.projectName} ({new Date(a.date).toLocaleDateString()})</option>
              ))}
            </select>
          </CardHeader>
          <CardContent className="flex justify-center p-6">
            {v2 && <ScoreRing score={v2.result.overallScore} size={140} />}
          </CardContent>
        </Card>
      </div>

      {v1 && v2 && (
        <Card>
          <CardHeader>
            <CardTitle>Score Comparison</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="flex flex-col">
              {renderComparison("Overall UX Score", v1.result.overallScore, v2.result.overallScore)}
              {renderComparison("UX Clarity", v1.result.categoryScores.uxClarity, v2.result.categoryScores.uxClarity)}
              {renderComparison("Accessibility", v1.result.categoryScores.accessibility, v2.result.categoryScores.accessibility)}
              {renderComparison("Responsive Design", v1.result.categoryScores.responsiveDesign, v2.result.categoryScores.responsiveDesign)}
              {renderComparison("Visual Hierarchy", v1.result.categoryScores.visualHierarchy, v2.result.categoryScores.visualHierarchy)}
              {renderComparison("Interaction Design", v1.result.categoryScores.interactionDesign, v2.result.categoryScores.interactionDesign)}
              {renderComparison("Content Clarity", v1.result.categoryScores.contentClarity, v2.result.categoryScores.contentClarity)}
            </div>
          </CardContent>
        </Card>
      )}

      <h2 className="text-2xl font-bold tracking-tight mt-16 mb-6">Evolution Timeline</h2>
      <div className="space-y-6">
        {analyses.filter(a => a.projectId === (v2?.projectId || v1?.projectId)).map((analysis, index) => (
          <div key={analysis.id} className="flex gap-4 relative">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                v{index + 1}
              </div>
              {index !== analyses.length - 1 && <div className="w-0.5 h-full bg-border mt-2" />}
            </div>
            <Card className="flex-1 mb-6">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-lg">Version {index + 1}</h3>
                    <p className="text-sm text-muted-foreground">{new Date(analysis.date).toLocaleDateString()} • {analysis.analysisType}</p>
                  </div>
                  <div className="text-2xl font-bold">{analysis.result.overallScore}</div>
                </div>
                <p className="text-muted-foreground">{analysis.result.summary}</p>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  )
}
