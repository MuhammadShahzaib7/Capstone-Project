import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"
import { storage } from "@/lib/storage"
import type { SavedAnalysis } from "@/lib/storage"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScoreRing } from "@/components/ui/score-ring"
import { SeverityBadge } from "@/components/ui/severity-badge"
import { ScoreRadar } from "@/components/ui/score-radar"
import { VisualDiffViewer } from "@/components/ui/visual-diff-viewer"
import { CategoryComparisonTable } from "@/components/ui/category-comparison-table"
import { ArrowLeft, CheckCircle2, AlertTriangle, Lightbulb, TrendingUp, Printer, Wand2, Sparkles, ArrowRight, Copy } from "lucide-react"
import { toast } from "sonner"

export default function AnalysisReport() {
  const { id } = useParams<{ id: string }>()
  const [analysis, setAnalysis] = useState<SavedAnalysis | null>(null)

  useEffect(() => {
    if (id) {
      setAnalysis(storage.getAnalysis(id) || null)
    }
  }, [id])

  if (!analysis) {
    return (
      <div className="p-8 text-center mt-20">
        <h2 className="text-2xl font-bold mb-4">Analysis Not Found</h2>
        <p className="text-muted-foreground mb-8">The requested analysis could not be found or has been deleted.</p>
        <Link to="/history" className={buttonVariants()}>Back to History</Link>
      </div>
    )
  }

  const { result } = analysis
  const improvement = analysis.improvement
  const afterResult = improvement?.improvedAnalysis

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success("Copied to clipboard")
  }

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-4">
          <Link to="/history" className={buttonVariants({ variant: "ghost", size: "icon", className: "-ml-2 print:hidden" })}><ArrowLeft className="w-5 h-5" /></Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
              {analysis.projectName}
              {improvement && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/15 text-green-600 dark:text-green-400 text-xs font-semibold border border-green-500/20">
                  <Sparkles className="w-3.5 h-3.5" /> Improved
                </span>
              )}
            </h1>
            <p className="text-muted-foreground">
              {analysis.analysisType} • {analysis.device} • {new Date(analysis.date).toLocaleDateString()}
            </p>
          </div>
        </div>
        <button 
          onClick={() => window.print()} 
          className={buttonVariants({ variant: "outline", className: "print:hidden shrink-0" })}
        >
          <Printer className="w-4 h-4 mr-2" /> Export PDF
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="col-span-1 md:col-span-2 bg-gradient-to-br from-card to-muted/20">
          <CardHeader>
            <CardTitle>Analysis Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg leading-relaxed mb-6">{result.summary}</p>
            <div className="flex flex-wrap gap-4">
              <div className="bg-background px-4 py-3 rounded-lg border flex-1 min-w-[200px]">
                <div className="text-sm text-muted-foreground mb-1">AI Confidence</div>
                <div className="font-semibold text-lg">{Math.round(result.confidence * 100)}%</div>
              </div>
              <div className="bg-background px-4 py-3 rounded-lg border flex-1 min-w-[200px]">
                <div className="text-sm text-muted-foreground mb-1">Issues Found</div>
                <div className="font-semibold text-lg">{result.issues.length}</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="flex flex-col items-center justify-center p-6 text-center">
          <h3 className="text-lg font-semibold mb-4">Overall Score</h3>
          <ScoreRing score={result.overallScore} size={160} strokeWidth={12} />
        </Card>
      </div>

      <h2 className="text-2xl font-bold tracking-tight mt-12 mb-4 flex items-center gap-2">
        <BarChartIcon className="w-6 h-6" /> Category Scores
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="col-span-1 lg:col-span-1 p-2 flex items-center justify-center">
          <ScoreRadar data={result.categoryScores} />
        </Card>
        <div className="col-span-1 lg:col-span-2 grid grid-cols-2 md:grid-cols-3 gap-4">
          {Object.entries(result.categoryScores).map(([key, value]) => (
            <Card key={key}>
              <CardContent className="p-4 flex flex-col items-center justify-center text-center h-full">
                <span className="text-sm text-muted-foreground capitalize mb-2">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                <ScoreRing score={value} size={80} strokeWidth={6} />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
        <div>
          <h2 className="text-2xl font-bold tracking-tight mb-4 flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-orange-500" /> Identified Issues
          </h2>
          <div className="space-y-4">
            {result.issues.map(issue => (
              <Card key={issue.id} className="overflow-hidden">
                <div className={`h-1 w-full ${
                  issue.severity === 'critical' ? 'bg-red-500' : 
                  issue.severity === 'high' ? 'bg-orange-500' : 
                  issue.severity === 'medium' ? 'bg-yellow-500' : 'bg-blue-500'
                }`} />
                <CardContent className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-lg pr-4">{issue.title}</h3>
                    <SeverityBadge severity={issue.severity} />
                  </div>
                  <p className="text-muted-foreground text-sm mb-4">{issue.description}</p>
                  
                  <div className="bg-muted p-3 rounded-md text-sm mb-4">
                    <span className="font-semibold block mb-1">Evidence:</span>
                    <code className="text-xs">{issue.evidence}</code>
                  </div>
                  
                  <div>
                    <span className="font-semibold block text-sm mb-1 text-primary">Recommendation:</span>
                    <p className="text-sm">{issue.recommendation}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight mb-4 flex items-center gap-2">
              <Lightbulb className="w-6 h-6 text-yellow-500" /> Quick Wins
            </h2>
            <div className="grid gap-3">
              {result.quickWins.map((qw, i) => (
                <div key={i} className="flex items-start gap-3 p-4 border rounded-lg bg-card">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">{qw.title}</h4>
                    <p className="text-sm text-muted-foreground">{qw.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold tracking-tight mb-4 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-blue-500" /> Priority Roadmap
            </h2>
            <Card>
              <CardContent className="p-0 divide-y">
                <div className="p-5">
                  <h3 className="font-bold text-lg mb-3">NOW <span className="text-sm font-normal text-muted-foreground">(High Impact, Low Effort)</span></h3>
                  <ul className="space-y-3">
                    {result.priorityPlan.now.map((item, i) => (
                      <li key={i} className="text-sm"><span className="font-semibold">{item.title}:</span> {item.description}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-lg mb-3">NEXT <span className="text-sm font-normal text-muted-foreground">(Medium Effort)</span></h3>
                  <ul className="space-y-3">
                    {result.priorityPlan.next.map((item, i) => (
                      <li key={i} className="text-sm text-muted-foreground"><span className="font-semibold">{item.title}:</span> {item.description}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-lg mb-3">LATER <span className="text-sm font-normal text-muted-foreground">(Larger Improvements)</span></h3>
                  <ul className="space-y-3">
                    {result.priorityPlan.later.map((item, i) => (
                      <li key={i} className="text-sm text-muted-foreground"><span className="font-semibold">{item.title}:</span> {item.description}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* ============================================================= */}
      {/* IMPROVEMENT RESULTS — shown when improvement data exists       */}
      {/* ============================================================= */}
      {improvement && afterResult ? (
        <div className="mt-16 pt-8 border-t-2 border-primary/30 space-y-8">
          {/* Section Header */}
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 mb-4">
              <Sparkles className="w-5 h-5 text-green-500" />
              <span className="text-sm font-semibold text-green-600 dark:text-green-400">AI Improvement Applied</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight">Improvement Results</h2>
            <p className="text-muted-foreground mt-2">Before vs after comparison from the AI Code Improvement Lab</p>
          </div>

          {/* Before / After Score Cards */}
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-dashed border-2">
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-muted-foreground">BEFORE</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center">
                <ScoreRing score={result.overallScore} size={120} strokeWidth={8} />
              </CardContent>
            </Card>
            <Card className="border-primary/50 shadow-lg bg-primary/5">
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-primary flex items-center justify-center gap-2">
                  AFTER <CheckCircle2 className="w-5 h-5" />
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center">
                <ScoreRing score={afterResult.overallScore} size={120} strokeWidth={8} />
                <div className="mt-4 font-bold text-xl text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 px-4 py-1 rounded-full">
                  +{afterResult.overallScore - result.overallScore} POINTS
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Category Comparison Table */}
          <Card>
            <CardHeader>
              <CardTitle>Category Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <CategoryComparisonTable beforeAnalysis={result} afterAnalysis={afterResult} />
            </CardContent>
          </Card>

          {/* AI Improvement Changelog */}
          <Card>
            <CardHeader>
              <CardTitle>AI Improvement Changelog</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {improvement.changes.map((change, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary/10 text-primary rounded-full flex items-center justify-center font-bold">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">{change.category}</h4>
                      <p className="text-foreground mt-1">{change.description}</p>
                      <p className="text-sm text-muted-foreground mt-1 border-l-2 pl-3 ml-1">Reason: {change.reason}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Visual Code Diff */}
          <VisualDiffViewer originalCode={improvement.originalCode} improvedCode={improvement.improvedCode} />

          {/* Validation Stats: Before vs After */}
          <Card>
            <CardHeader>
              <CardTitle>Tests & Validation (Static AI Analysis)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold mb-4 border-b pb-2">Before Validation</h4>
                  <ul className="space-y-3">
                    <li className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Total Issues Found:</span>
                      <span className="font-bold text-red-500">{result.issues.length}</span>
                    </li>
                    <li className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Critical Vulnerabilities:</span>
                      <span className="font-bold">{result.issues.filter(i => i.severity === 'critical').length}</span>
                    </li>
                    <li className="flex justify-between text-sm">
                      <span className="text-muted-foreground">High Severity:</span>
                      <span className="font-bold">{result.issues.filter(i => i.severity === 'high').length}</span>
                    </li>
                    <li className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Overall Score:</span>
                      <span className="font-bold">{result.overallScore}/100</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-4 border-b pb-2">After Validation</h4>
                  <ul className="space-y-3">
                    <li className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Total Issues Found:</span>
                      <span className="font-bold text-green-500">{afterResult.issues.length}</span>
                    </li>
                    <li className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Critical Vulnerabilities:</span>
                      <span className="font-bold text-green-500">{afterResult.issues.filter(i => i.severity === 'critical').length}</span>
                    </li>
                    <li className="flex justify-between text-sm">
                      <span className="text-muted-foreground">High Severity:</span>
                      <span className="font-bold text-green-500">{afterResult.issues.filter(i => i.severity === 'high').length}</span>
                    </li>
                    <li className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Overall Score:</span>
                      <span className="font-bold text-green-500">{afterResult.overallScore}/100</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Final Improvement Report */}
          <Card className="bg-gradient-to-r from-card to-muted/30">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold tracking-tight mb-6">FINAL IMPROVEMENT REPORT</h2>
              <div className="grid md:grid-cols-3 gap-8 mb-8">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Score Jump</div>
                  <div className="text-3xl font-bold text-primary">{result.overallScore} <ArrowRight className="inline mx-2"/> {afterResult.overallScore}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Issues Resolved</div>
                  <div className="text-3xl font-bold text-green-500">
                    {result.issues.length - afterResult.issues.length > 0 
                      ? `${result.issues.length - afterResult.issues.length} fixed`
                      : "Re-evaluated"
                    }
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Remaining Concerns</div>
                  <div className="text-lg font-medium">
                    {improvement.remainingConcerns.length > 0 ? improvement.remainingConcerns[0] : "Manual browser verification recommended."}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 pt-6 border-t border-border/50 print:hidden">
                <button 
                  className={buttonVariants({ variant: "outline", size: "lg" })}
                  onClick={() => copyToClipboard(improvement.improvedCode)}
                >
                  <Copy className="w-4 h-4 mr-2" /> Copy Final Code
                </button>
                <button 
                  className={buttonVariants({ variant: "outline", size: "lg" })}
                  onClick={() => window.print()}
                >
                  <Printer className="w-4 h-4 mr-2" /> Export PDF
                </button>
                <Link 
                  to={`/improve/${analysis.id}`} 
                  className={buttonVariants({ variant: "secondary", size: "lg" })}
                >
                  <Wand2 className="w-4 h-4 mr-2" /> Open Improvement Lab
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      ) : (
        /* No improvement yet — show CTA to run the Improvement Lab */
        <div className="mt-16 pt-8 border-t border-border print:hidden">
          <Card className="bg-gradient-to-br from-primary/10 via-card to-background border-primary/20 shadow-lg">
            <CardContent className="p-8 sm:p-12 text-center flex flex-col items-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-6">
                <Wand2 className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight mb-4">AI Code Improvement Lab</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                Turn AI recommendations into measurable improvements. Paste your frontend code and let UI Evolution improve, re-analyze, and compare the result side-by-side.
              </p>
              <Link to={`/improve/${analysis.id}`} className={buttonVariants({ size: "lg", className: "text-lg px-8 py-6 h-auto shadow-xl hover:scale-105 transition-transform" })}>
                Improve Code & Test Again
              </Link>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

function BarChartIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="12" x2="12" y1="20" y2="10" />
      <line x1="18" x2="18" y1="20" y2="4" />
      <line x1="6" x2="6" y1="20" y2="16" />
    </svg>
  )
}
