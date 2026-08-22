import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { storage } from "@/lib/storage"
import type { SavedAnalysis } from "@/lib/storage"
import { loadDemoData } from "@/lib/demo-data"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ScoreRing } from "@/components/ui/score-ring"
import { TrendChart } from "@/components/ui/trend-chart"
import { Plus, FileText, BarChart3, Database, History as HistoryIcon, LineChart as ChartIcon, Sparkles } from "lucide-react"
import { toast } from "sonner"

export default function Dashboard() {
  const [analyses, setAnalyses] = useState<SavedAnalysis[]>([])

  const loadData = () => {
    setAnalyses(storage.getAnalyses().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()))
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleLoadDemo = () => {
    loadDemoData()
    loadData()
    toast.success("Demo data loaded successfully")
  }

  const handleClearData = () => {
    storage.clearAll()
    loadData()
    toast.success("All data cleared")
  }

  const latestAnalysis = analyses[0]

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-1">Dashboard</h1>
          <p className="text-muted-foreground">Overview of your UX intelligence.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleLoadDemo} className="gap-2">
            <Database className="w-4 h-4" /> Load Demo
          </Button>
          <Button variant="outline" onClick={handleClearData} className="gap-2 text-destructive hover:text-destructive">
            Clear Data
          </Button>
          <Link to="/analyze" className={buttonVariants({ className: "w-full sm:w-auto" })}>
            <Plus className="w-4 h-4 mr-2" /> New Analysis
          </Link>
        </div>
      </div>

      {!latestAnalysis ? (
        <Card className="flex flex-col items-center justify-center p-12 sm:p-24 text-center border-dashed bg-gradient-to-b from-card to-muted/20">
          <div className="relative mb-8">
            <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full" />
            <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="relative text-muted-foreground opacity-50">
              <rect x="10" y="10" width="100" height="100" rx="12" stroke="currentColor" strokeWidth="4"/>
              <rect x="25" y="30" width="70" height="12" rx="4" fill="currentColor"/>
              <rect x="25" y="55" width="45" height="8" rx="4" fill="currentColor"/>
              <rect x="25" y="75" width="30" height="16" rx="4" fill="currentColor"/>
              <circle cx="85" cy="70" r="15" stroke="currentColor" strokeWidth="4"/>
              <path d="M85 60L85 80M75 70L95 70" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
            </svg>
          </div>
          <h3 className="text-2xl font-bold tracking-tight mb-2">No analyses yet</h3>
          <p className="text-muted-foreground max-w-md mb-8 text-lg">
            You haven't run any UX analyses yet. Run your first analysis or load the demo data to see UI Evolution in action.
          </p>
          <div className="flex gap-4">
            <Link to="/analyze" className={buttonVariants()}>Run First Analysis</Link>
            <Button variant="outline" onClick={handleLoadDemo}>
              Load Demo Analysis
            </Button>
          </div>
        </Card>
      ) : (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link to={`/analysis/${latestAnalysis.id}`} className="col-span-1 md:col-span-2 block">
              <Card className="hover:bg-muted/50 transition-colors cursor-pointer h-full">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Latest Project: {latestAnalysis.projectName}</CardTitle>
                      <CardDescription>Analyzed on {new Date(latestAnalysis.date).toLocaleDateString()}</CardDescription>
                    </div>
                    {latestAnalysis.improvement && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/15 text-green-600 dark:text-green-400 text-xs font-semibold border border-green-500/20">
                        <Sparkles className="w-3.5 h-3.5" /> Improved
                      </span>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col sm:flex-row items-center gap-8">
                  <ScoreRing score={latestAnalysis.result.overallScore} size={140} />
                  <div className="flex-1 w-full grid grid-cols-2 gap-4">
                    {Object.entries(latestAnalysis.result.categoryScores).map(([key, value]) => (
                      <div key={key} className="flex flex-col">
                        <span className="text-sm text-muted-foreground capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </span>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${value >= 90 ? 'bg-green-500' : value >= 70 ? 'bg-yellow-500' : 'bg-orange-500'}`}
                              style={{ width: `${value}%` }}
                            />
                          </div>
                          <span className="text-sm font-semibold w-8 text-right">{value}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
                <CardDescription>Across all projects</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center pb-2 border-b">
                  <span className="text-sm text-muted-foreground flex items-center gap-2">
                    <FileText className="w-4 h-4" /> Total Analyses
                  </span>
                  <span className="font-semibold">{analyses.length}</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b">
                  <span className="text-sm text-muted-foreground flex items-center gap-2">
                    <BarChart3 className="w-4 h-4" /> Avg Score
                  </span>
                  <span className="font-semibold">
                    {Math.round(analyses.reduce((acc, curr) => acc + curr.result.overallScore, 0) / analyses.length)}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><ChartIcon className="w-5 h-5" /> Performance Trend</CardTitle>
              <CardDescription>Your UX scores over time across all analyses</CardDescription>
            </CardHeader>
            <CardContent>
              <TrendChart analyses={analyses} />
            </CardContent>
          </Card>

          <div>
            <h2 className="text-xl font-semibold tracking-tight mb-4 flex items-center gap-2">
              <HistoryIcon className="w-5 h-5" /> Recent Activity
            </h2>
            <div className="grid gap-4">
              {analyses.slice(0, 5).map(analysis => (
                <Link key={analysis.id} to={`/analysis/${analysis.id}`}>
                  <Card className="hover:bg-muted/50 transition-colors">
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                          analysis.result.overallScore >= 90 ? 'bg-green-500/20 text-green-600 dark:text-green-400' :
                          analysis.result.overallScore >= 70 ? 'bg-yellow-500/20 text-yellow-600 dark:text-yellow-400' :
                          'bg-orange-500/20 text-orange-600 dark:text-orange-400'
                        }`}>
                          {analysis.result.overallScore}
                        </div>
                        <div>
                          <p className="font-semibold flex items-center gap-2">
                            {analysis.projectName}
                            {analysis.improvement && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-500/15 text-green-600 dark:text-green-400 text-[10px] font-semibold border border-green-500/20">
                                <Sparkles className="w-3 h-3" /> Improved
                              </span>
                            )}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {analysis.analysisType} • {analysis.device} • {new Date(analysis.date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
            {analyses.length > 5 && (
              <div className="mt-4 text-center">
                <Link to="/history" className={buttonVariants({ variant: "link" })}>View all history</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
