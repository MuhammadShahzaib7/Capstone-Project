import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { storage } from "@/lib/storage"
import type { SavedAnalysis } from "@/lib/storage"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ScoreRing } from "@/components/ui/score-ring"
import { ArrowRight, TrendingUp, TrendingDown, Minus, Sparkles, Wand2, CheckCircle2, ArrowUpRight } from "lucide-react"

export default function Evolution() {
  const [improvedAnalyses, setImprovedAnalyses] = useState<SavedAnalysis[]>([])

  useEffect(() => {
    const data = storage.getAnalyses()
      .filter(a => a.improvement && a.improvement.improvedAnalysis)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    setImprovedAnalyses(data)
  }, [])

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

  if (improvedAnalyses.length === 0) {
    return (
      <div className="p-8 max-w-4xl mx-auto text-center mt-20">
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Sparkles className="w-10 h-10 text-primary opacity-50" />
        </div>
        <h2 className="text-2xl font-bold mb-4">No evolutions yet</h2>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          Run an analysis and then use the AI Code Improvement Lab to generate improvements. Your before &amp; after comparisons will appear here automatically.
        </p>
        <Link to="/analyze" className={buttonVariants()}>Run an Analysis</Link>
      </div>
    )
  }

  // Summary stats
  const totalImprovements = improvedAnalyses.reduce((sum, a) => sum + (a.improvement?.changes.length || 0), 0)
  const avgScoreJump = Math.round(
    improvedAnalyses.reduce((sum, a) => {
      const before = a.result.overallScore
      const after = a.improvement!.improvedAnalysis.overallScore
      return sum + (after - before)
    }, 0) / improvedAnalyses.length
  )

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold tracking-tight mb-2">UI Evolution</h1>
      <p className="text-muted-foreground mb-8">Track how your projects evolved through AI improvements.</p>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-sm text-muted-foreground mb-1">Projects Improved</div>
            <div className="text-4xl font-bold text-primary">{improvedAnalyses.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-sm text-muted-foreground mb-1">Total Improvements Made</div>
            <div className="text-4xl font-bold text-green-500">{totalImprovements}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-sm text-muted-foreground mb-1">Avg Score Jump</div>
            <div className={`text-4xl font-bold ${avgScoreJump > 0 ? 'text-green-500' : avgScoreJump < 0 ? 'text-red-500' : 'text-muted-foreground'}`}>
              {avgScoreJump > 0 ? '+' : ''}{avgScoreJump}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Per-Project Evolution Cards */}
      <h2 className="text-2xl font-bold tracking-tight mb-6 flex items-center gap-2">
        <Sparkles className="w-6 h-6 text-primary" /> Project Evolutions
      </h2>

      <div className="space-y-8">
        {improvedAnalyses.map(analysis => {
          const before = analysis.result
          const after = analysis.improvement!.improvedAnalysis
          const changes = analysis.improvement!.changes
          const scoreDiff = after.overallScore - before.overallScore
          const issuesDiff = before.issues.length - after.issues.length

          return (
            <Card key={analysis.id} className="overflow-hidden">
              {/* Project Header */}
              <CardHeader className="bg-gradient-to-r from-card to-muted/30 border-b">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-xl flex items-center gap-2">
                      {analysis.projectName}
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-500/15 text-green-600 dark:text-green-400 text-xs font-semibold border border-green-500/20">
                        <Sparkles className="w-3 h-3" /> Evolved
                      </span>
                    </CardTitle>
                    <CardDescription>
                      {analysis.analysisType} • {analysis.device} • {new Date(analysis.date).toLocaleDateString()}
                    </CardDescription>
                  </div>
                  <Link
                    to={`/analysis/${analysis.id}`}
                    className={buttonVariants({ variant: "outline", size: "sm" })}
                  >
                    View Full Report <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                  </Link>
                </div>
              </CardHeader>

              <CardContent className="p-0">
                {/* Before / After Score */}
                <div className="grid grid-cols-1 sm:grid-cols-3 border-b">
                  <div className="flex flex-col items-center justify-center p-6 border-b sm:border-b-0 sm:border-r">
                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-3">Before</div>
                    <ScoreRing score={before.overallScore} size={90} strokeWidth={6} />
                  </div>
                  <div className="flex flex-col items-center justify-center p-6 border-b sm:border-b-0 sm:border-r">
                    <div className="text-xs text-primary uppercase tracking-wider mb-3">After</div>
                    <ScoreRing score={after.overallScore} size={90} strokeWidth={6} />
                  </div>
                  <div className="flex flex-col items-center justify-center p-6 gap-2">
                    <div className={`text-3xl font-bold ${scoreDiff > 0 ? 'text-green-500' : scoreDiff < 0 ? 'text-red-500' : 'text-muted-foreground'}`}>
                      {scoreDiff > 0 ? '+' : ''}{scoreDiff}
                    </div>
                    <div className="text-xs text-muted-foreground">Points Gained</div>
                    {issuesDiff > 0 && (
                      <div className="text-sm text-green-600 dark:text-green-400 font-medium mt-1">
                        {issuesDiff} issue{issuesDiff !== 1 ? 's' : ''} resolved
                      </div>
                    )}
                  </div>
                </div>

                {/* Category Comparison */}
                <div className="p-0">
                  {renderComparison("Overall UX Score", before.overallScore, after.overallScore)}
                  {renderComparison("UX Clarity", before.categoryScores.uxClarity, after.categoryScores.uxClarity)}
                  {renderComparison("Accessibility", before.categoryScores.accessibility, after.categoryScores.accessibility)}
                  {renderComparison("Responsive Design", before.categoryScores.responsiveDesign, after.categoryScores.responsiveDesign)}
                  {renderComparison("Visual Hierarchy", before.categoryScores.visualHierarchy, after.categoryScores.visualHierarchy)}
                  {renderComparison("Interaction Design", before.categoryScores.interactionDesign, after.categoryScores.interactionDesign)}
                  {renderComparison("Content Clarity", before.categoryScores.contentClarity, after.categoryScores.contentClarity)}
                </div>

                {/* Improvements Applied */}
                <div className="border-t p-6">
                  <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Wand2 className="w-4 h-4" />
                    {changes.length} Improvement{changes.length !== 1 ? 's' : ''} Applied
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {changes.map((change, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 border">
                        <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                        <div>
                          <div className="font-medium text-sm">{change.category}</div>
                          <div className="text-xs text-muted-foreground mt-0.5">{change.description}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

