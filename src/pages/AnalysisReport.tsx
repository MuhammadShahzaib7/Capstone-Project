import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"
import { storage } from "@/lib/storage"
import type { SavedAnalysis } from "@/lib/storage"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScoreRing } from "@/components/ui/score-ring"
import { SeverityBadge } from "@/components/ui/severity-badge"
import { ScoreRadar } from "@/components/ui/score-radar"
import { ArrowLeft, CheckCircle2, AlertTriangle, Lightbulb, TrendingUp, Printer, Wand2 } from "lucide-react"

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

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-4">
          <Link to="/history" className={buttonVariants({ variant: "ghost", size: "icon", className: "-ml-2 print:hidden" })}><ArrowLeft className="w-5 h-5" /></Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{analysis.projectName}</h1>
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
